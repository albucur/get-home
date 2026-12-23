#!/usr/bin/env python3
"""Milestone v2-A: build v2 lines.json + estimated timeline (no voices recorded yet beyond draft timing takes)."""
import json

V1 = json.load(open('/workspace/get-home/trailer-v1/script/lines.json'))
v1 = {l['id']: l for l in V1['lines']}
draft = json.load(open('/workspace/get-home/trailer-v2/audio/vo_draft/draft_durations.json'))

def keep(lid, **over):
    l = dict(v1[lid]); l.update(over); l['dur_source'] = 'v1 final voice stem'
    return l

def new(lid, speaker, act, caption, tts, visual, hud='', sfx='', draft_key=None, changed_from=None):
    d = draft[draft_key or lid]
    l = dict(id=lid, speaker=speaker, act=act, caption_text=caption, tts_text=tts, visual_ref=visual,
             hud_pill=hud, sfx=sfx, dur_s=d, dur_source='v2 draft TTS take (timing only)')
    if changed_from: l['changed_from_v1'] = changed_from
    return l

# ---------- script ----------
lines = [
 keep('A1_N1', visual_ref='frames/frame0_title_card_v2.png (Frame 0: night Mars base + US flag + GET HOME · NOSTOS lockup, held ~1.5 s) → layered bang over black → intro/t_pod_pov_v2.jpg'),
 keep('A1_K1'), keep('A1_E1'), keep('A1_K2'), keep('A1_E2'),
 keep('A2_N1'), keep('A2_N2'),
 new('A2_N3', 'NARRATOR', 2, "But the ship logs hold something strange: unexplained gaps and anomalies nobody has accounted for.",
     "But the ship logs hold something strange: unexplained gaps and anomalies nobody has accounted for.",
     "kay/kt06_glitch_confused.jpg or intro/t_pod_pov_v2.jpg dimmed; HUD telemetry flickers; sets up the Descent Log clue",
     'SHIP LOG · CHECKSUM', 'soft static under the line'),
 keep('A2_E1'), keep('A2_K1'),
 new('A2_K2', 'KAY', 2, 'And 1 more question. Could there be a stowaway on this base?',
     'And one more question. Could there be a stowaway on this base?',
     'frames/tease_stowaway_v2.jpg: thermal foil blown back, revealing a large boot print + 2 small prints; slow push-in; nothing names or shows who',
     'LIFE SUPPORT LOAD: +1 UNACCOUNTED (amber flash)', '1 muffled thump behind the hatch + subtle alert blip'),
 keep('A3_N1', caption_text="Here, you don't just read the science. You run it.", tts_text="Here, you don't just read the science. You run it.",
      changed_from_v1="Here, you don't just read the physics. You run it.", dur_s=draft['A3_N1'], dur_source='v2 draft TTS take (timing only)'),
 new('A3_N3', 'NARRATOR', 3, 'In every build, you pick real parts, weigh the trade-offs, and make the engineering call.',
     'In every build, you pick real parts, weigh the trade-offs, and make the engineering call.',
     'NEW live capture: Build 11 step 4 (#/b11/4) M11 PART & TOOL PICKER · FIX THE FEED · PICK 3 PARTS (6 drawn hardware cards); cursor picks Pascal jack seals, wide suction pipe, slow-entry inducer',
     'BUILD 11 · PARTS PICKER', 'tap, relay'),
 keep('A3_E1'), keep('A3_K1'),
 new('A3_N4', 'NARRATOR', 3, 'You count the atoms and balance the chemistry, bar by bar.',
     'You count the atoms and balance the chemistry, bar by bar.',
     'NEW live capture: Build 7 step 6 (#/b7/6) wrap → BALANCE HOLO pop-up (KAY // MATH TOOL: balancing: count the atoms), Sabatier CO₂ + H₂ → CH₄ + H₂O; cursor steps coefficients until the bars match and "Balanced." shows',
     'BUILD 7 · COUNT THE ATOMS', 'tap ticks as coefficients step'),
 keep('A3_N2', caption_text='Every build is a hands-on toy. Every toy reveals an underlying engineering law.',
      tts_text='Every build is a hands-on toy. Every toy reveals an underlying engineering law.',
      changed_from_v1='Every build is a hands-on toy. Every toy earns a law.', dur_s=draft['A3_N2'], dur_source='v2 draft TTS take (timing only)'),
 new('A3_N5', 'NARRATOR', 3, 'To get home, you bring chemistry, material science, and human factors to bear, and face an AI that goes off the rails.',
     'To get home, you bring chemistry, material science, and human factors to bear, and face an AI that goes off the rails.',
     'Quick cuts: chemistry bars (bal_sab) → ascent/b9_cryo_yard.jpg or material Blueprint → fuel/hf_opening.jpg (human factors) → KAY glitch (kay/kt06_glitch_confused.jpg) → leads straight into the crimson bulkhead',
     'CHEMISTRY · MATERIALS · HUMAN FACTORS · AI', 'glitch sting on "off the rails"'),
 keep('A3_K2', caption_text='And when I sound too sure of myself… be very skeptical.',
      tts_text='And when I sound too sure of myself... be very skeptical.',
      changed_from_v1='And when I sound sure of myself… check me anyway.', dur_s=draft['A3_K2'], dur_source='v2 draft TTS take (timing only)',
      visual_ref='frames/tease_kay_bulkhead.jpg, crimson hold (Trust the AI? tease), slow push-in'),
 keep('A4_E1', caption_text='What if the science is too hard?', tts_text='What if the science is too hard?',
      changed_from_v1='What if the math is too hard?', dur_s=draft['A4_E1'], dur_source='v2 draft TTS take (timing only)'),
 keep('A4_K1', caption_text="Then don't memorize it. Drag the hardware and watch the science move.",
      tts_text="Then don't memorize it. Drag the hardware and watch the science move.",
      changed_from_v1="Then don't memorize it. Drag the hardware and watch the physics move.", dur_s=draft['A4_K1'], dur_source='v2 draft TTS take (timing only)'),
 keep('A4_N1', visual_ref='Second split Blueprint → THE CODE drawer (37 laws) → ORIGIN STORIES drawer scrolled to its fullest thumbnail view (Build 1 to 4 cards) → Evening Stream card on a wrap screen'),
 keep('A5_N1'),
 keep('A5_E1', caption_text='Go for throttle up.', tts_text='Go for throttle up.', changed_from_v1="Engines up. Let's go.",
      dur_s=draft['A5_E1'], dur_source='v2 draft TTS take (timing only)',
      sfx='v2-B: upgraded launch SFX — deep realistic rocket ignition + sub-bass roar + crackle'),
 keep('A5_K1', caption_text='Master orbital mechanics to rendezvous and dock. Easy on the thrusters.',
      tts_text='Master orbital mechanics to rendezvous and dock. Easy on the thrusters.',
      changed_from_v1='Match orbit. Easy on the thrusters.', dur_s=draft['A5_K1'], dur_source='v2 draft TTS take (timing only)'),
 keep('A5_N2'),
 keep('A5_E2', caption_text='Can you bring everyone home?', tts_text='Can you bring everyone home?', changed_from_v1='Home.',
      dur_s=1.7, dur_source='v2 draft TTS take (timing only; padded from 0.96 s trimmed, raw 1.87 s)',
      visual_ref='launch/b16_bluemarble.jpg (slow push-in); first inventory cards begin here'),
 keep('A6_N1', caption_text='16 builds across 5 mission legs.', tts_text='Sixteen builds across five mission legs.',
      changed_from_v1='16 builds across 5 legs, plus 4 interludes.', dur_s=draft['A6_N1'], dur_source='v2 draft TTS take (timing only)',
      visual_ref='launch/b16_bluemarble.jpg continues; stat card 16 BUILDS · 5 MISSION LEGS slams in top right', sfx='1 heavy telemetry ping'),
 keep('A6_N2', visual_ref='cyan wipe to frames/finale_mars_to_earth.jpg; stat cards 20 LIVE BLUEPRINTS, 37 CODE LAWS', sfx='2 telemetry pings'),
 keep('A6_N3', caption_text='23 origin stories. 32 evening streams, every one earned.',
      tts_text='Twenty-three origin stories. Thirty-two evening streams, every one earned.',
      changed_from_v1='23 origin stories. 102 lost memories, including 32 evening streams, every one earned.',
      dur_s=draft['A6_N3'], dur_source='v2 draft TTS take (timing only)',
      visual_ref='stat cards 23 ORIGIN STORIES, 32 EVENING STREAMS', sfx='2 telemetry pings'),
 keep('A6_N4', visual_ref='end card frames/end_card_v2.png: same Mars base + US flag as Frame 0, brightened; ONLY the 2 lines near the top of the sky, fading in one by one; no GET HOME.',
      sfx='music cuts to a deep resonant synth hit'),
]
# A6_N5 "Get Home." removed (note 3: delete GET HOME. from the exit)
for l in lines:
    l.pop('approx_start_s', None)

