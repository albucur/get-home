
from docx import Document
import re
d=Document('/workspace/get-home/review-pack-v05.docx');print('images',len(d.inline_shapes))
t=' '.join(p.text for p in d.paragraphs)
for w in ['lesson','lecture','module','homework','Chapter']:
  print(w, len(re.findall(r'\b'+w+r'\b',t)))
for f in ['STATUS.md','HANDOVER.md','README.md','PATCH-LIST.md','LAYOUT-SPEC.md','PLANTS.md']:
  t=open('/workspace/get-home/app/'+f).read()
  for w in ['lesson','lecture','module','homework','Chapter']:
    for m in re.finditer(r'\b'+w+r'\b',t): print(f,w,t[max(0,m.start()-50):m.end()+20].replace('\n',' '))
