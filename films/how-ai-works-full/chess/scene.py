"""A paper chess set for the film: an exact 8x8 board, all 32 pieces (the red dot plays Black's queen), a short legal game, and real physics at the end.
python scene.py sim                    plays the game, lets the pieces fall, writes moves.json (place of every piece, picture by picture) and dot.json
python scene.py render OUT a b [step] [samples] [scale]   draws pictures a..b-1"""
import bpy, bmesh, json, math, os, sys
from mathutils import Vector, Quaternion, Matrix, Euler

HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 30
mode = sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; S.render.fps = FPS

# ── materials: matte card with a little grain ──
def card(name, rgb, rough=.82, grain=.035, tone=.05, spec=.25):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n['Principled BSDF']
    b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = spec
    tc = n.new('ShaderNodeTexCoord'); no = n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 26; no.inputs['Detail'].default_value = 8; no.inputs['Roughness'].default_value = .7
    l.new(tc.outputs['Object'], no.inputs['Vector'])
    bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = grain * 6; bu.inputs['Distance'].default_value = .004; l.new(no.outputs['Fac'], bu.inputs['Height']); l.new(bu.outputs['Normal'], b.inputs['Normal'])
    mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*[c * (1 - tone) for c in rgb], 1); mx.inputs[7].default_value = (*[min(1, c * (1 + tone)) for c in rgb], 1)
    l.new(no.outputs['Fac'], mx.inputs[0]); l.new(mx.outputs[2], b.inputs['Base Color']); return m
WHITE = card('white', (.80, .785, .76)); BLACK = card('black', (.050, .052, .057), .55, spec=.5)
SQW = card('sqw', (.74, .725, .70)); SQB = card('sqb', (.019, .020, .022), .8)
EDGE = card('edge', (.30, .225, .155)); FLOOR = card('floor', (.021, .022, .025), .9, .05, .10)
RED = card('red', (.80, .030, .012), .42, .01, .01, .4)

def obj(name, me, mat, loc=(0, 0, 0)):
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o); o.location = loc; me.materials.append(mat); return o
def box(name, sx, sy, sz, mat, loc, bev=.012):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=bm.verts)
    if bev: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bev, segments=2, affect='EDGES', profile=.5)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); return obj(name, me, mat, loc)

# ── the pieces ── profile = (radius, height) from foot to top; one square is 1 wide
FOOT = lambda r: [(0, 0), (r, 0), (r, .07), (r * .93, .10), (r * .93, .135), (r * .70, .19)]
PRO = {
 'P': FOOT(.29) + [(.155, .30), (.118, .46), (.20, .50), (.20, .535), (.115, .56), (.165, .62), (.185, .69), (.165, .76), (.105, .815), (0, .835)],
 'R': FOOT(.33) + [(.215, .32), (.19, .66), (.255, .72), (.265, .76), (.265, .93), (.185, .93), (.185, .86), (0, .86)],
 'N': FOOT(.335) + [(.255, .235), (.255, .27), (0, .27)],
 'B': FOOT(.325) + [(.175, .34), (.125, .68), (.225, .735), (.225, .77), (.125, .80), (.175, .87), (.185, .95), (.15, 1.06), (.075, 1.165), (.045, 1.18), (.062, 1.22), (.04, 1.265), (0, 1.275)],
 'Q': FOOT(.36) + [(.20, .36), (.138, .84), (.25, .90), (.25, .94), (.145, .975), (.185, 1.12), (.262, 1.29), (.20, 1.27), (.10, 1.33), (.065, 1.36), (.075, 1.41), (0, 1.455)],
 'K': FOOT(.37) + [(.21, .38), (.15, .92), (.265, .985), (.265, 1.025), (.155, 1.06), (.195, 1.20), (.235, 1.345), (.20, 1.385), (.06, 1.43), (0, 1.43)]}
MASS = dict(P=1, N=1.9, B=1.9, R=2.1, Q=2.6, K=2.3)

COM = dict(P=.34, N=.46, B=.50, R=.45, Q=.58, K=.62)                  # height of the centre of gravity
def lathe(pro, n=28):
    bm = bmesh.new(); rings = []
    for r, z in pro:
        rings.append([bm.verts.new((0, 0, z))] if r == 0 else [bm.verts.new((r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), z)) for i in range(n)])
    for a, b in zip(rings, rings[1:]):
        for i in range(n):
            j = (i + 1) % n
            f = [a[0], b[j], b[i]] if len(a) == 1 else [a[i], a[j], b[0]] if len(b) == 1 else [a[i], a[j], b[j], b[i]]
            bm.faces.new(f[::-1] if len(a) == 1 and len(b) > 1 and False else f)
    return bm
