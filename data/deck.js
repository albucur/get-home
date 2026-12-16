/* MAIN DECK words: legs of the mission (code calls them chapters), library intros, and KAY's corrupted memories (descent-log clues stay corrupted until the story reaches them). */
window.GH_DECK={
 chapters:[
  {id:'intro',kicker:'PROLOGUE',title:'Wake, alone',sub:'Ten short scenes, about 4 minutes',builds:[],
   blurb:'Pod 4 opens nine hours early. Everyone else is asleep, KAY is dark, and the hab is about to spring a leak.',
   play:[{label:'PLAY THE INTRO',href:'#/intro/2',intro:1},{label:'TITLE CARD',href:'#/intro/1',alt:1}]},
  {id:'hab',kicker:'LEG 1 \u00b7 THE HAB',title:'Hull Breach, then Breathe',sub:'Builds 1 and 2',builds:[1,2],
   blurb:'Seal a split hab wall that wants to run its whole length, then stop a scrubber fan that can\u2019t make up its mind.',
   play:[{label:'BUILD 1 \u00b7 HULL BREACH',href:'#/hab/1/1',build:1},{label:'BUILD 2 \u00b7 BREATHE',href:'#/hab/2/1',build:2}]},
  {id:'power',soon:true,kicker:'LEG 2',title:'Keep the Lights On',sub:'Build 3 \u00b7 not built yet',builds:[3]}
 ],
 intro:{
  blueprints:'Live drawings of the laws: drag a part and watch the numbers move. Each one decrypts with its build.',
  stories:'Real engineering, told between builds. Every one of them happened.',
  memories:'Pieces of KAY\u2019s memory, recovered as you go: the sources behind every story and the videos from each Evening Stream. Amber entries are still corrupted.'},
 /* GH_MEMORIES: corrupted fragments. Placeholder wording; the descent-log mystery is revealed later in the story, never here. */
};
window.GH_MEMORIES={corrupted:[
 {title:'Descent log \u00b7 fragment 1',note:'Corrupted during the landing. KAY can\u2019t read it yet.',garble:'D\u2591SC\u2592NT L\u2593G \u00b7 T-00:0\u2591:4\u2592 \u00b7 \u2593\u2591\u2592\u2591 \u2592\u2593\u2591\u2593\u2592 \u2591\u2593 \u2592\u2591\u2593\u2591\u2592\u2593'},
 {title:'Descent log \u00b7 fragment 2',note:'A voice line, mostly lost. KAY can\u2019t make out who is speaking.',garble:'\u2591\u2592\u2593 \u2592\u2591\u2593\u2592\u2591 \u2593\u2591\u2592 \u2591\u2593\u2592\u2593\u2591\u2592 \u2593\u2591 \u2592\u2593\u2591\u2592\u2593\u2591\u2592'}
]};
