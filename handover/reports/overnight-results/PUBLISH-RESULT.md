# Publish result · v17.0 · Mon Dec 21, 2026 (ET)

- **Published version:** v17.0, version string `BUILD 0.17.0 · v17.0`. Chosen because v16.1 was a staging-only patch and never published, so the next published release after v16.0 is v17.0 (assumption).
- **Contents:** v16.1 patches, Builds 12 to 15, Build 16 All the Way Home, Leg 5 Recap.
- **Commits:** published commit 090702b (version bump). Published record 3c08547 (STATUS only). origin/main = origin/staging = 3c08547.
- **Usage:** weekly limit 33.8% used (checked after publishing; 32.1% earlier in the run).
- **Live verification:** https://albucur.github.io/get-home/ serves BUILD 0.17.0 · v17.0. `#/b16/1`, `#/b16/12` and `#/recap/launch` open with no page errors. Live index.html, b16.js, data/deck.js and kit deck.js match the published commit by hash.
- **Suites m1 to m35 at 1180×820:**
  - Clean clone of staging before publishing: 2,735 PASS, 6 FAIL.
  - Published copy (same files as live): 2,735 PASS, 6 FAIL.
  - The 6 failures are the known pre-existing ones: m13 and m15 drawer subtitles (1 each), m26 Build 9 step 3 Tank Lab (3), m28 Build 11 step 10 (1). m34 Build 16: 209 PASS, 0 FAIL. m35 Leg 5 Recap: 56 PASS, 0 FAIL.
  - Note: m33, m34 and m35 load game files from /workspace/get-home/app, which is at the same commit as the published build.
- **Backups:** backup/main-f529b85 created from the previous live main (v16.0). backup/main-d9dade9 (v13.5) deleted. Remaining: backup/main-550a327 (v15.0) and backup/main-f529b85 (v16.0).
- **Archive:** release-archives/site-v17.0.tar.gz and .sha256 (verified). Older archives not removed.
- **Secret scan:** no tokens or secrets found.
- **Still open for review:** new Leg 5 Recap text, Toy 16B tension, SOLS tile meaning, new Build 16 lines, Q5/Q24/Q25, no Build 16 voice clips. See B16-RESULT.md.
