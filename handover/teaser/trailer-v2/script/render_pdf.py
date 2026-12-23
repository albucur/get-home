#!/usr/bin/env python3
"""Render trailer-v1-script.md to get-home-trailer-v1-script.pdf (Playwright/Chromium)."""
import re, html, asyncio
from playwright.async_api import async_playwright

SRC = "/workspace/get-home/trailer-v2/script/trailer-v2-script.md"
HTML = "/workspace/get-home/trailer-v2/script/trailer-v2-script.html"
PDF = "/workspace/get-home/trailer-v2/script/get-home-trailer-v2-script.pdf"

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<!\w)\*(.+?)\*(?!\w)", r"<em>\1</em>", t)
    t = re.sub(r"`(.+?)`", r"<code>\1</code>", t)
    return t

def convert(md):
    out, lines, i = [], md.split("\n"), 0
    while i < len(lines):
        l = lines[i]
        if l.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(lines[i]); i += 1
            cells = [[c.strip() for c in r.strip().strip("|").split("|")] for r in rows]
            head, body = cells[0], [r for r in cells[2:]]
            ncol = len(head)
            cls = "beat" if ncol >= 6 else ""
            out.append(f'<table class="{cls}"><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>")
            for r in body:
                out.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>")
            out.append("</tbody></table>")
            continue
        m = re.match(r"(#+) (.*)", l)
        if m:
            n = len(m.group(1)); out.append(f"<h{n}>{inline(m.group(2))}</h{n}>"); i += 1; continue
        if re.match(r"\d+\. ", l):
            out.append("<ol>")
            while i < len(lines) and re.match(r"\d+\. ", lines[i]):
                out.append("<li>" + inline(re.sub(r"^\d+\. ", "", lines[i])) + "</li>"); i += 1
            out.append("</ol>"); continue
        if l.strip() == "":
            i += 1; continue
        out.append(f"<p>{inline(l)}</p>"); i += 1
    return "\n".join(out)

CSS = """
@page { size: Letter landscape; margin: 14mm 14mm 16mm 14mm; }
@font-face { font-family:'Barlow Semi Condensed'; font-weight:600; src:url('file:///usr/share/fonts/truetype/sand-box/google/Barlow Semi Condensed/BarlowSemiCondensed-SemiBold.ttf'); }
@font-face { font-family:'Barlow Semi Condensed'; font-weight:400; src:url('file:///usr/share/fonts/truetype/sand-box/google/Barlow Semi Condensed/BarlowSemiCondensed-Regular.ttf'); }
@font-face { font-family:'IBM Plex Mono'; font-weight:500; src:url('file:///usr/share/fonts/truetype/sand-box/google/IBM Plex Mono/IBMPlexMono-Medium.ttf'); }
body { font-family:'Barlow Semi Condensed', sans-serif; font-size: 12.5pt; color:#16213A; line-height:1.32; margin:0; }
h1 { font-size: 26pt; font-weight:600; letter-spacing:.04em; color:#0B1426; margin:0 0 4px 0; padding-bottom:6px; border-bottom:3px solid #FF6A1A; }
h2 { font-size: 18pt; font-weight:600; color:#0B1426; margin:18px 0 6px 0; border-left:5px solid #FF6A1A; padding-left:8px; }
h2, h3 { break-after: avoid; }
th { white-space: nowrap; }
h3 { font-size: 15pt; font-weight:600; color:#0B1426; margin:14px 0 4px 0; background:#E8EEF8; padding:3px 8px; border-radius:3px; }
p { margin: 4px 0; }
code { font-family:'IBM Plex Mono', monospace; font-size: 9.5pt; color:#0B1426; background:#EEF2F8; padding:0 3px; border-radius:2px; }
table { border-collapse: collapse; width:100%; margin: 6px 0 10px 0; font-size: 11.5pt; }
th { font-family:'IBM Plex Mono', monospace; font-weight:500; font-size: 9pt; letter-spacing:.08em; text-transform:uppercase; background:#0B1426; color:#BCD0EE; text-align:left; padding:4px 6px; }
td { border-bottom:1px solid #C9D4E6; padding:4px 6px; vertical-align:top; }
tr { break-inside: avoid; }
table:not(.beat) td:nth-child(2) { white-space:nowrap; }
table:not(.beat) td:first-child { white-space:nowrap; }
tbody tr:nth-child(even) td { background:#F4F7FB; }
table.beat td:nth-child(1) { font-family:'IBM Plex Mono', monospace; font-size:9.5pt; white-space:nowrap; }
table.beat td:nth-child(4) { font-family:'IBM Plex Mono', monospace; font-size:9pt; white-space:nowrap; }
ol { margin: 4px 0 4px 22px; padding:0; } li { margin: 3px 0; }
"""

async def main():
    body = convert(open(SRC, encoding="utf-8").read())
    doc = f"<!doctype html><html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{body}</body></html>"
    open(HTML, "w", encoding="utf-8").write(doc)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page()
        await pg.goto("file://" + HTML, wait_until="networkidle")
        await pg.pdf(path=PDF, format="Letter", landscape=True, print_background=True,
                     margin={"top":"14mm","bottom":"16mm","left":"14mm","right":"14mm"},
                     display_header_footer=True,
                     header_template="<span></span>",
                     footer_template="<div style='width:100%;font-family:monospace;font-size:8pt;color:#5C6C8E;padding:0 14mm;display:flex;justify-content:space-between'><span>GET HOME · TRAILER v2 · SCRIPT &amp; BEAT SHEET · MILESTONE v2-A</span><span><span class='pageNumber'></span> / <span class='totalPages'></span></span></div>")
        await b.close()
    print("wrote", PDF)

asyncio.run(main())