# ---------- estimated timeline ----------
GAP = 0.30
tl = []   # events
t = 0.0
def ev(kind, start, end, **kw):
    tl.append(dict(type=kind, start_s=round(start, 2), end_s=(round(end, 2) if end is not None else None), **kw))

def say(lid, start):
    l = next(x for x in lines if x['id'] == lid)
    l['approx_start_s'] = round(start, 2)
    tl.append(dict(type='voice', id=lid, speaker=l['speaker'], act=l['act'], start_s=round(start, 2),
                   end_s=round(start + l['dur_s'], 2), dur_s=l['dur_s'], caption=l['caption_text']))
    return start + l['dur_s']

# Act 1 (same as v1)
ev('title_card', 0, 5.0, frame='frames/frame0_title_card_v2.png', note='Frame 0 = title card with US flag; hold 0.0-4.3 s, fade 4.3-5.0 s')
ev('sfx', 5.0, 5.6, sfx='layered crash bang')
e = say('A1_N1', 5.30); e = say('A1_K1', e + 0.35); e = say('A1_E1', e + 0.30); e = say('A1_K2', e + 0.29); e = say('A1_E2', e + 0.30)
a1_end = e + 0.70 + 0.50
ev('wipe', e + 0.70, e + 1.30, into='Act 2')
# Act 2
s = a1_end + 0.90
e = say('A2_N1', s); e = say('A2_N2', e + 0.40)
e = say('A2_N3', e + 0.40)
g0 = e + 0.25
ev('tease', g0, g0 + 3.3, tease='crash_telemetry_glitch', hud='DESCENT LOG · -17m OFFSET', note='held 3.3 s (v1: 0.6 s), slow flicker, glitch + static burst')
e = say('A2_E1', g0 + 3.3 + 0.55)
e = say('A2_K1', e + 0.30)
k2 = e + 0.45
ev('tease', k2 - 0.1, k2 + draft['A2_K2'] + 3.0, tease='stowaway', frame='frames/tease_stowaway_v2.jpg', hud='LIFE SUPPORT LOAD: +1 UNACCOUNTED')
e = say('A2_K2', k2)
e = e + 3.0
a2_end = e + 0.5
ev('wipe', e - 0.1, e + 0.5, into='Act 3')
# Act 3
s = a2_end
e = say('A3_N1', s + 1.0)
ev('shots', s, e + 3.6, clips=['toy_3b_storm', 'toy_5b_dish'])
e = say('A3_N3', e + 1.2)           # parts picker beat
ev('capture', e - draft['A3_N3'] - 1.0, e + 3.6, clip='parts_b11_4 (NEW, v2-B)', route='#/b11/4')
p_end = e + 3.6
e = say('A3_E1', p_end + 0.6)
e = say('A3_K1', e + 0.30)
ev('shots', p_end, e + 3.4, clips=['toy_6a_winch', 'toy_8_rover', 'toy_10a_engine', 'toy_11b_pump'])
t_end = e + 3.4
e = say('A3_N4', t_end + 0.4)           # chemistry bars
ev('capture', t_end, e + 3.4, clip='balance_b7_6 (NEW, v2-B)', route='#/b7/6 → BALANCE HOLO')
c_end = e + 3.4
e = say('A3_N2', c_end + 0.5)
ev('shots', c_end, e + 1.4, clips=['toy_13a_pid', 'toy_hf_swiss'])
s_end = e + 1.4
ev('human_beat', s_end, s_end + 3.6, note='HUMAN / LIFE beat 1 (visual, no line): candidate panel, see proposals sheet 2', candidates=['intro/t_window_avram_v2.jpg', 'hab/pose_win.jpg'])
e = say('A3_N5', s_end + 3.8)           # multidisciplinary + AI off the rails
b0 = e + 0.35
ev('tease', b0, b0 + 5.0, tease='trust_the_ai_bulkhead', frame='frames/tease_kay_bulkhead.jpg', hud='BULKHEAD · SEALED (red)')
e = say('A3_K2', b0 + 0.9)
a3_end = b0 + 5.0
# Act 4
s = a3_end + 0.3
e = say('A4_E1', s + 1.1)
e = say('A4_K1', e + 0.5)
e = say('A4_N1', e + 0.6)
ev('human_beat', e + 0.3, e + 3.6, note='HUMAN / LIFE beat 2 (visual): hab/pose_win.jpg — the teen resting, eyes closed, a quiet breath (zero Yo). launch/b15_cabin_pods.jpg rejected: it shows Yo.')
a4_end = e + 3.6 + 0.6
ev('wipe', a4_end - 0.6, a4_end, into='Act 5')
# Act 5
s = a4_end
e = say('A5_N1', s + 1.6)
e = say('A5_E1', e + 0.6)
e = say('A5_K1', e + 4.2)   # room for the upgraded ignition + roar
e = say('A5_N2', e + 4.2)
ev('human_beat', e + 0.3, e + 4.3, note='HUMAN / LIFE beat 3 (visual): launch/b16_pods_waking.jpg — crew waking to Earth in the window (zero Yo)')
bm = e + 4.3
e = say('A5_E2', bm + 0.8)          # Can you bring everyone home?
ev('shot', bm, fin_placeholder := 0, src='launch/b16_bluemarble.jpg')
# Act 6 inventory starts on Blue Marble
c1 = e + 0.5
e = say('A6_N1', c1)
ev('stat_card', c1 + 0.2, None, card='16 BUILDS · 5 MISSION LEGS', backdrop='launch/b16_bluemarble.jpg')
fin = e + 0.5
for x in tl:
    if x['type'] == 'shot' and x.get('src') == 'launch/b16_bluemarble.jpg': x['end_s'] = round(fin, 2)