def add_box(bm, sx, sy, sz, loc, rot=0):
    g = bmesh.ops.create_cube(bm, size=1)['verts']; bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=g)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(loc) @ Matrix.Rotation(rot, 4, 'Z'), verts=g); return g
# a horse's head, side view: x forward, y up
HEAD = [(-.15, 0), (-.235, .10), (-.215, .24), (-.13, .37), (-.10, .45), (-.17, .455), (-.25, .405), (-.335, .375), (-.405, .415), (-.415, .505), (-.355, .59), (-.27, .685), (-.205, .775), (-.165, .86), (-.145, .965), (-.075, .885), (.03, .855), (.135, .775), (.205, .655), (.245, .50), (.255, .30), (.24, .12), (.225, 0)]
MANE = [(-.10, .90), (-.01, .945), (.07, .875), (.125, .88), (.175, .785), (.235, .765), (.255, .655), (.31, .61), (.305, .49), (.345, .42), (.315, .30), (.34, .20), (.285, .11), (.16, .10), (.16, .45), (.05, .72)]
def slab(pts, ext, bev, off):
    cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = ext; cu.bevel_depth = bev; cu.bevel_resolution = 0; cu.offset = -off
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
    for p, (x, y) in zip(sp.points, pts): p.co = (x, y, 0, 1)
    o = bpy.data.objects.new('c', cu); S.collection.objects.link(o); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); return me
def piece_mesh(k):
    bm = lathe(PRO[k])
    if k == 'N':
        for pts, e, b in ((HEAD, .045, .085), (MANE, .03, .03)):
            me = slab(pts, e, b, b * .9); t = bmesh.new(); t.from_mesh(me)
            for v in t.verts:
                x, y, z = v.co; w = 1.25 - .55 * min(1, max(0, y / .95)) if pts is HEAD else 1.1 - .3 * y; nose = .72 if pts is HEAD and x < -.28 else 1
                v.co = (x + .02, z * w * nose, .265 + y * .88)
            t.to_mesh(me); bm.from_mesh(me)
        for s in (-1, 1):                                             # eyes
            g = bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=.026)['verts']; bmesh.ops.translate(bm, vec=(-.185, s * .088, .265 + .69 * .88), verts=g)
    if k == 'K': add_box(bm, .062, .055, .25, (0, 0, 1.54)); add_box(bm, .19, .055, .062, (0, 0, 1.565))
    if k == 'R':
        for i in range(6): a = i * math.pi / 3; add_box(bm, .10, .125, .085, (.222 * math.cos(a), .222 * math.sin(a), .965), a)
    if k == 'Q':
        for i in range(8):
            a = i * math.pi / 4; g = bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=.042)['verts']; bmesh.ops.translate(bm, vec=(.245 * math.cos(a), .245 * math.sin(a), 1.315), verts=g)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); me = bpy.data.meshes.new(k); bm.to_mesh(me); return me
MESH = {k: piece_mesh(k) for k in PRO}

# ── board: a1 dark, h1 light; x = file a..h, y = rank 1..8, top of the board at z = 0 ──
T = .30
box('base', 8.56, 8.56, T, EDGE, (0, 0, -T / 2 - .03), .02)
box('rim', 8.56, 8.56, .03, EDGE, (0, 0, -.022), .006)
def sq(s): return Vector((ord(s[0]) - 97 - 3.5, int(s[1]) - 4.5, 0))
for f in range(8):
    for r in range(8):
        dark = (f + r) % 2 == 0; box(f'sq{f}{r}', .988, .988, .03, SQB if dark else SQW, (f - 3.5, r - 3.5, -.015), .004)
START = {}
for i, k in enumerate('RNBQKBNR'):
    f = 'abcdefgh'[i]; START[f + '1'] = ('w', k); START[f + '8'] = ('b', k); START[f + '2'] = ('w', 'P'); START[f + '7'] = ('b', 'P')
del START['d8']; P = {}
for i, (s, (c, k)) in enumerate(START.items()):
    me = MESH[k].copy(); me.materials.clear(); me.transform(Matrix.Translation((0, 0, -COM[k]))); o = obj(f'{c}{k}_{s}', me, WHITE if c == 'w' else BLACK, sq(s) + Vector((0, 0, COM[k]))); o.rotation_mode = 'QUATERNION'
    jit = ((i * 37) % 11 - 5) * .012                                   # nobody places a piece perfectly
    o.rotation_quaternion = Euler((0, 0, (-math.pi / 2 if c == 'w' else math.pi / 2) + jit)).to_quaternion(); P[s] = o
