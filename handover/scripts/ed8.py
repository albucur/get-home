
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('chapters/hab/hab.js',[
("    if(X.mode===1||why==='pass'){st.ok=1;save();ok()}",
 "    if(X.mode===1||why==='pass'){st.ok=1;save();ok();if(X.mode===2)hyst()}"),
("   function kv(){$('#kv').innerHTML=",
 "   /* hysteresis: the word is first used here, so its card is offered here (M10) */\n   function hyst(){if($('#hy'))return;$('#kv').insertAdjacentHTML('beforeend','<a class=\"b pri h-tool\" id=\"hy\" href=\"#/draw/hyst\">WHAT IS HYSTERESIS? SEE THE CARD \\u25b8</a>');GH.hook('hyst',{offered:true})}\n   function kv(){$('#kv').innerHTML="),
("   if(st.ok)ok();else prompt(X.mode===1?'SET THE NUMBER AND RUN':'SET BOTH NUMBERS AND RUN');",
 "   if(st.ok){ok();if(X.mode===2)hyst()}else prompt(X.mode===1?'SET THE NUMBER AND RUN':'SET BOTH NUMBERS AND RUN');"),
("    if(all3&&r.holds){if(!done){addLines([{t:'k',x:X.pass}]);st.ok=1;save();ok('FIELD TEST PASSED')}}",
 "    if(all3&&r.holds){if(!done){addLines([{t:'k',x:X.pass}]);st.ok=1;save();ok('FIELD TEST PASSED');resBtn();A.result()}}"),
("   A.sim=()=>sim();draw();if(st.ok)ok();else prompt('SWITCH ON ALL THREE FAULTS, THEN FIX IT')};",
 """   /* closing beat (M9): KAY's result and a validation pop-up before the stories */
   function resBtn(){if($('#frb'))return;$('#rd').insertAdjacentHTML('afterend','<div class="row" style="margin-top:10px"><button class="b pri" id="frb" type="button">FIELD TEST RESULT</button></div>');$('#frb').onclick=()=>A.result()}
   A.result=()=>{const Cl=X.close,scr=(load().b2||{}).scrub||st.scrub,T=S.trade,opt=(B.stages.find(x=>x.kind==='trade')||{}).trade,o=opt&&opt.options.find(x=>x.k===scr);
    const fx=X.fixes.filter(f=>on[f.k]).map(f=>E(f.x));
    GH.dialog({id:'fieldresult',kicker:Cl.kicker,title:Cl.title,kay:Cl.kay,
     html:'<div class="reads"><span>faults survived</span><b>'+X.faults.filter(f=>on[f.k]).length+' of '+X.faults.length+'</b><span>backups that saved it</span><b>'+(fx.join('<br>')||'none')+'</b><span>your scrubber</span><b>'+(o?E(o.name):'not picked yet')+'</b><span>CO\u2082 over 48 hours</span><b>stays under the alarm</b></div><p class="lead" style="margin-top:10px">'+E(Cl.why)+'</p>',
     buttons:[{label:Cl.next+' \u25b8',pri:true,onClick:()=>{location.hash=nextHref()}}]})};
   A.sim=()=>sim();draw();if(st.ok){ok();resBtn()}else prompt('SWITCH ON ALL THREE FAULTS, THEN FIX IT')};"""),
])
ed('chapters/hab/builds.js',[
("    tip:'It tips over. Find the weakest link and add a backup.'}},",
 "    tip:'It tips over. Find the weakest link and add a backup.',\n    close:{kicker:'BUILD 02 \\u00b7 FIELD TEST \\u00b7 VALIDATED',title:'The air holds for 48 hours',kay:'Everything that could go wrong went wrong, all at once, and the air still held. That\\u2019s a validated design. Not a hopeful one.',why:'One backup for every part that can fail alone. A second sensor catches a liar. A second scrubber covers a dead one. Two failing together is p times p: much rarer.',next:'ON TO THE STORIES'}}},"),
])
