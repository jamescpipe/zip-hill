# hop through every level and back twice on the finished, voiced file: leaks, errors, map, book pages
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
e=[]
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,e);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);E=pg.evaluate
    print('voice lines to add',E("VoiceMaker.missing().length"),'of',E("allLines(t=>G.fmt(t)).length"))
    E("Store.d.progress.dressed=true;UI.faces();window.live=0;const R=G.R,m=R.mesh.bind(R),f=R.free.bind(R);R.mesh=g=>{live++;return m(g)};R.free=x=>{if(x)live--;return f(x)};0")
    for r in range(3):
        o=[]
        for k in E("ORDER"):
            t=E("k=>{const a=performance.now();G.go(PLAY[k].make(k));return performance.now()-a|0}",k);E(STEP,40);o.append((k,t));E("UI.map()");E(STEP,3)
        print('round',r,'meshes alive',E("live"),'build ms',o)
    E("for(const k of ORDER)Store.d.progress.levels[k]={finished:1};UI.map()");E(STEP,4);shot(pg,'m');print('saved levels survive',E("Object.keys(Store.clean(JSON.parse(JSON.stringify(Store.d))).progress.levels).length"))
    for k in E("ORDER"):E("k=>UI.bookView(k)",k)
    print('errors',e);b.close()
