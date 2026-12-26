# the short books. usage: t_books.py [quick] ; file: /home/claude/game/dev/books.html (or --file X)
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
a=sys.argv[1:];F='/home/claude/game/dev/books.html'
if '--file' in a:i=a.index('--file');F=a[i+1];del a[i:i+2]
quick='quick' in a;errs=[];bad=[]
def ok(c,t):
    print('ok  ' if c else 'FAIL',t,flush=True)
    if not c:bad.append(t)
def page(b,w=480,h=270):
    pg=b.new_page(viewport={'width':w,'height':h});setup(pg,errs);pg.goto('file://'+F);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100)
    pg.evaluate("""()=>{Store.d.progress.dressed=true;Store.d.settings.openAll=true;UI.faces();window.said=[];const o=G.say.bind(G);G.say=(t,q)=>{said.push(G.fmt(t));return o(t,q)}}""");return pg
go=lambda pg,k,bot='null':pg.evaluate(f"(delete document.body.dataset.done,G.bot={bot},said.length=0,G.go(PLAY['{k}'].make('{k}')))")
done="document.body.dataset.done"
UNL="(()=>{const h=new Set(allLines(G.fmt).map(t=>Voice.norm(t)));return [...new Set(said)].filter(t=>!h.has(Voice.norm(t)))})()"
S="G.scene"
with sync_playwright() as p:
    b=launch(p);pg=page(b)
    n=pg.evaluate("BOOKS.length");books=['r-%d'%i for i in range(1,n+1)]
    miss=pg.evaluate("BOOKS.flatMap(b=>b[3].map((_,i)=>'r'+b[0].slice(2)+'p'+i)).filter(k=>!SCN[k])");ok(not miss,f'every page has a picture {miss}')
    miss=pg.evaluate("BOOKS.map(b=>'cover'+b[0].slice(2)).filter(k=>!SCN[k])");ok(not miss,f'every cover has a picture {miss}')
    mv=pg.evaluate("Object.keys(SCN).filter(k=>/^r\\d/.test(k)).flatMap(k=>{const S=SCN[k],n={},ids=[...(S.items||[]),...(S.cast||[])].map(e=>{const w=e[0].replace('.','');n[w]=(n[w]||0)+1;return n[w]>1?w+'#'+(n[w]-1):w});return (S.act||[]).flatMap(c=>[...(MOVES[c[1]]?[]:[k+' move '+c[1]]),...c[0].split('+').filter(w=>w!=='*'&&!ids.includes(w)).map(w=>k+' who '+w),...(c[1]==='pose'&&!POSES[typeof c[3]==='string'?c[3]:c[3].pose]?[k+' pose']:[])])})");ok(not mv,f'moves and names all exist {mv[:6]}')
    signs=pg.evaluate("[...new Set(Object.keys(SCN).filter(k=>/^(r\\d|cover)/.test(k)).flatMap(k=>(Array.isArray(SCN[k])?SCN[k]:SCN[k].items||[]).map(e=>e[0].replace('.',''))))].filter(w=>!hasThing(w)&&!PROPS[w])");ok(not signs,f'no picture falls back to a word sign {signs}')
    # robot, right and helped
    for k in (books[:3] if quick else books):
        go(pg,k,"true" if int(k[2:])%3 else "'wrong'");r=until(pg,done,700,12);t=pg.evaluate("G.time|0");ok(r and pg.evaluate(f"Store.d.progress.levels['{k}'].finished===1"),f'robot reads {k} and it is saved');u=pg.evaluate(UNL);ok(not u,f'{k} lines are all listed {u}');pg.evaluate(STEP,60);pg.wait_for_timeout(700);pg.evaluate(STEP,10);ok(pg.evaluate("G.scene instanceof Stage&&!!document.querySelector('.mapw')"),f'{k} ends on the map')
    ok(pg.evaluate("Object.values(Store.d.words).some(w=>w.helped)"),'help is recorded')
    # no speech before she reads; right key only
    go(pg,'r-1');until(pg,S+".mode==='read'",300,3);pg.evaluate("said.length=0");pg.evaluate(STEP,200);ok(pg.evaluate("said.length")==0,'silent while she reads')
    def key(k,n=8):pg.keyboard.down(k);pg.keyboard.up(k);pg.evaluate(STEP,n)
    keys=0;seen=set()
    while keys<120 and not pg.evaluate(done):
        until(pg,"!G.scene.mode||G.scene.mode!=='turn'&&G.scene.mode!=='show'",400,4);key('ArrowRight',22);keys+=1;seen.add(pg.evaluate(S+".pg"))
    ok(bool(pg.evaluate(done)) and seen>={0,1,2,3},f'right arrow alone reads the whole book ({keys} presses)')
    # help and back
    go(pg,'r-7','true');until(pg,S+".pg===1&&G.scene.mode==='read'",900,5);pg.evaluate("G.bot=null;said.length=0;G.press.length=0");w0=pg.evaluate(S+".at");pg.evaluate(STEP,60);w0=pg.evaluate(S+".at");key('ArrowUp',12);ok(pg.evaluate("said.length===1")and pg.evaluate(S+".at")==w0,'up says the word, does not read it for her '+str(pg.evaluate("said")))
    key('ArrowLeft',10);until(pg,S+".pg===0&&G.scene.mode==='done'",300,4);ok(pg.evaluate(S+".pg===0&&G.scene.words.every(w=>w.on)"),'left goes back to a page already read');pg.evaluate(STEP,24);key('ArrowRight',10);until(pg,S+".pg===1&&G.scene.mode==='read'",300,4);ok(pg.evaluate(S+".pg===1"),'and right comes forward again')
    # pause
    pg.evaluate(STEP,30);t0=pg.evaluate("G.time");pg.keyboard.press('Escape');q=pg.evaluate("Voice.log.length");pg.evaluate(STEP,60);ok(pg.evaluate("G.paused&&G.time")==t0,'pause freezes');pg.keyboard.press('Escape');pg.evaluate(STEP,30);ok(pg.evaluate("!G.paused")and pg.evaluate("Voice.log.length")==q,'going on does not give the word away')
    # leaving in the middle: nothing leaks, nothing speaks
    pg.evaluate("""()=>{const gl=G.R.gl;window.C={};for(const[k,d]of[['VertexArray','a'],['Buffer','b'],['Texture','t']]){C[d]=0;const c=gl['create'+k].bind(gl),x=gl['delete'+k].bind(gl);gl['create'+k]=()=>{C[d]++;return c()};gl['delete'+k]=o=>{if(o)C[d]--;return x(o)}}}""")
    L=[]
    for _ in range(3):
        go(pg,'r-10','true');until(pg,S+".pg===3&&G.scene.pop>.4",700,8);pg.evaluate("G.scene.draw(0)");pg.evaluate("G.bot=null;UI.map()");pg.evaluate("said.length=0");pg.evaluate(STEP,120);L.append((pg.evaluate("[C.a,C.b,C.t]"),pg.evaluate("said.length")))
    ok(L[1][0]==L[2][0],f'leaving mid-book leaks nothing {L}');ok(all(x[1]==0 for x in L),'and stays silent')
    pg.close()
    # mouse only
    pg=page(b,1280,720);go(pg,'r-1');until(pg,S+".mode==='read'",300,3);cl=0
    def click():
        q=pg.evaluate("(()=>{G.scene.draw(0);G.R.render(G.scene.cam,0,0,G.scene.focus);const s=G.scene,w=s.mode==='read'?s.words[s.at]:null;if(!w)return[innerWidth/2,innerHeight*.35];const p=G.toScreen(M.pt(s.wordM(w),[0,0,0]));return[p.x,p.y]})()");pg.mouse.click(*q)
    while cl<60 and not pg.evaluate(done):
        until(pg,"G.scene.mode!=='turn'&&G.scene.mode!=='show'",400,4);click();pg.evaluate(STEP,22);cl+=1
    ok(bool(pg.evaluate(done)),f'mouse alone, clicking words, reads the book ({cl} clicks)');pg.close()
    # words stay clear of the edges and the buttons, every page, three window shapes
    for w,h in((1280,720),(844,390),(390,844)):
        pg=page(b,w,h);go(pg,'r-1');pg.evaluate(STEP,30);R=pg.evaluate("""()=>{const s=G.scene;s.view='open';s.fit();s.cam.eye=s.want.eye;s.cam.at=s.want.at;s.phi=Math.PI;const top=$('#tools').getBoundingClientRect().bottom,pad=$('#pR').getBoundingClientRect().top,B=[];let min=99;for(const b of BOOKS)b[3].forEach((t,i)=>{s.setWords(t,{x:0,y:-2.86,w:8.35,h:2.72});G.R.VP=M.mul(M.persp(s.cam.fov,innerWidth/innerHeight,.15,600),M.look(s.cam.eye,s.cam.at));for(const w of s.words){w.k=1;const m=s.wordM(w);const P=[[-w.w/2,-w.h/2,0],[w.w/2,-w.h/2,0],[w.w/2,w.h/2,0],[-w.w/2,w.h/2,0]].map(p=>G.toScreen(M.pt(m,p)));for(const p of P)if(p.x<4||p.x>innerWidth-4||p.y>pad-4||p.y<top)B.push(b[0]+' '+i+' '+w.s);min=Math.min(min,P[1].y-P[2].y)}const rows=new Set(s.words.map(w=>w.y)).size;if(rows>3)B.push(b[0]+' '+i+' rows '+rows)});return[B.slice(0,5),min|0]}""");ok(not R[0],f'{w}x{h}: all words visible, smallest line {R[1]} px {R[0]}');pg.close()
    b.close()
E2=[e for e in errs if 'ERR_' not in e]
ok(not E2,f'no console errors {E2[:3]}');print('ALL GOOD' if not bad else f'{len(bad)} FAILED: {bad}')
