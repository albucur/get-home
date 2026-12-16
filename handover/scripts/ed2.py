
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('chapters/hab/hab.js',[
("function prompt(x){$('#prompt').textContent=x||''}","function prompt(x,passive){GH.instr($('#prompt'),x,!passive)}"),
("function ok(p){done=true;$('#next').disabled=false;prompt(p||'');hk()}","function ok(p){done=true;$('#next').disabled=false;prompt(p||'',true);hk()}"),
("addLines(r.ok?[{t:'k',x:X.pass}]:[{t:'s',x:r.msg},{t:'k',x:'Fix the order and run it again.'}]);if(r.ok)inter();hk()}",
 "addLines(r.ok?[{t:'k',x:X.pass}]:[{t:'s',x:r.msg},{t:'k',x:'Fix the order and run it again.'}]);if(r.ok){inter();if(st.lock!=='AND')prompt(X.interlock.prompt)}hk()}"),
("if(st.seqOk){vis(order.length);inter();if(st.lock==='AND')ok()}","if(st.seqOk){vis(order.length);inter();if(st.lock==='AND')ok();else prompt(X.interlock.prompt)}"),
])
ed('chapters/hab/builds.js',[("interlock:{q:","interlock:{prompt:'NOW CHECK THE INTERLOCK LOGIC: AND OR OR?',q:")])
s=open(R+'chapters/intro/intro.js',encoding='utf8').read()
n0=s.count("$('#prompt').textContent=")
s=s.replace("$('#prompt').textContent='PICK A REPLY'","GH.instr($('#prompt'),'PICK A REPLY',true)")
s=s.replace("$('#prompt').textContent=s.p||''","GH.instr($('#prompt'),s.p||'',true)")
s=s.replace("$('#prompt').textContent=''","GH.instr($('#prompt'),'',false)")
s=s.replace("'NEXT BEAT \\u203a'","'NEXT \\u203a'")
print('intro prompt sets',n0,'left',s.count("$('#prompt').textContent="),'nextbeat left',s.count('NEXT BEAT'))
open(R+'chapters/intro/intro.js','w',encoding='utf8').write(s)
open(R+'assets/css/v05.css','a').write('.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n')
