# robot plays the given levels from start to Hill Book. usage: t_play.py [--wrong] [--shots dir n] id id ...
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
a=sys.argv[1:];wrong='--wrong' in a;a=[x for x in a if x!='--wrong'];sd=None;f=None
if '--file' in a:i=a.index('--file');f=a[i+1];del a[i:i+2]
if '--shots' in a:i=a.index('--shots');sd,sn=a[i+1],int(a[i+2]);del a[i:i+3]
errs=[];bad=0
with sync_playwright() as p:
    b=launch(p);v={'width':1280,'height':720} if sd else {'width':480,'height':270};pg=b.new_page(viewport=v);setup(pg,errs);pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto('file://'+f if f else GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100)
    pg.evaluate("Store.d.progress.dressed=true;Store.d.settings.openAll=true;UI.faces();window.said=new Set();const o=G.say.bind(G);G.say=(t,q)=>{said.add(G.fmt(t));return o(t,q)};G.bot=%s"%("'wrong'" if wrong else 'true'))
    ids=pg.evaluate("ORDER.filter(k=>PLAY[k]&&!LEVELS[k].book)") if a==['all'] else a
    if 'half1' in a or 'half2' in a:
        L=pg.evaluate("ORDER.filter(k=>PLAY[k]&&!LEVELS[k].book)");ids=L[('half2' in a)::2]
    for k in ids:
        pg.evaluate("k=>G.go(PLAY[k].make(k))",k);t0=pg.evaluate("G.time");n=0
        for i in range(2600):
            pg.evaluate(STEP,12)
            if sd and i%sn==0 and n<40:shot(pg,f'{sd}/{k}_{n:02d}');n+=1
            if pg.evaluate("!!document.querySelector('.book')"):break
        ok=pg.evaluate("k=>!!(Store.d.progress.levels[k]||{}).finished",k);bad+=not ok;print('ok  ' if ok else 'FAIL',k,pg.evaluate("G.time|0")-int(t0),'s',errs[-1:] if errs else '',flush=True);pg.evaluate("UI.map()")
    print('unlisted lines:',pg.evaluate("(()=>{const h=new Set(allLines(G.fmt).map(t=>Voice.norm(t)));return [...said].filter(t=>!h.has(Voice.norm(t))&&!(pieces(t)||[]).every(x=>h.has(Voice.norm(x)))||(!h.has(Voice.norm(t))&&!pieces(t))).slice(0,12)})()"));b.close()
print('ALL PLAYED' if not bad else f'{bad} FAILED',errs[:4])
