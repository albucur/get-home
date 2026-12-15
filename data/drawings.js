/* Drawing screens (#/draw/<id>): the words for each live diagram. The law itself lives on the matching card in data/code-cards.js. */
window.GH_DRAWINGS={
 beam:{card:'d_beam',engine:'jsx',eyebrow:'THE CODE · DRAWING CARD · STRUCTURES',title:'Beam under a spread load',
  blurb:'A hab floor beam carries its crates as a load spread along its length. Drag the load and watch the supports share it.',
  eq:String.raw`R=\frac{wL}{2}\qquad M_{\max}=\frac{wL^{2}}{8}`,fig:'FIG 1 · BEAM ON TWO SUPPORTS, L = 10 m',
  kay:'Four kilonewtons per metre and the middle sags. Past eight, this rack is rated to fail. The drawing bends more than real steel would, so you can see it.'},
 hydraulic:{card:'d_hydraulic',engine:'jsx',eyebrow:'THE CODE · DRAWING CARD · FLUIDS',title:'Hydraulic line: push a little, lift a lot',
  blurb:'Push the small piston. The pressure spreads through the whole line, and the big piston turns it into a big force. Then check how far each one moves.',
  eq:String.raw`p=\frac{F_1}{A_1}\qquad F_2=p\,A_2`,fig:'FIG 1 · TWO PISTONS, ONE LINE. A₁ = 2 cm², A₂ = 50 cm²',
  kay:'Twenty-five times the force. Nothing is free, though: the small piston travels twenty-five times as far. The line is rated to 1.5 MPa.'},
 circuit:{card:'d_circuit',engine:'circuit',layout:'led-loop',eyebrow:'THE CODE · DRAWING CARD · CIRCUITS',title:'A first circuit: battery, switch, resistor, LED',
  blurb:'Close the switch and current flows round the loop. The resistor decides how much, so the LED survives. Tap the switch in the drawing or the button.',
  eq:String.raw`I=\frac{V_{\text{bat}}-V_{\text{LED}}}{R}`,fig:'FIG 1 · SERIES LOOP. TAP THE SWITCH',
  kay:'Seven volts across 470 ohms is about fifteen milliamps. The LED is fine. Take the resistor out and it would not be.'},
 hyst:{card:'d_hyst',engine:'jsx',eyebrow:'THE CODE · DRAWING CARD · LOGIC',title:'Two thresholds: the fan stops arguing',
  blurb:'Twenty minutes of CO₂ readings, wobble and all. Above the ON line the fan starts; below the OFF line it stops; in between it keeps doing what it was doing. Drag the two lines.',
  eq:String.raw`\text{fan}=\begin{cases}\text{ON} & c>c_{\text{on}}\\ \text{OFF} & c<c_{\text{off}}\\ \text{unchanged} & \text{otherwise}\end{cases}`,fig:'FIG 1 · 20 MINUTES OF READINGS. FAN STATE AT THE BOTTOM',
  kay:'Make the gap wider than the wobble and the fan settles down. Too wide and the CO₂ swings further between switches. Pick the gap on purpose.'},
 gate:{card:'d_gate',engine:'logic',eyebrow:'THE CODE · DRAWING CARD · LOGIC',title:'AND: the airlock interlock',
  blurb:'A is the inner door shut. B is the pressure equalised. The outer door may open only when both are 1. Tap A and B, then try NAND.',
  fig:'FIG 1 · LIVE GATE. TAP THE INPUTS',
  kay:'Four input pairs and only one says open. That is the whole interlock. NAND is the same gate with the answer flipped.'}
};
