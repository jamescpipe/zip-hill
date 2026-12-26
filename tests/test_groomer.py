import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];bad=[]
def ok(n,c):
    print(('PASS ' if c else 'FAIL ')+n,flush=True)
    if not c: bad.append(n)
NEW="G.go(PLAY['g-1'].make('g-1'))"
TR="G.scene.mode==='trace'&&G.scene.tr&&G.scene.tr.go"
OPEN="!!(G.scene.ch&&G.scene.ch.open)"
CHK="(p=>{const q=G.toScreen(p);return[q.x,q.y]})"
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);E=pg.evaluate
    E("""()=>{Store.d.progress.dressed=true;UI.faces();window.said=new Set();const o=G.say.bind(G);G.say=(t,q)=>{said.add(Voice.norm(G.fmt(t)));return o(t,q)};
      window.snds=[];const s=G.snd.bind(G);G.snd=c=>{snds.push(c);return s(c)};
      window.live=0;const m=G.R.mesh.bind(G.R),f=G.R.free.bind(G.R);G.R.mesh=g=>{live++;return m(g)};G.R.free=x=>{if(x&&!x._f){x._f=1;live--}return f(x)};
      window.tx=0;const T=G.R.gl,c=T.createTexture.bind(T),d=T.deleteTexture.bind(T);T.createTexture=()=>{tx++;return c()};T.deleteTexture=x=>{tx--;return d(x)};window.look0=JSON.stringify([G.R.light,G.R.fog,G.R.sky])}""")
    # whole runs, by itself, right first time and wrong first time
    for bot in (True,'wrong'):
        E("(b)=>{Store.d.progress.levels={};Store.d.words={};snds.length=0;G.bot=b;%s;window.t0=G.time}"%NEW,bot)
        ok(f'bot {bot} finishes',until(pg,"!G.scene.plots&&!!document.querySelector('#k_ok')",4000,12));print('  game seconds',E("G.time-t0|0"))
        ok('  saved, 6 words and a sentence',E("Store.d.progress.levels['g-1'].finished")==1 and E("Object.keys(Store.d.words||{}).length")==7)
        if bot is True: ok('  letters drawn in order',E("snds.join('')").startswith('catcath') )
        ok('  day sky, light and fog are back',E("JSON.stringify([G.R.light,G.R.fog,G.R.sky])===look0"));E(STEP,30);pg.wait_for_timeout(300);E("UI.show('')")
    ok('every line is in the voice list',E("(()=>{const have=new Set(allLines(t=>G.fmt(t)).map(t=>Voice.norm(t)));return [...said].filter(t=>!have.has(t)&&!(pieces(t)||['~']).every(x=>have.has(Voice.norm(x))))})()")==[])
    # real keys, first word
    E("()=>{G.bot=null;Store.d.words={};%s}"%NEW);until(pg,TR);E(STEP,30);ok('nothing moves until she drives',E("G.scene.tr.s")==0)
    E(STEP,1500);ok('doing nothing is safe',E(TR) and E("G.scene.tr.s")==0 and E("G.scene.lights")==0)
    pg.keyboard.down('ArrowRight');E(STEP,40);s=E("G.scene.tr.s");ok('hold right drives',s>1.5);pg.keyboard.press('Escape');q=E("[G.time,G.scene.tr.s]");E(STEP,30);ok('pause freezes',E("[G.time,G.scene.tr.s]")==q);pg.keyboard.press('Escape');E(STEP,3);ok('and carries on',E("G.time")>q[0])
    pg.keyboard.up('ArrowRight');E(STEP,40);s=E("G.scene.tr.s");E(STEP,60);ok('letting go stops',abs(E("G.scene.tr.s")-s)<.05)
    pg.keyboard.down('ArrowUp');ok('up drives too; three letters made',until(pg,"G.scene.mode==='light'",900,6));pg.keyboard.up('ArrowUp');until(pg,"G.time>G.scene.open&&G.scene.pk&&G.scene.mv.done");E(STEP,30);ok('no letter lights by itself',E("G.scene.nLit")==0)
    for i in range(3): pg.keyboard.press('ArrowRight');E(STEP,26);ok(f'  press {i+1} lights letter {i+1}',E("G.scene.st.b.filter(l=>l.on).length")==i+1)
    until(pg,"!!G.scene.ch");pg.keyboard.press('Space');pg.keyboard.press('Space');until(pg,OPEN);E(STEP,30);ok('a mashed key cannot answer',E(OPEN) and E("G.scene.ch.sel")==-1)
    pg.keyboard.press('ArrowUp');E(STEP,4);ok('up alone only rings a picture',E(OPEN) and E("G.scene.ch.sel")>=0);want=E("G.scene.ch.list.findIndex(c=>c.id==='cat')")
    while E("G.scene.ch.sel")!=want: pg.keyboard.press('ArrowRight' if E("G.scene.ch.sel")<want else 'ArrowLeft');E(STEP,4)
    pg.keyboard.press('ArrowUp');E(STEP,24);ok('keys pick the cat, payoff at once',E("G.scene.lights")==1 and E("!!G.scene.kit") and E("Store.d.words.cat!==undefined"))
    # leaving mid-level
    E("()=>{%s}"%NEW);E(STEP,60);E("G.go(new Stage('title'))");E(STEP,30);n0,x0=E("live"),E("tx");E("()=>{G.bot=true;%s}"%NEW);until(pg,"G.scene.mode==='pay'",900,8);E("G.bot=null;said.clear();G.go(new Stage('title'))");E(STEP,400);ok('leaving leaks no meshes or textures',E("live")==n0 and E("tx")<=x0+40);x1=E("tx");E("()=>{G.bot=true;%s}"%NEW);until(pg,"G.scene.mode==='pay'",900,8);E("G.bot=null;said.clear();G.go(new Stage('title'))");E(STEP,200);ok('  second time adds none',E("tx")==x1 and E("live")==n0);ok('and stays silent',E("said.size")==0);ok('sky is back',E("JSON.stringify([G.R.light,G.R.fog,G.R.sky])===look0"))
    # mouse only, three window sizes: hold on the snow, drag along, click letters and picture
    for w,h in((1280,720),(844,390),(390,844)):
        pg.set_viewport_size({'width':w,'height':h});E("()=>{%s}"%NEW);until(pg,TR);E(STEP,70);fin=True;top=1e9;bot_=0;L=1e9;Rr=0
        lim=E("document.querySelector('#pad').getBoundingClientRect().top")
        box=E("(()=>{const l=G.scene.tr.l;return[].concat(...l.S.map(T=>T.P.map(p=>G.toScreen(G.scene.pos(l.X+p.x,p.v))).map(q=>[q.x,q.y])))})()");ok(f'{w}x{h}: whole letter on screen',all(0<=x<=w and h*.03<=y<=lim for x,y in box));shot(pg,f'groomer/m{w}a')
        g=box[0];pg.mouse.move(*g);pg.mouse.down();E(STEP,30);a=E("G.scene.tr.s");ok('  press and hold drives',a>.8)
        # drag round the letter, one point at a time
        for i in range(0,len(box),4): pg.mouse.move(*box[i]);E(STEP,5)
        for i in range(400):
            if E("G.scene.mode==='light'"): break
            E(STEP,12)
        pg.mouse.up();ok('  mouse draws the word',E("G.scene.mode==='light'"));until(pg,"G.scene.mv.done&&G.time>G.scene.open+.2")
        E(STEP,40);wb=E("[].concat(...G.scene.P.L.map(l=>[].concat(...l.S.map(T=>T.P.map(p=>{const q=G.toScreen(G.scene.pos(l.X+p.x,p.v));return[q.x,q.y]})))))");ok('  whole word on screen',all(0<=x<=w and h*.06<=y<=lim for x,y in wb))
        for i in range(3): pg.mouse.click(w*.5,h*.45);E(STEP,26)
        until(pg,OPEN);E(STEP,70);shot(pg,f'groomer/m{w}b')
        cs=E("G.scene.ch.list.map(c=>{const a=G.toScreen([c.x,c.y,c.z]),b=G.toScreen([c.x,c.y+G.scene.ch.B,c.z]);return[a.x,a.y,a.y-b.y,c.id]})");ok('  pictures on screen, clear of the pad',all(r<=x<=w-r and r*.9<=y<=lim-r for x,y,r,_ in cs));print('   ',[[round(q) for q in c[:3]] for c in cs])
        c=[c for c in cs if c[3]=='cat'][0];pg.mouse.click(c[0],c[1]);E(STEP,24);ok('  mouse picks the cat',E("G.scene.lights")==1);E(STEP,150);shot(pg,f'groomer/m{w}c')
    # sentence fits at phone sizes
    for w,h in((844,390),(390,844)):
        pg.set_viewport_size({'width':w,'height':h});E("()=>{G.bot=true;%s}"%NEW);until(pg,"G.scene.sen&&G.scene.mode==='pick'&&G.scene.ch.open",3000,8);E(STEP,20);lim=E("document.querySelector('#pad').getBoundingClientRect().top")
        q=E("G.scene.sen.w.map(z=>[[-3.2,-1.7],[3.2,1.7]].map(d=>{const q=G.toScreen([z.x+d[0],z.y+d[1],z.z]);return[q.x,q.y]}))");shot(pg,f'groomer/m{w}s');ok(f'{w}x{h}: sentence on screen',all(-1<=x<=w+1 and 0<=y<=lim for a in q for x,y in a));E("G.bot=null")
    # heaviest moments
    pg.set_viewport_size({'width':1280,'height':720});E("()=>{G.bot=true;%s;window.dc=[0,0,'']}"%NEW)
    for i in range(700):
        E(STEP,20);r=E("(()=>{if(!G.scene.plots)return null;const R=G.R;R.q.length=0;G.scene.draw(0);const r=[R.q.length,R.q.reduce((a,d)=>a+(d.mesh.n/3|0),0)];R.q.length=0;if(r[0]>dc[0])dc[2]=G.scene.mode+G.scene.lights;dc[0]=Math.max(dc[0],r[0]);dc[1]=Math.max(dc[1],r[1]);return r})()")
        if r is None: break
    d=E("dc");ok(f'light to draw: {d[0]} calls ({d[2]}), {d[1]//1000}k triangles',d[0]<250)
    ok('no console errors',not errs);b.close()
print('FAILED' if bad else 'ALL PASS',bad,errs[:4])
