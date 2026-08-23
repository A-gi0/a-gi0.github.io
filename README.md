# a-gi0.github.io

Root site for the domain. Its real job is serving
`/.well-known/assetlinks.json`, which Android reads to verify that the
Play Store app and this website are the same owner — without it a Trusted Web
Activity falls back to showing a URL bar.

`assetlinks.json` currently holds a placeholder fingerprint. Replace it with the
SHA-256 from **Play Console → Setup → App integrity → App signing key
certificate**, then push. Verification is checked at install time, so the file
must be live before the first release rolls out.