R = .40
bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=6, radius=R); me = bpy.data.meshes.new('dot'); bm.to_mesh(me); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); DOT = obj('dot', me, RED, sq('d8') + Vector((0, 0, R))); DOT.rotation_mode = 'QUATERNION'

# ── the game ── (time in seconds from picture 0)
CFG = json.load(open(f'{HERE}/cfg.json'))
GAME = [('e2', 'e4'), ('e7', 'e5'), ('b1', 'c3'), ('f8', 'c5'), ('d2', 'd3'), ('d8', 'h4'), ('g1', 'f3')]; TT = CFG['plies']; HIT = CFG['hit']; N = CFG['n']   # and then the queen takes f2: mate
ease = lambda p: p * p * p * (p * (6 * p - 15) + 10)

def project(co, cam):
    from bpy_extras.object_utils import world_to_camera_view as w; v = w(S, cam, co); return v.x * 1920, (1 - v.y) * 1080
def camera():
    c = bpy.data.cameras.new('cam'); o = bpy.data.objects.new('cam', c); S.collection.objects.link(o); S.camera = o; C = CFG['cam']
    a, e, d = math.radians(C['az']), math.radians(C['el']), C['dist']; tgt = Vector(C['at']); o.location = tgt + Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))) * d
    o.rotation_euler = (tgt - o.location).to_track_quat('-Z', 'Y').to_euler(); c.lens = C['lens']; c.shift_x, c.shift_y = C['shift']; S.render.resolution_x, S.render.resolution_y = 1920, 1080; bpy.context.view_layer.update(); return o

