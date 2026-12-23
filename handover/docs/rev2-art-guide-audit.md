# GET HOME · Art Authoring Guide (File 2) · Alignment Audit

Source: "GET HOME — Art, Origin Stories & Streaming Authoring", 41 pages, Design Draft for Alex, Fri Dec 18, 2026 (ET). Read in full.
Audited against the repo copy at /workspace/get-home/app (main, last commit Dec 17, 10:51 AM ET), art-src/, handover/, docs/MASTER-FILE.md and LAYOUT-SPEC.md.
No art generated, no code edited, nothing pushed. Image sizes below come from PIL, and what each image shows comes from viewing contact sheets plus full-size checks of the key Build 1 images.

---

## 0. Structural differences, up front

| # | Topic | Guide says | What we have | Impact |
|---|---|---|---|---|
| S1 | **Origin Story panel size** | 1132×1132 (1:1), matching LAYOUT-SPEC | All **17 live story panels are 1024×1024** | Same aspect ratio, so the layout scales them with no crop. Keep. Only new story panels would be made at 1132×1132, which would mix two sizes in one library. Recommend making new ones at 1024×1024 to match, or accepting the mix. |
| S2 | **Origin Story panel count** | "Mandatory 3-panel marquee" per build (Part 0 also says "3–4 square panels") | Live stories: **Comet 4**, Tea leaves 3, **Apollo 13 4**, BIOS-3 3, Biosphere 2 3. The guide's own scripts are often 1–2 panels: Comet 3, Molasses 2, Apollo 13 2, Biosphere/BIOS-3 2, and most later stories 1–2. | Structure differs from the live app, but nothing needs regen. Keep the live panel counts. Treat "3-panel" as a target for new stories only. |
| S3 | **Build 1 companion story** | Comet (marquee) + **Boston Molasses Flood** (new companion) | Build 1 live: **Comet + Tea-leaves ISS leak** | Keep Tea leaves. Molasses is already a Build 1 Evening Stream video, so the story would be optional/new, not a replacement. |
| S4 | **Build 2 Apollo 13** | Guide scripts 2 panels | Live Apollo 13 has **4 panels** | Keep 4. |
| S5 | **Evening Stream art size** | 840×1120 (3:4) | Live pose_win.jpg and pose_wall_v3.jpg are **864×1152** (3:4) | Same aspect. Keep. |
| S6 | **Build 2 scene art ratio** | b2_scrubber_chatter 1280×720 (16:9) | Live scrub_working_b.jpg is **1152×864 (4:3)**, shown at 424×318 | Ratio differs, but it fits its slot. Keep. |
| S7 | **Evening Stream portraits** | Guide: pose_win = "Avi at hab viewport… seam patched behind him" | Actual pose_win: Avi seated against a riveted wall panel, eyes closed, relaxed. No viewport, no seam visible. | Description differs; the image is fine. Keep. |
| S8 | **Green** | Green allowed wherever helpful; risk REDUCED/CLOSED green | LAYOUT-SPEC.md still says "no green"; v06 item 1 limits green to Completed | Rule change only, no art effect. Docs need updating later. |
| S9 | **Intro** | Guide has **no Intro art briefs** (Leg 1 starts at Build 1) | Intro has 13 live images | Nothing to compare. Intro art stands. |
| S10 | **Numbering** | Builds 1–15 (Build 8 = Rover Brain) | Master File rev 3 outline uses 14 builds (old 8 = Cold Storage) | Map old n → new n+1 from Build 8 on when matching swatches to builds. |
| S11 | **M11 picker art** | "Clean, consistent 2× **drawn illustrations** of every selectable part and tool" | Intro tiles are 6 painterly photo-style tiles, 1024×1024 | Style question only. Keep tiles; decide whether new picker art is drawn or painterly. |
| S12 | **KAY patches** | Guide only says Teen KAY = cyan hologram; no mention of the flag or chest patch | v06 patch 16: swap the crescent chest patch for the Nostos patch on 6 kt poses + kay_neutral, and add the US flag on her arm where visible (t_kay_meet_v3). t_kay_meet_v3 currently shows chevron patches on chest and sleeve. | Pending edit already planned. The guide neither confirms nor contradicts it. |
| S13 | **Naming keys** | Guide uses new asset keys (b1_seam_alarm, rm_workbench…) | Live files use descriptive names (seam_leak_b.jpg…) | Naming only. Map keys to files; no rename needed. |
| S14 | **Digging panel** | New ui_digging_panel 1280×720 (conditional) | Not made | New art, later milestone. |
| S15 | **Store copy** | — | The persistent store path given (/cursor/stores/store-49ca7d78-…/) does not exist on the box now, and the earlier digest is only in /workspace/get-home/authoring-inbox/. The repo's art-src/store-art/ holds 1 file. | Saved this audit to the workspace and to the requested store path; see the note at the end. |

