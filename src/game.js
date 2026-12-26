// ===== game.js — the race, the reading stops, and the podium =====
const G={time:0,paused:false,waits:[],scene:null,epoch:0,bot:null,
 key:{L:false,R:false,GO:false},armed:true,armT:0,press:[],
 fmt:s=>s.replaceAll('{hero}',Store.d.hero.name).replaceAll('{sis}',Store.d.sister.name),
 until(f){const e=this.epoch;return new Promise(r=>this.waits.push({f,r,e}))},
 wait(s){const t=this.time+s;return this.until(()=>this.time>=t)},
 // Speak, and continue when finished. Old scenes can never carry on speaking into new ones.
 say(text,o={}){if(NAMED[text])o={...o,alt:NAMED[text]};text=this.fmt(text);let done=false;if(o.prompt)this.prompt={text,o};Voice.say(text,o).then(()=>done=true);return this.until(()=>done)},
 speak(t){return Voice.say(this.fmt(t),{alt:NAMED[t]})},
 repeat(){if(this.prompt&&!this.paused)Voice.say(this.prompt.text,this.prompt.o)},
 snd(ch){const k='snd:'+ch.toLowerCase().replace(/[^a-z]/g,'');if(Voice.has(k)&&!((this.scene.mode==='ski'||(this.scene.st&&!this.scene.st.b.some(z=>z.on)))&&Snd._talk<1)){Voice.stop();Voice.clip(k)}}, // Dad's recording only
 disarm(){this.press.length=0;this.armed=false;this.armT=.25},
 hit(k){if(!this.paused&&this.armed)this.press.push(k)}, take(){return this.press.shift()},
 go(scene){this.epoch++;this.waits=[];this.press.length=0;Voice.stop();$('#cap').hidden=true;$('#bell').hidden=true;UI._bell=null;const w=$('#wipe');if(w.className==='in')w.className='out';this.prompt=null;if(this.scene&&this.scene.free)this.scene.free();this.R.parts.length=0;this.R.hush=0;this.R.hushTo=0;Snd.ski(0,0);Snd.duck(1);this.scene=scene;if(scene.start)scene.start()},
 tick(now){requestAnimationFrame(t=>G.tick(t));const raw=(now-(this.last||now))/1000;this.last=now;if(document.hidden||this.hold)return;this.step(clamp(raw,0,.05),raw)},
 step(dt,raw){const R=this.R;R.resize();if(!this.scene)return;
  if(!this.paused){this.time+=dt;if(!this.armed&&(this.armT-=dt)<=0)this.armed=true;
   this.scene.update&&this.scene.update(dt);const W=this.waits;this.waits=[];for(const w of W){if(w.e!==this.epoch)continue;if(w.f())w.r();else this.waits.push(w)}}
  this.scene.draw(this.paused?0:dt);const c=this.scene.cam;R.render(c,this.paused?0:dt,this.time,this.scene.focus);
  if(raw&&raw<.2){this.avg=lerp(this.avg||.016,raw,.03);this.slowT=(this.avg>.037?(this.slowT||0)+raw:0);if(this.slowT>2.5&&R.scale>.55){R.scale*=.85;this.slowT=0}}},
 toScreen(p){const q=M.proj(this.R.VP,p),r=this.R.cv.getBoundingClientRect();return{x:r.left+(q[0]*.5+.5)*r.width,y:r.top+(.5-q[1]*.5)*r.height,w:q[3]}},
 thumb(fn,sz=192,cam,wide=1){const R=this.R,cv=R.cv,w=cv.width,h=cv.height;cv.width=sz*wide|0;cv.height=sz;const sh=R.hush;R.hush=0;const q=R.q;R.q=[];const P=R.parts;R.parts=[];fn(R);const f=R.fog;R.fog=[900,1000];R.render(cam||{eye:[1.1,2.2,5.4],at:[0,1.3,0],fov:.62},0,1.2,[0,0,0]);R.fog=f;R.q=q;R.parts=P;R.hush=sh;const c=document.createElement('canvas');c.width=cv.width;c.height=sz;c.getContext('2d').drawImage(cv,0,0);cv.width=w;cv.height=h;return c.toDataURL('image/png')}
};
const CAST=[{id:'gus',name:'Gus',kind:'bear'},{id:'pip',name:'Pip',kind:'penguin'},{id:'meg',name:'Meg',kind:'fox'},{id:'sam',name:'Sam',kind:'rabbit'}];
const LANE=3.4,BP=2.42; // lane width, block pitch
function kidSpec(w){return Object.assign({kind:'kid',headScale:w==='sister'?1.13:1},Store.d[w])}

class Race{static get gen(){return 1} // plays any level's words

