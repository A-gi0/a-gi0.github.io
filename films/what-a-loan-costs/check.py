"""Checks every number that is spoken or shown in the loan film."""
import json, os
here = os.path.dirname(os.path.abspath(__file__))

def monthly(amount, rate, months):
    i = rate / 12
    return amount * i / (1 - (1 + i) ** -months)

def yearly_rate(amount, months, rate, setup, per_month):
    """Rate with the fees in it: (effective, as in Europe; nominal, as in the US)."""
    pay = monthly(amount, rate, months) + per_month
    lo, hi = 0.0, 1.0
    for _ in range(100):
        m = (lo + hi) / 2
        if sum(pay / (1 + m) ** k for k in range(1, months + 1)) > amount - setup: lo = m
        else: hi = m
    return (1 + lo) ** 12 - 1, lo * 12

a, b = monthly(10000, .08, 48), monthly(10000, .08, 96)
A, B = a * 48, b * 96
assert (round(a), round(b)) == (244, 141)
assert (round(A), round(B)) == (11718, 13571)
assert (round(A - 10000), round(B - 10000)) == (1718, 3571)
assert 1800 < B - A < 1900
assert 1.9 < (B - 10000) / (A - 10000) < 2.2
assert 10000 * .08 == 800 and 100 / 10000 == .01 and 100 / 1000 == .10
fees, plain = yearly_rate(10000, 48, .07, 400, 5), yearly_rate(10000, 48, .08, 0, 0)
assert min(fees) > .10 and max(plain) < .084
print("two loans: %.0f vs %.0f a month, %.0f vs %.0f in total" % (a, b, A, B))
print("7%% with fees: %.1f%% (Europe) %.1f%% (US); 8%% without: %.1f%% / %.1f%%" % tuple(100 * x for x in fees + plain))
s = json.load(open(os.path.join(here, "script.json")))["scenes"]
w = sum(len(x["say"].split()) for x in s)
print("%d scenes, %d words, about %d seconds at the AI film's pace" % (len(s), w, w * 712 / 2298))
