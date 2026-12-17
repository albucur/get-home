# Dialogue and writing rules

## The governing rule
Teaching is the unspoken objective. It must be super-engaging, true to the world, slick and light on coding. Nothing cartoonish. Anything that can't be done well gets cut or becomes a video.

## Lines
- Punchy but plainly readable. No cryptic or overly cute banter.
- Text is cheap: tell the stories fully, but don't make screens dense. Storyboard panels and their dialogue fit on one iPad landscape screen.
- Never open a spoken line with a name (it causes a hesitation in the voice). No words in all caps (voices misread them; "MARS" came out French).
- Tone: wry, tense, warm. Funny in the gaps, never grim. Danger is felt through gauges and budgets. The Martian is the acknowledged influence, nodded to without naming.
- Player-facing word is **Leg**, never "Chapter" (Leg 1 · The Hab). Say "build", not any of the banned course words (list: banned regex in tests/m1.test.mjs). This applies to docs too.
- Names: the hero is **Avi** in dialogue and as the default player name ("Avi (Avram)" once, in Characters). Yohan is "Yo" in Avi's lines where natural, from Leg 2.
- Write the player name as `{P}` in data; `GH.NAME` supplies it.
- Pepper in Avi–KAY banter. KAY is Socratic: she asks questions and lets Avi work it out.

## Teaching methods to weave in
- Fermi ballparks (guess first, then check).
- The Socratic brainstorm (Master File section 9).
- Orbital mechanics woven through the later builds.
- Math tops out at logs. Harder math is shown visually or handed over as a value; flag heavy math.

## Facts and videos
- Never invent facts, sources or videos. Only verified real YouTube URLs.
- Fixed lines: "In about twenty minutes the air in here is as thin as Everest base camp." / "The wall split along its length, not around it. Tell me why."
- Cabin 88 kPa. Comet 3,057 cycles; Biosphere 2 8,370 m², O₂ fell to 14.5%; BIOS-3 1972–73.

## Spoken versions
The voice script cleans text for speech (all-caps lowered, "kPa" read as "kilopascals"). Spoken-only rewording goes in the SAY table in tools/voice/make_voices.mjs. Check every new clip by ear.

## Gerry dictates
Expect mis-transcriptions: "Danny" = Then, "Abraham/Abram" = Avram/Avi, "Honda" = On the, "crimes" = primes, "Whaley" = Watney, "cash" = cache. Treat his brainstorm riffs as direction, not literal specs.

## Dad's sayings (Master File revision 3)
- Dad is out cold in his pod, so his sayings come back as Avi's memories, in Dad's voice (Kokoro am_santa 0.88), at fitting moments, and each is kept as a card. The first: "Work the problem" when the seam alarm goes off in build 1.
- The pool is [dad-sayings-v1.docx](dad-sayings-v1.docx). Ignore its format and explanations; write every line fresh, punchy and readable, in normal case. Pilot sayings from Gerry will join the pool later.
- Keep memories distinct from the scheduler's recorded Dad lines (the misattributed quotes, plant 9).
