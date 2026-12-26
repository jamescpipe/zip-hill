# Building a Zip Hill level 

Zip Hill is an offline, single-file 3D learn-to-read game for a child of about 5 who knows single-letter sounds and is new to blending. The hero's little sister is ALWAYS on her team and fully automatic. A grown-up sits beside. Laptop, arrow keys + space (or trackpad). It should feel like a real, polished console game for a child.

## Hard rules
- **Never scary, never punishing.** No chasing, no losing, no timers, no fail states, nothing taken away. A wrong answer: soft sound, "Look again", options shrink, then the answer glows. Still gets the full reward.
- **Only ← → and ↑/space** (`G.key.L/R` held; `G.press` queue 'L','R','GO'), plus mouse/trackpad click. No precise timing or aiming. Generous everything: magnet pickups, nearest target always selected and visibly ringed, presses buffered.
- **Reading is the engine**: reading the word must make the fun thing happen. Never show the answer beside the question. Only decodable words are ever *required* reading; other signs are read aloud to her.
- Words shown in lowercase (names/sentence starts capital) through `letterTex`/`wordTex` (font ZipRead). Letter SOUNDS are only played by `G.snd(ch)` (the grown-up's recordings; silent if none) — never write lines like "sss" or "the letter s says".
- Spoken lines: short, warm, plain, natural when read aloud by a TTS voice. **No em dashes, no emoji.** Reuse existing lines where possible. Every spoken line must be listed in `L.lines` (or NAMED if it contains {hero}/{sis}).
- No libraries, no network, no `localStorage` outside Store. No existing characters/brands.
- Original look only: soft, chunky, toy-like, bright, warm light.

## Files
One level is one file, `src/<name>.js`, plus a test, `tests/test_<name>.py`. Try it with `python3 src/build.py --with <name>`, which builds `build/test.html`. When it is ready, add the name to `src/READY`.

## Your file's shape
```js
LEVELS['s-1']={id:'s-1',name:'...',
  stops:[{word:'cat',...your fields}, x6],              // the 6 book words, in Hill Book order; each needs Things[word]
  sentence:{words:['A','cat','sat.'],text:'A cat sat.',right:'<Things key>',wrong:'<Things key>',say:'A cat sat. You read a whole sentence!'},
  lines:[ every other plain line you speak ]};
Object.assign(NAMED,{'Go, {hero}!':'Go!'});             // line with a name -> nameless twin
Object.assign(Things,{cat(R){...return{h:2.4,draw(R,m,t,o){R.draw(mesh,m,o)}}}}); // guard: if(!Things.cat)
PLAY['s-1']={make:k=>new Sledge(k),color:'#hex',aria:'Play ...',icon:'<svg inner markup, white, drawn within +-30 units of 0,0>'};
class Sledge{ constructor(id){this.lv=LEVELS[id];this.play=true;this.padOn=true;...} start(){UI.race(this);...run()} update(dt){} draw(dt){} tap(clientX,clientY){} free(){} }
```
Your file loads after village.js, bus.js, plug.js and before ui.js. At the end call `finishLevel(this)` (saves, opens the Hill Book). Prefix any top-level names to avoid clashes (everything is one global script).

Scene contract: `this.cam={eye,at,fov}`, `this.focus=[x,y,z]` (shadow centre, shadows cover ~±30 units), `this.h` (hero, needs `.x`; `.s` optional), `this.mode` string, `this.lights` 0..7 (HUD stars: `UI.light(++this.lights)` per word + sentence, then `UI.key()`), `this.taken` (star count: `UI.stars(n)`), `this.st/ch/sen`. Set `R.track=this.owned=[]` in the constructor while creating meshes, `R.track=null` at the end, and free them all in `free()` (copy Village).

## Read these as your reference (in this order, skim)
`village.js` (best full example: station(), pick(), right(), summit(), bubbles, camera, tap, free), `bus.js` (vehicle, riders hopping seats, scenery), `models.js` (scenery helpers and Things), `lines.js`, `plug.js`, `game.js` lines 1-30 (G) and Race for a downhill course, `course.js`. `tests/test_bus.py` and `tests/play.py` show how to test. Do not read chars.js/engine.js in full; the API you need is here:

- `Geo`: `g.at(x,y,z,[rx,ry,rz,sx,sy,sz],g=>{})`, `rbox(w,h,d,r,col)` (centred, soft), `box`, `ball(rx,ry,rz,col,n)`, `cyl(rBottom,rTop,h,col,n)` (base at y=0), `lathe([[r,y]..],col,n)`, `tube(pts,r,col,n)`, `torus(R,r,col,n,k)` (in xy plane), `star(R,r,d,col)`, `prism(poly,d,col)`, `face(pts,col)` (ccw), `quad`, `v(x,y,z,nx,ny,nz,col)`, `withMat(MAT.x,g=>)`; `MAT={norm,snow,glow,gloss,skin,cloth,hair,fur}`. glow = unlit bright. Faces turned from the sun go grey-blue: use glow or lighter colours for things that must read. `dk(c,a)`, `lt(c,a)`, `mix`.
- `R.mesh(g)`, `R.panel(w,h)`+`{tex}`, `R.draw(mesh,matrix,{tint,tintAmt,glow,alpha,noShadow,fog,tex})`, `R.puff({p,v,g,s,life,c,a,k(1=star),w,grow})`, `R.light` (sun dir; restore in free). Matrix: `M.trs(x,y,z,rx,ry,rz,s)`, `M.mul`. Merge static scenery into a few big meshes with x-range culling, as Village does. Thousands of tris are fine; hundreds of draw calls are not (<250).
- Characters: `buildChar(R,kidSpec('hero'|'sister'))` (free with freeChar), `buildChar(R,{kind:'bear'|'penguin'|'fox'|'rabbit'|'owl'})`. Gus=bear, Pip=penguin, Meg=fox, Sam=rabbit. `drawChar(R,ch,x,y,z,yaw,scale,pose,t)`; ~2 units tall at scale 1, faces +z at yaw 0. pose: `{skis:0, joy:1 (laughing), crouch, lean, pitch, arms:[lPitch,lSpread,rPitch,rSpread] (-2.6 = up), elb, legs:[-1.4,-1.4] sitting, feet, head:[x,y,z], poles:1, pole}`. Walk: `Object.assign({skis:0},stride(phase,amp))`. Hero scale 1.08, sister .86.
- Scenery: `pine(g,h,r,c) roundTree snowman(g,scarf) chalet(g,{w,h,d,c,roof,door}) lantern(g,c) bunting(g,w,y,cols) flagPole rock balloon gondola mountains() cloud`.
- `letterTex(R,'a',{bg,edge})`, `wordTex(R,'cat',{bg,edge})` (panel 3.3x1.65).
- Sounds: `Snd.sfx('tick|pop|star|yes|soft|boost|jump|land|step|click|ready|go|cheer|win|page|beep|giggle')`, `Snd.play('ride'|'calm'|null)`, `Snd.duck(.4)` while reading / `Snd.duck(1)`, `Snd.ski(speed0..1,turn)` for sliding noise.
- Flow: `await G.say('..')`, `G.say('..',{prompt:1})` (don't await; repeats on the ear button or `G.repeat()`), `await G.until(()=>cond)`, `await G.wait(s)`, `G.time`, `G.bot` (true = plays itself correctly, 'wrong' = picks wrong first; you MUST support both), `G.toScreen([x,y,z])`, `UI.hint('jump'|'right'|'steer'|'pick'|'go'|null)`, `UI.wipe(async()=>{swap scene bits})`, `UI.bell()` (grown-up says read / needed help).
- Record reading: `Store.word(word,'first'|'helped')`; sentence `Store.word(text,how)`.
- Helpers: `lerp clamp sstep(a,b,x) damp(a,b,k,dt) TAU rng(seed) v3 rgb smooth(pts,n)`.

## Lessons already paid for
- Look at every important moment from the actual camera: things hide behind awnings, heads, vehicles and the bottom buttons (pad covers the bottom ~20% of the screen; HUD the top ~8%). Words must never be cropped or covered. White objects vanish on snow. the sister must be visible and doing something fun, never overlapping the hero. Faces should be visible to camera most of the time.
- Seated/standing riders need to sit high enough that faces show.
- `G.press` must be cleared when a choice opens so a mashed key can't answer; ignore input for .3 s.
- Don't put a `//` comment before code on one line. Never leave a promise loop alive after `G.go` (G.until handles epochs).
- Reward moment within 0.5 s of a right answer, big and physical. Vary the six payoffs.
- Idle > 10 s: `G.repeat()` and a pulsing hint. Nothing else happens without her.
- Whole level about 4-6 minutes for a 5-year-old. First 10 seconds must be fun.

## Testing
Software rendering is slow, so the tests step the game clock: `pg.evaluate(STEP,n)` advances n frames without drawing, and `shot(pg,'<name>/01')` draws one frame into `build/shots`. A level test should check: the robot finishes with all right answers and with wrong answers first; real keys and the mouse can each play the first word; doing nothing is safe; pause freezes; every spoken line is in `allLines`; no console errors; and small windows (844x390, 390x844) work.

# Hill levels

The ten hills are data in `src/curriculum.js`: one row per level. Any game type that sets `static get gen(){return 1}` can play any row.

Shared tools (kit.js, read it): `SEG('shop')` -> ['sh','o','p'] (graphemes; magic e: 'bike' -> b,i,k,e with a quiet e, `isQuiet(word,i)`: no sound, draw that block slightly paler); `answer(q)` = the right choice id for a stop; `hasThing(w)`; `getThing(R,w)` = the picture model or, for words without one, a flag arch carrying the word (`.arch`); `levelThings(L)`; `toFinale(this)` = go to the shared campfire (heart words, sentence, key, Hill Book), use it INSTEAD of your own sentence/finish when `lv.gen`; `hillSky(id)` = sky for that hill (`R.sky=...`, restore SKYDAY/previous in free).

A generated level: `LEVELS['7-1']`: `{gen:true, id, name, ride, stops:[6 x {word, kind:'pics'|'words'|'build', from:[3 ids], slot, say}], fresh:[new words], words:[unique words], known:[all words so far], letters, hearts, sentence}`.
- 'pics': she lights the letters, then picks the picture (`from` = words that all have a Thing).
- 'words': she lights the letters, the word hides, the game says "Find the word, ship." and she picks among 3 word cards.
- 'build': game says "We need a letter! Make the word, ship."; block `slot` is empty; `from` = 3 graphemes (may be 2 letters).
Words are 2 to 6 letters, 2 to 5 blocks. Never assume 3 letters, a Thing, or [...word]; use SEG.

Voice: spoken lines must be made of existing pieces, because every new line costs download size. Allowed in generated levels: the stems in kit.js STEMS + word ("Find the word, X."), "X! You did it!", the word alone, and any line that is already in lines.js / your level's `lines`. New fixed lines: add to your level's `L.lines`.

Making a game type generic: add `static get gen(){return 1}` to the class; hills.js then uses it automatically for the levels assigned to that type. The hand-made original level must keep working EXACTLY as now. Pay-offs for generated words: recycle and re-theme the hand-made ones' machinery so that each stop still triggers something big, physical and varied: the Thing itself (huge) when there is one, or the word arch, combined with the ride's best movements. Two visits to the same type should not feel identical: vary by `lv.seed` (which payoffs, side, colours, scenery accents) and use hillSky.


Try any level with a robot player: `python3 tests/play_levels.py 7-1 9-2` or `python3 tests/play_levels.py --wrong all`.
