import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];bad=[]
def ok(n,c):
    print(('PASS ' if c else 'FAIL ')+n,flush=True)
    if not c: bad.append(n)
NEW="G.go(PLAY['s-1'].make('s-1'))"
PICK="G.scene.mode==='fork'&&!!G.scene.ch"
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);E=pg.evaluate
    E("""()=>{Store.d.progress.dressed=true;UI.faces();window.said=new Set();const o=G.say.bind(G);G.say=(t,q)=>{said.add(Voice.norm(G.fmt(t)));return o(t,q)};
      window.live=0;const m=G.R.mesh.bind(G.R),f=G.R.free.bind(G.R);G.R.mesh=g=>{live++;return m(g)};G.R.free=x=>{if(x&&!x._f){x._f=1;live--}return f(x)}}""")
    # whole runs
    for bot in ("true","'wrong'"):
        E("(b)=>{Store.d.progress.levels={};Store.d.words={};G.bot=b;%s;window.t0=G.time;window.mx=0}"%NEW,True if bot=="true" else 'wrong')
        done=until(pg,"!G.scene.hill&&!!document.querySelector('#k_ok')",3000,12);ok('bot %s finishes'%bot,done);print('  game seconds',E("G.time-t0|0"))
        ok('  saved, 6 words and a sentence',E("Store.d.progress.levels['s-1'].finished")==1 and E("Object.keys(Store.d.words||{}).length")>=7);E(STEP,30);pg.wait_for_timeout(400);E("UI.show('')")
    ok('every line is in the voice list',E("(()=>{const have=new Set(allLines(t=>G.fmt(t)).map(t=>Voice.norm(t)));return [...said].filter(t=>!have.has(t)&&!(pieces(t)||['~']).every(x=>have.has(Voice.norm(x))))})()")==[])
    # real keys
    E("()=>{G.bot=null;%s}"%NEW);until(pg,"G.scene.mode==='ride'");pg.keyboard.down('ArrowRight');E(STEP,40);x=E("G.scene.h.x");pg.keyboard.up('ArrowRight');pg.keyboard.down('ArrowLeft');E(STEP,40);ok('steers both ways inside the walls',x>.6 and E("G.scene.h.x")<x-1.5 and abs(x)<3);pg.keyboard.up('ArrowLeft')
    until(pg,"!G.scene.h.air",60,2);pg.keyboard.press('ArrowUp');E(STEP,5);ok('up hops',E("!!G.scene.h.air"))
    pg.keyboard.press('Escape');q=E("[G.time,G.scene.h.s]");E(STEP,30);ok('pause freezes',E("[G.time,G.scene.h.s]")==q);pg.keyboard.press('Escape');E(STEP,3);ok('and carries on',E("G.time")>q[0])
    until(pg,PICK);pg.keyboard.press('Space');E(STEP,30);ok('a mashed key cannot answer',E(PICK) and E("G.scene.k")==0)
    s=E("G.scene.h.s");E(STEP,1500);ok('doing nothing is safe',E(PICK) and E("G.scene.h.s")==s and E("G.scene.lights")==0)
    want=E("G.scene.arch[0].findIndex(c=>c.word==='cat')");pg.keyboard.press('ArrowRight' if want else 'ArrowLeft');E(STEP,10);ok('arrow rings the arch',E("G.scene.ch.sel")==want);pg.keyboard.press('ArrowUp');E(STEP,20);ok('keys open the path',E("G.scene.lights")==1);ok('payoff inside half a second',E("!!G.scene.pay"));ok('rides on',until(pg,"G.scene.h.s>300",400,5))
    # stars are easy
    until(pg,PICK+"&&G.scene.k===1",400,5);tot=E("G.scene.stars.filter(s=>s.s<G.scene.h.s-6).length");ok('no star is missed',E("G.scene.stars.filter(s=>s.s<G.scene.h.s-6&&!s.got).length")==0);print('  stars so far',tot)
    # leaving mid-level
    E("()=>{%s}"%NEW);E(STEP,60);E("G.go(new Stage('title'))");E(STEP,30);n0=E("live");E("()=>{%s}"%NEW);until(pg,"G.scene.h.s>240||(G.scene.ch&&(G.scene.ch.done=G.scene.ch.list.find(c=>c.word==='cat')),0)",500,5);E("said.clear();G.go(new Stage('title'))");E(STEP,400);ok('leaving leaks nothing',E("live")==n0);ok('and stays silent',E("said.size")==0)
    # mouse only, at three window sizes
    for w,h in((1280,720),(844,390),(390,844)):
        pg.set_viewport_size({'width':w,'height':h});E("()=>{%s}"%NEW);until(pg,"G.scene.mode==='ride'");pg.mouse.click(w*.8,h*.4);E(STEP,20);a=E("G.scene.h.x");pg.mouse.click(w*.5,h*.4);E(STEP,3);print('  tap steers',round(a,1));until(pg,PICK);E(STEP,50);shot(pg,f'sledge/m{w}')
        box=E("(()=>{const s=G.scene;return s.arch[0].map(c=>[[-3.2,6.7,0],[3.2,4.5,0]].map(p=>{const q=G.toScreen(M.pt(s.archAt(0,c),p));return[q.x,q.y]}))})()");ok(f'{w}x{h}: words fully on screen',all(0<=x<=w and h*.05<=y<=h*.8 for A in box for x,y in A))
        i=E("G.scene.arch[0].findIndex(c=>c.word==='cat')");A=box[i];pg.mouse.click((A[0][0]+A[1][0])/2,(A[0][1]+A[1][1])/2);E(STEP,20);ok('  mouse opens the path',E("G.scene.lights")==1)
    # heaviest moments: draw calls and triangles
    pg.set_viewport_size({'width':1280,'height':720});E("()=>{G.bot=true;%s;window.dc=[0,0];const o=G.R.render;}"%NEW)
    for i in range(420):
        E(STEP,14);r=E("(()=>{if(!G.scene.hill)return null;const R=G.R;R.q.length=0;G.scene.draw();const r=[R.q.length,R.q.reduce((a,d)=>a+(d.mesh.n/3|0),0)];R.q.length=0;dc=[Math.max(dc[0],r[0]),Math.max(dc[1],r[1])];return r})()")
        if r is None: break
    d=E("dc");ok(f'light to draw: {d[0]} calls, {d[1]//1000}k triangles',d[0]<250)
    ok('no console errors',not errs);b.close()
print('FAILED' if bad else 'ALL PASS',bad,errs[:4])
