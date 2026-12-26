import sys,json;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[]
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.on('pageerror',lambda e:print('PE',e));pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100)
    d=pg.evaluate("CUR.map(c=>[c[0],c[2],LEVELS[c[0]].stops.map(q=>q.word+':'+q.kind[0]+(q.kind==='build'?q.slot:'')+'['+q.from.join('/')+']').join('  ')])")
    for r in d[:12]+d[36:46:3]+d[46:52]:print(*r)
    pg.evaluate("Store.d.progress.dressed=true;UI.faces();Store.d.settings.openAll=true;UI.map(3)");pg.evaluate(STEP,4);shot(pg,'cu0')
    pg.evaluate("G.bot=true;G.go(new Race('7-1'))");until(pg,"G.scene.mode==='slide'",900,3);pg.evaluate(STEP,40);shot(pg,'cu1');until(pg,"G.scene.ch",900,3);pg.evaluate(STEP,40);shot(pg,'cu2');until(pg,"G.scene.mode==='payoff'",400,2);pg.evaluate(STEP,50);shot(pg,'cu3')
    pg.evaluate("G.go(new Finale(LEVELS['7-4'],12))");until(pg,"G.scene.words.length&&G.scene.mode==='read'",900,2);pg.evaluate(STEP,60);shot(pg,'cu4')
    pg.evaluate("G.go(new Finale(LEVELS['5-6'],12))");until(pg,"G.scene.big",400,2);pg.evaluate(STEP,60);shot(pg,'cu5');until(pg,"G.scene.key",2500,3);pg.evaluate(STEP,30);shot(pg,'cu6');until(pg,"!!document.querySelector('.book')",900,3);pg.wait_for_timeout(300);shot(pg,'cu7')
    print('lines',pg.evaluate("allLines(G.fmt).length"),errs[:4]);b.close()