**Overall:** the guide is broadly aligned with what we built. Palette, lighting, painterly style, patch rules, face locks and slot sizes all match our standing rules. The real structural differences are S1–S4 (story panel size and count, and the Build 1 companion story). None of them forces a regen.

---

## 1. Inventory of art already generated (real sizes)

**Live game art: assets/art/ = 54 files** (identical to pubcheck/assets/art).

| Group | Files (pixels) |
|---|---|
| Intro (13) | t_pod_pov_v2 1280×720 · t_pods_v2 1280×720 · pose_panel 864×1152 · t_kay_meet_v3 1280×720 · t_gauge 1280×720 · t_window_avram_v2 1280×720 · t_seam_v2 1280×720 · tiles: tile_sealant, tile_plate, tile_clamps, tile_kevlar, tile_cartridge, tile_tool (each 1024×1024) |
| Title / patch (2) | title/bg_night.jpg 1280×720 · title/patch.png 1024×1024 RGBA |
| KAY (9) | kt01_neutral_listening, kt02_dry_smirk, kt04_grudging_approval, kt05_alarmed, kt06_glitch_confused, kt11_thinking (each 864×1152) · small kay_neutral, kay_smirk, kay_glitch (each 224×280) |
| Hab / Build 1 & 2 scenes (13) | seam_leak_b 1280×720 · seam_good_b 1280×720 · seam_bad_b 1280×720 (spare) · t_tape_v2 1280×720 (spare) · hab_bench 1280×720 · art_hab_deck 1280×960 · pose_gauge_v2 864×1152 · pose_win 864×1152 · pose_wall_v3 864×1152 · scrub_working_b 1152×864 · scrub_open_b 1152×864 · scrub_saturated_b 1152×864 (spare) · garden_2 864×1152 |
| Origin Stories (17) | comet p1_flight, p2_hab_ballpark, p3_tank, p4_crack · tea-leaves p1_station, p2_leaves, p3_hab_tea · apollo13 p1_lifeboat, p2_round_square, p3_mailbox, p4_hab_manual · bios3 p1_tanks, p2_sealed, p3_hab_lamps · biosphere2 p1_desert, p2_rainforest, p3_hab_sink. **All 1024×1024.** |

**Kept source / spare art in the repo: art-src/ (about 250 files incl. duplicates across folders), including later-build concept swatches:**
- swatches-r4 (16): dish, dish_mount (+v1, v2), garden_1, garden_3, hab_deck, hab_pods (+v1), ice_melt, ice_miner, plant_cutaway (+v1), plant_ext, rover (+v1). Mostly 864×1152 or 1280×720.
- swatches-r5 (20): asc_sheet (+v1), asc_stages, cargo_sheet, chamber, dust_storm (+v1), lander_found, lander_rebuild (+v1), launch_dawn, mission_control, resupply_landing (+v1), static_fire, tanks (+v1), turbopump (+v1), vista_night.
- swatches-r6 (13): dock1–dock4 variants (1152×864), erv_sheet 1280×720, hero 1152×864.
- swatches-r7 (35): dock_leo, dock_leo_v2, earth_approach, night_brownout ×4, night_lit ×4 (1280×720); pose_gauge/panel/wall/win alternates (864×1152); scrub_* and seam_* first versions; plus the live versions.
- kay-teen (11): master, sheet, and spare expressions kt03, kt07–kt10 (864×1152). archive/kay-adult (10): adult KAY, now the Ada candidate pool.
- story-panels (19): mockups and contact sheets (2360×1640 etc.), not panel art.
- emblems / emblems-svg (42): Nostos patch rounds and vector masters. title (5): title options A/B/C at 1920×1080.
- Teaser: handover/teaser frames (v2, v3/v4, cut-v4; 13 frames each at 1280×720, with duplicates) and art-src/teaser-frames (14).
- Screens/diagrams: diag (21) and diagrams-poc (6), all 1180×820 screenshots or diagram proofs. bolt-ins-page (10).
- Character refs: AUTHORING/character-kit (15) = art-src/refs-character-kit (15), duplicates.

Repo total: **316 unique image files** outside shots/ (by MD5). Test screenshots (shots/, 271 files) are excluded.

---

## 2. Build-by-build keep / edit / regen map

Legend: **Keep** = use as is · **Edit** = small alteration · **Candidate** = existing spare/swatch that may fit after review · **New** = nothing exists yet.

