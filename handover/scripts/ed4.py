
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('chapters/hab/builds.js',[
("hold:'Two wall edges hold it: \\u03c3 \\u00d7 2t \\u00d7 L',res:'\\u03c3 = p r / t'","hold:'Two wall edges hold it: \\u03c3h \\u00d7 2t \\u00d7 L',res:'\\u03c3h = p r / t'"),
("hold:'One ring of wall holds it: \\u03c3 \\u00d7 2\\u03c0r t',res:'\\u03c3 = p r / 2t'","hold:'One ring of wall holds it: \\u03c3a \\u00d7 2\\u03c0r t',res:'\\u03c3a = p r / 2t'"),
])
ed('chapters/hab/hab.js',[
("$('#cr').innerHTML='<div class=\"reads\"><span>air pushes</span><b>'+E(D.push)+'</b><span>wall holds</span><b>'+E(D.hold)+'</b><span>so</span><b>'+E(D.res)+'</b><span>at 88 kPa, 2 m, 3 mm</span><b>'+E(D.val)+'</b></div>'}",
 "const sg=s=>E(s).replace(/\\u03c3([ha])/g,'\\u03c3<sub>$1</sub>');$('#cr').innerHTML='<div class=\"reads\"><span>air pushes</span><b>'+sg(D.push)+'</b><span>wall holds</span><b>'+sg(D.hold)+'</b><span>so</span><b class=\"eqb\">'+sg(D.res)+'</b><span class=\"gk\">at 88 kPa, 2 m, 3 mm</span><b>'+E(D.val)+'</b></div>'}"),
])
ed('assets/js/kit/tools-extra.js',[
("d.querySelector('.cutline').textContent=cut==='along'?'CUT ALONG: pressure \\u00d7 2r \\u00d7 length is held by 2 \\u00d7 t \\u00d7 length of wall. The lengths cancel: \\u03c3 = pr / t.':'CUT ACROSS: pressure \\u00d7 \\u03c0r\\u00b2 is held by 2\\u03c0r \\u00d7 t of wall. One r cancels: \\u03c3 = pr / 2t, half as much.';",
 "d.querySelector('.cutline').innerHTML=cut==='along'?'CUT ALONG: pressure \\u00d7 2r \\u00d7 length is held by 2 \\u00d7 t \\u00d7 length of wall. The lengths cancel:'+h.texHTML('\\\\sigma_h=\\\\dfrac{p\\\\,r}{t}',true):'CUT ACROSS: pressure \\u00d7 \\u03c0r\\u00b2 is held by 2\\u03c0r \\u00d7 t of wall. One r cancels, so it is half as much:'+h.texHTML('\\\\sigma_a=\\\\dfrac{p\\\\,r}{2t}',true);"),
])
ed('assets/js/core/app.js',[
("box.querySelectorAll('button').forEach(b=>{if(!b.classList.contains('xbig')&&/^\\s*CLOSE\\s*$/i.test(b.textContent))b.style.display='none'})};",
 "box.querySelectorAll('button').forEach(b=>{if(!b.classList.contains('xbig')&&/^\\s*CLOSE\\s*$/i.test(b.textContent))b.style.display='none'});GH_EQLINES(box)};\n/* formulas always sit on their own line: an inline formula with an equals sign inside running text becomes a block */\nwindow.GH_EQLINES=function(root){if(!root)return;root.querySelectorAll('p .katex, li .katex').forEach(k=>{if(k.closest('.katex-display')||k.classList.contains('eqline'))return;if(/=|\\u2248/.test(k.textContent))k.classList.add('eqline')})};"),
("if(c.draw){const a=document.createElement('a');a.className='b pri seeit';a.href='#/draw/'+c.draw;a.textContent='SEE IT WORK \\u203a';A.appendChild(a)}};",
 "if(c.draw){const a=document.createElement('a');a.className='b pri seeit';a.href='#/draw/'+c.draw;a.textContent='SEE IT WORK \\u203a';A.appendChild(a)}GH_EQLINES(box)};"),
])
open(R+'assets/css/v05.css','a').write('.katex.eqline{display:block;margin:8px 0 8px 14px;text-align:left}\n.reads b.eqb sub,.reads b sub{font-size:.72em}\n#sc-tool .cutline .katex-display{margin:8px 0 2px;text-align:left}\n')