 constructor(id){this.play=true;this.lv=LEVELS[id];const R=G.R;R.track=this.owned=[];this.course=new Course(R,{len:this.lv.len,seed:this.lv.seed,stops:[...this.lv.stops.map(q=>q.s),this.lv.again],ramps:this.lv.ramps});
  this.hero=buildChar(R,kidSpec('hero'));this.sis=buildChar(R,kidSpec('sister'));this.riv=CAST.map((c,i)=>({...c,ch:buildChar(R,{kind:c.kind}),s:0,x:[-6.4,-3.2,3.2,6.4][i]*.62,gap:0,passed:false,y:0,vy:0,ph:i*1.7,stand:0}));
  this.things={};for(const k of levelThings(this.lv))this.things[k]=getThing(R,k);
  let g=new Geo();g.rbox(2.16,2.16,.62,.2,'#fff1cf');this.blockM=R.mesh(g);this.face=R.panel(2.04,2.04);this.wordP=R.panel(3.3,1.65);
  g=new Geo();g.rbox(3.5,1.85,.3,.16,'#fff1cf');this.wordB=R.mesh(g);
  g=new Geo();g.withMat(MAT.snow,g=>g.lathe([[0,0],[1.55,0],[1.42,.62],[1.2,.74],[0,.74]],'#ffffff',22));g.at(0,.62,0,Math.PI/2,0,0,g=>g.torus(1.38,.07,C.blue,28,7));this.ped=R.mesh(g);
  g=new Geo();g.withMat(MAT.glow,g=>g.torus(1.62,.1,C.gold,36,7));this.ring=R.mesh(g);
  g=new Geo();g.withMat(MAT.glow,g=>g.star(.42,.2,.13,'#ffcf33'));this.starM=R.mesh(g);
  g=new Geo();g.withMat(MAT.gloss,g=>{g.at(0,.32,0,g=>g.rbox(1.7,.55,1.3,.26,C.violet));g.at(0,.6,0,g=>g.rbox(1.5,.16,1.1,.08,'#c3b0ff'))});this.cush=R.mesh(g);
  this.h={s:0,x:0,lane:0,y:0,vy:0,air:false,v:0,zip:0,lean:0,spin:0,yaw:0,joy:0,sq:0};this.i={s:-3,x:1.7,y:0,vy:0,push:0,hop:0};
  this.pops=[];this.stars=[];this.floats=[];this.taken=0;this.shut=1;this.mode='wait';this.lights=0;this.cam={eye:[0,0,0],at:[0,0,0],fov:.95};this.camK=99;this.t=0;this.layout();R.track=null}
 free(){const R=G.R;R.sky=SKYDAY;for(const m of this.owned)R.free(m);R.free(this.podM);R.free(this.cup);this.course.free();for(const c of[this.hero,this.sis,...this.riv.map(r=>r.ch)])freeChar(R,c);for(const k in this.things)if(this.things[k].char)freeChar(R,this.things[k].char);for(const m of[this.blockM,this.face,this.wordP,this.wordB,this.ped,this.ring,this.starM,this.cush])R.free(m)}
 layout(){const r=rng(Date.now()&65535),L=this.lv;let s=66,lane=1;L.letters.forEach((ch,i)=>this.stars.push({s:80+i*19,x:[0,1,0,-1,0,1][i%6]*LANE,ch}));
  s=205;while(s<L.len-30){if(!this.course.clear(s,16)){s+=10;continue}lane=clamp(lane+(r()<.5?-1:1),-1,1);if(r()<.3)lane=0;for(let i=0;i<5&&this.course.clear(s+i*4,16);i++)this.stars.push({s:s+i*4,x:lane*LANE});s+=30}}
 start(){UI.race(this);Snd.play('ride');if(this.lv.gen)G.R.sky=hillSky(this.lv.id);this.run().catch(e=>console.error(e))}
 // ================= the script of the whole level =================
 async run(){const L=this.lv,first=!(Store.d.progress.levels[L.id]||{}).finished;this.camSnap=1;UI.hint(null);
  await G.wait(.7);this.pan=first&&!L.gen?5.5:2.6;if(first&&!L.gen)await G.say('Here come Gus, Pip, Meg, and Sam the rabbit!');await G.say('Ready, {hero}? Ready, {sis}?');Snd.sfx('ready');await G.wait(.55);Snd.sfx('ready');this.crouch=1;await G.wait(.55);Snd.sfx('go');G.say('Go, go, go!');this.mode='ski';G.press.length=0;this.h.v=8;UI.hint('steer');this.steered=0;
  this.crouch=0;G.wait(1.2).then(async()=>{await G.until(()=>this.h.s>66);if(first||!Voice.has('snd:m'))await G.say('Catch the letters! Say each sound!',{prompt:1});});
  G.until(()=>this.steered>=2||this.h.s>150).then(()=>UI.hint(null));
  for(let k=0;k<L.stops.length;k++){await G.until(()=>this.h.s>L.stops[k].s-34);await this.stop(L.stops[k],k)}
  if(this.missed){await G.until(()=>this.h.s>L.again-34);const w=this.missed;await this.stop({s:L.again,word:w,kind:'words',from:[w,...L.alike[w]],say:w+'! You did it!',extra:1},9)}
  await G.until(()=>this.h.s>=L.len);await this.finish(first)}
 async stop(q,k){const h=this.h;this.q=q;this.mode='brake';this.stopS=q.s;UI.quiet(1);h.lane=0;UI.hint(null);Snd.duck(.4);this.letters(q.word,q.kind==='build'?q.slot:-1,q.s+3.4);
  await G.until(()=>h.v<.05&&h.s>=q.s-.3);G.R.hushTo=.32;G.disarm();let miss=0;
  if(q.kind!=='build'){await this.slide(k===0?'Hold the arrow, and ski past the letters. Say the sounds!':'Ski past the letters. Say the sounds!',k);
   if(q.kind==='words')this.board.hide=1;
   G.say(q.kind==='pics'?'What is the word? Find the picture!':this.ask(q),{prompt:1});await this.lift()}
  else{G.say('We need a letter! Make the word, '+q.word+'.',{prompt:1});await this.lift()}
  this.choices(q,k);G.disarm();UI.hint('pick');
  for(;;){const c=await this.pick(q);UI.hint(null);
   if(c.id===q.word||(q.kind==='build'&&c.id===answer(q))){await this.right(q,k,miss,c);return}
   miss++;if(!q.extra)this.missed=this.missed||q.word;Snd.sfx('soft');this.board.hide=0;c.gone=1;this.ch.sel=null;this.puffAt(this.course.P(this.board.s,c.x,1),14);await G.wait(.45);
   if(miss===1){await G.say(q.kind==='build'?'Look again. Listen: '+q.word+'.':'Look again. Say the sounds.',{});await this.sweep(.62);if(q.kind!=='build'){if(q.kind==='words')this.board.hide=1;await G.say(q.kind==='pics'?'What is the word?':this.ask(q),{prompt:1})}}
   else{await this.sweep(.5);await G.say('This word is '+q.word+'.',{});if(q.kind==='words')this.board.hide=1;this.ch.list.forEach(z=>{if(!z.gone)z.hintGlow=1})}
   G.disarm();UI.hint('pick')}}
 ask(q){return q.word==='am'&&!q.extra?'I am {hero}. Find the word, am.':'Find the word, '+q.word+'.'}
 // big blocks, left to right across the trail
 letters(word,slot,s){const n=word.replace('.','').length,L=SEG(word);this.board={s,y:1.75,sc:1,gap:1,rise:0,b:L.map((ch,i)=>({ch:i===slot?'_':ch,real:ch,x:(i-(L.length-1)/2)*BP,quiet:isQuiet(word,i),lit:0,on:false})),t:0}}
 // SLIDE: hold the key, Poppy skis along, letters light one after another with no gap = blending
 async slide(line,k){const h=this.h,B=this.board,b=B.b,x0=b[0].x-1.9,x1=b[b.length-1].x+.7;this.mode='slide';this.slideX0=x0;this.slideX1=x1;h.tx=x0;this.sisAt='left';await G.until(()=>Math.abs(h.x-x0)<.12);
  G.disarm();UI.hint('hold');let said=false;if(k<2)await G.say(line,{prompt:1});else G.prompt={text:'Say the sounds!',o:{}};said=true;G.disarm();this.hold=0;this.auto=null;this.idle=0;this.gliding=true;await G.until(()=>b.every(z=>z.on)&&h.x>=x1-.15);
  this.gliding=false;UI.hint(null);await G.wait(.25);if(!said)Voice.stop();await this.join()}
 async join(){const B=this.board;this.h.tx=0;const t0=G.time;Snd.sfx('page');await G.until(()=>{B.gap=lerp(1,.87,sstep(0,.3,G.time-t0));return G.time-t0>.3});this.wave();await G.wait(.3)}
 wave(){this.board.b.forEach((z,i)=>G.wait(i*.1).then(()=>{z.pop=1}))}
 async sweep(step){const B=this.board;B.gap=1;for(const z of B.b)z.on=false;for(const z of B.b){z.on=true;if(z.ch!=='_'&&!z.quiet)G.snd(z.real);else z.pop=1;await G.wait(step)}B.gap=.87;this.wave();await G.wait(.45)}
 async lift(){this.mode='choose';this.h.tx=0;this.sisAt='far';const B=this.board,t0=G.time;await G.until(()=>{const u=sstep(0,.5,G.time-t0);B.rise=u;return u>=1})}
 choices(q,k){const L=q.from.slice();const r=rng((Date.now()>>3)+k*77);for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}const ans=answer(q);if(L[1]===ans&&r()<.75){const j=r()<.5?0:2;[L[1],L[j]]=[L[j],L[1]]} // rarely in the middle, so just pressing GO is not a plan
  this.ch={kind:q.kind,s:this.board.s,sel:1,list:L.map((id,i)=>({id,x:(i-(L.length-1)/2)*3.9,up:0,t:i*.12,gone:0}))};L.forEach((_,i)=>G.wait(i*.12).then(()=>Snd.sfx('step',i)))}
 async pick(q){const C=this.ch;const left=C.list.filter(c=>!c.gone);C.sel=left.length===1?C.list.indexOf(left[0]):-1;if(C.sel>=0)UI.hint('go');C.open=true;this.idle=0;C.done=null;
  if(G.bot){const ans=answer(q),ok=i=>C.list[i].id===ans;const pickI=()=>{const w=C.list.findIndex((c,i)=>!c.gone&&!ok(i));return G.bot==='wrong'&&w>=0?w:C.list.findIndex((c,i)=>ok(i))};G.wait(.9).then(()=>{C.sel=pickI();G.wait(.4).then(()=>{C.done=C.list[C.sel]})})}
  await G.until(()=>C.done);C.open=false;return C.done}
 async right(q,k,miss,c){G.prompt=null;const h=this.h,B=this.board;B.hide=0;Store.word(q.word,miss?'helped':'first');Snd.sfx('yes');c.win=1;this.ch.list.forEach(z=>{if(z!==c)z.gone=1});h.tx=c.x*.86;h.hop=1;this.joy=2.6;
  if(q.kind==='build'){c.fly=G.time;await G.wait(.45);const z=B.b[q.slot];z.ch=z.real;z.pop=1;Snd.sfx('pop');await this.sweep(.2)}else{this.wave();await G.wait(.1)}
  if(!q.extra)UI.light(++this.lights);G.R.hushTo=0;this.mode='payoff';this.ch=null;if(q.extra)this.look={s:h.s+11,x:0,ly:4};else this.popup(q);await G.say(q.say);
  // Dot gives the push, and everybody zips
  h.tx=null;h.lane=0;this.mode='ski';UI.hint(null);G.press.length=0;this.i.push=1;this.i.pt=G.time;await G.wait(.28);Snd.sfx('boost');if(k%2)Snd.sfx('giggle');h.zip=2.6;h.v=20;this.board.away=G.time;Snd.duck(1);UI.quiet(0);
  if(this.lv.passOn.includes(k)){const i=this.lv.passOn.indexOf(k);G.wait(.3).then(()=>{this.riv[i].passed=true;G.wait(.5).then(()=>{UI.strip(this.order());Snd.sfx('star',i);G.say('You passed '+this.riv[i].name+'!'+(i===3?' You are first!':''))})})}}
 popup(q){const s0=q.s,P={word:q.word,t0:G.time,thing:q.word};if(q.at==='gate')Object.assign(P,{s:s0+14,x:0,sc:1.35,ly:6.9});else if(q.at==='bounce')Object.assign(P,{s:s0+17,x:0,sc:1.7,ly:3.2,bounce:1});else if(q.at==='sam'){P.thing=null;P.who='sam';P.s=s0+11;P.x=4.2;this.riv[3].s=P.s;this.riv[3].x=P.x;P.ly=3.9;P.sc=1}else if(q.at==='sis'){P.thing=null;P.who='sis';P.s=s0+6.5;P.x=-3.6;P.ly=3.3;P.sc=1}else Object.assign(P,{s:s0+11,x:5.2,sc:1.35,ly:5.1});
  this.pops.push(P);this.look=P;const p=this.course.P(P.s,P.x,.5);this.puffAt(p,34);for(let i=0;i<20;i++)G.R.puff({p:v3.add(p,[0,1.5,0]),v:[(Math.random()-.5)*8,3+Math.random()*6,(Math.random()-.5)*8],g:9,s:.2,life:1.3,k:1,c:rgb([C.gold,C.pink,C.teal,C.blue][i%4]),w:5,r:Math.random()*6});Snd.sfx('pop')}
 puffAt(p,n){for(let i=0;i<n;i++)G.R.puff({p:[p[0]+(Math.random()-.5)*2,p[1]+Math.random()*.6,p[2]+(Math.random()-.5)*2],v:[(Math.random()-.5)*4,1+Math.random()*2.5,(Math.random()-.5)*4],g:4,s:.35,grow:1.6,life:.8,c:[1,1,1],a:.8})}
 order(){const a=this.riv.filter(r=>!r.passed).slice().reverse().map(r=>r.id),b=this.riv.filter(r=>r.passed).slice().reverse().map(r=>r.id);return[...a,'hero',...b]}
 async finish(first){const h=this.h,L=this.lv;this.mode='done';this.joy=99;Snd.play(null);Snd.sfx('win');Snd.sfx('cheer');UI.strip(this.order());UI.confetti();this.confetti=G.time+3;await G.wait(1.7);
  await UI.wipe(()=>{this.mode='podium';h.s=L.len+20;h.x=0;h.v=0;h.y=null;this.camSnap=1;Snd.ski(0,0);this.confetti=G.time+5;this.place()});
  await G.say('You win! {hero} and {sis} win the race!');Snd.sfx('cheer');await G.wait(1.6);if(L.gen)return toFinale(this);
  await UI.wipe(()=>{this.mode='lodge';this.camSnap=1;h.s=L.len+15;h.x=0;h.tx=null;this.joy=0;this.h.lane=0;this.confetti=0;this.sentenceBoard()});await this.sentence();
  const lv=Store.d.progress.levels[L.id]=Store.d.progress.levels[L.id]||{finished:0,wins:0,lastPlayed:''};lv.finished++;lv.wins++;lv.lastPlayed=new Date().toDateString();Store.d.progress.stars+=this.taken;Store.d.log.push(`${new Date().toLocaleString()}: finished ${L.id} ${L.name}`);Store.d.log=Store.d.log.slice(-60);Store.save();
  await UI.wipe(()=>UI.book(L,first,this))}
 place(){this.podS=this.lv.len+27}
 sentenceBoard(){const S=this.lv.sentence;UI.quiet(1);this.sen={s:this.h.s+3.6,i:-1,w:S.words.map((w,i)=>({w,x:(i-(S.words.length-1)/2)*4.1,on:0,pop:0}))};this.sisAt='left'}
 async sentence(){const S=this.lv.sentence,n=this.sen;G.R.hushTo=.2;Snd.duck(.3);await G.say('One more star! Read this.',{prompt:1});G.disarm();UI.hint('next');this.idle=0;
  for(let i=0;i<n.w.length;i++){if(G.bot)G.wait(.5).then(()=>G.press.push('R'));await G.until(()=>{let k;while((k=G.take()))if(k!=='L')return true;return false});n.i=i;n.w[i].on=1;n.w[i].pop=1;this.h.tx=n.w[i].x*.8;Snd.sfx('tick',i);await G.wait(.7)}
  UI.hint(null);await G.wait(.3);let how='aloud';
  if(Store.d.settings.grownUpBeside){G.say('Now read it to your grown-up!',{prompt:1});how=await UI.bell()}else{await G.say('Now say it all together!',{prompt:1});await G.wait(2)}
  if(how==='helped'){for(const w of n.w){w.pop=1;await G.say(w.w.replace('.',''),{});await G.wait(.2)}}
  Store.word(S.text,how);this.h.tx=0;const t0=G.time;await G.until(()=>{n.rise=sstep(0,.5,G.time-t0);return n.rise>=1});await G.say('Which picture is it?',{prompt:1});
  const q={kind:'pics',word:S.right,from:[S.wrong,S.right]};const r=Math.random()<.5;this.ch={kind:'pics',s:n.s,sel:0,list:(r?q.from:q.from.slice().reverse()).map((id,i)=>({id,x:(i-.5)*4.6,up:0,t:i*.12,gone:0}))};G.disarm();UI.hint('pick');
  for(;;){const c=await this.pick(q);if(c.id===q.word){c.win=1;break}c.gone=1;Snd.sfx('soft');await G.say('Look again. Read it with me.');for(const w of n.w){w.pop=1;await G.say(w.w.replace('.',''),{})}G.disarm()}
  UI.hint(null);Snd.sfx('yes');this.ch.list.forEach(c=>{if(!c.win)c.gone=1});this.joy=6;this.lights++;UI.light(this.lights);await G.say(S.say);G.R.hushTo=0;Snd.sfx('win');UI.key();this.confetti=G.time+2.5;await G.say('You made the key!');await G.wait(.8)}
 // ================= moment to moment =================
 update(dt){const h=this.h,K=G.key,L=this.lv,Co=this.course,R=G.R;this.t+=dt;R.hush=damp(R.hush||0,R.hushTo||0,4,dt);if(this.joy>0)this.joy-=dt;
  // steering
  if(this.mode==='ski'){let k;while((k=G.take())){if((k==='L'||k==='R')&&this.pops.some(P=>P.bounce&&!P.used))continue;if(k==='L'||k==='R'){const n=clamp(h.lane+(k==='L'?-1:1),-1,1);if(n!==h.lane){h.lane=n;this.steered=(this.steered||0)+1;Snd.sfx('tick',2)}}else if(k==='GO'&&!h.air){h.vy=6.4;h.air=true;h.sp=1;Snd.sfx('jump')}}
   if(G.bot&&Math.random()<dt*.8&&!this.pops.some(P=>P.bounce&&!P.used))h.lane=clamp(h.lane+(Math.random()<.5?-1:1),-1,1)}
  else if(this.mode==='slide'&&this.gliding){const b=this.board.b;let k;while((k=G.take())){if(k==='R'||k==='GO'){this.hold=Math.max(this.hold,.42);this.auto=null}}this.hold-=dt;const on=K.R||K.GO||this.hold>0||G.bot||UI.mouseHold;let v=0;
   if(this.auto!=null){v=clamp((this.auto-h.x)*6,-3.3,3.3);if(Math.abs(this.auto-h.x)<.06)this.auto=null}else if(on)v=3.3;else if(K.L)v=-3.3;h.tx=clamp(h.x+v*dt,this.slideX0,this.slideX1);h.x=h.tx;if(v>0)this.idle=0;else this.idle+=dt;
   b.forEach((z,i)=>{const now=h.x>z.x-.95;if(now&&!z.on&&(i===0||b[i-1].on)){z.on=true;z.pop=1;if(!z.quiet)G.snd(z.real);UI.hint('hold2')}if(!now&&z.on&&h.x<z.x-1.6)z.on=false});if(this.idle>7){this.idle=-4;UI.hint('hold');G.repeat()}}
  else if(this.ch&&this.ch.open){const C=this.ch,mv=d=>{let i=C.sel<0?(d<0?-1:C.list.length):C.sel;if(C.sel<0)d=-d;for(;;){i+=d;if(i<0||i>=C.list.length)return;if(!C.list[i].gone){C.sel=i;Snd.sfx('click');UI.hint('go');return}}};let k;while((k=G.take())){this.idle=0;if(k==='L')mv(-1);else if(k==='R')mv(1);else if(k==='GO'&&C.sel<0){UI.hint('pick');G.repeat()}else if(k==='GO'){Snd.sfx('tick');C.done=C.list[C.sel];break}}h.tx=C.sel>=0?C.list[C.sel].x*.86:0;this.idle+=dt;if(this.idle>9){this.idle=-3;UI.hint('pick');G.repeat()}}
  // speed
  const stopping=this.mode==='brake';let want=0;if(this.mode==='ski'){want=h.zip>0?25:14.5;h.zip-=dt}if(stopping){const d=this.stopS-h.s;want=d>.02?Math.min(17,Math.sqrt(Math.max(0,2*8.5*d))+.35):0;h.v=Math.min(damp(h.v,want,12,dt),Math.max(want,0));if(d<=.05){h.s=this.stopS;h.v=0}}else if(this.mode==='done')h.v=damp(h.v,this.h.s>L.len+14?0:9,1.6,dt);else h.v=damp(h.v,want,this.mode==='ski'?(h.zip>0?5:1.5):8,dt);
  if(this.mode!=='podium'&&this.mode!=='lodge')h.s+=h.v*dt;
  const tx=h.tx!=null&&this.mode!=='ski'?h.tx:h.lane*LANE,ox=h.x;if(!(this.mode==='slide'&&this.gliding))h.x=damp(h.x,tx,this.mode==='ski'?7:6,dt);h.vx=damp(h.vx||0,(h.x-ox)/Math.max(dt,.001),12,dt);
  // ground, ramps, air
  const gy=Co.y(h.s,h.x)+Co.ramp(h.s,h.x);if(h.y==null){h.y=gy;h.py=gy;h.vy=0;h.air=false}if(this.mode==='podium'){h.y=gy;h.air=false}
  else if(!h.air){const vy=(gy-(h.py==null?gy:h.py))/Math.max(dt,.001);if(h.y-gy>.5||(h.lastRamp&&!Co.ramp(h.s,h.x)&&h.v>6)){h.air=true;h.vy=clamp(h.lastVy||0,2.5,9);h.sp=1;Snd.sfx('jump');if(this.i)this.i.hop=.35}else{h.y=gy;h.lastVy=vy}h.lastRamp=Co.ramp(h.s,h.x)>.9}
  if(h.air){h.vy-=13*dt;h.y+=h.vy*dt;h.spin+=dt*(h.sp||0)*7.2;if(h.y<=gy&&h.vy<0){h.y=gy;h.air=false;h.sp=0;h.spin=0;h.lastRamp=false;h.sq=.35;Snd.sfx('land');this.puffAt(Co.P(h.s,h.x),16)}if(h.spin>TAU){h.spin=TAU;h.sp=0}}
  h.py=gy;if(h.hop>0){h.hop=Math.max(0,h.hop-dt*2)}h.sq=Math.max(0,h.sq-dt);
  for(const P of this.pops)if(P.bounce&&!P.used&&h.s>P.s-.6){P.used=1;if(Math.abs(h.x)<3){h.air=true;h.vy=11.5;h.sp=1;h.spin=0;Snd.sfx('jump');Snd.sfx('star',2)}}
  // stars and letters: nothing is ever lost, Dot scoops up whatever Poppy misses
  for(const z of this.stars){if(z.got)continue;if(Math.abs(z.s-h.s)<1.5&&Math.abs(z.x-h.x)<2){z.got='hero';this.collect(z)}else if(z.s<h.s-2.4){z.got='sis';this.collect(z)}}
  // little sister
  const I=this.i;if(I.push>0){I.push-=dt*.55}const is=h.s-(I.push>.35?.92:1.7),ix=h.x*.8+(I.push>.35?0:(h.x>0?-1:1)*(this.mode==='wait'?1.75:2.2));if(this.mode==='ski'||this.mode==='done'){I.s=damp(I.s+(this.mode==='wait'?0:h.v*dt),is,7,dt);I.x=damp(I.x,ix,5,dt)}else if(this.board||this.sen){const w=this.board?this.board.b.length*BP/2+2.4:5.6;const T=this.sisAt==='left'?[this.board?this.board.s-.4:this.sen.s-.3,-w]:[this.stopS+2.6,-6];I.s=damp(I.s,T[0],4,dt);I.x=damp(I.x,T[1],4,dt)}
  const ig=Co.y(I.s,I.x)+Co.ramp(I.s,I.x);if(I.hop>0){I.hop-=dt;if(I.hop<=0)I.vy=4}I.vy-=13*dt;I.y=Math.max(ig,(I.y||ig)+I.vy*dt);if(I.y<=ig)I.vy=0;
  // rivals: near, friendly, never nasty
  let n=0;const wait=this.mode!=='ski'&&this.mode!=='done';for(let i=0;i<4;i++){const r=this.riv[i];let gap;if(!r.passed)gap=7+(n++)*5.2+Math.sin(this.t*.5+r.ph)*1.6;else gap=-7-i*2;if(this.h.s>L.len-120&&r.id==='sam')gap=-2.2-Math.sin(this.t*.7)*.5;if(this.mode==='wait')gap=0;
   let sx=[-2.4,2.5,-1.2,1.3][i]*1.5+Math.sin(this.t*.8+r.ph)*1.1;let goal=h.s+gap;if(this.mode==='wait')sx=[-6.2,-3.4,3.4,6.2][i]*1.04;if(r.passed&&this.mode==='ski'&&Math.abs(goal-h.s)<5)sx=h.x>0?-3.2:3.2;
   if(wait&&this.mode!=='wait'&&!r.passed){goal=this.stopS+12+i*2.6;sx=(i%2?1:-1)*(5.6+(3-i)*.9)}if(this.look&&this.look.who==='sam'&&r.id==='sam'&&this.mode==='payoff'){goal=this.look.s;sx=this.look.x}
   const max=this.mode==='ski'?30:16;let ds=clamp((goal-r.s)*2.2,-2,max);if(this.mode==='ski'&&!r.passed)ds=Math.max(ds,h.v*.55);if(this.mode==='done')ds=r.s<L.len+6-i*2.4?8:0;r.s+=ds*dt;r.v=ds;r.x=damp(r.x,sx,2.4,dt);const g=Co.y(r.s,r.x)+Co.ramp(r.s,r.x);r.vy-=13*dt;const py=r.y;r.y=Math.max(g,r.y+r.vy*dt);if(r.y<=g){r.vy=clamp((g-py)/Math.max(dt,.001),-3,6)}r.stand=damp(r.stand,ds<1.5&&this.mode!=='wait'?1:0,5,dt)}
  // snow spray and trail
  if(this.mode==='ski'||this.mode==='brake'||this.mode==='done'){const p=Co.P(h.s-.5,h.x);const T=Store.d.progress.trail;if(!h.air&&h.v>4){const c=Math.abs(h.vx)*.12+(stopping?.9:.2);if(Math.random()<c)for(let i=0;i<2;i++)R.puff({p:[p[0]+(Math.random()-.5)*.7,p[1]+.1,p[2]],v:[-h.vx*.3+(Math.random()-.5)*2,1.4+Math.random()*2,(Math.random()-.2)*2],g:6,s:.2,grow:1.4,life:.6,c:[1,1,1],a:.75})}
   if(h.zip>0||T!=='snow'){const cs=['#ff7eb6','#ffb347','#ffe45c','#6fe0a8','#5bc8f2','#b49bff'];if(Math.random()<(h.zip>0?1:.4)*dt*60)R.puff({p:[p[0]+(Math.random()-.5)*.8,h.y+.4+Math.random()*.7,p[2]],v:[(Math.random()-.5),.6,2],s:T==='stars'||h.zip>0?.26:.2,k:T==='snow'&&h.zip<=0?0:T==='rainbow'?0:1,life:.9,c:rgb(T==='hearts'?C.pink:cs[Math.floor(this.t*9)%6]),w:3,a:.95,g:0})}}
  if(this.confetti>G.time&&Math.random()<dt*50){const p=Co.P(h.s+4+Math.random()*8,(Math.random()-.5)*16,8);R.puff({p,v:[(Math.random()-.5)*2,-1.5,(Math.random()-.5)*2],g:.8,s:.17,k:2,life:4,w:4,c:rgb([C.coral,C.gold,C.teal,C.blue,C.violet,C.pink][Math.random()*6|0])})}
  if(Math.random()<dt*7){const p=Co.P(h.s+4+Math.random()*26,(Math.random()-.5)*34,7+Math.random()*4);R.puff({p,v:[-.6,-1.5,.3],s:.075,life:4.5,c:[1,1,1],a:.9})}
  Snd.ski(this.mode==='slide'?Math.abs(h.vx)*.05:h.air?0:h.v/15,clamp(Math.abs(h.vx)/9,0,1));
  if(this.board){const B=this.board;B.t+=dt;for(const z of B.b){z.lit=damp(z.lit,z.on?1:0,12,dt);z.pop=Math.max(0,(z.pop||0)-dt*2.4)}if(B.away&&G.time-B.away>1.2)this.board=null}
  if(this.sen)for(const w of this.sen.w)w.pop=Math.max(0,w.pop-dt*2.2);if(this.ch)for(const c of this.ch.list){c.t-=dt;c.up=damp(c.up,c.gone?0:c.t<0?1:0,9,dt);c.sc=damp(c.sc||1,this.ch.list[this.ch.sel]===c?1.18:.94,10,dt)}
  this.camera(dt)}
 collect(z){this.taken++;UI.stars(this.taken);Snd.sfx('star',this.taken%5);const h=z.got==='hero'?this.h:this.i,p=this.course.P(z.s,z.x,1.1);for(let i=0;i<7;i++)G.R.puff({p:p.slice(),v:[(Math.random()-.5)*5,2+Math.random()*3,-this.h.v*.6+(Math.random()-.5)*4],g:7,s:.16,life:.6,k:1,c:rgb(C.gold),w:6});if(z.ch){this.floats.push({ch:z.ch,t:0});G.snd(z.ch)}}
 click(x,y){ // mouse and trackpad: every choice can simply be clicked
  const near=(p,r)=>{const q=G.toScreen(p),e=G.toScreen(v3.add(p,[0,r,0]));return Math.hypot(q.x-x,q.y-y)<Math.abs(e.y-q.y)};
  if(this.ch&&this.ch.open&&G.armed){const i=this.ch.list.findIndex(c=>!c.gone&&near(this.course.P(this.ch.s,c.x,1.7),1.75));if(i>=0){this.ch.sel=i;this.idle=0;Snd.sfx('tick');this.ch.done=this.ch.list[i];return true}}
  if(this.mode==='slide'&&this.gliding){const b=this.board.b,i=b.findIndex(z=>near(this.course.P(this.board.s,z.x,this.board.y+1),1.25));if(i>=0){this.auto=i===b.length-1?this.slideX1:b[i].x;this.idle=0;return true}}
  if(this.mode==='lodge'&&this.sen&&!this.ch&&this.sen.w.some(w=>near(this.course.P(this.sen.s,w.x,2.6),1.6))){G.hit('R');return true}return false}
 camera(dt){const h=this.h,Co=this.course,c=this.cam;let e,a,f=.93,k=5;const asp=G.R.cv.width/G.R.cv.height||1.7,nar=clamp(1.55/asp,1,3.3);
  if(this.mode==='wait'){const u=sstep(0,this.pan||2.6,this.t);e=Co.P(lerp(9,-7,u),lerp(6,0,u),lerp(2.2,3.4,u));a=Co.P(lerp(0,7,u),0,1.2);k=30}
  else if(this.mode==='ski'||this.mode==='brake'){e=Co.P(h.s-6.7-(h.zip>0?.9:0),h.x*.62,3.05);a=Co.P(h.s+7,h.x*.5,1.25);const up=Math.max(0,h.y-Co.y(h.s,h.x));e[1]+=up*.55;a[1]+=up*.5;f=h.zip>0?1.12:.95;k=this.mode==='ski'?11:5}
  else if(this.mode==='slide'){const w=Math.min(nar,2.4);e=Co.P(h.s-4.4*w,h.x*.16,3.3+w*.3);a=Co.P(h.s+4,h.x*.12,2.35);f=.88;k=3.4}
  else if(this.mode==='choose'){e=Co.P(h.s-5.6*nar,0,3.9);a=Co.P(h.s+4,0,2.95);f=.92;k=3.4}
  else if(this.mode==='payoff'){const P=this.look;e=Co.P(h.s-6.4,P.x*.05,3.5);a=Co.P(P.s,P.x*.5,Math.min(4.2,P.ly*.55+1.5));f=.86;k=3.6}
  else if(this.mode==='done'){e=Co.P(this.lv.len+21,2.4,2.6);a=Co.P(h.s,h.x*.6,1.4);k=3;f=.8}
  else if(this.mode==='podium'){const u=Math.sin(this.t*.35)*1.6;e=Co.P(this.podS-7.4*Math.sqrt(nar),u,2.7);a=Co.P(this.podS,0,1.75);k=4;f=.86}
  else{e=Co.P(h.s-6.2*nar,0,3.7);a=Co.P(h.s+4,0,2.85);k=4;f=.9}
  if(this.camSnap){this.camSnap=0;c.eye=e;c.at=a;c.fov=f}else{const q=1-Math.exp(-k*dt);if(this.mode==='ski'||this.mode==='brake'){const ds=[h.v*dt*Co.dir(h.s)[0],0,h.v*dt*Co.dir(h.s)[1]];ds[1]=Co.y(h.s,0)-Co.y(h.s-h.v*dt,0);c.eye=v3.add(c.eye,ds);c.at=v3.add(c.at,ds)}c.eye=v3.lerp(c.eye,e,q);c.at=v3.lerp(c.at,a,q);c.fov=damp(c.fov,f,3,dt)}
  this.focus=Co.P(h.s+(this.mode==='podium'?6:4),h.x*.5)}
 // ================= drawing =================
 draw(){const R=G.R,Co=this.course,h=this.h,t=this.t,yaw=s=>Co.yaw(s),up=s=>yaw(s)+Math.PI;Co.draw(h.s,t,this.cam);const pod=this.mode==='podium',lodge=this.mode==='lodge';
  for(const z of this.stars){if(z.got||z.s>h.s+130)continue;const p=Co.P(z.s,z.x,1.15+Math.sin(t*3+z.s)*.12);if(z.ch){R.draw(this.blockM,M.trs(p[0],p[1]+.25,p[2],0,up(z.s)+Math.sin(t*2+z.s)*.2,0,.62));R.draw(this.face,M.mul(M.trs(p[0],p[1]+.25,p[2],0,up(z.s)+Math.sin(t*2+z.s)*.2,0,.62),M.trs(0,0,.325)),{tex:letterTex(R,z.ch)})}else R.draw(this.starM,M.trs(...p,0,t*2.4+z.s,0),{noShadow:1})}
  // popped-up words stay up
  for(const P of this.pops){if(P.s<h.s-24||P.s>h.s+140||lodge||pod||(P.who&&this.mode!=='payoff'))continue;this.drawPop(P,Co.P(P.s,P.x),up(P.s)-(P.x?Math.sign(P.x)*.32:0),t)}
  if(pod||this.mode==='done')this.lv.stops.forEach((q,i)=>{const a=this.lv.len+32+Math.floor(i/2)*5.2,x=(i%2?1:-1)*(6.6+Math.floor(i/2)*2.6);if(q.word!=='am')this.drawPop({thing:q.word,word:q.word,sc:1,ly:q.word==='mat'?2.2:3.9,t0:-9,s:a,x},Co.P(a,x),up(a)-Math.sign(x)*.4,t)});
  if(pod){this.drawPodium(t);return}
  // hero
  const hp=Co.P(h.s,h.x),sl=Math.atan(Co.slope)*(h.s>this.lv.len-30?0:1),mv=this.mode==='ski'||this.mode==='brake'||this.mode==='done',tu=clamp(h.vx*.09,-.6,.6);let pose;const jo=this.joy>0,hop=h.hop>0?Math.sin(h.hop*Math.PI)*.8:0,sq=h.sq>0?h.sq*1.6:0;
  if(h.air)pose={crouch:.25,arms:[-1.3,1.25,-1.3,-1.25],spread:.8,poles:1,pole:.95,joy:1,skiPitch:-.25};
  else if(mv)pose={pitch:sl*.9,crouch:(h.zip>0?.85:.42)+Math.sin(t*5)*.04+sq,lean:-tu,arms:h.zip>0?[.55,.25,.55,-.25]:[-.55+Math.sin(t*4)*.12,.42,-.55-Math.sin(t*4)*.12,-.42],poles:1,pole:h.zip>0?1.35:.62+Math.sin(t*4)*.1,wedge:this.mode==='brake'?.34:0,spread:this.mode==='brake'?.9:.15,joy:jo};
  else if(this.mode==='wait')pose={pitch:sl*.9,crouch:this.crouch?.8:.12+Math.sin(t*3)*.04,arms:[-.6,.35,-.6,-.35],poles:1,head:[0,Math.sin(t*1.2)*.25,0]};
  else pose={pitch:0,crouch:.1+sq,arms:jo?[-2.7+Math.sin(t*9)*.25,.4,-2.7-Math.sin(t*9)*.25,-.4]:[-.5,.35,-.5,-.35],poles:!jo,joy:jo,lean:-tu*.5,head:[-.28,0,0]};
  let yw=yaw(h.s)+(mv?-tu*1.1:0)-h.spin;if(this.mode==='slide')yw-=clamp(h.vx*.4,-.95,.95);if(this.mode==='done'&&h.v<3)yw=up(h.s);
  drawChar(R,this.hero,hp[0],h.y+hop,hp[2],yw,1.06,pose,t);
  // Dot
  const I=this.i,ip=Co.P(I.s,I.x),sitP=this.pops.find(P=>P.who==='sis'&&P.s>h.s-22);
  if(sitP&&(this.mode==='payoff'||(this.i.push<=0&&h.s<sitP.s-2))){const p=Co.P(sitP.s,sitP.x),u=clamp((G.time-sitP.t0)*2.2,0,1);R.draw(this.cush,M.trs(p[0],p[1],p[2],0,up(sitP.s)-.0,0,1.15));drawChar(R,this.sis,p[0],p[1]+.36+(1-sstep(0,1,u))*2.2,p[2],up(sitP.s),.86,{skis:0,legs:[-1.4,-1.4],arms:[-2.4+Math.sin(t*8)*.2,.4,-2.4,-.4],joy:1},t)}
  else{const push=I.push>.35,st=!mv&&this.mode!=='wait',pt=this.sisAt==='left';drawChar(R,this.sis,ip[0],I.y+(st&&jo?Math.abs(Math.sin(t*8))*.35:0),ip[2],st?(pt?up(I.s)+1.1:up(I.s)+.5):yaw(I.s),.8,push?{pitch:sl*.9,crouch:.5,bend:.25,arms:[-1.55,.1,-1.55,-.1],joy:1}:st?{crouch:.08,arms:jo?[-2.7,.4,-2.7,-.4]:pt?[-1.75+Math.sin(t*2.4)*.12,.35,-.3,-.35]:[-.35,.3,-.35,-.3],joy:jo,head:[-.18,0,Math.sin(t*1.7)*.08]}:{pitch:sl*.9,crouch:.45+Math.sin(t*6)*.05,arms:I.vy>1?[-2.2,.9,-2.2,-.9]:[-.7,.8,-.7,-.8],joy:I.vy>1||jo},t)}
  if(!lodge)for(const r of this.riv){if(r.s<h.s-14)continue;const p=Co.P(r.s,r.x),turn=lerp(0,Math.PI,sstep(.2,.9,r.stand)),sam=this.look&&this.look.who==='sam'&&this.mode==='payoff'&&r.id==='sam';drawChar(R,r.ch,p[0],r.y+(sam?Math.abs(Math.sin(t*5))*.9:0),p[2],yaw(r.s)+turn*(r.x>0?1:-1),1.08,r.stand>.4?{crouch:.08,arms:[-.4,.3,-2.5+Math.sin(t*6+r.ph)*.4,-.35],joy:sam}:{pitch:sl*.9,crouch:.5,lean:Math.sin(t*.8+r.ph)*.12,arms:[-.5+Math.sin(t*4+r.ph)*.2,.4,-.5-Math.sin(t*4+r.ph)*.2,-.4],poles:1,pole:.8},t)}
  if(this.board&&!this.board.hide)this.drawBoard(t);if(this.ch)this.drawChoices(t);if(this.sen&&lodge)this.drawSentence(t);
  this.floats=this.floats.filter(f=>(f.t+=1/60)<1.1);for(const f of this.floats){const u=f.t/1.1,p=Co.P(h.s+3.2,h.x*.75,2.6+u*1.1),s=Math.min(1,u*7)*(1-sstep(.75,1,u))*.72;R.draw(this.face,M.trs(...p,0,up(h.s),0,s),{tex:letterTex(R,f.ch,{bg:'#ffe58a',edge:'#ffc933'})})}}
 drawPop(P,p,ry,t){const R=G.R,a=G.time-P.t0,back=u=>{u=clamp(u,0,1);const c=2.2;return 1+(c+1)*(u-1)**3+c*(u-1)**2},u=back(a/.7);if(P.thing){const m=M.mul(M.trs(p[0],p[1]-.05,p[2],0,ry,0,P.sc),M.trs(0,0,0,-(1-u)*1.5,0,0,1,Math.max(.03,u),1));this.things[P.thing].draw(R,m,t)}
  const k=clamp((a-.25)*3,0,1);if(k>0&&P.ly&&!P.used){const w=M.trs(p[0],p[1]+P.ly+Math.sin(t*2)*.08,p[2],0,ry,0,back(k)*.62);R.draw(this.wordB,w);R.draw(this.wordP,M.mul(w,M.trs(0,0,.17)),{tex:wordTex(R,P.word)})}}
 drawBoard(t){const R=G.R,Co=this.course,B=this.board,ry=Co.yaw(B.s)+Math.PI,sc=lerp(1,.74,B.rise),aw=B.away?sstep(0,.9,G.time-B.away):0,ent=sstep(0,.5,B.t);for(const z of B.b){const x=z.x*B.gap*sc,y=lerp(B.y+1.08,5.4,B.rise)+z.lit*.22+Math.sin((z.pop||0)*Math.PI)*.42+aw*12-(1-ent)*3.4,p=Co.P(B.s,x,y),s=sc*(1+Math.sin((z.pop||0)*Math.PI)*.12)*(1-aw*.6),m=M.trs(p[0],p[1],p[2],-.05,ry,0,s),L=z.lit>.5;R.draw(this.blockM,m,{tint:'#ffc933',tintAmt:z.lit*.8,glow:z.lit*.12});R.draw(this.face,M.mul(m,M.trs(0,0,.325)),{tex:letterTex(R,z.ch,L?{bg:'#ffe58a',edge:'#ffc933'}:{})})}}
 drawChoices(t){const R=G.R,Co=this.course,C=this.ch,ry=Co.yaw(C.s)+Math.PI;C.list.forEach((c,i)=>{if(c.up<.02)return;const p=Co.P(C.s,c.x,-(1-c.up)*3.2),on=C.list[C.sel]===c&&C.open||c.win,s=c.sc||1;R.draw(this.ped,M.trs(p[0],p[1],p[2],0,ry,0,1));if(on||c.hintGlow)R.draw(this.ring,M.trs(p[0],p[1]+.78,p[2],Math.PI/2,0,0,1+Math.sin(t*6)*.03),{noShadow:1});
   if(C.kind==='pics'){const th=this.things[c.id],k=(c.id==='man'||c.id==='fan'?.62:c.id==='mat'?.78:.86)*s;th.draw(R,M.mul(M.trs(p[0],p[1]+.74+(on?Math.abs(Math.sin(t*4))*.1:0),p[2],0,ry+Math.sin(t*1.1+i)*.18,0,k),c.id==='mat'?M.trs(0,.35,0,.35):M.id()),t)}
   else{let y=p[1]+2.45+Math.sin(t*2+i)*.05,x=p[0],z=p[2],q=s*(C.kind==='build'?.86:.72);if(c.fly){const u=sstep(0,.45,G.time-c.fly),b=this.board,tz=b.b[this.q.slot],e=Co.P(b.s,tz.x*b.gap*.74,5.4);x=lerp(x,e[0],u);y=lerp(y,e[1],u)+Math.sin(u*Math.PI)*.6;z=lerp(z,e[2],u);if(u>=1)return}
    const m=M.trs(x,y,z,-.05,ry,0,q);if(C.kind==='build'){R.draw(this.blockM,m,on?{tint:'#ffc933',tintAmt:.5}:{});R.draw(this.face,M.mul(m,M.trs(0,0,.325)),{tex:letterTex(R,c.id,on?{bg:'#fff0b8',edge:'#ffc933'}:{})})}else{R.draw(this.wordB,m,on?{tint:'#ffc933',tintAmt:.5}:{});R.draw(this.wordP,M.mul(m,M.trs(0,0,.17)),{tex:wordTex(R,c.id,on?{bg:'#fff0b8',edge:'#ffc933'}:{})})}}})}
 drawSentence(t){const R=G.R,Co=this.course,S=this.sen,ry=Co.yaw(S.s)+Math.PI,u=S.rise||0;for(const w of S.w){const p=Co.P(S.s,w.x*lerp(1,.78,u),lerp(2.5,5.6,u)+Math.sin(w.pop*Math.PI)*.35),m=M.trs(...p,-.04,ry,0,lerp(1.12,.82,u));R.draw(this.wordB,m,w.on?{tint:'#ffc933',tintAmt:.7}:{});R.draw(this.wordP,M.mul(m,M.trs(0,0,.17)),{tex:wordTex(R,w.w,w.on?{bg:'#ffe58a',edge:'#ffc933'}:{})})}}
 drawPodium(t){const R=G.R,Co=this.course,ry=Co.yaw(this.podS)+Math.PI;if(!this.podM){const g=new Geo();[[0,1.25,C.gold,3.3],[-2.9,.8,'#cfd9ea',2.4],[2.9,.55,'#e8a06a',2.4]].forEach(([x,h,c,w])=>g.at(x,h/2,0,g=>{g.rbox(w,h,2,.14,c);g.at(0,h/2,0,g=>g.withMat(MAT.snow,g=>g.rbox(w*.96,.12,1.9,.06,'#ffffff')))}));g.at(0,.68,1.02,g=>g.star(.42,.2,.1,'#ffffff'));const T=new Geo();T.withMat(MAT.gloss,g=>{g.lathe([[.34,0],[.34,.12],[.1,.2],[.08,.45],[.32,.7],[.42,1.15],[.36,1.15],[.05,.72]],'#ffcf33',20);for(const s of[-1,1])g.at(.44*s,.92,0,g=>g.torus(.17,.045,'#ffcf33',14,6))});this.podM=R.mesh(g);this.cup=R.mesh(T)}
  const at=(x,h,z=0)=>{const p=Co.P(this.podS-z,x);return[p[0],Co.y(this.podS)+h,p[2]]},b=(k,a=.32)=>Math.abs(Math.sin(t*5+k))*a;R.draw(this.podM,M.trs(...at(0,0),0,ry));drawChar(R,this.hero,...at(-.72,1.3+b(0)),ry+.12,1.06,{skis:0,joy:1,arms:[-2.75+Math.sin(t*8)*.2,.45,-2.5,-.2]},t);drawChar(R,this.sis,...at(.72,1.3+b(1.4)),ry-.12,.86,{skis:0,joy:1,arms:[-2.5,.2,-2.75+Math.sin(t*9)*.25,-.45]},t);
  R.draw(this.cup,M.trs(...at(0,3.5+Math.sin(t*3)*.08),0,t*1.4,0,.95));const S=[[3,-2.9,.86],[2,2.9,.6],[1,-5.2,0],[0,5.2,0]];S.forEach(([i,x,y])=>drawChar(R,this.riv[i].ch,...at(x,y+b(i,.18)),ry+(x<0?.3:-.3),1.05,{skis:0,arms:[-2.2+Math.sin(t*7+i)*.35,.4,-2.2-Math.sin(t*7+i)*.35,-.4]},t))}
}

