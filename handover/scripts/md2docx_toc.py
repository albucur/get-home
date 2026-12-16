#!/usr/bin/env python3
"""Markdown -> Word (md2docx) with a static table of contents and page numbers at the [[TOC]] marker.
Two passes: build, render to PDF with LibreOffice, find each heading's page, write the page numbers, render again to confirm."""
import sys, os, re, subprocess, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import md2docx
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_TAB_ALIGNMENT, WD_TAB_LEADER
src, dst = sys.argv[1], sys.argv[2]

def build(pages):
    md2docx.convert(src, dst)
    d = Document(dst)
    heads = [p for p in d.paragraphs if p.style.name in ('Heading 2', 'Heading 3')]
    marker = next(p for p in d.paragraphs if p.text.strip() == '[[TOC]]')
    h = marker.insert_paragraph_before('Contents', style='Heading 1')
    for i, hp in enumerate(heads):
        lvl = 3 if hp.style.name == 'Heading 3' else 2
        tp = marker.insert_paragraph_before()
        tp.paragraph_format.left_indent = Inches(0 if lvl == 2 else 0.35)
        tp.paragraph_format.space_after = Pt(2)
        tp.paragraph_format.tab_stops.add_tab_stop(Inches(6.5), WD_TAB_ALIGNMENT.RIGHT, WD_TAB_LEADER.DOTS)
        r = tp.add_run(hp.text + '\t' + (str(pages[i]) if pages else '00'))
        r.bold = (lvl == 2)
        r.font.size = Pt(11 if lvl == 2 else 10)
    marker._element.getparent().remove(marker._element)
    d.save(dst)
    return [hp.text for hp in heads]

def render():
    out = tempfile.mkdtemp()
    subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', out, dst], check=True, capture_output=True)
    pdf = os.path.join(out, os.path.splitext(os.path.basename(dst))[0] + '.pdf')
    n = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout).group(1))
    return pdf, [subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), '-layout', pdf, '-'], capture_output=True, text=True).stdout for i in range(1, n + 1)], n

def locate(heads, pagetext):
    pages = []; start = 0
    # skip TOC pages: find the page where section 1 heading appears as a body heading after the TOC
    toc_end = 0
    for pi, t in enumerate(pagetext):
        if 'Contents' in t and pi < 4: toc_end = pi
    for htxt in heads:
        found = None
        key = ' '.join(htxt.split())
        for pi in range(toc_end + 1, len(pagetext)):
            lines = [' '.join(l.split()) for l in pagetext[pi].split('\n')]
            if key in lines and pi >= start:
                found = pi; break
        if found is None: raise SystemExit('heading not found: ' + htxt)
        pages.append(found + 1); start = found
    return pages

heads = build(None)
pdf, pt, n = render()
pages = locate(heads, pt)
build(pages)
pdf, pt, n = render()
pages2 = locate(heads, pt)
print('pages', n, 'stable' if pages2 == pages else 'UNSTABLE %s %s' % (pages, pages2))
for h, p in zip(heads, pages2): print(p, h)
