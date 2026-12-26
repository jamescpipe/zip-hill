import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[]
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100)
    pg.evaluate("Store.d.progress.dressed=true;G.bot=true;UI.faces();G.go(new Race('1-1'))")
    until(pg,"G.scene.mode==='payoff'&&G.scene.lights===5",1200);until(pg,"G.scene.mode==='ski'")
    for i in range(14):
        pg.evaluate(STEP,8);print(pg.evaluate("(()=>{const h=G.scene.h,P=G.scene.pops.at(-1);return [h.s,P.s,P.used,h.x,h.y-G.scene.course.y(h.s,h.x),h.vy,h.air].map(v=>typeof v==='number'?+v.toFixed(2):v)})()"))
    # wrong-first run: does the missed word come back?
    pg.evaluate("G.bot='wrong';G.go(new Race('1-1'))");seen=set()
    for i in range(3000):
        st=pg.evaluate(STEP,20);q=pg.evaluate("G.scene.q&&[G.scene.q.word,!!G.scene.q.extra,G.scene.lights]")
        if q and tuple(q) not in seen: seen.add(tuple(q));print(q)
        if st[0]=='title': break
    print(i,pg.evaluate("JSON.stringify(Store.d.words)"));b.close()
print(errs)