if mode == 'sim':
    cam = camera(); SUB = 1
    bpy.ops.rigidbody.world_add(); rw = S.rigidbody_world; S.gravity = (0, 0, -CFG['g']); rw.substeps_per_frame = 40; rw.solver_iterations = 60; S.frame_start = 0; S.frame_end = N; rw.point_cache.frame_start = 0; rw.point_cache.frame_end = N + 1
    def rb(o, kind, shape, mass=1, fr=.5, re=.12, mar=.002):
        bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.rigidbody.object_add(type=kind); b = o.rigid_body; b.collision_shape = shape; b.mass = mass; b.friction = fr; b.restitution = re; b.use_margin = True; b.collision_margin = mar; b.linear_damping = .08; b.angular_damping = .22; o.select_set(False); return b
    g = box('ground', 60, 60, 1, FLOOR, (0, 0, -T - .53), 0); rb(g, 'PASSIVE', 'BOX'); bd = box('slab', 8.56, 8.56, T, EDGE, (0, 0, -T / 2), 0); rb(bd, 'PASSIVE', 'BOX', fr=.6)
    strike = round(HIT * FPS) - CFG['run']                            # first picture of the attack
    where = dict(P); tracks = []
    for (a, b), t in zip(GAME, TT):
        o = DOT if a == 'd8' else where.pop(a); tracks.append((o, a, b, t))
        if o is not DOT: where[b] = o
    for o in P.values():
        k = o.name[1]; b = rb(o, 'ACTIVE', 'CONVEX_HULL', MASS[k], fr=CFG['fr'], re=.05); mv = [x for x in tracks if x[0] is o]; b.use_deactivation = True; b.use_start_deactivated = not mv; b.deactivate_linear_velocity = .25; b.deactivate_angular_velocity = .35
        b.kinematic = True; b.keyframe_insert('kinematic', frame=0); b.kinematic = False; b.keyframe_insert('kinematic', frame=strike)
        for fc in o.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
            for kp in fc.keyframe_points: kp.interpolation = 'CONSTANT'
        for _, a, b2, t in mv:
            f0 = round(t * FPS); n = CFG['ply_n'] + (2 if k == 'N' else 0); A, B = sq(a), sq(b2)
            for i in range(n + 1):
                p = ease(i / n); q = A.lerp(B, p); q.z = COM[k] + (1.15 if k == 'N' else .05) * math.sin(math.pi * p); o.location = q; o.keyframe_insert('location', frame=f0 + i)
    # the dot: rolls d8-h4, waits, then h4-f2
    b = rb(DOT, 'PASSIVE', 'SPHERE', fr=.3, re=.25); b.kinematic = True; path = []
    tq = [x[3] for x in tracks if x[0] is DOT][0]; f0 = round(tq * FPS); nq = CFG['queen_n']; A, B, C = sq('d8'), sq('h4'), sq('f2'); run = CFG['run']; rot = Quaternion(); prev = A
    for f in range(N + 1):
        if f <= f0: q = A.copy()
        elif f <= f0 + nq: q = A.lerp(B, ease((f - f0) / nq))
        elif f < strike: q = B.copy()
        else:
            u = (f - strike) / run; back = (B - C).normalized() * .16
            if u < .42: q = B + back * math.sin(math.pi / 2 * u / .42)    # a small run-up
            elif u < 1: v = (u - .42) / .58; q = (B + back).lerp(C, v ** 1.5)
            else:                                                     # through the pawn, into the king, and back to f2
                w = (f - strike - run) / FPS; ov, t1, t2 = CFG['over']; dr = (C - B).normalized()
                g_ = math.sin(math.pi / 2 * w / t1) if w < t1 else 1 - ease(min(1, (w - t1) / t2)); q = C + (dr * ov + Vector((dr.y, -dr.x, 0)) * CFG.get('side', 0)) * g_
        d = q - prev
        if d.length > 1e-6: rot = Quaternion(Vector((0, 0, 1)).cross(d).normalized(), d.length / R) @ rot
        prev = q; DOT.location = q + Vector((0, 0, R)); DOT.rotation_quaternion = rot; DOT.keyframe_insert('location', frame=f); DOT.keyframe_insert('rotation_quaternion', frame=f); path.append([*DOT.location])
    out = []
    for f in range(N + 1):
        S.frame_set(f); dg = bpy.context.evaluated_depsgraph_get(); fr = {}
        for o in [*P.values(), DOT]: m = o.evaluated_get(dg).matrix_world; l, q, _ = m.decompose(); fr[o.name] = [round(x, 5) for x in (*l, *q)]
        out.append(fr)
    for n_ in P.values():                                             # the tiny settling of pieces that nobody touches is left out
        n_ = n_.name; g0 = out[strike - 1][n_]; away = lambda f: math.dist(out[f][n_][:3], g0[:3]) + 1 - abs(Quaternion(out[f][n_][3:]).dot(Quaternion(g0[3:])))
        f1 = next((f for f in range(strike, N + 1) if away(f) > .012), N + 1)
        for f in range(strike, f1): out[f][n_] = g0
        if f1 <= N:                                                   # and so is the last creeping before it lies still
            still = next(f for f in range(f1, N + 1) if all(math.dist(out[k][n_][:3], out[N][n_][:3]) < .006 for k in range(f, N + 1)))
            for f in range(still, N + 1): out[f][n_] = out[N][n_]
    json.dump(out, open(f'{HERE}/moves.json', 'w'))
    def disc(p):
        c = Vector(p); x, y = project(c, cam); right = cam.matrix_world.to_3x3() @ Vector((1, 0, 0)); x2, _ = project(c + right * R, cam); return [round(x, 1), round(y, 1), round(x2 - x, 1)]
    D = [disc(out[f]['dot'][:3]) for f in range(N + 1)]; json.dump(D, open(f'{HERE}/dot.json', 'w'))
    print('strike', strike, 'dot start', D[0], 'h4', D[strike - 2], 'end', D[N]); fell = [k for k, v in out[N].items() if k != 'dot' and abs((Quaternion(v[3:]) @ Vector((0, 0, 1))).z) < .9]; print('lying down', fell)
    for f in (N - 20, N - 8): print('still moving at', f, [k for k in out[N] if math.dist(out[f][k][:3], out[N][k][:3]) > .02])
    print('corners', [tuple(round(v) for v in project(Vector((x, y, 0)), cam)) for x, y in ((-4.28, -4.28), (4.28, -4.28), (4.28, 4.28), (-4.28, 4.28))])
