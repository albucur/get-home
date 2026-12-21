/* GET HOME · Build 11 Data: Feed the Beast (Leg 4 · Sol 168 Dusk → Sol 170 Solar Conjunction Blackout)
   Canon: Full Game Script Rev 2 (pp. 60-63). Block 2 = toys only; a minimal shell holds the art and the toy steps.
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B11 = {
  kicker: 'LEG 4',
  kickerSub: 'BUILD 11 · SOL 168 DUSK',
  title: 'FEED THE BEAST',
  art: { img: 'assets/art/ascent/b11_feed_bench.jpg',
    alt: 'Propellant feed bench on Mars: a transparent test loop circulates chilled test fluid through a spinning turbopump impeller, with pressure gauges on the suction and discharge pipes.' },

  stage1: {
    badgeTop: 'PROPELLANT FEED BENCH · SOL 168',
    badgeSub: 'DUSK · TURBOPUMP TEST LOOP',
    sfxCue: 'Chilled test fluid gurgling through the transparent loop · turbopump whirring up',
    lines: [
      { who: 'SCENE', cls: 'scene', text: 'Propellant feed bench. Transparent test loop circulates chilled test fluid through a spinning turbopump impeller. Pressure gauges line the suction and discharge pipes.' },
      { who: 'YO', cls: 'yo', text: 'Hey KAY—why do all our problems show up one neat build at a time?' },
      { who: 'KAY', cls: 'kay', text: 'Because if three systems broke at once, your brother would uninstall me. Back to the pump, please—our engine needs forty kilograms of cryogenic propellant every second, and gravity alone won’t push it fast enough.' },
      { who: 'AVI', cls: '', text: 'First, how do we hoist a 300-kilo engine onto the flight frame without our crater winch? Pascal hydraulic jack! Small piston A₁, big piston A₂ ten times wider—pressure P = F/A pushes equally everywhere in the sealed fluid so my hand pump lifts ten times the force cleanly onto the mount!' }
    ],
    shell: 'Build 11 is being built in blocks. This shell holds the art and the toys: step 2 is Toy 11A, step 3 is the Toy 11B pump loop, and step 4 is the Toy 11B series chain.'
  },

  stage2: {
    toyPlay: 'Push the small piston with the hand pump. Watch the fluid pressure read the same on both gauges, and watch the big piston lift the engine block a shorter stroke in return for more force.'
  },
  stage3: {
    toyPlay: 'Crank the pump RPM or lower the inlet pressure until vapor bubbles form and burst against the spinning impeller. Then widen the suction pipe and raise the tank head until the bubbles clear.'
  },
  stage4: {
    toyPlay: 'Multiply the component reliabilities in series. Then delete the unneeded bypass valve and watch the failure chance drop.'
  }
};
