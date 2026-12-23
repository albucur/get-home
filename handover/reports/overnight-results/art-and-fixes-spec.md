# Next Overnight Build Queue — Ship Canon, Leg 5 Art Redraws & Toy Fixes

Locked with Gerry on Dec 21, 2026.

## 1. Standing Art & UI Rules (Also saved to bot memory)
- **Minimum 3 art panels per build/interlude:** Opening art, action art in the meat of the build, and exit art (more where story calls for it).
- **No duplicate US flags in one frame:** If a large Mars-base US flag is visible, omit the flag on the ship (viewing its non-flag side).
- **US flag orientation on hulls:** Stars (canton) ALWAYS face forward toward the nose / direction of travel.
- **Hull markings:** Tasteful `ARGO` lettering on the Argo hull; `NOSTOS` mission patch on the Ascent Vehicle (and inside the MAV cabin below the US flag).
- **Toy controls rule + full all-builds audit:** Interactive toy controls must NEVER be clipped, off-screen, or inside a scrollable overflow below `▼ MORE`. Never shrink the toy panel to squeeze controls in (use Build 16 transit diagram size as the benchmark). If controls don't fit un-scrolled alongside the toy, give the toy its own dedicated step. Run a full audit across ALL builds at 1180×682, 1180×820, and 1611×962.

## 2. Locked Canonical Spacecraft Designs (Pass as reference images to every Leg 5 panel!)
1. **Mars Ascent Vehicle (Two-Stage, Finless):**
   - **Upper crew stage:** Exact silhouette of `/workspace/get-home/app/assets/art/launch/b13_test_hop.jpg` (compact conical-ogive crew stage with legs/thruster pods, NO big aerodynamic tail fins). Add tasteful `NOSTOS` mission patch.
   - **First-stage booster:** Matching finless cylindrical lower stage stacked neatly underneath the upper stage for Builds 14 & 15 liftoff.
   - **Solo upper stage:** Flies solo for Build 13 tethered test hop, after stage separation during climb, and for Build 16 Mars-orbit rendezvous & docking with Argo.
2. **ARGO (Interplanetary Cruiser):**
   - **Canonical reference:** Exact silhouette of `/workspace/get-home/app/assets/art/launch/b16_climb.jpg` (sleek modern four-engine white cruiser). Add tasteful `ARGO` hull lettering and US flag with stars facing forward.
   - **Scale:** Huge compared to the MAV — Argo's forward detachable crew cone alone is roughly MAV-sized.
   - **Mars orbital backdrop:** Keep the realistic amber/peach Mars limb glow from `b16_climb.jpg` (NOT the bright Earth-blue band).
3. **Earth Ferry (Crewed SpaceX Starship lookalike):**
   - **Canonical reference:** Gerry's Starship render (`/home/box/agent-data/agents/a88f826e-4c72-4cb6-8a9a-e149603e46e2/attachments/e57d6c42b71b666f2dbc62e8abefc6a34ba10009bbc83e670d331cc905db8feb.webp`).
   - **Details:** Tall, slender gleaming stainless-steel hull, dark heat-shield belly, **only two aft flaps** + two forward flaps, iconic vertical stripe crew windows near the nose, even smaller US flag (stars forward), and a tasteful SpaceX-hinting fictional logo.

## 3. Leg 5 Art Redraws & New Panels
- **`b13_test_hop.jpg`:** Keep ship as upper-stage canon; when redrawing/touching up, omit ship US flag since the large base flag is already in frame (add tasteful `NOSTOS` patch).
- **`b14_ascent_liftoff.jpg` & `b15_liftoff.jpg`:** Replace both cartoonish finned-rocket shots with the locked **finless two-stage Ascent Vehicle** lifting off cleanly from a realistic pad distance (not pitching 45° next to the domes); no duplicate ship flag if base flag is in frame.
- **`b14_orbit_argo.jpg`:** Replace both ships (cut the chubby zeppelin & wrong Argo) with locked MAV upper stage + locked Argo; tone down Mars limb glow to realistic thin peach/amber haze.
- **`b15_cabin_pods.jpg`:** Keep interior, sleeping pods, and Yo's expression; shrink the wall-to-wall picture window down to a **realistic small capsule window** (just big enough to frame the Mars base outside); place the **NOSTOS mission patch** on the bulkhead wall **below** the US flag.
- **`b16_climb.jpg`:** Redraw with locked Ascent Vehicle climbing to orbit (since the old image's ship is now canonical Argo).
- **NEW · Stage Separation panel:** Dedicated epic panel showing the two-stage Ascent Vehicle separating (first-stage booster falling away, upper crew stage igniting toward Mars orbit).
- **`b16_docking_argo.jpg`:** Replace winged spaceplane/barrel with locked MAV upper stage docked to the **forward half/cone of the massive locked Argo** (realistic scale) with visible RCS thrusters.
- **`b16_spin.jpg` + NEW Spin-Control panel:** Replace axial-engine/smoke-ring art with locked MAV upper stage + forward half of locked Argo, showing **visible tangential RCS thrusters** — one stuck RCS thruster firing out of control, plus a dedicated panel showing counter-thrusters firing to arrest the spin.
- **`b16_departure.jpg`:** Redraw with locked full four-engine Argo against a **canonical realistic deep-space background** (research best deep-space composition: crisp starfield, subtle Milky Way dust, harsh directional sunlight, no cheesy nebulae).
- **NEW · Argo Cone Separation panel (Earth approach):** Forward Argo crew cone detaching cleanly from the main four-engine propulsion bus before Earth aerobraking.
- **`b16_earth_aero.jpg`:** Dramatic aerobraking panel showing the **detached Argo crew cone** skimming Earth's upper atmosphere wrapped in orange-magenta plasma glow.
- **`b16_starship_leo.jpg`:** Redraw with the locked tall crewed Starship ferry (2 aft flaps, 2 forward flaps, vertical stripe crew windows, smaller US flag, SpaceX-hinting logo).
- **`b16_dock_starship.jpg`:** Whole crewed Starship ferry in frame as hero eye candy, with the detached Argo crew cone docked to it at realistic scale (close to Artemis Orion-meets-Starship proportions — compact beside Starship).
- **NEW Finale Panel 1 · Starship Interior Re-entry:** View from inside Starship cabin — crew strapped into seats looking up through the overhead/ceiling stripe windows at blazing orange-magenta re-entry plasma outside.
- **NEW Finale Panel 2 · Starship Exterior Peak-Heating Re-entry:** Crewed Starship at high angle of attack (~60–70° belly-flop) at peak heating, dark heat-shield belly glowing bright white-orange with purple/pink ionized plasma wrapping around the stainless flaps (use real SpaceX Starship IFT-4/5/6 re-entry footage as visual reference).

## 4. Toy 16C (*Arriving at Earth*) & UI Fixes
- Rename `"TOP OF THE AIR"` → **`"TOP OF ATMOSPHERE"`**.
- Render the atmosphere as a visible **soft gradient ring** around Earth (denser near surface, fading to boundary).
- Make the trajectory's lowest point visibly **dip inside** that gradient ring as the height slider moves.
- Fix the broken SVG captured-orbit path (green boomerang above Earth) so a captured orbit (`300 × 6,200 km`) draws a **real closed ellipse surrounding Earth** with Earth at one focus.
- Fix `NOT ENOUGH PROPELLANT` state so it draws a flyby/escape trajectory instead of a green captured orbit.
- Fix Build 16 transit slider (and audit ALL builds) so no toy controls sit inside a scroll / below `▼ MORE`.
