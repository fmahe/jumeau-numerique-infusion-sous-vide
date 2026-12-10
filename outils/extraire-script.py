import sys,re
h=open(sys.argv[1],encoding='utf8').read()
blocks=[(m.start(1),m.end(1)) for m in re.finditer(r'<script>(.*?)</script>',h,re.S)]
i=int(sys.argv[2]); s,e=blocks[i]
open(sys.argv[3],'w',encoding='utf8').write(h[s:e])
for j,(s,e) in enumerate(blocks): print(j,s,e,e-s, h[s:s+80].replace('\n',' '))
