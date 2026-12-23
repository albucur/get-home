# Release and batch morning report

Use this format for the single consolidated report delivered after an overnight run, multi-build batch, or published release.

## Structure

1. **Opening status block**
   - Live link and published version label, plus verification that the new builds and screens open cleanly.
   - Current weekly usage percentage against any stop limit.
   - One-paragraph summary of what finished, total automated test checks passed/failed (clearly separating pre-existing failures from new ones), and confirmation that the two most recent published backups are kept.
   - One line explaining the tagging convention (for example, reply by tag like "A3 ok, H2 add a line") and noting that the same report is attached as a PDF.

2. **What shipped since the last publish**
   - Concise bullets covering each patch, build, recap, and art pass included in the release.

3. **Tagged review sections (one numbering scheme across the whole report)**
   - Give every item that needs a call, approval, or review its own alphanumeric tag grouped by section (`A1`, `A2`, ..., `B1`, ..., `I2`).
   - **Carry forward unreviewed work first:** Lead with sections for any earlier reports or releases not yet reviewed, dropping items already approved.
   - **One section per new patch or build:** Log every assumption not in the script, newly written dialogue, numeric tuning, layout or font-size exception, script hole, and open question. Include full unscripted copy (such as new recap text) inline so it can be reviewed directly.
   - **Final cross-cutting section:** Cover items spanning the whole batch, such as missing voice clips or version-label choices.

4. **Suggested playtest spots**
   - Concrete step-by-step spots to check per build, plus Main Deck state and target viewports (iPad Safari full screen, iPad landscape, and desktop).

## Delivery and handover rules

- Deliver the full report in chat and attach the same report as a PDF.
- After a clean publish, omit commit SHAs and branch names.
- Include this report format in the project workflow rules whenever a handover pack is rebuilt.
