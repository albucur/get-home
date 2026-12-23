#!/usr/bin/env python3
"""Milestone v2-A: write trailer-v2-script.md from lines.json + timeline_estimate_v2.json."""
import json
S = '/workspace/get-home/trailer-v2/script'
L = json.load(open(f'{S}/lines.json'))
T = json.load(open(f'{S}/timeline_estimate_v2.json'))
lines = {l['id']: l for l in L['lines']}
voice = {c['id']: c for c in T['cues'] if c['type'] == 'voice'}

def tc(x): return f"{int(x // 60)}:{x % 60:04.1f}"
def md(s): return s.replace('|', '/')
md_ = md

VIS = {
 'A1_N1': ('Frame 0 frame0_title_card_v2.png (Mars base + US flag) held, fade to black + bang, then intro/t_pod_pov_v2.jpg', 'NOSTOS BASE · SOL 1', 'layered crash bang; low hab hum'),
 'A1_K1': ('intro/t_kay_meet_v3.jpg (cyan KAY emitter flickers on)', 'KAY · CORE 40%', 'boot chime, soft glitch'),
 'A1_E1': ('intro/t_pod_pov_v2.jpg', 'POD 4 · HEART RATE 140', 'medbeep'),
 'A1_K2': ('intro/t_pods_v2.jpg (sleeping crew + open empty Pod 4; never a 5th pod)', 'EARTH LINK · 22 MIN ROUND TRIP', 'carrier pulse'),
 'A1_E2': ('intro/t_window_avram_v2.jpg (the teen at the hab window)', '', 'cyan glow-line wipe into Act 2'),
 'A2_N1': ('Ken Burns: power/b3_dust_storm.jpg, Skylab parasol, Mars Direct, Model 299', 'ORIGIN · …', 'wind; cyan wipes'),
 'A2_N2': ('Goddard 1926, Apollo 11 Eagle, MRO aerobraking', 'ORIGIN · …', 'wipe'),
 'A2_N3': ('NEW dimmed pod POV / KAY glitch portrait, telemetry flicker; sets up the clue', 'SHIP LOG · CHECKSUM', 'soft static under the line'),
 'A2_E1': ('kay/kt01_neutral_listening.jpg', 'KAY · FLIGHT ENG', ''),
 'A2_K1': ('intro/t_gauge.jpg (88 kPa dial), then kay/kt02_dry_smirk.jpg', 'HAB PRESSURE · 88 kPa', 'tap; beat of silence'),
 'A2_K2': ('NEW frames/tease_stowaway_v2.jpg: foil blown back, large boot print + 2 small prints; slow push-in, hold', 'LIFE SUPPORT LOAD: +1 UNACCOUNTED (amber flash)', '1 muffled thump + subtle alert blip'),
 'A3_N1': ('Live 2x captures: Toy 3B dust storm, Toy 5B dish scan', 'BUILD 3 · POWER, BUILD 5 · COMMS', 'relay, servo, carrier'),
 'A3_N3': ('NEW live capture Build 11 step 4 (#/b11/4) parts picker: 6 drawn part cards; cursor picks 3', 'BUILD 11 · PARTS PICKER', 'tap, relay'),
 'A3_E1': ('Toy 6A A-frame winch, Toy 8 rover pathfinding', 'BUILD 6, BUILD 8', 'gear, servo'),
 'A3_K1': ('Toy 10A engine bench, Toy 11B pump cavitation', 'BUILD 10, BUILD 11', 'roar, bubble'),
 'A3_N4': ('NEW live capture Build 7 step 6 (#/b7/6), BALANCE HOLO (count the atoms, bars); coefficients step to "Balanced."', 'BUILD 7 · COUNT THE ATOMS', 'tap ticks'),
 'A3_N2': ('Toy 13A PID balance lab, Swiss Cheese model', 'BUILD 13, HUMAN FACTORS', 'servo; alarm sting'),
 'A3_N5': ('NEW quick cuts: chemistry bars, materials, human factors, KAY glitch; straight into the crimson bulkhead', 'CHEMISTRY · MATERIALS · HUMAN FACTORS · AI', 'glitch sting on "off the rails"'),
 'A3_K2': ('frames/tease_kay_bulkhead.jpg crimson hold, slow push-in', 'BULKHEAD · SEALED (red)', 'low alarm pulse, glitch'),
 'A4_E1': ('BLUEPRINTS drawer opens (slow, deliberate)', 'MAIN DECK · BLUEPRINTS', 'music drops back; soft chime'),
 'A4_K1': ('Split Live Blueprint: hardware cutaway beside live schematic, slider dragged', 'LIVE BLUEPRINT · SPLIT VIEW', 'slider ticks'),
 'A4_N1': ('2nd split Blueprint, THE CODE (37 laws), ORIGIN STORIES (fullest thumbnail view), Evening Stream card', 'THE CODE · 37 LAWS', 'drawer ticks'),
 'A5_N1': ('launch/b13_test_hop.jpg, launch/b14_ascent_liftoff.jpg', 'LEG 5 · ASCENT', 'ignition builds'),
 'A5_E1': ('launch/b14_ascent_liftoff.jpg two-stage ascent', 'ASCENT · LIFTOFF', 'v2-B: deep realistic rocket ignition + sub-bass roar + crackle'),
 'A5_K1': ('launch/b14_orbit_argo.jpg, launch/b16_docking_argo.jpg', 'RENDEZVOUS · ARGO', 'docking clang, hiss'),
 'A5_N2': ('launch/b16_departure.jpg, Toy 16C aerobraking, ASTRA X re-entry, launch/b16_earth_aero.jpg', 'EARTH ARRIVAL · AEROBRAKING', 'deep-space hum, plasma roar'),
 'A5_E2': ('launch/b16_bluemarble.jpg slow push-in', 'EARTH · ARRIVAL', 'music swells'),
 'A6_N1': ('Blue Marble continues; stat card 16 BUILDS · 5 MISSION LEGS slams in top right', '', '1 heavy telemetry ping'),
 'A6_N2': ('Cyan wipe to frames/finale_mars_to_earth.jpg; cards 20 LIVE BLUEPRINTS, 37 CODE LAWS', '', '2 telemetry pings'),
 'A6_N3': ('Cards 23 ORIGIN STORIES, 32 EVENING STREAMS', '', '2 telemetry pings'),
 'A6_N4': ('frames/end_card_v2.png: same Mars base + US flag, brightened; only the 2 lines at the top fade in one by one', '', 'music cuts to deep synth hit'),
}
EXTRA = {
 'A2_N3': 'Glitch clue DESCENT LOG · -17m OFFSET held 3.3 s (v1: 0.6 s), slow flicker, glitch + static burst',
 'A2_K2': 'Stowaway frame holds about 3 s after the line, quiet corridor; cyan wipe into Act 3',
 'A3_N2': 'HUMAN / LIFE beat 1 (visual, about 3.6 s): candidate panel from Sheet 2 (D intro/t_window_avram_v2.jpg or E hab/pose_win.jpg)',
 'A4_N1': 'HUMAN / LIFE beat 2 (visual, about 3.3 s): hab/pose_win.jpg, the teen resting, a quiet breath (zero Yo)',
 'A5_N2': 'HUMAN / LIFE beat 3 (visual, about 4 s): launch/b16_pods_waking.jpg, the crew waking to Earth (zero Yo)',
 'A6_N3': 'All 5 stat cards hold together briefly; synth hit; cut to end card',
 'A6_N4': 'End card holds, slow fade to end. "GET HOME." removed from picture and voice.',
}
ACTWHAT = {
 1: 'Frame 0 title with US flag, crash bang, pod POV, KAY at 40%, sleeping crew, 200 million km, no rescue ship',
 2: 'Origin Stories montage, new log-anomaly setup, Descent Log -17m held 3.3 s, dry banter, new stowaway question + foil frame',
 3: 'Toys, new parts-picker beat, chemistry atom bars, law line, human beat, multidisciplinary + AI off the rails, crimson bulkhead',
 4: 'Split Live Blueprints, The Code, Origin Stories, Evening Streams, human beat',
 5: 'Test hop, "Go for throttle up", ARGO rendezvous line, aerobraking, re-entry, crew waking, Blue Marble question',
 6: 'Inventory cards start on Blue Marble and finish on the deep-space arc, end card with 2 top lines'}

