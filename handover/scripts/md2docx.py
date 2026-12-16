#!/usr/bin/env python3
"""Tiny Markdown-to-Word converter for Gerry's review files: headings, bullets, numbered lists, tables, bold, images (![alt](path))."""
import re,sys
from docx import Document
from docx.shared import Pt,Inches
def runs(p,text):
    parts=re.split(r'(\*\*[^*]+\*\*|`[^`]+`)',text)
    for t in parts:
        if not t: continue
        if t.startswith('**'): r=p.add_run(t[2:-2]); r.bold=True
        elif t.startswith('`'): r=p.add_run(t[1:-1]); r.font.name='Consolas'
        else: p.add_run(t)
def convert(src,dst):
    d=Document(); st=d.styles['Normal']; st.font.name='Calibri'; st.font.size=Pt(11)
    lines=open(src,encoding='utf8').read().split('\n'); i=0
    while i<len(lines):
        l=lines[i]
        if l.startswith('|') and i+1<len(lines) and re.match(r'^\|[-| :]+\|$',lines[i+1].strip()):
            rows=[]
            while i<len(lines) and lines[i].startswith('|'):
                if not re.match(r'^\|[-| :]+\|$',lines[i].strip()): rows.append([c.strip() for c in lines[i].strip().strip('|').split('|')])
                i+=1
            t=d.add_table(rows=len(rows),cols=len(rows[0])); t.style='Light Grid Accent 1'
            for r,row in enumerate(rows):
                for c,cell in enumerate(row[:len(rows[0])]):
                    p=t.cell(r,c).paragraphs[0]; runs(p,cell)
                    if r==0:
                        for rr in p.runs: rr.bold=True
            d.add_paragraph(); continue
        m=re.match(r'^(#{1,4}) (.*)',l)
        if m: d.add_heading(m.group(2),level=len(m.group(1))-0 if len(m.group(1))>1 else 0); i+=1; continue
        m=re.match(r'^!\[(.*?)\]\((.*?)\)',l.strip())
        if m:
            try: d.add_picture(m.group(2),width=Inches(6.3)); c=d.add_paragraph(m.group(1)); c.runs[0].italic=True
            except Exception as e: d.add_paragraph('[image missing: %s]'%m.group(2))
            i+=1; continue
        m=re.match(r'^(\s*)[-*] (.*)',l)
        if m: p=d.add_paragraph(style='List Bullet' if not m.group(1) else 'List Bullet 2'); runs(p,m.group(2)); i+=1; continue
        m=re.match(r'^\d+\. (.*)',l)
        if m: p=d.add_paragraph(style='List Number'); runs(p,m.group(1)); i+=1; continue
        if l.strip(): p=d.add_paragraph(); runs(p,l)
        i+=1
    d.save(dst)
if __name__=='__main__': convert(sys.argv[1],sys.argv[2]); print('wrote',sys.argv[2])
