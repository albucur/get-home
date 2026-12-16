
R='/workspace/get-home/app/assets/js/kit/tools-extra.js'
s=open(R,encoding='utf8').read()
a="false)+' \\u00b7 axial '+sa.toFixed(0)+' MPa \\u00b7 <b class=\"'+cls+'\">'+(sh>=Y?'PAST YIELD: the seam tears lengthwise':sh>=ALLOW?'over the safety line':'holds with margin')+'</b>';"
assert a in s
s=s.replace(a,"true)+'<div class=\"vtail\">axial '+sa.toFixed(0)+' MPa \\u00b7 <b class=\"'+cls+'\">'+(sh>=Y?'PAST YIELD: the seam tears lengthwise':sh>=ALLOW?'over the safety line':'holds with margin')+'</b></div>';")
open(R,'w',encoding='utf8').write(s)