ev('wipe', fin - 0.2, fin + 0.2, into='finale deep-space arc')
e = say('A6_N2', fin + 0.4)
ev('stat_card', fin + 0.6, None, card='20 LIVE BLUEPRINTS', backdrop='frames/finale_mars_to_earth.jpg')
ev('stat_card', fin + 2.4, None, card='37 CODE LAWS', backdrop='frames/finale_mars_to_earth.jpg')
e = say('A6_N3', e + 0.4)
ev('stat_card', e - draft['A6_N3'] + 0.3, None, card='23 ORIGIN STORIES', backdrop='frames/finale_mars_to_earth.jpg')
ev('stat_card', e - draft['A6_N3'] + 2.6, None, card='32 EVENING STREAMS', backdrop='frames/finale_mars_to_earth.jpg')
end0 = e + 0.7
ev('sfx', end0, end0 + 0.3, sfx='music cuts to a deep resonant synth hit', visual='frames/end_card_v2.png')
e = say('A6_N4', end0 + 0.8)
ev('closer_line', end0 + 0.8, None, line=1, text='Mars broke the ship.')
ev('closer_line', end0 + 2.4, None, line=2, text='Engineering brings them home.')
total = e + 7.0
for x in tl:
    if x.get('end_s') is None: x['end_s'] = round(end0 if x['type'] == 'stat_card' else total, 2)
