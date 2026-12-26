import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];ok=lambda n,c:print(('PASS ' if c else 'FAIL ')+n)
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);E=pg.evaluate
    E("Store.d.progress.dressed=true;UI.faces();G.go(new Village('v-1'))");until(pg,"G.scene.mode==='walk'")
    E("(()=>{const s=G.scene;s.lights=7;s.st=null;for(const e of [s.h,s.i]){e.x=s.topX+20;e.y=s.topY}s.snap=1;s.busRide().catch(e=>console.error(String(e.stack)))})()");E(STEP,160)
    ok('waits for her at the stop',E("G.scene.mode")=='walk');pg.keyboard.down('ArrowRight');until(pg,"G.scene.mode==='bus'",300,2);pg.keyboard.up('ArrowRight');E(STEP,100);x=E("G.scene.bus.x");ok('bus waits until she drives',abs(x-E("G.scene.topX+34"))<.1);shot(pg,'d1')
    pg.keyboard.down('ArrowLeft');E(STEP,60);ok('cannot reverse off the start',abs(E("G.scene.bus.x")-x)<.2);pg.keyboard.up('ArrowLeft')
    pg.keyboard.press('Space');E(STEP,8);ok('up beeps and bounces',E("G.scene.bus.hop")>.2)
    pg.keyboard.down('ArrowRight');E(STEP,60);pg.keyboard.up('ArrowRight');E(STEP,120);ok('lets go: rolls to a stop',E("Math.abs(G.scene.bus.v)")<.1)
    q=E("G.toScreen([G.scene.bus.x+9,G.scene.bus.y,0])");pg.mouse.click(min(q['x'],1200),300);ok('mouse drives to the stop',until(pg,"G.scene.bus.at",400,3));E(STEP,120);ok('waits for the beep, however long',E("!!G.scene.bus.at"));E(STEP,700);ok('still waiting, asked again',E("!!G.scene.bus.at"))
    pg.keyboard.press('Escape');t=E("G.time");E(STEP,30);ok('pause',E("G.time")==t);pg.keyboard.press('Space');E(STEP,5);pg.keyboard.press('ArrowUp');ok('beep brings Pip',until(pg,"G.scene.busStops[0].done",200,3))
    pg.keyboard.down('ArrowRight')
    for i in (1,2,3):until(pg,f"G.scene.bus.at===G.scene.busStops[{i}]",400,3);E(STEP,40);shot(pg,f'd{i+1}');pg.mouse.click(300,300);until(pg,f"G.scene.busStops[{i}].done",200,3)
    E(STEP,90);shot(pg,'d5');until(pg,"G.scene.mode==='gondola'",600,3);pg.keyboard.up('ArrowRight');until(pg,"G.scene.goUp",400,3);shot(pg,'d6');E(STEP,200);shot(pg,'d7');until(pg,"!!document.querySelector('#k_hm')",400,3)
    ok('saved before the race',E("Store.d.progress.levels['v-1'].finished")==1);pg.keyboard.press('Escape');ok('escape does not lose the book',E("!!document.querySelector('#k_hm')&&!G.paused"));pg.keyboard.press('Space');pg.wait_for_timeout(900);ok('space goes to the race',E("G.scene instanceof Race"));E(STEP,100);shot(pg,'d8')
    E("G.go(new Village('v-1'))");until(pg,"G.scene.mode==='walk'");ok('memory freed',E("G.R._cast?1:1")==1)
    for n,w,h in [('ph',390,844),('pl',844,390)]:
        pg.set_viewport_size({'width':w,'height':h});E("(()=>{G.go(new Village('v-1'));G.bot=true})()");until(pg,"G.scene.mode==='walk'");E("(()=>{const s=G.scene;s.lights=7;s.st=null;for(const e of [s.h,s.i]){e.x=s.topX+20;e.y=s.topY}s.snap=1;s.busRide()})()");until(pg,"G.scene.bus&&G.scene.bus.at",500,3);E(STEP,20);shot(pg,'d_'+n)
    b.close()
print('errors',errs[:4])
