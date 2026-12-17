# UI block: units tappable or hoverable everywhere (draft for Gerry)

Get Home, Thursday Dec 17, 2026 (ET). Plain spec, no code. v06 patch 2.

## Spec

1. **Where.** Every unit in running text, on every screen: builds, stories, notes, THE CODE, pop-ups, the top bar counters. The unit cards already exist (data/units.js): Pa, kPa, MPa, N, kg, J, W, ppm, mm, sol.
2. **Look.** A unit is shown as normal text with a faint dotted underline, so it reads as tappable without shouting. No color change: it is not orange, because orange marks the next step only.
3. **Tap (iPad) or hover (pointer).** Opens a small unit card beside the unit. Tap elsewhere, or ✕ CLOSE, closes it. The card never covers the line being read if there is room below.
4. **Card format.** Line 1: the symbol and name. Line 2: WHAT IT MEASURES. Line 3: DEFINITION, in plain words; a formula, if any, on its own line. Line 4: A FEEL FOR ITS SIZE, one everyday comparison. A link: OPEN IN THE CODE, to the Units section.
5. **Size.** Card text 21 px. The card fits on the iPad landscape screen without page scroll.
6. **Units not in the list.** If a unit appears that has no card (for example m², kW, sols as a plural), add a card in the same format before release, or leave it plain. Flag for a check.

## Sample unit cards (from the live data/units.js)

- **kPa · kilopascal.** Measures: pressure. Definition: 1 kilopascal = 1,000 pascals. Feel: air at sea level on Earth is about 101 kPa. The hab runs at 88 kPa. Mars air outside is under 1 kPa.
- **MPa · megapascal.** Measures: stress inside a material. Definition: 1 megapascal = 1,000,000 pascals, the same as 1 newton on every square millimetre. Feel: the hab's aluminum gives way for good at about 276 MPa.
- **ppm · parts per million.** Measures: how much of one gas is mixed in. Definition: 1,000 ppm means 1,000 out of every million molecules, which is 0.1%. Feel: outdoor air on Earth is about 420 ppm CO₂. The hab alarm is set at 5,000 ppm.
- **W · watt.** Measures: power, how fast energy is used. Definition: 1 watt = 1 joule every second. Feel: a phone charger is about 20 W. A hab heater is about 1,000 W.
- **sol.** Measures: time, one Mars day. Definition: a sol is how long Mars takes to spin once: 24 hours, 39 minutes, 35 seconds. Feel: about 40 minutes longer than an Earth day. The time bar counts sols.

## Notes

- **Conflict:** none found. Squared and cubic units in later builds (m², and similar) have no card yet.
