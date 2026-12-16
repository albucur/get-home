
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('assets/css/v05.css',[("@keyframes ghFlyDrawer{0%{transform:none;opacity:1}100%{transform:translate(-38vw,44vh) scale(.06) rotate(-6deg);opacity:.2}}","@keyframes ghFlyDrawer{0%{transform:none;opacity:1}100%{transform:translate(38vw,-44vh) scale(.06) rotate(6deg);opacity:.2}}"),
 (".flydrawer{position:fixed;left:18px;bottom:16px;",".flydrawer{position:fixed;right:18px;top:80px;")])
ed('assets/js/core/sourcecode.js',[
("<button class=\"btn primary\" type=\"button\" id=\"sc-file\">FILE IT</button>","<button class=\"btn primary\" type=\"button\" id=\"sc-file\">ADD TO THE CODE</button>"),
("""   unlock();if(rm){o.remove();return}
   o.classList.add('fly');setTimeout(()=>o.remove(),750)};""",
"""   unlock();const fd=document.createElement('div');fd.className='flydrawer';fd.setAttribute('role','status');fd.textContent='+'+cards.length+' IN THE CODE \u00b7 MAIN DECK';
   const show=()=>{document.body.appendChild(fd);setTimeout(()=>{fd.style.opacity='0'},1400);setTimeout(()=>fd.remove(),1900)};
   if(rm){o.remove();show();return}
   o.classList.add('fly');setTimeout(show,450);setTimeout(()=>o.remove(),800)};"""),
])
# drawing screen: orange CLOSE back to where you came from
ed('assets/js/engines/drawings.js',[
("'</span><div class=\"grow\"></div>'});\n  F.body.innerHTML='<div class=\"dc-left\">",
 "'</span><div class=\"grow\"></div><button class=\"xclose\" type=\"button\" id=\"dclose\">\\u2715 CLOSE</button>'});\n  F.bar.querySelector('#dclose').onclick=()=>{if(GH.backInfo())GH.back();else location.hash='#/blueprints'};\n  F.body.innerHTML='<div class=\"dc-left\">"),
])
# THE CODE: testing buttons move to the Tool Bench; the bar gets CLOSE back to where you came from
ed('assets/js/kit/screens-a.js',[
("bar:'<span class=\"mono\">TESTING</span><button class=\"b pri\" id=\"next\" type=\"button\">FINISH NEXT BUILD</button><button class=\"b\" id=\"reset\" type=\"button\">RESET</button><div class=\"grow\"></div><span class=\"mono\" id=\"pg\"></span><span style=\"width:70px\"></span>'});",
 "bar:'<span class=\"mono\" id=\"pg\"></span><div class=\"grow\"></div><button class=\"xclose\" type=\"button\" id=\"cclose\">\\u2715 CLOSE</button><span style=\"width:70px\"></span>'});"),
("  $('#next').onclick=()=>{const nx=PW_SC_ORDER.find(n=>!PW_STORE.isDone(n));if(nx===undefined)return;fresh=nx;PW_STORE.done(nx);render();X.decrypted(nx,1)};\n  $('#reset').onclick=()=>{PW_STORE.reset();fresh=null;render()};",
 "  $('#cclose').onclick=()=>{if(GH.backInfo())GH.back();else location.hash='#/deck'};"),
("'<div class=\"tile\" style=\"grid-column:span 2;cursor:default\"><span class=\"eyebrow\">MATH POP-UPS",
 "'<div class=\"tile\" style=\"grid-column:span 2;cursor:default\"><span class=\"eyebrow\">TESTING \\u00b7 LAW DECRYPTION</span><b>Decrypt the next build\\u2019s laws, or reset</b><div class=\"row\" style=\"gap:8px\"><button class=\"b\" id=\"tnext\" type=\"button\">FINISH NEXT BUILD (TEST)</button><button class=\"b\" id=\"treset\" type=\"button\">RESET (TEST)</button></div></div>'+\n   '<div class=\"tile\" style=\"grid-column:span 2;cursor:default\"><span class=\"eyebrow\">MATH POP-UPS"),
("GH.wireBench=function(root){root.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>PW_SCX.mathTool(b.dataset.tool))};",
 "GH.wireBench=function(root){root.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>PW_SCX.mathTool(b.dataset.tool));\n  const tn=root.querySelector('#tnext'),tr=root.querySelector('#treset');if(tn)tn.onclick=()=>{const nx=PW_SC_ORDER.find(n=>!PW_STORE.isDone(n));if(nx===undefined)return;PW_STORE.done(nx);PW_SCX.decrypted(nx,1)};if(tr)tr.onclick=()=>PW_STORE.reset()};"),
])
