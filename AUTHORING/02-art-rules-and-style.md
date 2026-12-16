# Art rules and style

## Hard rules
- Generate each image **once**, at exactly the size it will be displayed (LAYOUT-SPEC.md, last column; render size = CSS size × 2).
- NEVER crop generated art. NEVER generate multi-panel sheets to crop.
- Be token-conscious. Don't polish art that is already good enough; only targeted, low-cost fixes Gerry flags, preferring edits to existing images over regeneration.
- Show art samples to Gerry for his pick before anything goes into the game.
- Every generated art file is kept in two places: the bot's persistent store and GitHub.

## Look
- Dark mode on iPad: navy to near-black, about 60% of every screen. Mars as desaturated rust, about 30%. Bright orange only for primary actions and key highlights, about 10%.
- **Interiors:** moody but bright enough that a human eye actually sees the prompted detail. Moody, not dark.
- **Night exteriors:** Hollywood day-for-night (cool blue fill, terrain and structures readable), never realistically pitch-dark.
- Style for scenes: painterly, cinematic, grounded; nothing cartoonish.
- Mission patch (Nostos): a chevron over the Mars limb, Earth above, **no lettering**.
- No logos, readable fake text or burned-in captions.

## Screens
- iPad landscape, about 2360×1640 (about 1180×820 CSS px), no 4K. The page fills the full width.
- The page never scrolls. Story panels and their dialogue fit on one landscape screen; panel art is sized only to the display area (about half the landscape width, minus menus and buttons).

## Characters
- **Avi (Avram):** always pass BOTH references, character-kit/avram/canonical/avram-arena-drums.png and avram-bunk-stretch.png. Teen-appropriate always.
- **Yohan:** face lock character-kit/yohan/canonical/yohan-ski-fav.png. NEVER draw him in the ski jacket or goggles; dress him for the scene.
- **KAY:** teen cyan hologram, about 15 (the adult KAY is archived). Cyan is KAY's colour alone.
- Full kit rules: [03-character-kit.md](03-character-kit.md).

## Where art lives
- In the game: assets/art/ (title, intro, kay, hab, story).
- All generated art, used and unused, with where each goes: art-src/ and art-src/ART-MAP.md (added in a later commit if not present yet).