out = []
w = out.append
tot = L['estimated_total_s']; totc = L['estimated_total_tc']
w('# Get Home · Trailer v2 · Script & Beat Sheet (Milestone v2-A)')
w('')
w('For Gerry\'s review · Wednesday Dec 23, 2026 (ET) · Visual proposals + updated script only. **Nothing re-rendered.**')
w('')
w(f'**Estimated total runtime: {totc} ({tot:.1f} s).** You said it may run a bit longer, so the new beats breathe naturally; about 3:00 to 3:15 is fine. 2560×1440 · 30 fps · under 50 MB (v1 was 33.37 MB, so about 3:15 stays well under) · Frame 0 = title card · −14 LUFS.')
w('')
cnt = {}
for l in L['lines']: cnt[l['speaker']] = cnt.get(l['speaker'], 0) + 1
w(f"**Spoken lines:** {len(L['lines'])} (Narrator {cnt['NARRATOR']} · KAY {cnt['KAY']} · Engineer {cnt['ENGINEER']}). Speech about {L['speech_total_s']:.1f} s. Unchanged lines use their v1 final voice-stem lengths; new or changed lines use v2 draft takes in the same locked voices (timing only).")
w('')
w('**Optional trims if you still want to stay strictly under 3:00:**')
w('')
w('1. **T1 (saves about 4.4 s, lands about 2:59.9):** shorten the Descent Log hold from 3.3 s to 2.2 s and drop human/life beat 2 (hab/pose_win.jpg). Every spoken line stays.')
w('2. **T2 (saves about 4.5 s, lands about 2:59.8):** shorten the new multidisciplinary line to *"Chemistry, material science, human factors, and an AI going off the rails."* (about 5.6 s instead of 8.0 s) and tighten the Act 3 toy gaps by about 2 s.')
w('')
w('## Your 17 v2 notes and where they landed')
w('')
w('| # | Note | v2 treatment |')
w('|---|---|---|')
notes = [
 ('1', 'US flag on the opening frame', 'New frame0_title_card_v2.png: flag on a mast at the base, right of the habs; no flag on the rover. Clean text-free plate saved as frames/mars_base_with_flag_clean.png (2560×1440) for the app.'),
 ('2', 'Closing frame = same base + flag, bright enough', 'end_card_v2.png uses the same plate, brightened about 1.4x.'),
 ('3', 'Delete GET HOME. from the exit; 2 lines at top', 'Only "Mars broke the ship." / "Engineering brings them home." near the top of the sky. The spoken "Get Home." line is dropped too.'),
 ('4', 'Descent Log -17m held much longer + setup line', 'Held 3.3 s (v1: 0.6 s). New Narrator setup: "But the ship logs hold something strange: unexplained gaps and anomalies nobody has accounted for."'),
 ('5', 'Stowaway: foil blown back revealing small print', 'New tease_stowaway_v2.jpg. New KAY line: "And 1 more question. Could there be a stowaway on this base?"'),
 ('6', '"the science" everywhere', 'All such words replaced with "the science" in spoken lines and captions (checked by search: 0 left).'),
 ('7', 'Law line', '"Every toy reveals an underlying engineering law."'),
 ('8', 'Counting-atoms chemistry bar toy', 'Build 7 step 6 (#/b7/6) wrap, then BALANCE HOLO (Sabatier). Still captured; live capture in v2-B.'),
 ('9', 'Multidisciplinary + AI off the rails to lockout', 'New Narrator line, then the crimson bulkhead with KAY: "And when I sound too sure of myself… be very skeptical."'),
 ('10', 'ARGO line', '"Master orbital mechanics to rendezvous and dock. Easy on the thrusters."'),
 ('11', 'Blue Marble line', '"Can you bring everyone home?"'),
 ('12', 'Inventory recap', 'Lost Memories and Interludes deleted. 5 cards: 16 BUILDS · 5 MISSION LEGS, 20 LIVE BLUEPRINTS, 37 CODE LAWS, 23 ORIGIN STORIES, 32 EVENING STREAMS. Card 1 starts on the Blue Marble.'),
 ('13', 'Fuller Origin Stories thumbnails', '#/stories top of list shows Builds 1 to 4 (7 thumbnails), the fullest view this 1-column drawer gives.'),
 ('14', 'Launch line + SFX', '"Go for throttle up." Launch SFX upgraded in v2-B: deep rocket ignition + sub-bass roar + crackle.'),
 ('15', 'Parts & engineering decisions beat', 'Build 11 step 4 (#/b11/4) parts picker (6 drawn cards). New Narrator line on picking parts, trade-offs and decisions.'),
 ('16', 'More human / life beats, zero Yo', '4 zero-Yo candidates on Sheet 2. Script places 3 visual human beats.'),
 ('17', 'Length (may run a bit longer)', f'Runtime allowed to breathe: estimated {totc}.'),
]
for n in notes:
    w('| ' + ' | '.join(md(x) for x in n) + ' |')
