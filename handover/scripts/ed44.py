
p='/workspace/get-home/app/assets/js/kit/deck.js';s=open(p).read()
a="'All the laws \\u00b7 '"
print('count',s.count(a))
s=s.replace(a,"'Laws \\u00b7 '",1)
open(p,'w').write(s)