| Section | Guide asks for | On disk | Verdict |
|---|---|---|---|
| Title / Main Deck | No brief | bg_night 1280×720, patch 1024×1024, art_hab_deck 1280×960 | Keep |
| Intro | No brief | 13 intro images | Keep. Pods art shows 1 open + 2 closed pods, with no labels. |
| KAY poses | Teen KAY cyan hologram | 6 kt poses + 3 small | Keep, plus the planned v06 patch-16 edit (Nostos chest patch; flag on arm where visible) |
| **Build 1** | b1_seam_alarm 1280×720; b1_airlock_relay 1280×720 (new); b1_evening_stream = pose_win | See section 3 | Keep all existing. b1_airlock_relay is the only new Build 1 image. |
| Build 1 Origin Story | Comet 3 panels + Molasses 2 panels | Comet 4 + Tea leaves 3 (1024²) | Keep all 7. Molasses only if Gerry wants the extra companion. |
| Road Mapping | rm_workbench 1280×720 (workbench, inventory, KAY) | hab_bench.jpg 1280×720 (workbench, no people) | Candidate: reuse hab_bench as is, or as the base. New only if Avi + KAY must appear. |
| Yohan's Interlude | yi_yohan_reveal 1280×720; yi_sideways_plug 1066×800; Poka-yoke story 1 panel | No Yohan art anywhere | New (2 scenes + 1 story panel) |
| Build 2 | b2_scrubber_chatter 1280×720; b2_evening_stream = pose_wall_v3 | scrub_working_b 1152×864 (4:3), scrub_open_b, garden_2, pose_wall_v3 864×1152; spares scrub_saturated_b, garden_1, garden_3 | Keep all. Ratio difference is harmless. Note the live trade tag says "ALGAE TANK" while Rev 2 makes the garden the living loop; the image is a lit grow rack, so keep, and change only the tag text if wanted. |
| Build 2 Origin Stories | Apollo 13 (2) + Biosphere 2/BIOS-3 (2) | Apollo 13 (4), BIOS-3 (3), Biosphere 2 (3) | Keep all 10 |
| Build 3 | dust storm; power bench 1066×600; evening | swatches-r5/dust_storm.jpg 1280×720 (+v1) | Candidate: dust_storm. Power bench and evening: new. |
| Build 4 | frost hull; evening foil-wrapped hab | night_brownout / night_lit families (1280×720) | Candidate for evening/night exterior; frost hull probably new |
| Medical Interlude | med_yohan_fever; med_sample_bag_clue; John Snow 3 panels (optional) | None | New |
| Build 5 | dish exterior; comms bay 1066×600; evening | swatches-r4 dish, dish_mount (+2 variants), 864×1152 | Candidate: dish images (portrait, so check slot fit). Others new. |
| Hermes Manifest | r_manifest_table 1280×960 | cargo_sheet 1280×720 | Candidate only; likely new |
| Build 6 | ice rig eye candy; A-frame winch 1066×600; evening electrolysis | ice_melt, ice_miner 864×1152 | Candidate; check content |
| Build 7 | Sabatier ridge; evening | plant_ext, plant_cutaway 1280×720 | Candidate for plant/factory exterior |
| Build 8 Rover Brain | Ada console; Hermes drop run + TSP overlay | rover, rover_v1 864×1152; adult KAY archive (10) as Ada base | Candidate: rover. Ada design new or adapted from adult KAY. |
| Build 9 Cold Storage | cryo tanks; storm alert; evening tank dome | tanks, tanks_v1 864×1152 | Candidate |
| Build 10 Light the Fire | static fire; truss stand 1066×600; evening | static_fire, chamber 864×1152 | Candidate (portrait) |
| Build 11 Feed the Beast | hydraulic lift; blackout console; evening | turbopump (+v1) 1280×720 | Candidate |
| Build 12 Every Gram Counts | manga hoodie; resupply landing; black-box crates 1066×600; evening | resupply_landing (+v1), lander_found, lander_rebuild (+v1), cargo_sheet | Candidates for landing/black-box. Hoodie scene new. |
| Build 13 Keep It Upright | test hop; scheduler prompt; evening broomstick | none obvious | New |
| Build 14 Climb to Orbit | orbit map; evening horizon + Argo | asc_stages, asc_sheet 1280×720 | Candidate, weak |
| Build 15 + LEO | launch morning; liftoff; LEO arrival | launch_dawn 1280×720; earth_approach, dock_leo, dock_leo_v2 1280×720; dock1–4 (1152×864) | Candidates. Master File open item: Gemini 8 tumble frame needs another pass. |

Rule applied throughout: keep existing art even where the guide describes it differently; prefer a small edit over a regen.

---

## 3. Build 1 and Build 1 Origin Story, panel by panel

