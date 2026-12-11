import sys,re,json,urllib.parse,subprocess
q=sys.argv[1]
h=subprocess.run(['curl','-s','-m','20','-A','Mozilla/5.0','-H','Accept-Language: en-US','https://www.youtube.com/results?search_query='+urllib.parse.quote(q)+'&hl=en&gl=US'],capture_output=True,text=True).stdout
m=re.search(r'var ytInitialData = (\{.*?\});</script>',h)
if not m: print('NO DATA',len(h),'sorry' in h);sys.exit()
d=json.loads(m.group(1));out=[]
def walk(o):
    if isinstance(o,dict):
        if 'videoRenderer' in o:
            v=o['videoRenderer'];g=lambda k:(v.get(k,{}).get('simpleText') or ''.join(r.get('text','') for r in v.get(k,{}).get('runs',[])))
            out.append((g('title'),g('ownerText'),g('viewCountText'),g('publishedTimeText')))
        for x in o.values(): walk(x)
    elif isinstance(o,list):
        for x in o: walk(x)
walk(d)
print('==',q)
for r in out[:8]: print(' |'.join(r))
