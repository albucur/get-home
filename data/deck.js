/* MAIN DECK words: legs of the mission (code calls them chapters), library intros, and KAY's corrupted memories (descent-log clues stay corrupted until the story reaches them). */
window.GH_DECK={
 chapters:[
  {id:'intro',kicker:'PROLOGUE',title:'Wake, alone',sub:'Ten short scenes, about 4 minutes',builds:[],
   blurb:'Pod 4 opens nine hours early. Everyone else is asleep, KAY is dark, and the hab is about to spring a leak.',
   play:[{label:'PLAY THE INTRO',href:'#/intro/2',intro:1},{label:'TITLE CARD',href:'#/intro/1',alt:1}]},
  {id:'hab',kicker:'LEG 1 \u00b7 THE HAB',title:'Hull Breach, then Breathe',sub:'Builds 1\u20132 \u00b7 Road Mapping \u00b7 Yohan\u2019s Interlude',builds:[1,2],
   blurb:'Seal a split hab wall, map the 15-build parts budget, find the fifth heartbeat in the rover bay, and stop a chattering scrubber fan.',
   play:[{label:'BUILD 1 \u00b7 HULL BREACH',href:'#/hab/1/1',build:1},{label:'ROAD MAPPING',href:'#/rm/1',alt:1},{label:'YOHAN\u2019S INTERLUDE',href:'#/yi/1',alt:1},{label:'BUILD 2 \u00b7 BREATHE',href:'#/hab/2/1',build:2}],
   recap:{label:'LEG 1 RECAP',title:'Leg 1, pinned',from:['intro','hab'],
    avi:['Two sols. One wall that wanted to split end to end, and one fan that couldn\u2019t make up its mind.','The wall splits along its length, so the patch fights hoop stress. Round corners. AND on the airlock. The fan needed a gap wider than the wobble.','And a few things that don\u2019t add up yet. They\u2019re pinned.'],
    checks:[{q:'A pressure tank gives way. Which way does the split run?',o:['Around the tank, like a ring','Along its length','No telling, it depends on the weld'],a:1,hint:'Not that one. Check the hoop stress note.',why:'Along its length. Hoop stress is twice the axial stress.'},
     {q:'The CO\u2082 reading wobbles about 300 ppm. How wide should the fan\u2019s gap be?',o:['About 50 ppm','About 300 ppm','Wider than 300 ppm'],a:2,hint:'Not that one. The fan would still chatter.',why:'Wider than the wobble, or the fan keeps flipping.'}]}},
  {id:'power',soon:true,kicker:'LEG 2',title:'Keep the Lights On',sub:'Build 3 \u00b7 not built yet',builds:[3]}
 ],
 intro:{
  blueprints:'Live drawings of the laws: drag a part and watch the numbers move. Each one decrypts with its build.',
  stories:'Real engineering, told between builds. Every one of them happened.',
  notes:'Things {P} wrote down as they happened: what doesn\u2019t add up yet, and what finally clicked.',
  memories:'Pieces of KAY\u2019s memory, recovered as you go: the sources behind every story and the videos from each Evening Stream. Amber entries are still corrupted.'},
 /* GH_MEMORIES: corrupted fragments. Placeholder wording; the descent-log mystery is revealed later in the story, never here. */
};
window.GH_MEMORIES={corrupted:[
 {title:'Descent log \u00b7 fragment 1',note:'Corrupted during the landing. KAY can\u2019t read it yet.',garble:'D\u2591SC\u2592NT L\u2593G \u00b7 T-00:0\u2591:4\u2592 \u00b7 \u2593\u2591\u2592\u2591 \u2592\u2593\u2591\u2593\u2592 \u2591\u2593 \u2592\u2591\u2593\u2591\u2592\u2593'},
 {title:'Descent log \u00b7 fragment 2',note:'A voice line, mostly lost. KAY can\u2019t make out who is speaking.',garble:'\u2591\u2592\u2593 \u2592\u2591\u2593\u2592\u2591 \u2593\u2591\u2592 \u2591\u2593\u2592\u2593\u2591\u2592 \u2593\u2591 \u2592\u2593\u2591\u2592\u2593\u2591\u2592'}
]};
