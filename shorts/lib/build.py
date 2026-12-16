import sys,os
V=sys.argv[1];L=os.path.dirname(os.path.abspath(__file__))
h=open(L+'/head.html').read();c=open(L+'/common.js').read();s=open(V+'/scenes.js').read();f=open(L+'/foot.html').read()
open(V+'/anim.html','w').write(h+c+'\n'+s+'\n'+f)