ev('hold', e, total, visual='end card holds, slow fade to end')

def tc(x):
    return f"{int(x // 60)}:{x % 60:04.1f}"
for x in tl:
    x['start_tc'] = tc(x['start_s']); x['end_tc'] = tc(x['end_s'])
tl.sort(key=lambda c: (c['start_s'], 0 if c['type'] == 'voice' else 1))

acts = []
bounds = [(1, 'The Hook', 0, a1_end), (2, 'True History + Mystery Teases (Descent Log held, stowaway question)', a1_end, a2_end),
          (3, 'Live Toys + Parts Decisions + Chemistry + Human Beat + AI Off the Rails', a2_end, a3_end),
          (4, 'Slowdown: "What if the science is too hard?"', a3_end, a4_end), (5, 'Escalation: Leg 5 to Earth', a4_end, bm),
          (6, 'Blue Marble Question, Inventory Count & End Card', bm, total)]
for n, name, s0, s1 in bounds:
    acts.append(dict(act=n, name=name, start_s=round(s0, 2), end_s=round(s1, 2), start_tc=tc(s0), end_tc=tc(s1), length_s=round(s1 - s0, 1)))

speech = sum(l['dur_s'] for l in lines)
doc = dict(project='Get Home v2 Trailer', milestone='Milestone v2-A · visual proposals & updated v2 script',
           status='DRAFT for Gerry review — nothing re-rendered',
           target_duration_note='Gerry: "We might run a bit longer" — new beats breathe naturally; ~3:00-3:15 acceptable. Optional trims listed for a strict <3:00 cut.',
           estimated_total_s=round(total, 2), estimated_total_tc=tc(total),
           estimate_basis='v1 final voice-stem durations for unchanged lines + v2 draft TTS takes (same locked voices) for new/changed lines; spacing mirrors the v1 timeline.',
           voices=V1['voices'], speaker_chips=V1['speaker_chips'],
           caption_rules=['All numbers in captions are digits', 'Never "physics" or "math"; always "the science"', 'Name-free: ENGINEER / KAY / NARRATOR chips'],
           spoken_line_count=len(lines), speech_total_s=round(speech, 2),
           optional_trims=[
             dict(id='T1', saves_s=4.4, what='Descent Log hold 3.3 s → 2.2 s and drop human/life beat 2 (hab/pose_win.jpg, 3.3 s) — keeps every spoken line.'),
             dict(id='T2', saves_s=4.5, what='Shorten A3_N5 to "Chemistry, material science, human factors, and an AI going off the rails." (~5.6 s instead of 8.0 s) and tighten Act 3 toy gaps by ~2 s.'),
           ],
           lines=lines)
json.dump(doc, open('/workspace/get-home/trailer-v2/script/lines.json', 'w'), indent=2, ensure_ascii=False)
json.dump(dict(total_s=round(total, 2), total_tc=tc(total), acts=acts, cues=tl), open('/workspace/get-home/trailer-v2/script/timeline_estimate_v2.json', 'w'), indent=2, ensure_ascii=False)
print('TOTAL', round(total, 2), tc(total), 'lines', len(lines), 'speech', round(speech, 2))
for a in acts: print(a)
for c in tl: print(c['start_tc'], c['end_tc'], c['type'], c.get('id', ''), c.get('card', ''), c.get('note', '')[:60])
