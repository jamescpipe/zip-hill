import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];bad=[]
def ok(n,c):
    print(('PASS ' if c else 'FAIL ')+n,flush=True)
    if not c: bad.append(n)
NEW="G.go(PLAY['k-1'].make('k-1'))"
PLANK="G.scene.mode==='plank'"
PICK="G.scene.mode==='choose'&&!!G.scene.ch"
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);E=pg.evaluate
    E("""()=>{Store.d.progress.dressed=true;UI.faces();window.said=new Set();const o=G.say.bind(G);G.say=(t,q)=>{said.add(Voice.norm(G.fmt(t)));return o(t,q)};window.snds=[];const n=G.snd.bind(G);G.snd=c=>{snds.push(c);return n(c)};
      window.live=0;const m=G.R.mesh.bind(G.R),f=G.R.free.bind(G.R);G.R.mesh=g=>{live++;return m(g)};G.R.free=x=>{if(x&&!x._f){x._f=1;live--}return f(x)}}""")
    sky=E("JSON.stringify([G.R.sky,G.R.light,G.R.fog])")
    for bot in ("true","'wrong'"):
        E("(b)=>{Store.d.progress.levels={};Store.d.words={};G.bot=b;window.pos=[];%s;const st=UI.strip.bind(UI);window.t0=G.time;const s=G.scene,u=s.update.bind(s);window.nan=0;s.update=d=>{u(d);if(![...s.cam.eye,...s.cam.at,...s.p,...s.im.p].every(Number.isFinite))nan++;const i=s.order().indexOf('hero');if(pos[pos.length-1]!==i)pos.push(i)}}"%NEW,True if bot=="true" else 'wrong')
        done=until(pg,"!G.scene.hill&&!!document.querySelector('#k_ok')",3000,12);ok('bot %s finishes'%bot,done);print('  game seconds',E("G.time-t0|0"))
        ok('  saved, 6 words and a sentence',E("Store.d.progress.levels['k-1'].finished")==1 and E("Object.keys(Store.d.words||{}).length")>=7);ok('  passes one friend at a time and is first',E("pos")==[4,3,2,1,0]);ok('  no broken numbers',E("nan")==0);E(STEP,30);pg.wait_for_timeout(400);E("UI.show('')")
        if bot=='true': ok('  each letter sounds once',E("snds.join('')").startswith('mud'))
    ok('sky, light and fog are put back',E("(()=>{G.go(new Stage('title'));return JSON.stringify([G.R.sky,G.R.light,G.R.fog])})()")==sky)
    ok('every line is in the voice list',E("(()=>{const have=new Set(allLines(t=>G.fmt(t)).map(t=>Voice.norm(t)));return [...said].filter(t=>!have.has(t)&&!(pieces(t)||['~']).every(x=>have.has(Voice.norm(x))))})()")==[])
    # real keys
    E("()=>{G.bot=null;%s}"%NEW);until(pg,"G.scene.mode==='ride'");pg.keyboard.down('ArrowRight');E(STEP,40);x=E("G.scene.h.x");pg.keyboard.up('ArrowRight');pg.keyboard.down('ArrowLeft');E(STEP,44);x2=E("G.scene.h.x");ok('steers both ways inside the banks',x>.8 and x2<x-1.5 and abs(x)<3 and abs(x2)<3);pg.keyboard.up('ArrowLeft')
    until(pg,"!G.scene.h.air",60,2);pg.keyboard.press('ArrowUp');E(STEP,5);ok('up hops',E("!!G.scene.h.air"))
    pg.keyboard.press('Escape');q=E("[G.time,G.scene.h.s]");E(STEP,30);ok('pause freezes',E("[G.time,G.scene.h.s]")==q);pg.keyboard.press('Escape');E(STEP,3);ok('and carries on',E("G.time")>q[0])
    until(pg,PLANK);E(STEP,30);s=E("G.scene.h.s");E(STEP,1500);ok('doing nothing at the letters is safe',E(PLANK) and abs(E("G.scene.h.s")-s)<.6)
    pg.keyboard.down('ArrowRight');E(STEP,40);pg.keyboard.up('ArrowRight');E(STEP,60);s=E("G.scene.h.s");E(STEP,60);ok('letting go stops the bike',E("G.scene.h.s")-s<.2);pg.keyboard.down('ArrowRight');until(pg,"G.scene.st.b.every(z=>z.on)",200,5);pg.keyboard.up('ArrowRight');ok('holding right lights all the letters',E("G.scene.st.b.every(z=>z.on)"))
    until(pg,PICK);pg.keyboard.press('Space');E(STEP,30);ok('a mashed key cannot answer',E(PICK) and E("G.scene.lights")==0);E(STEP,1500);ok('doing nothing is safe',E(PICK) and E("G.scene.lights")==0)
    for _ in range(3):
        if E("G.scene.ch.sel>=0&&G.scene.ch.list[G.scene.ch.sel].id==='mud'"): break
        pg.keyboard.press('ArrowRight' if E("G.scene.ch.sel<G.scene.ch.list.findIndex(c=>c.id==='mud')") else 'ArrowLeft');E(STEP,10)
    ok('arrows ring the picture',E("G.scene.ch.list[G.scene.ch.sel].id")=='mud');pg.keyboard.press('ArrowUp');E(STEP,20);ok('keys choose it',E("G.scene.lights")==1);ok('payoff inside half a second',E("!!G.scene.pay"));ok('rides on',until(pg,"G.scene.h.s>300",400,5))
    until(pg,"G.scene.mode==='choose'&&G.scene.k===1",400,5);ok('no star is missed',E("G.scene.stars.filter(s=>s.s<G.scene.h.s-6&&!s.got).length")==0)
    # leaving mid-level
    E("()=>{%s}"%NEW);E(STEP,60);E("G.go(new Stage('title'))");E(STEP,30);n0=E("live");E("()=>{G.bot=true;%s}"%NEW);until(pg,"G.scene.pay&&G.scene.mode==='pay'",500,5);E("G.bot=null;said.clear();G.go(new Stage('title'))");E(STEP,400);ok('leaving leaks nothing',E("live")==n0);ok('and stays silent',E("said.size")==0)
    # mouse only, at three window sizes
    for w,h in((1280,720),(844,390),(390,844)):
        pg.set_viewport_size({'width':w,'height':h});E("()=>{%s}"%NEW);until(pg,"G.scene.mode==='ride'");pg.mouse.click(w*.8,h*.4);E(STEP,20);a=E("G.scene.h.x");ok(f'{w}x{h}: tap steers',a>0);until(pg,PLANK);E(STEP,30)
        for i in range(40):
            if E("G.scene.st.b.every(z=>z.on)"): break
            if i==4: shot(pg,f'bike/p{w}')
            pg.mouse.click(w*.6,h*.4);E(STEP,40)
        ok('  clicks ride over the letters',E("G.scene.st.b.every(z=>z.on)"));until(pg,PICK);E(STEP,90);shot(pg,f'bike/m{w}')
        J="(()=>{const s=G.scene,H=s.hill,f=(m,p)=>{const q=G.toScreen(M.pt(m,p));return[q.x,q.y]};return[...s.st.b.map((_,i)=>s.spot(H.C[0]+10.5,(i-1)*2.34,6.12)).flatMap(m=>[f(m,[-1.1,1.1,1]),f(m,[1.1,-1.1,1])]),...s.ch.list.flatMap(o=>[f(s.spot(H.C[0]+9,o.x),[-1.75,3.8,0]),f(s.spot(H.C[0]+9,o.x),[1.75,.2,0])])]})()"
        ok('  word and pictures fully on screen',all(0<=x<=w and h*.05<=y<=h*.82 for x,y in E(J)))
        q=E("(()=>{const s=G.scene,o=s.ch.list.find(c=>c.id==='mud'),p=G.toScreen(M.pt(s.spot(s.hill.C[0]+9,o.x),[0,2,0]));return[p.x,p.y]})()");pg.mouse.click(*q);E(STEP,20);ok('  click picks the picture',E("G.scene.lights")==1)
    # the end, at two shapes
    for w,h in((390,844),(1280,720)):
        pg.set_viewport_size({'width':w,'height':h});E("()=>{G.bot=true;%s;const s=G.scene;s.k=6;s.riv.forEach(r=>r.passed=true);s.station=async()=>{};s.stop=s.hill.end;s.h.s=s.hill.end-40}"%NEW);until(pg,"G.scene.pics&&G.scene.lights>0&&G.scene.pics.some(c=>c.sel>.95)",900,5);shot(pg,f'bike/e{w}')
        ok(f'{w}x{h}: sentence fits',all(0<=x<=w and y>=h*.05 for x,y in E("(()=>{const s=G.scene,f=p=>{const q=G.toScreen(M.pt(s.spot(s.hill.end+9,p[0]),[0,p[1],0]));return[q.x,q.y]};return[[-6,7.9],[6,7.9],[-4.6,10.1],[4.6,10.1]].map(f)})()")))
    # heaviest moments
    E("()=>{G.bot=true;%s;window.dc=[0,0,0,0]}"%NEW)
    for i in range(500):
        E(STEP,16);r=E("(()=>{if(!G.scene.hill)return null;const R=G.R;R.q.length=0;G.scene.draw();const r=[R.q.length,R.q.reduce((a,d)=>a+(d.mesh.n/3|0),0)];R.q.length=0;if(r[0]>dc[0]){dc[0]=r[0];dc[2]=G.scene.h.s|0}if(r[1]>dc[1]){dc[1]=r[1];dc[3]=G.scene.h.s|0}return r})()")
        if r is None: break
    d=E("dc");ok(f'light to draw: {d[0]} calls (at {d[2]}), {d[1]//1000}k triangles (at {d[3]})',d[0]<250 and d[1]<500000)
    ok('no console errors',not errs);b.close()
print('FAILED' if bad else 'ALL PASS',bad,errs[:4])
