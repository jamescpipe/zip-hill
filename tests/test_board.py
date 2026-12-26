import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];bad=[]
def ok(n,c):
    print(('PASS ' if c else 'FAIL ')+n)
    if not c: bad.append(n)
URL=GAME
NEW="(()=>{Store.d.progress.dressed=true;UI.faces();G.go(PLAY['b-1'].make('b-1'))})()"
def fresh(b,w=640,h=360):
    pg=b.new_page(viewport={'width':w,'height':h});setup(pg,errs);pg.goto(URL);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);return pg
DONE="!!document.querySelector('.book')"
with sync_playwright() as p:
    b=launch(p);pg=fresh(b);E=pg.evaluate
    E("window.said=new Set();{const o=G.say.bind(G);G.say=(t,q)=>{said.add(Voice.norm(G.fmt(t)));return o(t,q)}};0")
    # whole games, both ways of playing, right and wrong
    for bot,pip in (("true","true"),("true","false"),("'wrong'","true"),("'wrong'","false")):
        E(f"window.__pip={pip};G.bot={bot};Store.d.progress.levels={{}};Store.d.words={{}};{NEW};window.S=G.scene");n0=E("(Store.d.log||[]).length")
        t0=E("G.time");d=until(pg,DONE,4000,12);t=E("G.time")-t0;L=E("S.log")
        ok(f'bot {bot} {"Pip" if pip=="true" else "grown-up"} finishes',d);ok(' saved',E("(Store.d.progress.levels['b-1']||{}).finished")==1)
        ok(' six core words read',E("S.read0.length")==6 and E("S.lv.stops.every(q=>Store.d.words[q.word])"));ok(' seven stars and key',E("S.lights")==7)
        turns=sum(1 for x in L if x.startswith('g ') and '@' in x);print('   time',round(t),'girls turns',turns,'words',sum(1 for x in L if x.startswith('read')),'jumps',sum(1 for x in L if '->' in x),'stars',E("S.taken"))
        if pip=='true': ok(' Pip never reaches the top first',not any(x.startswith('p') and '@25' in x for x in L))
        if bot=="'wrong'": ok(' wrong answers still give full stars',E("S.taken")>=3*6 and E("Object.values(Store.d.words).some(w=>w.helped>0)"))
        E("UI.show('')")
    E("G.bot=true;Store.d.settings.grownUpBeside=false;window.__pip=true;"+NEW+";0");until(pg,DONE,4000,12);E("Store.d.settings.grownUpBeside=true;UI.show('')")
    miss=E("(()=>{const have=new Set(allLines(t=>G.fmt(t)).map(t=>Voice.norm(t)));return [...said].filter(t=>!have.has(t)&&!(pieces(t)||['~']).every(x=>have.has(Voice.norm(x))))})()");ok(f'every spoken line is listed {miss}',not miss)
    # length and shape of many games, without drawing
    R=E("""()=>{const o={pip:[],adult:[]};for(const who of['pip','adult'])for(let g=0;g<600;g++){const s=Object.create(Board.prototype);s.who=who;s.at={g:0,p:0};s.read0=[];s.turn=0;s.used={};let lead=0;for(;;){s.turn++;let v=s.rollFor(1);s.at.g=Math.min(25,s.at.g+v);if(s.at.g>=25)break;if(s.read0.length<6)s.read0.push(1);const j=BJ[s.at.g];if(j){s.used[s.at.g]=1;s.at.g=j}if(s.at.p<25){v=s.rollFor(0);s.at.p=Math.min(25,s.at.p+v);if(BJ[s.at.p])s.at.p=BJ[s.at.p]}if(s.at.p>=25&&s.read0.length>=4)break}o[who].push([s.turn,s.read0.length,s.at.p])}return o}""")
    for w in R:
        T=sorted(x[0] for x in R[w]);print('  ',w,'turns median',T[300],'5%',T[30],'95%',T[570],'max',T[-1]);ok(f' {w}: at most two words left for the door',min(x[1] for x in R[w])>=4);ok(f' {w}: never a long slog',T[570]<=13)
    ok('Pip never wins the race',max(x[2] for x in R['pip'])<25)
    # doing nothing
    E("G.bot=null;window.__rep=0;{const o=G.repeat.bind(G);G.repeat=()=>{window.__rep++;o()}};"+NEW);until(pg,"G.scene.mode==='cards'");E(STEP,1500);ok('nothing pressed: waits at the choice, asks again',E("G.scene.mode")=='cards' and E("__rep")>=1)
    # real keys
    key=lambda k,n=24:(pg.keyboard.press(k),E(STEP,n))
    key('ArrowRight');ok('right shows Pip',E("G.scene.cards.sel")==1);key('ArrowUp');ok('plays with Pip',E("G.scene.who")=='pip');until(pg,"G.scene.mode==='roll'");E(STEP,900);ok('dice waits for her',E("G.scene.mode==='roll'&&G.scene.at.g===0"))
    pg.keyboard.press('Escape');t=E("G.time");E(STEP,40);ok('pause freezes',E("G.time")==t);pg.keyboard.press('Space');E(STEP,4)
    E("G.scene.force=[1,2];0");pg.keyboard.press('Space');ok('space rolls, hops to stone 1',until(pg,"G.scene.mode==='letters'",400,4) and E("G.scene.at.g")==1);E(STEP,900);ok('letters wait',E("G.scene.st.b.filter(z=>z.on).length")==0)
    E(STEP,30);key('ArrowRight');ok('one press, one letter',E("G.scene.st.b.filter(z=>z.on).length")==1);pg.keyboard.down('ArrowRight');until(pg,"G.scene.st.b.every(z=>z.on)",80,4);pg.keyboard.up('ArrowRight');ok('holding right carries on',E("G.scene.st.b.every(z=>z.on)"))
    for _ in range(6): pg.keyboard.press('ArrowUp')
    until(pg,"G.scene.mode==='pick'",200,1);pg.keyboard.press('ArrowUp');E(STEP,3);ok('mashed up does not answer',E("!G.scene.ch.done"));E(STEP,30)
    w=E("G.scene.ch.list.findIndex(c=>c.id==='pig')");key('ArrowLeft' if w==0 else 'ArrowRight');key('ArrowUp',10);ok('right answer pays at once',E("!!G.scene.show&&G.scene.lights===1"));ok('three stars',until(pg,"G.scene.taken===3",60,3));ok('pig stays on the stone',until(pg,"G.scene.placed[1]&&G.scene.placed[1].w==='pig'",200,4))
    ok('Pip takes a quick turn by himself',until(pg,"G.scene.active==='p'",200,2));t=E("G.time");until(pg,"G.scene.mode==='roll'",300,2);d=E("G.time")-t;ok(f'Pip under 4.2 s ({d:.1f})',d<4.2)
    # leave in the middle of a slide
    n=E("(()=>{G.scene.at.g=8;G.scene.slide('g',G.scene.runs[1]);return 1})()");E(STEP,40);v0=E("(()=>{let n=0;const o=G.R.free.bind(G.R);window.__fr=0;G.R.free=m=>{window.__fr++;o(m)};window.__own=G.scene.owned.length;const R=G.R;window.__f=R.fog;return n})()")
    pg.keyboard.press('Escape');E("document.querySelector('#p_home').click()");pg.wait_for_timeout(700);E("said.clear()");E(STEP,400);ok('leaving frees every mesh',E("__fr>=__own"));ok('room lights put back '+str(E('[G.R.fog,G.R.sky.top,G.R.shadowSize||0]')),E("G.R.fog[0]===60&&G.R.sky.top==='#3f8fe0'&&!G.R.shadowSize"));ok('silent after leaving',E("said.size")==0)
    pg.close()
    # mouse only, at a laptop size
    pg=fresh(b,1280,720);E=pg.evaluate;E(NEW);until(pg,"G.scene.mode==='cards'");E(STEP,40)
    def click(x,y,r=0): q=E(f"G.toScreen(G.scene.ui({x},{y}))");pg.mouse.click(q['x'],q['y'])
    click(2.75,0);until(pg,"G.scene.mode==='roll'");E(STEP,60);E("G.scene.force=[2];0");click(4.8,.2);ok('mouse rolls',until(pg,"G.scene.mode==='letters'",400,4))
    for _ in range(3): E(STEP,24);click(1.5,.7)
    ok('mouse lights letters',until(pg,"G.scene.mode==='pick'",200,3));E(STEP,50);x=E("G.scene.ch.list.find(c=>c.id==='pig').x");y=E("G.scene.ch.y");click(x,y);E(STEP,5);ok('mouse picks the pig',E("G.scene.lights")==1);pg.close()
    # phones
    for n,w,h in (('land',844,390),('port',390,844)):
        pg=fresh(b,w,h);E=pg.evaluate;E("window.__pip=true;"+NEW);until(pg,"G.scene.mode==='cards'");E(STEP,60);shot(pg,f'board/{n}1');pg.keyboard.press('ArrowRight');E(STEP,4);pg.keyboard.press('ArrowUp');until(pg,"G.scene.mode==='roll'");E(STEP,110);shot(pg,f'board/{n}2')
        E("G.scene.force=[3];G.scene.go=true;0");until(pg,"G.scene.mode==='letters'",400,4);E(STEP,60);shot(pg,f'board/{n}3');E("G.scene.auto=.2;0");until(pg,"G.scene.mode==='pick'",300,3);E(STEP,60);shot(pg,f'board/{n}4')
        E("G.bot=true;0;G.scene.ch.done=G.scene.ch.list.find(c=>c.id==='pig')");ok(n+' plays to the end',until(pg,DONE,4000,12));pg.close()
    b.close()
print('errors',errs[:4]);print('ALL GOOD' if not bad and not errs else 'BAD',bad)
