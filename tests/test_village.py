import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];ok=lambda n,c:print(('PASS ' if c else 'FAIL ')+n)
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);U=GAME;pg.goto(U);W=lambda:pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100);W()
    ok('new hair defaults',pg.evaluate("Store.d.hero.hair==='#f3cf6b'&&Store.d.sister.hair==='#8a5228'"));ok('old save gets the swap, chosen colours are kept',pg.evaluate("(()=>{const o=Store.fresh();o.version=1;o.hero.hair='#c98b3c';o.sister.hair='#f3cf6b';const a=Store.clean(o);o.hero.hair='#1f1a1c';const b=Store.clean(o);return a.hero.hair==='#f3cf6b'&&a.sister.hair==='#8a5228'&&b.hero.hair==='#1f1a1c'&&b.sister.hair==='#f3cf6b'})()"))
    pg.evaluate("Store.d.progress.dressed=true;UI.map()");pg.evaluate(STEP,5);shot(pg,'w_map');pg.click('#m_v-1');pg.wait_for_timeout(700);ok('map opens the village',pg.evaluate("G.scene instanceof Village"))
    until(pg,"G.scene.mode==='walk'");H=lambda:pg.evaluate("[+G.scene.h.x.toFixed(2),+G.scene.h.y.toFixed(2),G.scene.h.air]")
    pg.keyboard.press('ArrowLeft');pg.keyboard.down('ArrowRight');until(pg,"G.scene.h.x>3.2",300,2);pg.keyboard.up('ArrowRight');pg.evaluate(STEP,20)
    for want in (2.05,3.9,5.75):
        pg.keyboard.press('Space');pg.evaluate(STEP,70);ok(f'one press reaches {want}',abs(H()[1]-want)<.05)
    shot(pg,'w_roof');pg.keyboard.down('ArrowRight');until(pg,"G.scene.h.x>5.5",300,2);ok('roof star',pg.evaluate("G.scene.stars.some(s=>s.big&&s.got)"));until(pg,"G.scene.h.x>10.4&&!G.scene.h.air",400,2);y=H();ok('falls off the roof, lands softly '+str(y),y[1]<4)
    pg.keyboard.up('ArrowRight');pg.keyboard.down('ArrowLeft');until(pg,"G.scene.h.x<11&&G.scene.h.y<.1",600,2);pg.keyboard.up('ArrowLeft');ok('can go back down with no penalty',pg.evaluate("G.scene.taken")>0)
    pg.keyboard.down('ArrowRight');pg.evaluate(STEP,75);ok('hop hint when stuck at a ledge',pg.evaluate("$('#pG').classList.contains('pulse')"));pg.evaluate(STEP,110);ok('game hops for her if she keeps pushing',H()[1]>1);until(pg,"G.scene.st&&G.scene.st.b.some(z=>z.on)",600,2)
    ok('letters light left to right',pg.evaluate("JSON.stringify(G.scene.st.b.map(z=>z.on))") in('[true,false,false]','[true,true,false]'));until(pg,"G.scene.ch&&G.scene.ch.open");pg.keyboard.up('ArrowRight')
    # wall cannot be climbed without reading
    pg.evaluate("G.scene.goal={x:33.5}");until(pg,"G.scene.h.x>33.3",400,3);pg.keyboard.press('Space');pg.evaluate(STEP,80);ok('wall needs a word',H()[1]<3.1)
    # wrong with keys, then right by mouse
    pg.evaluate("(()=>{const s=G.scene,c=s.ch.list.find(c=>c.id!=='man');s.goal={x:c.x}})()");until(pg,"!G.scene.goal",400,3);pg.evaluate(STEP,5);pg.keyboard.press('ArrowUp');until(pg,"G.scene.ch.list.some(c=>c.gone)",100,3);ok('wrong bubble pops softly, nothing lost',pg.evaluate("G.scene.lights")==0);until(pg,"G.scene.ch.open",600,3);pg.evaluate(STEP,90);draw(pg);shot(pg,'w_pick')
    q=pg.evaluate("(()=>{const s=G.scene,c=s.ch.list.find(c=>c.id==='man');return G.toScreen([c.x,s.ch.y+3,.4])})()");pg.mouse.click(q['x'],q['y']);until(pg,"G.scene.lights===1",300,3);ok('mouse picks a bubble',pg.evaluate("Store.d.words.man.helped")==1)
    pg.keyboard.down('ArrowRight');until(pg,"G.scene.ride",400,3);pg.evaluate(STEP,45);shot(pg,'w_lift');pg.keyboard.up('ArrowRight');until(pg,"!G.scene.ride",200,3);ok('lift reaches the next street',H()[1]>6.3)
    pg.keyboard.press('Escape');t=pg.evaluate("G.time");pg.evaluate(STEP,30);ok('pause',pg.evaluate("G.time")==t);pg.keyboard.press('Space');pg.evaluate(STEP,20);ok('resume',pg.evaluate("G.time")>t)
    pg.keyboard.down('ArrowRight');pg.evaluate(STEP,60);shot(pg,'w_shop2');until(pg,"G.scene.h.x>47",600,3);pg.keyboard.up('ArrowRight');pg.evaluate("G.go(new Village('v-1'));G.bot=true");until(pg,"G.scene.ch&&G.scene.ch.open&&G.scene.lights===1",900,6);pg.evaluate(STEP,70);shot(pg,'w_build')
    until(pg,"G.scene.ride&&G.scene.ride.W.up==='balloon'",1500,6);pg.evaluate(STEP,75);shot(pg,'w_bal');until(pg,"G.scene.sen&&G.scene.ch&&G.scene.ch.open",900,3);pg.evaluate(STEP,25);shot(pg,'w_sen');until(pg,"!!document.querySelector('#k_hm')",1800,3);pg.wait_for_timeout(300)
    ok('v-1 saved',pg.evaluate("Store.d.progress.levels['v-1'].finished===1"));pg.goto(U);W();ok('kept after reload',pg.evaluate("Store.d.progress.levels['v-1'].finished===1"))
    for n,w,h in [('ph',390,844),('pl',844,390)]:
        pg.set_viewport_size({'width':w,'height':h});pg.evaluate("G.bot=true;G.go(new Village('v-1'))");until(pg,"G.scene.ch&&G.scene.ch.open");pg.evaluate(STEP,30);shot(pg,'w_'+n)
    b.close()
print('errors',errs[:4])