// A calm spot on the hill for the title and dressing-up screens
class Stage{constructor(kind){this.kind=kind;const R=G.R;this.course=new Course(R,{len:260,seed:4,stops:[]});this.t=0;this.focusOn='both';this.rebuild();this.cam={eye:[0,0,0],at:[0,0,0],fov:.8};this.snap=1}
 rebuild(){const R=G.R;freeChar(R,this.a);freeChar(R,this.b);this.a=buildChar(R,kidSpec('hero'));this.b=buildChar(R,kidSpec('sister'))}
 free(){freeChar(G.R,this.a);freeChar(G.R,this.b);this.course.free()}
 update(dt){this.t+=dt;const S=30,Co=this.course,asp=G.R.cv.width/G.R.cv.height||1.7;let e,a,f=.8;if(this.kind==='title'){const n=clamp(1.5/asp,1,2);e=Co.P(S+6.6*n,Math.sin(this.t*.2)*1.2,1.7);a=Co.P(S,0,asp<1?1.9:1.65)}else{const w=this.focusOn,x=w==='hero'?-1.05:w==='sister'?1.05:0,wide=asp>1;e=Co.P(S+(wide?4.6:6.2),x*.8-(wide?1.0:0),1.75);a=Co.P(S,x-(wide?1.15:0),wide?1.0:.3);f=.72}
  if(this.snap){this.cam.eye=e;this.cam.at=a;this.snap=0}else{this.cam.eye=v3.lerp(this.cam.eye,e,1-Math.exp(-4*dt));this.cam.at=v3.lerp(this.cam.at,a,1-Math.exp(-4*dt))}this.cam.fov=f;this.focus=Co.P(S,0);if(this.joy>0)this.joy-=dt;
  if(Math.random()<dt*10){const p=Co.P(S-4+Math.random()*9,(Math.random()-.5)*14,5);G.R.puff({p,v:[-.3,-1.1,.1],s:.06,life:5,c:[1,1,1]})}}
 draw(){const R=G.R,Co=this.course,S=30,t=this.t;Co.draw(S,t,this.cam);const ry=Co.yaw(S),j=this.joy>0,sp=this.spin?(this.spin=Math.max(0,this.spin-.03))*TAU:0,f=this.focusOn;let p=Co.P(S,-1.05);const hop=j?Math.abs(Math.sin(t*9))*.35:0;drawChar(R,this.a,p[0],p[1]+(f!=='sister'?hop:0),p[2],ry+.18+(f==='hero'?sp:0),1.06,{poles:0,crouch:.05+Math.sin(t*2)*.025,joy:j&&f!=='sister',arms:this.kind==='title'?[-.4,.35,-2.6+Math.sin(t*6)*.35,-.3]:j?[-2.6,.4,-2.6,-.4]:[-.4,.4,-.4,-.4],head:[0,Math.sin(t*.8)*.15,Math.sin(t*1.3)*.05]},t);
  p=Co.P(S-.1,1.05);drawChar(R,this.b,p[0],p[1]+(f!=='hero'?hop:0)+(this.kind==='title'?Math.abs(Math.sin(t*3.2))*.14:0),p[2],ry-.18+(f==='sister'?sp:0),.84,{crouch:.05,joy:this.kind==='title'||(j&&f!=='hero'),arms:this.kind==='title'?[-2.5+Math.sin(t*7)*.3,.4,-2.5-Math.sin(t*7)*.3,-.4]:j?[-2.6,.4,-2.6,-.4]:[-.4,.45,-.4,-.45],head:[0,0,Math.sin(t*1.6)*.09]},t)}
}
