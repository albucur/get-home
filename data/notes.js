/* AVI'S NOTES (M13): sticky notes Avi files at key moments, in his own voice. Two kinds:
   clue: something he noticed that doesn't add up yet (only plants the player has actually seen, never later ones);
   take: one plain line per key idea, filed when the build that teaches it is done.
   at: when the note is filed. {leave:'#/intro/5'} when the player leaves that screen, {enter:'#/memories'} when they open it, {build:n} when build n is done.
   leg: which Leg (code: chapter id) the note belongs to. The Leg's recap (data/deck.js recap.from) pins them. */
window.GH_NOTES=[
 {id:'c_mom',leg:'intro',kind:'clue',at:{leave:'#/intro/2'},text:'Mom\u2019s stretch reminder played in the middle of an alarm. Who schedules a stretch nag for that? Something\u2019s off with the scheduler.'},
 {id:'c_mem',leg:'intro',kind:'clue',at:{leave:'#/intro/5'},text:'KAY: memory scrambled, pieces missing at random, reasoning fine. So trust her math. Check her facts.'},
 {id:'c_98',leg:'intro',kind:'clue',at:{leave:'#/intro/5'},text:'KAY said 98 kPa. The dial by the hatch says 88. She told me to check her, and she was off by ten.'},
 {id:'c_four',leg:'intro',kind:'clue',at:{leave:'#/intro/6'},text:'KAY\u2019s promise: \u201call four of you home.\u201d Mom, Dad, the surgeon, me. Holding her to it.'},
 {id:'c_req',leg:'hab',kind:'clue',at:{leave:'#/hab/1/9'},text:'Design review, step 1: question every requirement. REQ-HAB-004 says 88 kPa. Owner: blank. Who picked 88?'},
 {id:'c_log',leg:'hab',kind:'clue',at:{enter:'#/memories'},text:'Two descent log fragments in KAY\u2019s memory, both corrupted. One is a voice. She can\u2019t tell who\u2019s talking.'},
 {id:'t_hoop',leg:'hab',kind:'take',at:{build:1},text:'Pressure walls split along their length: hoop stress is twice axial.'},
 {id:'t_corner',leg:'hab',kind:'take',at:{build:1},text:'Sharp corners multiply stress. Cut round holes, bond round patches.'},
 {id:'t_and',leg:'hab',kind:'take',at:{build:1},text:'Airlock logic is AND, not OR: inner door shut AND pressure equal. Then the outer door opens.'},
 {id:'t_hyst',leg:'hab',kind:'take',at:{build:2},text:'A fan that flips on and off needs a gap: on high, off low, gap wider than the sensor\u2019s wobble. That\u2019s hysteresis.'},
 {id:'t_pp',leg:'hab',kind:'take',at:{build:2},text:'Each gas in the air pushes for itself. That\u2019s partial pressure.'},
 {id:'t_b1_quiz',leg:'hab',kind:'take',at:{manual:true},text:'A pressurized cylinder pulls twice as hard around its hoop as along its length, and a hardware interlock blocks unsafe states.'},
 {id:'d_work',leg:'hab',kind:'dad',at:{manual:true},text:'Work the problem, {P}. Stay calm. Break it into steps. Do the next one.'},
 {id:'d_next',leg:'hab',kind:'dad',at:{manual:true},text:'What\u2019s next after next. Always look two moves past the wrench in your hand.'},
 {id:'t_rm_quiz',leg:'hab',kind:'take',at:{manual:true},text:'Break a huge crisis into ordered steps and see what\u2019s next after next before spending scarce parts.'},
 {id:'t_rm_tools',leg:'hab',kind:'take',at:{manual:true},text:'Four planning tools: Work Breakdown, Critical Path, Decision Tree, and Risk Grid.'},
 {id:'c_ada',leg:'hab',kind:'clue',at:{manual:true},text:'Ada saved an uncorrupted landing backup log on the backup core. Timestamps look odd.'},
 {id:'t_poka',leg:'hab',kind:'take',at:{manual:true},text:'Poka-yoke: make the wrong assembly physically impossible \u2014 a D-shaped collar beats a warning sticker.'},
 {id:'t_b2_quiz',leg:'hab',kind:'take',at:{manual:true},text:'Each gas contributes its own partial pressure, and a two-threshold deadband stops an IF/ELSE controller from chattering.'},
 {id:'c_replay',leg:'hab',kind:'clue',at:{manual:true},text:'Descent-log fragment from Build 2: REPLAY_FLAG_TRUE, \u201c\u2026Noted. Proceed with\u2014\u201d. Who was talking?'},
 {id:'d_threefoot',leg:'power',kind:'dad',at:{manual:true},text:'Focus on your three-foot world, {P}. Too loud? Too big? Focus on what’s right in front of you.'},
 {id:'t_b3_delete',leg:'power',kind:'take',at:{manual:true},text:'Design review step 2: delete dead parts first — unplugging the snapped mast saved 40 W and +1 relay.'},
 {id:'t_b3_quiz',leg:'power',kind:'take',at:{build:3},text:'Higher voltage moves power with less current heat loss, and a state machine keeps critical loads alive when conditions change.'},
 {id:'t_b4_quiz',leg:'power',kind:'take',at:{build:4},text:'Block all three heat paths—conduction, convection, radiation—and place redundant sensors where they measure the truth.'},
 {id:'t_med_quiz',leg:'power',kind:'take',at:{manual:true},text:'Structured thinking—gather facts, test hypotheses, eliminate causes, verify the fix—works on any problem, not just machines.'},
 {id:'c_b5_clue2',leg:'power',kind:'clue',at:{manual:true},text:'Clue Step 2: Earth logged our landing acknowledgement at 14:02, but our hab log says the command fired at 14:19 — seventeen minutes backwards in time.'},
 {id:'t_b5_quiz',leg:'power',kind:'take',at:{build:5},text:'Signal strength falls with distance squared, light delay is real physics, and a loop automates a systematic search.'},
 {id:'t_hm_quiz',leg:'power',kind:'take',at:{manual:true},text:'Grabbing the biggest prize first can waste space; check the whole combination and weigh odds against payoff.'},
 {id:'b6_dad_smooth',leg:'fuel',kind:'dad',at:{manual:true},text:'Slow is smooth, and smooth is fast, {P}. Don\u2019t force a winch\u2014multiply your force.'},
 {id:'b6_gotit',leg:'fuel',kind:'take',at:{build:6},text:'Shallow cables multiply tension, gears trade speed for force at the same work, and a diode lets current go one way.'},
 {id:'b7_gotit',leg:'fuel',kind:'take',at:{build:7},text:'Fuel-making is strict atom bookkeeping\u2014watch your limiting reagent, pay the energy per kilogram, and close the oxygen margin.'},
 {id:'b8_dad_ahead',leg:'fuel',kind:'dad',at:{manual:true},text:'Stay ahead of the airplane, {P}. Think about what happens next before it happens. Don\u2019t let the ship surprise you.'},
 {id:'b8_gotit',leg:'fuel',kind:'take',at:{build:8},text:'Good heuristics save steps, untangling loops saves energy, and checksums catch bad data before hardware obeys a lie.'},
 {id:'c_b9_clue3',leg:'ascent',kind:'clue',at:{manual:true},text:'Clue Step 3: Ada\u2019s backup clock shows the \u201c14:19\u201d timestamp matches the exact millisecond the hab scheduler queue froze during entry.'},
 {id:'b9_dad_right',leg:'ascent',kind:'dad',at:{manual:true},text:'If it doesn\u2019t look right, it isn\u2019t right, {P}. A strange reading deserves a check, not a shrug.'},
 {id:'b9_gotit',leg:'ascent',kind:'take',at:{build:9},text:'Test materials at their real temperature, verify alarms with a second sensor, and don\u2019t force precise models onto incomplete data.'}
];
