# every line the village and bus actually speak must be in the list the voice maker uses
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[]
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':640,'height':360});setup(pg,errs);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100)
    pg.evaluate("window.said=new Set();const o=G.say.bind(G);G.say=(t,q)=>{said.add(Voice.norm(G.fmt(t)));return o(t,q)};0")
    for bot in ("true","'wrong'"):
        pg.evaluate(f"Store.d.progress.dressed=true;Store.d.progress.levels={{}};G.bot={bot};UI.faces();G.go(new Village('v-1'))");print('finished',until(pg,"!!document.querySelector('#k_hm')",3000,12))
        pg.evaluate("UI.show('')")
    print('not in list:',pg.evaluate("(()=>{const have=new Set(allLines(t=>G.fmt(t)).map(t=>Voice.norm(t)));return [...said].filter(t=>!have.has(t))})()"),'said',pg.evaluate("said.size"))
    b.close()
print('errors',errs[:3])