Checked against chapters/hab/builds.js, assets/js/kit/screens-b.js and data/stories.js.

### Build 1 scene art
| Stage (live) | File | Pixels | What it shows | Verdict |
|---|---|---|---|---|
| crisis "Two problems" + why "Why it split along its length" | hab/seam_leak_b.jpg | 1280×720 | Curved hab wall, long frost-rimmed split running along the wall with mist, tape strips, pressure gauge, red warning lamp, a work glove and tape stuck to the wall, airlock door at right | **Keep as-is.** Matches b1_seam_alarm in subject, size and lighting. Guide adds Avi at the gauge; not needed. |
| fermi "Ballpark: the hatch" | hab/pose_gauge_v2.jpg | 864×1152 | Avi in blue beanie and black hoodie, reading a handheld gauge, red lamp behind | **Keep as-is** |
| design "Seal the seam: pick a design" | hab/hab_bench.jpg | 1280×720 | Workbench with pegboard tools, vice, soldering station, multimeter, oscilloscope, bright interior | **Keep as-is** |
| Pick a design (#/tradeoff) | hab/art_hab_deck.jpg | 1280×960 | Hab deck with round table, ladder, round window to the rust horizon | **Keep as-is** |
| review "Design review, then the laws" | hab/seam_good_b.jpg | 1280×720 | Same wall with the seam patched by a smooth sealed strip, lamp off/blue | **Keep as-is** |
| watch Evening Stream | hab/pose_win.jpg | 864×1152 | Avi seated, eyes closed, relaxed, against a riveted panel, soft blue light | **Keep as-is.** Guide's description (viewport, patched seam) differs, but the image suits the beat. |
| (spare) | hab/seam_bad_b.jpg | 1280×720 | Seam with a rough grey patch | Keep as spare |
| (spare) | hab/t_tape_v2.jpg | 1280×720 | Avi taping the seam | Keep as spare |
| Airlock relay stage | none (art:null) | — | Guide's **b1_airlock_relay** (open panel, charred board, relay, small bootprint) | **New**, only if the relay beat gets art. Not a regen. |

### Build 1 Origin Story: The Comet (4 panels, live marquee)
| Panel | File | Pixels | What it shows | Verdict |
|---|---|---|---|---|
| 1 | story/comet/p1_flight.jpg | 1024×1024 | Silver Comet airliner flying over sea and an island | **Keep as-is** |
| 2 | story/comet/p2_hab_ballpark.jpg | 1024×1024 | Avi and cyan KAY at a hab table with a glowing cycle hologram (the cycles ballpark) | **Keep as-is** |
| 3 | story/comet/p3_tank.jpg | 1024×1024 | Fuselage submerged in the test water tank, scaffolding | **Keep as-is** |
| 4 | story/comet/p4_crack.jpg | 1024×1024 | Riveted skin, crack running from a rivet hole to the **rounded** corner of a cut-out | **Keep as-is.** Shows the crack at a rivet hole; fine for the story. |

### Build 1 second story: Tea leaves (3 panels, live)
| Panel | File | Pixels | What it shows | Verdict |
|---|---|---|---|---|
| 1 | story/tea-leaves/p1_station.jpg | 1024×1024 | ISS over Earth | **Keep as-is** |
| 2 | story/tea-leaves/p2_leaves.jpg | 1024×1024 | Tea leaves drifting in the station air toward the leak | **Keep as-is** |
| 3 | story/tea-leaves/p3_hab_tea.jpg | 1024×1024 | Avi with tea, KAY hologram, small orange thought bubble | **Keep as-is.** Guide proposes Molasses as companion instead; keep Tea leaves regardless. |

**Build 1 result: 0 panels need regen. 0 need edits.** One new image only if the airlock relay beat gets art (b1_airlock_relay). The pending KAY patch edit (v06 patch 16) is separate and already planned as an edit.

---

## 4. Guide appendices, briefly
- Appendix A: verified Evening Stream URL index. Build 6 (2 videos) and LEO aerobraking are marked [TO VERIFY ON YOUTUBE].
- Appendix B: design-only briefs; "Streaming for Tonight" = Evening Stream; Bayes story/video omitted from Build 9; reuse live assets (pose_win, pose_wall_v3, 5 live stories).
- Appendix C open questions: keep the name "Evening Stream" (recommended); 1 marquee + 1 optional companion per build (recommended); verify Build 6 and LEO links; lock Yohan's hoodie + youth EVA suit (recommended); keep Resupply story-free (recommended).
- Guide text issues: "module" appears only as hardware ("MOXIE module", "avionics modules"); no lesson/lecture in art text checked beyond that.
