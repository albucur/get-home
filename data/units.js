/* UNITS (M10): the Units section of THE CODE and the tap-to-explain pop-up for every unit in running text.
   Each: name, what it measures, the definition in plain words, and a feel for its size. Keep the maths at or below logs. */
window.GH_UNITS={
 order:['Pa','kPa','MPa','N','kg','J','W','ppm','mm','sol'],
 u:{
  Pa:{sym:'Pa',name:'pascal',what:'Pressure (and stress)',def:'1 pascal = 1 newton pushing on 1 square metre.',eq:'1\\,\\text{Pa}=1\\,\\dfrac{\\text{N}}{\\text{m}^2}',feel:'Tiny. A sheet of paper lying on a desk presses down with about 1 pascal.'},
  kPa:{sym:'kPa',name:'kilopascal',what:'Pressure',def:'1 kilopascal = 1,000 pascals.',eq:'1\\,\\text{kPa}=1\\,000\\,\\text{Pa}',feel:'Air at sea level on Earth is about 101 kPa. The hab runs at 88 kPa. Mars air outside is under 1 kPa.'},
  MPa:{sym:'MPa',name:'megapascal',what:'Stress inside a material',def:'1 megapascal = 1,000,000 pascals, the same as 1 newton on every square millimetre.',eq:'1\\,\\text{MPa}=10^6\\,\\text{Pa}=1\\,\\dfrac{\\text{N}}{\\text{mm}^2}',feel:'Engineers use it for how hard metal is pulled. The hab\u2019s aluminum gives way for good at about 276 MPa.'},
  N:{sym:'N',name:'newton',what:'Force',def:'1 newton is the force that speeds up 1 kilogram by 1 metre per second, every second.',eq:'1\\,\\text{N}=1\\,\\text{kg}\\cdot\\dfrac{\\text{m}}{\\text{s}^2}',feel:'An apple weighs about 1 newton on Earth, and about a third of that on Mars.'},
  kg:{sym:'kg',name:'kilogram',what:'Mass: how much stuff there is',def:'Mass stays the same on any planet. Weight is the force gravity puts on it.',eq:'',feel:'A litre of water is 1 kg. You breathe out about 1 kg of CO\u2082 a day.'},
  J:{sym:'J',name:'joule',what:'Energy',def:'1 joule is the energy to push with 1 newton for 1 metre.',eq:'1\\,\\text{J}=1\\,\\text{N}\\cdot\\text{m}',feel:'Lifting an apple from the floor to a table takes about 1 joule.'},
  W:{sym:'W',name:'watt',what:'Power: how fast energy is used',def:'1 watt = 1 joule every second.',eq:'1\\,\\text{W}=1\\,\\dfrac{\\text{J}}{\\text{s}}',feel:'A phone charger is about 20 W. A hab heater is about 1,000 W.'},
  ppm:{sym:'ppm',name:'parts per million',what:'How much of one gas is mixed in',def:'1,000 ppm means 1,000 out of every million molecules, which is 0.1 %.',eq:'10\\,000\\,\\text{ppm}=1\\,\\%',feel:'Outdoor air on Earth is about 420 ppm CO\u2082. The hab alarm is set at 5,000 ppm.'},
  mm:{sym:'mm',name:'millimetre',what:'Length',def:'1 millimetre is a thousandth of a metre.',eq:'1\\,\\text{mm}=0.001\\,\\text{m}',feel:'The hab wall is 3 mm of aluminum: about the thickness of a coin stack of two.'},
  sol:{sym:'sol',name:'sol',what:'Time: one Mars day',def:'A sol is how long Mars takes to spin once: 24 hours, 39 minutes, 35 seconds.',eq:'',feel:'About 40 minutes longer than an Earth day. The time bar counts sols.'}
 }};
