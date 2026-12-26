# independent review: play a level with the robot and photograph evenly through it. usage: live.py <file> <id> <outdir> <frames between shots> [wrong]
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
f,k,o,n=sys.argv[1:5];n=int(n);errs=[]
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.goto('file://'+f);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100)
    pg.evaluate(f"Store.d.progress.dressed=true;UI.faces();G.bot={'`wrong`' if len(sys.argv)>5 else 'true'};G.go(PLAY['{k}'].make('{k}'))")
    for i in range(80):
        pg.evaluate(STEP,n);end=pg.evaluate("!!document.querySelector('.book')");shot(pg,f'{o}/r{i:02d}')
        if end:break
    print('shots',i+1,'game seconds',pg.evaluate("G.time|0"),'lights',pg.evaluate("JSON.stringify(Store.d.progress.levels)"),'errors',errs[:3]);b.close()
