import sys,json;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];ok=lambda n,c:print(('PASS ' if c else 'FAIL ')+n)
with sync_playwright() as p:
    b=launch(p);cx=b.new_context(viewport={'width':1280,'height':720},offline=True);pg=cx.new_page();setup(pg,errs);U=GAME;reqs=[];pg.on('request',lambda r:reqs.append(r.url));pg.goto(U);W=lambda:pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);W()
    ok('no network requests',all(r.startswith(('file:','data:','blob:')) for r in reqs))
    # real first run by click
    pg.click('#t_go');pg.evaluate(STEP,10);pg.fill('#d_name','Coco');pg.press('#d_name','Enter');pg.click('[data-v=crown]');pg.click('#d_ok');pg.click('[data-t=suit]');pg.click('.opts button:nth-child(3)');pg.click('#d_ok');ok('dress saved',pg.evaluate("Store.d.hero.name==='Coco'&&Store.d.hero.hat==='crown'&&Store.d.sister.suit===LOOK.suit[2]&&Store.d.progress.dressed"))
    pg.evaluate("G.go(new Race('1-1'))");ok('draw calls',True);pg.evaluate(STEP,120);print(' draw calls',pg.evaluate("(()=>{G.scene.draw(0);const n=G.R.q.length,t=G.R.q.reduce((a,d)=>a+d.mesh.n/3,0);G.R.q.length=0;return [n,t]})()"))
    # steering, repeat keys ignored
    until(pg,"G.scene.mode==='ski'");pg.keyboard.press('ArrowRight');pg.evaluate(STEP,40);ok('right lane',pg.evaluate("G.scene.h.lane")==1);pg.keyboard.press('ArrowLeft');pg.keyboard.press('ArrowLeft');pg.evaluate(STEP,40);ok('left lane',pg.evaluate("G.scene.h.lane")==-1)
    pg.keyboard.press('Space');pg.evaluate(STEP,10);ok('hop',pg.evaluate("G.scene.h.air"))
    until(pg,"G.scene.mode==='slide'&&G.scene.gliding");s=pg.evaluate("G.scene.board.b.map(z=>z.on)");pg.evaluate(STEP,60);ok('nothing happens until she moves',not any(pg.evaluate("G.scene.board.b.map(z=>z.on)")))
    pg.keyboard.down('ArrowRight');pg.evaluate(STEP,40);a=pg.evaluate("G.scene.board.b.map(z=>z.on)");until(pg,"!G.scene.gliding",80);ok('letters light in order',a[0] and not a[1])
    until(pg,"G.scene.ch&&G.scene.ch.open");
    for i in range(6): pg.keyboard.down('ArrowRight');pg.evaluate(STEP,5)
    ok('held key cannot choose',pg.evaluate("G.scene.ch.sel")==-1 and pg.evaluate("G.scene.lights")==0);pg.keyboard.up('ArrowRight')
    # wrong answers twice, then right
    def choose(right):
        until(pg,"G.scene.ch&&G.scene.ch.open&&G.scene.ch.list.every(c=>c.gone||c.up>.9)");pg.evaluate(STEP,30)
        t=pg.evaluate("(()=>{const s=G.scene,q=s.q,a=q.kind==='build'?q.word[q.slot]:q.word,L=s.ch.list;const i=L.findIndex(c=>!c.gone&&(c.id===a)===%s);return [i,s.ch.sel]})()"%('true' if right else 'false'));
        while t[1]!=t[0]:
            pg.keyboard.press('ArrowRight' if t[1]<t[0] else 'ArrowLeft');pg.evaluate(STEP,4);n=pg.evaluate("G.scene.ch.sel")
            if n==t[1]: break
            t[1]=n
        pg.keyboard.press('Space');pg.evaluate(STEP,10)
    choose(False);until(pg,"G.scene.ch&&G.scene.ch.open");ok('one choice removed after a miss',pg.evaluate("G.scene.ch.list.filter(c=>c.gone).length")==1);choose(False);until(pg,"G.scene.ch&&G.scene.ch.open");ok('two removed, answer glows',pg.evaluate("G.scene.ch.list.filter(c=>c.gone).length")==2 and pg.evaluate("G.scene.ch.list.some(c=>!c.gone&&c.hintGlow)"));shot(pg,'t_model');choose(True)
    until(pg,"G.scene.lights===1");ok('helped recorded',pg.evaluate("Store.d.words.am.helped===1&&Store.d.words.am.firstTry===0"));until(pg,"G.scene.mode==='ski'");pg.evaluate(STEP,24);ok('still gets full zip',pg.evaluate("G.scene.h.zip")>2)
    # mouse only at stop 2
    until(pg,"G.scene.mode==='slide'&&G.scene.gliding");draw(pg);q=pg.evaluate("(()=>{const s=G.scene,b=s.board.b;return G.toScreen(s.course.P(s.board.s,b[b.length-1].x,s.board.y+1))})()");pg.mouse.click(q['x'],q['y']);until(pg,"!G.scene.gliding",80);until(pg,"G.scene.ch&&G.scene.ch.open");pg.evaluate(STEP,60);draw(pg);q=pg.evaluate("(()=>{const s=G.scene,c=s.ch.list.find(c=>c.id===s.q.word);return G.toScreen(s.course.P(s.ch.s,c.x,1.7))})()");pg.mouse.click(q['x'],q['y']);until(pg,"G.scene.lights===2",60);ok('mouse-only stop works',pg.evaluate("G.scene.lights")==2)
    pg.keyboard.press('Escape');t=pg.evaluate("G.time");pg.evaluate(STEP,30);ok('pause freezes',pg.evaluate("G.time")==t and pg.is_visible('#p_go'));shot(pg,'t_pause');pg.click('#p_go');pg.evaluate(STEP,30);ok('resume',pg.evaluate("G.time")>t)
    # leave mid-race then reload: words kept
    pg.keyboard.press('Escape');pg.click('#p_home');pg.evaluate(STEP,30);n=pg.evaluate("Voice.log.length");pg.evaluate(STEP,400);ok('old race stays silent after leaving',pg.evaluate("Voice.log.length")==n)
    pg.goto(U);W();ok('progress survives reload',pg.evaluate("Store.d.words.man.firstTry===1&&Store.d.hero.name==='Coco'"))
    # save export / edited import / junk import
    T=pg.evaluate("Store.text()");j=json.loads(T);j['hero']['name']='Poppy';j['hero']['hat']='banana';j['sister']['suit']='red;}';j['words']['<img src=x onerror=alert(1)>']={'seen':1};del j['settings']
    r=pg.evaluate("t=>{const c=Store.clean(JSON.parse(t));return c&&[c.hero.name,c.hero.hat,c.sister.suit,Object.keys(c.words).length,c.settings.grownUpBeside]}",json.dumps(j));ok('hand-edited save is repaired '+str(r),r==['Poppy','bunny','#8a6bf0',2,True]);ok('junk refused',pg.evaluate("Store.clean({a:1})===null&&Store.clean('x')===null&&Store.clean(null)===null"))
    pg.evaluate("UI.grownIn()");pg.screenshot(path=SHOTS+'t_grown.png');
    with pg.expect_download() as d: pg.click('#g_sv')
    ok('save file downloads',json.load(open(d.value.path()))['hero']['name']=='Coco')
    open('/tmp/edit.json','w').write(json.dumps(j));pg.set_input_files('#g_ld','/tmp/edit.json');pg.wait_for_timeout(500);ok('save file loads',pg.evaluate("Store.d.hero.name")=='Poppy')
    # finish: full bot run without harness thumbnails, solo mode, then book + prize
    pg.evaluate("Store.d.settings.grownUpBeside=false;G.bot=true;UI.faces();G.go(new Race('1-1'))");until(pg,"G.scene.kind==='title'",2000,20);pg.wait_for_timeout(300);pg.evaluate(STEP,60);shot(pg,'t_book');pg.click('#k_ok');pg.evaluate(STEP,30);shot(pg,'t_prize');pg.click('[data-z=rainbow]');pg.wait_for_timeout(1700);shot(pg,'t_map');ok('prize saved',pg.evaluate("Store.d.progress.trail==='rainbow'&&Store.d.progress.levels['1-1'].finished===1"))
    b.close()
print('errors',errs[:4])
