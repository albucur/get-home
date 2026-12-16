
R='/workspace/get-home/app/'
f=R+'assets/js/kit/screens-b.js'
s=open(f,encoding='utf8').read()
a="$('#msg').textContent='COSTS '+pick.time+' SOLS AND '+pick.mat+' PANELS'"
assert a in s
s=s.replace(a,"GH.instr($('#msg'),'COSTS '+pick.time+' SOLS AND '+pick.mat+' PANELS: COMMIT IT',true)")
s=s.replace("$('#msg').textContent='DESIGN '+pick.k+' COMMITTED'","GH.instr($('#msg'),'DESIGN '+pick.k+' COMMITTED',false)")
s=s.replace("$('#msg').textContent='PICK A DESIGN'","GH.instr($('#msg'),'PICK A DESIGN',true)")
a2="  $('#rst').onclick="
s=s.replace(a2,"  GH.instr($('#msg'),'PICK A DESIGN',true);\n"+a2,1)
open(f,'w',encoding='utf8').write(s)