w('')
w('## Act timing (estimated)')
w('')
w('| Act | Time | Length | What happens |')
w('|---|---|---|---|')
for a in T['acts']:
    w(f"| {a['act']} · {a['name']} | {a['start_tc']} to {a['end_tc']} | {a['length_s']} s | {ACTWHAT[a['act']]} |")
w('')
w('## Full beat sheet')
w('')
order = [l['id'] for l in L['lines']]
cur_act = None
for lid in order:
    l = lines[lid]; c = voice[lid]
    if l['act'] != cur_act:
        cur_act = l['act']
        a = T['acts'][cur_act-1]
        w('')
        w(f"### Act {cur_act} · {a['name']} ({a['start_tc']} to {a['end_tc']})")
        w('')
        w('| Time | Visual | HUD pill | Speaker | Line (caption) | SFX |')
        w('|---|---|---|---|---|---|')
    vis, hud, sfx = l.get('visual_ref') or '', l.get('hud_pill') or '', l.get('sfx') or ''
    chg = " *(wording changed from v1)*" if l.get('changed_from_v1') else ''
    w(f"| {tc(c['start_s'])} | {md(vis)} | {hud} | {l['speaker']} | {md(l['caption_text'])}{chg} | {sfx} |")
    if lid in EXTRA:
        w(f"| | {EXTRA[lid]} | | | | |")