else:
    OUT, a, b = sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); step = int(sys.argv[5]) if len(sys.argv) > 5 else 1; spp = int(sys.argv[6]) if len(sys.argv) > 6 else 64; scale = int(sys.argv[7]) if len(sys.argv) > 7 else 100
    M = json.load(open(f'{HERE}/moves.json')); cam = camera(); S.frame_start = 0; S.frame_end = N
    for o in [*P.values(), DOT]:
        last = None
        for f in range(max(0, a - 2), min(N, b + 2) + 1):
            v = M[f][o.name]
            if v == last and f not in (a, b): pass
            q = Quaternion(v[3:])
            if last and q.dot(Quaternion(last[3:])) < 0: q.negate(); v = [*v[:3], *q]
            o.location = v[:3]; o.rotation_quaternion = q; o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_quaternion', frame=f); last = v
        for fc in o.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
            for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
    # floor that curves up into a backdrop
    bm = bmesh.new(); pr = [(-30, 0), (9, 0)] + [(9 + 7 * math.sin(i * math.pi / 24), 7 - 7 * math.cos(i * math.pi / 24)) for i in range(1, 13)] + [(16, 40)]; az = math.radians(CFG['cam']['az']); dirv = Vector((-math.cos(az), -math.sin(az), 0)); side = Vector((-dirv.y, dirv.x, 0)); rows = [[bm.verts.new(dirv * x + side * s + Vector((0, 0, z - T - .032))) for x, z in pr] for s in (-60, 60)]
    for i in range(len(pr) - 1): bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    me = bpy.data.meshes.new('floor'); bm.to_mesh(me); obj('floor', me, FLOOR)
    for p in bpy.data.meshes['floor'].polygons: p.use_smooth = True
    def area(name, power, size, rel, at=(0, 0, 0), col=(1, 1, 1)):
        d = bpy.data.lights.new(name, 'AREA'); d.energy = power; d.size = size; d.color = col; o = bpy.data.objects.new(name, d); S.collection.objects.link(o); r, u, k = rel; p = side * -r + dirv * k + Vector((0, 0, u)); o.location = p; o.rotation_euler = (Vector(at) - p).to_track_quat('-Z', 'Y').to_euler()
    for L in CFG['lights']: area(*L)
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.5, .55, .62, 1); w.node_tree.nodes['Background'].inputs[1].default_value = CFG['world']
    S.render.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 5; c.diffuse_bounces = 3; c.glossy_bounces = 2; c.caustics_reflective = False; c.caustics_refractive = False; c.seed = 7
    S.render.use_persistent_data = True; S.render.resolution_percentage = scale; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = CFG['exposure']; S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.quality = 95
    S.render.use_motion_blur = True; S.render.motion_blur_shutter = .45; os.makedirs(OUT, exist_ok=True)
    # only the part of the picture where something moves is drawn again; join.py lays it over the picture before
    from bpy_extras.object_utils import world_to_camera_view as w2c
    BB = {o.name: [Vector(c) for c in o.bound_box] for o in [*P.values(), DOT]}; rays = [(.7, .3), (-1.0, 1.14), (-.25, -1.25), (.33, 1.44)]; ground_ = lambda x, y: 0 if max(abs(x), abs(y)) < 4.28 else -T - .03
    def spot(f):                                                      # box around everything that moves here, with its shadows
        pts = []
        for n_, bb in BB.items():
            q = [M[min(N, max(0, f + d))][n_] for d in (-2, -1, 0, 1)]
            if all(math.dist(q[0], z) < 1e-4 for z in q): continue
            for v in q:
                m = Matrix.Translation(v[:3]) @ Quaternion(v[3:]).to_matrix().to_4x4()
                for c in bb:
                    p = m @ c; pts.append(p); h = p.z - (-T - .03 if max(abs(p.x), abs(p.y)) > 4.28 else 0)
                    for i, (rx, dz) in enumerate(rays): pts.append(p + (side * -rx + dirv * -dz) * max(0, h) - Vector((0, 0, max(0, h))))
        if not pts: return None
        uv = [w2c(S, cam, p) for p in pts]; x = [u.x * 1920 for u in uv]; y = [(1 - u.y) * 1080 for u in uv]; pad = 40
        return [max(0, int(min(x)) - pad), max(0, int(min(y)) - pad), min(1920, int(max(x)) + pad), min(1080, int(max(y)) + pad)]
    if spp < 0:                                                       # crops: negative number of samples
        c.samples = -spp; S.render.image_settings.file_format = 'PNG'; S.render.use_border = S.render.use_crop_to_border = True
        for f in range(a, b, step):
            p = f'{OUT}/{f + 1:04d}'; bx = [0, 0, 1920, 1080] if f == 0 else spot(f)
            if os.path.exists(p + '.json'): continue
            if bx:
                S.render.border_min_x, S.render.border_max_x = (bx[0] + .01) / 1920, (bx[2] + .01) / 1920; S.render.border_min_y, S.render.border_max_y = 1 - (bx[3] - .01) / 1080, 1 - (bx[1] - .01) / 1080
                S.frame_set(f); S.render.filepath = p + '.png'; bpy.ops.render.render(write_still=True)
            json.dump(bx, open(p + '.json', 'w'))
        sys.exit()
    for f in range(a, b, step):
        p = f'{OUT}/{f + 1:04d}.jpg'
        if os.path.exists(p): continue
        S.frame_set(f); S.render.filepath = p; bpy.ops.render.render(write_still=True)
