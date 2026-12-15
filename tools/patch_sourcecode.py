p='sourcecode.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a)); s=s.replace(a,b)
rep(r"here.replace(/assets\/js\/sourcecode\.js(\?.*)?$/,'')", r"here.replace(/assets\/js\/(core\/)?sourcecode\.js(\?.*)?$/,'')")
rep("const KIND={law:'LAW',prop:'PROPOSITION',dep:'DEPRECATED'};","const KIND={law:'LAW',prop:'PROPOSITION',dep:'DEPRECATED',draw:'DRAWING CARD'}; /* GH: drawing cards pair a law with a live diagram */")
rep(" function mathTool(name){\n  const T=TOOLS[name];if(!T)return;"," /* GH: wrapper lays every pop-up out in two columns (no scrolling) and lets data files add tools with T.build */\n function mathTool(name){mathTool0(name);const d=document.getElementById('sc-tool');if(d&&window.PW_TOOL_LAYOUT)window.PW_TOOL_LAYOUT(d)}\n function mathTool0(name){\n  const T=TOOLS[name];if(!T)return;")
rep("  if(T.rocket)return rocketTool(T,d);\n","  if(T.rocket)return rocketTool(T,d);\n  if(T.build){document.body.appendChild(d);return T.build(T,d,{tex,texHTML,esc,closeTool})}\n")
rep("for SOURCE CODE</div>","for THE CODE</div>")
rep("href=\"'+ROOT+'index.html#'+cards[0].id+'\">OPEN SOURCE CODE</a>","href=\"#/code/'+cards[0].id+'\">OPEN THE CODE</a>")
rep("  fitHint(box.querySelector('.dbody'),box);\n  return box;","  if(window.PW_DETAIL_LAYOUT)window.PW_DETAIL_LAYOUT(box,c);\n  fitHint(box.querySelector('.dbody'),box);\n  return box;")
open(p,'w',encoding='utf-8').write(s); print('ok')