w('')
w('## Visual beats between lines (estimated)')
w('')
w('| Time | Beat | Detail |')
w('|---|---|---|')
for c in T['cues']:
    if c['type'] in ('title_card','tease','capture','human_beat','stat_card','closer_line','hold') and c.get('note'):
        w(f"| {tc(c['start_s'])} to {tc(c['end_s'])} | {c['type'].replace('_',' ')} | {md_(c['note'])} |")
w('')
w('## Caption rules checked')
w('')
w('- Numbers in captions are digits (for example "And 1 more question", "200 million km", "88 kPa", "16 builds").')
w('- No forbidden subject words remain in any spoken line or caption; "the science" is used instead.')
w('- Name-free speaker chips: KAY · ENGINEER · NARRATOR. Spoiler wall kept: Yo is never named or shown; the stowaway, Descent Log and KAY lockout stay hints.')
w('')
w('- Watch item: the app\'s own BALANCE HOLO pop-up header labels the tool with a word we removed from captions. It is app UI text, not a caption, and the pop-up is small and dim in the full screen. In v2-B we can push in on the bars so the header is outside the shot, or keep the real screen as is. Your call.')
w('')
w('## Questions for you')
w('')
w('1. Opening frame and end card: approve the US flag placement and the brighter end card?')
w('2. Stowaway frame: the foil is blown back at the right and the dust shows boot prints: 1 large print and a 2nd print beside it. Keep it, or make the small prints even smaller?')
w('3. The stowaway line is given to KAY. Prefer the Narrator instead?')
w('4. Human / life beats: pick 2 or 3 from Sheet 2 (D window, E quiet breath, F crew waking, G waking up alone). Note: launch/b15_cabin_pods.jpg was rejected because the child in the seat is Yo.')
w(f'5. Runtime about {totc}: fine as is, or use trim T1 or T2 to get under 3:00?')
open(f'{S}/trailer-v2-script.md', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('wrote md', len(out))
