import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];bad=[]
def ok(n,c):
    print(('PASS ' if c else 'FAIL ')+n,flush=True)
    if not c: bad.append(n)
NEW="G.go(PLAY['c-1'].make('c-1'))"
MODE=lambda m:"G.scene.mode==='%s'"%m
OPEN="G.scene.mode==='pick'&&G.scene.ch.open&&G.armed"
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);E=pg.evaluate
    E("""()=>{Store.d.progress.dressed=true;UI.faces();window.said=new Set();window.log=[];const o=G.say.bind(G);G.say=(t,q)=>{said.add(Voice.norm(G.fmt(t)));log.push(t);return o(t,q)};
      window.live=0;const m=G.R.mesh.bind(G.R),f=G.R.free.bind(G.R);G.R.mesh=g=>{live++;return m(g)};G.R.free=x=>{if(x&&!x._f){x._f=1;live--}return f(x)};window.L0=JSON.stringify([G.R.light,G.R.shadowSize])}""")
    # whole runs
    for bot in (True,'wrong'):
        E("(b)=>{Store.d.progress.levels={};Store.d.words={};G.bot=b;%s;window.t0=G.time}"%NEW,bot)
        ok(f'bot {bot} finishes',until(pg,"!G.scene.cast&&!!document.querySelector('#k_ok')",3000,12));print('  game seconds',E("G.time-t0|0"),'stars',E("Store.d.progress.stars"))
        w=E("Store.d.words");ok('  saved, 6 words and a sentence',E("Store.d.progress.levels['c-1'].finished")==1 and all(k in w for k in('bun','jam','nut','cup','red','ham','Gus had a ham bun.')))
        ok('  first try / helped recorded',all(w[k]['firstTry' if bot is True else 'helped']==1 for k in('bun','jam','nut','cup','red','ham')));ok('  light put back',E("JSON.stringify([G.R.light,G.R.shadowSize])===L0"))
        E(STEP,30);pg.wait_for_timeout(400);E("UI.show('')")
    ok('every line is in the voice list',E("(()=>{const have=new Set(allLines(t=>G.fmt(t)).map(t=>Voice.norm(t)));return [...said].filter(t=>!have.has(t)&&!(pieces(t)||['~']).every(x=>have.has(Voice.norm(x))))})()")==[]);print('  different lines',E("said.size"))
    # real keys
    E("()=>{G.bot=null;log.length=0;%s}"%NEW);until(pg,MODE('job'));E(STEP,1500);ok('doing nothing at the bell is safe',E(MODE('job')) and E("G.scene.lights")==0)
    pg.keyboard.press('ArrowUp');ok('up rings the bell, Gus comes',until(pg,"G.scene.view==='door'",60,3))
    until(pg,MODE('read'));E(STEP,20);pg.keyboard.press('Space');E(STEP,30);ok('up does not read for her',E("G.scene.st.b.every(z=>!z.on)"))
    pg.keyboard.press('ArrowRight');E(STEP,25);ok('right lights one letter',E("G.scene.st.b.map(z=>z.on)")==[True,False,False])
    pg.keyboard.press('Escape');q=E("[G.time,G.scene.t]");E(STEP,30);ok('pause freezes',E("[G.time,G.scene.t]")==q);pg.keyboard.press('Escape');E(STEP,3);ok('and carries on',E("G.time")>q[0])
    for _ in range(2):pg.keyboard.press('ArrowRight');E(STEP,30)
    ok('all three lit',E("G.scene.st.b.every(z=>z.on)"));pg.keyboard.press('Space');until(pg,MODE('pick'));pg.keyboard.press('Space');E(STEP,40);ok('a mashed key cannot answer',E(MODE('pick')) and not E("G.scene.ch.done"))
    ok('the order was never said',not any('bun' in x for x in E("log")));E(STEP,1500);ok('doing nothing at the choice is safe',E(OPEN) and E("G.scene.lights")==0)
    # two wrong answers by hand: kind words, fewer things, then the answer glows
    pick="""(id)=>{const C=G.scene.ch,i=C.list.findIndex(c=>c.id===id);return i-C.sel}"""
    def go(id):
        for _ in range(6):
            d=E(pick,id)
            if not d:break
            pg.keyboard.press('ArrowRight' if d>0 else 'ArrowLeft');E(STEP,8)
        pg.keyboard.press('ArrowUp');E(STEP,4)
    go('bus');ok('wrong: look again',until(pg,"log.includes('Not that one! Look again.')",60,3));until(pg,OPEN);ok('  one fewer thing',E("G.scene.ch.list.filter(c=>!c.gone).length")==2);go('nut');until(pg,OPEN);ok('  then the right one glows',E("G.scene.ch.list.filter(c=>!c.gone).map(c=>[c.id,c.hint])")==[['bun',1]]);E(STEP,40);shot(pg,'cafe/glow')
    n=E("G.scene.lights");go('bun');E(STEP,20);ok('right by keys, star inside half a second',n==0 and E("G.scene.lights")==1);ok('customer gets fed',until(pg,"G.scene.cast.bear.act==='wobble'",200,3))
    until(pg,"G.scene.jobK==='pour'&&"+MODE('job'),400,3);E(STEP,20)
    for _ in range(3):pg.keyboard.press('ArrowUp');E(STEP,40)
    ok('three presses fill the cup',E("G.scene.mug.lvl")==1);ok('next friend comes',until(pg,"G.scene.k===1",300,3))
    # leaving mid-level, at three different moments
    E("()=>{%s}"%NEW);E(STEP,60);E("G.go(new Stage('title'))");E(STEP,30);n0=E("live")
    for c in ("G.scene.view==='door'","G.scene.mode==='pick'","G.scene.cast.bear.act==='munch'","G.scene.jobK"):
        E("()=>{G.bot=true;%s}"%NEW);until(pg,c,600,4);E("G.bot=null;said.clear();G.go(new Stage('title'))");E(STEP,300);ok('leaving leaks nothing, stays silent: '+c[8:30],E("live")==n0 and E("said.size")==0)
    # mouse only, at three window sizes
    for w,h in((1280,720),(844,390),(390,844)):
        pg.set_viewport_size({'width':w,'height':h});E("()=>{G.bot=null;%s}"%NEW);until(pg,MODE('job'));E(STEP,20);pg.mouse.click(w*.5,h*.5);until(pg,MODE('read'));E(STEP,60)
        def seen(a,b,hud=1):
            x0,y0,x1,y1=E("([a,b])=>{const p=G.toScreen(a),q=G.toScreen(b);return[p.x,p.y,q.x,q.y]}",[a,b]);r=E("(()=>{const l=document.querySelector('#keybar').getBoundingClientRect(),p=document.querySelector('#pad button').getBoundingClientRect();return[l.right,l.bottom,p.top]})()")
            return 0<=x0 and x1<=w and y1<=r[2]+4 and (y0>=r[1]-2 or x0>=r[0]-6) and y0>0
        ok(f'{w}x{h}: letters clear of stars and buttons',seen([-2.4,7.2,-1.2],[2.4,5.6,-1.2]))
        for _ in range(3):pg.mouse.click(w*.5,h*.4);E(STEP,30)
        ok('  clicks light the letters',until(pg,OPEN,200,3));E(STEP,70);shot(pg,f'cafe/m{w}');ok('  card, face and choices all in view',seen([-2.4,7.2,-1.2],[2.4,5.6,-1.2]) and seen([-3.1,3.2,.4],[3.1,2.1,.4]))
        q=E("(()=>{const c=G.scene.ch.list.find(c=>c.id==='bun');return G.toScreen([c.x,2.8,.4])})()");pg.mouse.click(q['x'],q['y']);E(STEP,20);ok('  mouse serves it',E("G.scene.lights")==1)
    # cost
    pg.set_viewport_size({'width':1280,'height':720});E("()=>{G.bot=true;%s;window.dc=[0,0]}"%NEW)
    for i in range(500):
        E(STEP,14);r=E("(()=>{if(!G.scene.cast)return null;const R=G.R;R.q.length=0;G.scene.draw();const r=[R.q.length,R.q.reduce((a,d)=>a+(d.mesh.n/3|0),0)];R.q.length=0;dc=[Math.max(dc[0],r[0]),Math.max(dc[1],r[1])];return r})()")
        if r is None: break
    d=E("dc");ok(f'light to draw: {d[0]} calls, {d[1]//1000}k triangles',d[0]<250)
    ok('no console errors',not errs);b.close()
print('FAILED' if bad else 'ALL PASS',bad,errs[:4])
