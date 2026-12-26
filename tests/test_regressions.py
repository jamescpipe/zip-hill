import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from play import *
from until import until
errs=[];ok=lambda n,c:print(('PASS ' if c else 'FAIL ')+n)
with sync_playwright() as p:
    b=launch(p);pg=b.new_page(viewport={'width':1280,'height':720});setup(pg,errs);pg.goto(GAME);pg.wait_for_function('typeof G!=="undefined"&&G.scene',polling=100)
    pg.evaluate("Store.d.progress.dressed=true;UI.faces();G.go(new Race('1-1'));G.scene.h.s=0")
    until(pg,"G.scene.mode==='slide'&&G.scene.gliding",900);pg.keyboard.down('ArrowRight');until(pg,"G.scene.ch&&G.scene.ch.open");pg.keyboard.up('ArrowRight');pg.keyboard.down('Space');pg.evaluate(STEP,60)
    ok('answer is hidden while she looks for the word',pg.evaluate("G.scene.board.hide")==1);shot(pg,'u_words')
    i=pg.evaluate("G.scene.ch.list.findIndex(c=>c.id==='am')");seq={0:['ArrowLeft'],2:['ArrowRight'],1:['ArrowRight','ArrowLeft']}[i]
    for k in seq: pg.keyboard.press(k);pg.evaluate(STEP,6)
    ok('arrows work with a resting hand on space',pg.evaluate("G.scene.ch.sel")==i);pg.keyboard.up('Space');pg.keyboard.press('Space');until(pg,"G.scene.lights===1",60);ok('answer accepted',pg.evaluate("G.scene.lights")==1)
    pg.evaluate("G.bot=true;Store.d.settings.grownUpBeside=true");until(pg,"$('#wipe').className==='in'",3000,6);pg.keyboard.press('Escape');ok('no pause inside the white wipe',not pg.evaluate("G.paused"));until(pg,"G.scene.mode==='lodge'",600);pg.evaluate("G.bot=null");
    for w in range(9):
        pg.evaluate(STEP,60)
        if pg.evaluate('!!UI._bell'): break
        pg.keyboard.press('ArrowRight')
    until(pg,"!!UI._bell",300);shot(pg,'u_bell');pg.evaluate(STEP,60);t=pg.evaluate("G.time");until(pg,"!UI._bell",900);ok('bell gives up politely after %.0fs'%(pg.evaluate("G.time")-t),not pg.evaluate("!!UI._bell"));pg.evaluate("G.bot=true");until(pg,"G.scene.kind==='title'",900)
    pg.keyboard.press('Space');ok('space moves on from the book',pg.evaluate("!!$('.prize')"));pg.keyboard.press('ArrowRight');pg.keyboard.press('Enter');ok('keys pick a prize',pg.evaluate("Store.d.progress.trail")=='stars')
    n0=pg.evaluate("(()=>{let c=0;const g=G.R.gl,m=g.createVertexArray.bind(g),d=g.deleteVertexArray.bind(g);window.__vao=0;g.createVertexArray=()=>{__vao++;return m()};const seen=new WeakSet();g.deleteVertexArray=v=>{if(v&&!seen.has(v)){seen.add(v);__vao--}d(v)};return 0})()")
    for k in range(3): pg.evaluate("G.go(new Race('1-1'));G.scene.podM=null;G.go(new Stage('title'))");print(' live meshes after race',k+1,pg.evaluate("__vao"))
    # changed linked file is never overwritten silently
    pg.evaluate("""async()=>{const f=Store.fresh();f.hero.name='Edited';let written=0;Store.handle={requestPermission:async()=>'granted',getFile:async()=>({text:async()=>JSON.stringify(f)}),createWritable:async()=>({write:async()=>{written++},close:async()=>{}})};Store.linked=false;window.__r=await Store.relink();window.__w=()=>written}""");ok('edited linked file is offered, not overwritten',pg.evaluate("__r.hero.name==='Edited'&&__w()===0"))
    b.close()
print('errors',errs[:4])
