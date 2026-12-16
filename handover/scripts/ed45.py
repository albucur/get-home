
p='/workspace/get-home/app/assets/js/kit/deck.js';s=open(p).read()
for a,b in [("'Laws \\u00b7 '+n(laws)]","'Laws \\u00b7 '+n(laws).replace(' decrypted','')]"),
            ("['blueprints','BLUEPRINTS','Live drawings \\u00b7 '+n(bps)]","['blueprints','BLUEPRINTS','Drawings \\u00b7 '+n(bps).replace(' decrypted','')]")]:
    print(s.count(a)); s=s.replace(a,b,1)
open(p,'w').write(s)
