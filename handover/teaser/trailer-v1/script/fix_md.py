import re
BT = chr(96)
p='trailer-v1-script.md'; s=open(p).read()
s=s.replace("Times are approximate. Durations in brackets are measured draft-take lengths.","Times are approximate. Each line's measured draft-take length is recorded as " + BT + "dur_s" + BT + " in " + BT + "lines.json" + BT + ".")
lines=s.split("\n")
for i,l in enumerate(lines):
    if l.startswith("| ") and re.search(r"\| \d:\d\d to \d:\d\d \|", l):
        lines[i]=re.sub(r"(\d:\d\d) to (\d:\d\d)", "\\1 – \\2", l)
open(p,'w').write("\n".join(lines))
p='render_pdf.py'; s=open(p).read()
if "break-after: avoid" not in s:
    s=s.replace("h3 { font-size: 15pt;","h2, h3 { break-after: avoid; }\nth { white-space: nowrap; }\nh3 { font-size: 15pt;",1)
    s=s.replace("tr { break-inside: avoid; }","tr { break-inside: avoid; }\ntable:not(.beat) td:nth-child(2) { white-space:nowrap; }\ntable:not(.beat) td:first-child { white-space:nowrap; }",1)
open(p,'w').write(s)
print("ok")
