// ===== audio.js — music + sound effects made from scratch, and the voice system =====
const Snd={ctx:null,vol:{music:.55,sfx:.8},_duck:1,_talk:1,
 start(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return}
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=this.ctx=new C();
  this.master=c.createDynamicsCompressor();this.master.threshold.value=-14;this.master.connect(c.destination);
  this.mus=c.createGain();this.fx=c.createGain();this.mus.connect(this.master);this.fx.connect(this.master);
  const d=c.createDelay(.6),g=c.createGain(),lp=c.createBiquadFilter();d.delayTime.value=.27;g.gain.value=.26;lp.type='lowpass';lp.frequency.value=2200;this.echo=c.createGain();this.echo.gain.value=.3;this.echo.connect(d);d.connect(lp);lp.connect(g);g.connect(d);lp.connect(this.master);
  const n=this.noiseB=c.createBuffer(1,c.sampleRate*2,c.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  // continuous ski swish
  const s=c.createBufferSource();s.buffer=n;s.loop=true;const f=this.skiF=c.createBiquadFilter();f.type='bandpass';f.frequency.value=700;f.Q.value=.6;this.skiG=c.createGain();this.skiG.gain.value=0;s.connect(f);f.connect(this.skiG);this.skiG.connect(this.fx);s.start();this.apply()},
 apply(){if(!this.ctx)return;const t=this.ctx.currentTime;this.mus.gain.setTargetAtTime(this.vol.music*.5*this._duck*this._talk,t,.15);this.fx.gain.setTargetAtTime(this.vol.sfx,t,.05)},
 duck(x){this._duck=x;this.apply()}, talk(on){this._talk=on?.45:1;this.apply()},
 ski(speed,turn){if(!this.ctx)return;const t=this.ctx.currentTime;this.skiG.gain.setTargetAtTime(clamp(speed*.05+turn*.22,0,.2),t,.08);this.skiF.frequency.setTargetAtTime(500+speed*500+turn*900,t,.1)},
 note(f,t,len,vol,type='sine',o={}){const c=this.ctx;if(!c)return;const g=c.createGain(),a=o.a||.005;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);if(o.sus)g.gain.setValueAtTime(vol,t+Math.max(a,len-.08));g.gain.exponentialRampToValueAtTime(.0008,t+len);g.connect(o.bus||this.fx);if(o.echo)g.connect(this.echo);
  for(const[m,v]of o.harm||[[1,1]]){const s=c.createOscillator(),h=c.createGain();s.type=type;s.frequency.setValueAtTime(f*m,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to*m,t+len*(o.toAt||.8));h.gain.value=v;s.connect(h);h.connect(g);s.start(t);s.stop(t+len+.05)}},
 hiss(t,len,vol,f0,f1,o={}){const c=this.ctx;if(!c)return;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.noiseB;f.type=o.type||'bandpass';f.Q.value=o.q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(f);f.connect(g);g.connect(o.bus||this.fx);s.start(t,Math.random());s.stop(t+len+.05)},
 bell:[[1,1],[2.01,.35],[3.9,.12]],mar:[[1,1],[4,.18]],
 sfx(n,k=0){this.start();if(!this.ctx)return;const t=this.ctx.currentTime+.01,N=m=>440*2**((m-69)/12),B=this.bell;
  switch(n){
   case'beep':for(const d of[0,.2])for(const m of[69,73])this.note(N(m),t+d,.15,.13,'square',{sus:1,a:.01});break;
   case'tick':this.note(N(76+k*2),t,.18,.18,'sine',{harm:this.mar});break;
   case'pop':this.note(300,t,.12,.3,'sine',{to:760});break;
   case'star':[0,4,7].forEach((d,i)=>this.note(N(84+d+(k%5)*2),t+i*.05,.35,.12,'sine',{harm:B,echo:1}));break;
   case'yes':[72,76,79,84].forEach((m,i)=>this.note(N(m),t+i*.075,.5,.2,'sine',{harm:B,echo:1}));break;
   case'soft':this.note(330,t,.28,.16,'sine',{to:262});this.hiss(t,.35,.12,900,300);break; // calm, never funny, never harsh
   case'boost':this.hiss(t,.9,.3,400,3200,{q:.8});[60,67,72,79].forEach((m,i)=>this.note(N(m),t+i*.05,.6,.12,'triangle',{echo:1}));break;
   case'jump':this.note(260,t,.42,.22,'sine',{to:700});break;
   case'land':this.hiss(t,.22,.3,500,160,{type:'lowpass'});this.note(110,t,.16,.3,'sine',{to:60});break;
   case'step':this.note(N([72,74,76,79,81][k%5]),t,.3,.2,'triangle',{harm:this.mar});break;
   case'click':this.note(N(79),t,.09,.16,'sine',{harm:this.mar});break;
   case'ready':this.note(N(67),t,.35,.25,'triangle',{harm:this.mar,echo:1});break;
   case'go':this.note(N(79),t,.8,.28,'triangle',{harm:B,echo:1});break;
   case'cheer':for(let i=0;i<26;i++)this.hiss(t+Math.random()*1.7,.06,.13,1500+Math.random()*1500,1200,{q:2});this.hiss(t,1.9,.09,900,1300,{a:.4});break;
   case'win':[[72,0],[72,.14],[72,.28],[77,.42],[76,.7],[77,.84],[79,.98],[84,1.26]].forEach(([m,d])=>{this.note(N(m),t+d,d>1.2?1.4:.3,.22,'triangle',{harm:B,echo:1});this.note(N(m-12),t+d,.3,.12,'triangle')});break;
   case'page':this.hiss(t,.3,.16,2500,5200,{q:.7});break;
   case'giggle':[0,1,2,3].forEach(i=>this.note(720+i*60-(i%2)*90,t+i*.11,.09,.1,'triangle',{to:900+i*30}));break}},
 // A gap-free humming slide that travels with the light across the letters: "blend with no gaps" as a sound.
 slide(secs,n){this.start();if(!this.ctx)return;const c=this.ctx,t=c.currentTime,o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type='triangle';f.type='lowpass';f.frequency.value=900;o.frequency.setValueAtTime(262,t);o.frequency.linearRampToValueAtTime(262*1.5,t+secs);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.08);g.gain.setValueAtTime(.09,t+secs-.1);g.gain.linearRampToValueAtTime(0,t+secs+.12);o.connect(f);f.connect(g);g.connect(this.fx);o.start(t);o.stop(t+secs+.2)},
 // ---------- music: two small original loops ----------
 songs:{ride:{bpm:126,ch:[[48,52,55],[53,57,60],[55,59,62],[48,52,55],[45,48,52],[53,57,60],[55,59,62],[55,59,65]],mel:[76,0,79,76,72,0,74,76, 77,0,81,77,72,0,0,0, 74,0,79,74,71,0,74,79, 76,0,0,0,72,74,76,79, 81,0,79,76,72,0,76,0, 77,0,76,77,81,0,0,0, 79,77,76,74,71,0,74,0, 77,0,74,0,79,0,0,0],drum:1},
  calm:{bpm:84,ch:[[48,55,64],[45,52,60],[53,57,64],[55,59,62]],mel:[79,0,0,76,0,0,72,0, 76,0,0,72,0,0,69,0, 72,0,0,76,0,81,0,0, 79,0,0,0,74,0,0,0],drum:0}},
 play(name){this.start();if(this.song===name)return;this.song=name;this.i=0;this.next=this.ctx?this.ctx.currentTime+.1:0;clearInterval(this.tm);if(name)this.tm=setInterval(()=>this.tickMusic(),60)},
 tickMusic(){const c=this.ctx;if(!c||c.state!=='running')return;const s=this.songs[this.song],q=60/s.bpm/2;if(this.next<c.currentTime-.5)this.next=c.currentTime+.05;
  while(this.next<c.currentTime+.2){const i=this.i,t=this.next,bar=Math.floor(i/8)%s.ch.length,b=i%8,ch=s.ch[bar],N=m=>440*2**((m-69)/12),bus={bus:this.mus};
   const m=s.mel[i%s.mel.length];if(m)this.note(N(m),t,.5,.2,'sine',{...bus,harm:this.mar,echo:1});
   if(s.drum){if(b%4===0)this.note(N(ch[0]-12),t,.32,.34,'triangle',bus);if(b===3||b===6)this.note(N(ch[2]-24),t,.22,.24,'triangle',bus);if(b%2)ch.forEach(x=>this.note(N(x+12),t,.12,.05,'triangle',bus));this.hiss(t,.05,b%2?.07:.035,6000,7000,{q:.8,...bus});if(b===4)this.hiss(t,.12,.14,1800,1200,{q:.7,...bus})}
   else{if(b===0)ch.forEach(x=>this.note(N(x),t,q*7.5,.07,'triangle',{...bus,a:.3}));if(b%2===0)this.note(N(ch[(b/2)%3]+12),t,.7,.07,'sine',{...bus,harm:this.mar,echo:1})}
   this.next+=q;this.i++}}
};

// Voice: (1) Dad's own recordings, (2) the natural voice, made once by voice.js and kept in this file or browser,
// (3) only if there is no natural voice yet, the laptop's own voice. Nothing ever fakes a letter sound.
const Voice={clips:{},nat:{voice:'',rate:24000,clips:{}},bufs:{},rate:.86,name:'',list:[],cur:null,log:[],
 norm:t=>t.toLowerCase().replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim(),
 init(){const s=window.speechSynthesis;if(!s)return;const up=()=>{const bad=/google|online|natural|bad news|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|kathy|bahh/i;
   this.list=s.getVoices().filter(v=>/^en/i.test(v.lang)&&v.localService&&!bad.test(v.name))};up();s.addEventListener&&s.addEventListener('voiceschanged',up);let n=0;const id=setInterval(()=>{up();if(this.list.length||++n>12)clearInterval(id)},250)},
 pick(){const L=this.list;if(!L.length||this.dead>1)return null; // two silent failures in a row = no voice, show captions
  return L.find(v=>v.name===this.name)||['Samantha','Ava','Allison','Zira','Aria','Jenny','Serena','Kate','Hazel','Susan','Daniel'].map(n=>L.find(v=>v.name.includes(n))).find(Boolean)||L[0]},
 natural(){return Object.keys(this.nat.clips).length>0},
 speaks(){return this.natural()||!!this.pick()},
 has(k){return !!this.clips[k]},
 stop(){this.tok=(this.tok||0)+1;Snd.talk(0);const c=this.cur;this.cur=null;if(c){try{c.onended=null;c.stop()}catch(e){}}if(window.speechSynthesis)speechSynthesis.cancel();if(this._done){const d=this._done;this._done=null;d()}},
 // ready-to-play sound for a clip; natural clips are raw 16-bit samples, so there is nothing to decode and no delay
 buf(k){const c=Snd.ctx;if(!c)return null;const id=this.clips[k]?'d'+this.clips[k].length+k:'n'+k;if(this.bufs[id])return this.bufs[id];
  if(this.clips[k]){const b=atob(this.clips[k].split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return this.bufs[id]=c.decodeAudioData(u.buffer).then(x=>this.bufs[id]=x)}
  let x=this.nat.clips[this.norm(k.slice(4))];if(!x)return null;if(typeof x==='string'&&x[1]===':')x=adOpen(x);if(typeof x==='string'){const b=atob(x),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);x=new Int16Array(u.buffer)}const B=c.createBuffer(1,x.length,this.nat.rate),d=B.getChannelData(0);for(let i=0;i<x.length;i++)d[i]=x[i]/32768;return this.bufs[id]=B},
 async clip(k){Snd.start();let b=this.buf(k);if(!b)return false;const tok=this.tok;if(b.then){try{b=await b}catch(e){return false}if(tok!==this.tok)return true}
  return new Promise(res=>{const s=Snd.ctx.createBufferSource(),g=Snd.ctx.createGain();s.buffer=b;g.gain.value=1.15;s.connect(g);g.connect(Snd.master);let f=0;const d=()=>{if(!f){f=1;clearTimeout(t);if(this.cur===s)this.cur=null;res(true)}},t=setTimeout(d,b.duration*1000+400);s.onended=d;this.cur=s;this._done=d;s.start()})},
 // say a word or sentence; resolves when finished
 async say(text,o={}){this.stop();const nk=t=>this.nat.clips[this.norm(t)],dad='say:'+text.toLowerCase();let k=null;if(this.clips[dad])k=dad;else if(nk(text))k='say:'+text;else if(o.alt&&nk(o.alt)){text=o.alt;k='say:'+text}
  const pc=!k&&pieces(text),has=t=>this.clips['say:'+t.toLowerCase()]||nk(t);if(pc&&pc.every(has)){this.log.push(text);if(o.caption!==false&&window.UI)UI.caption(text,false);const tok=this.tok;Snd.talk(1);for(const t of pc){if(tok!==this.tok)return;await this.clip(this.clips['say:'+t.toLowerCase()]?'say:'+t.toLowerCase():'say:'+t)}if(tok===this.tok)Snd.talk(0);return}
  this.log.push(text);const tok=this.tok;Snd.talk(1);const quiet=!k&&(this.natural()||!this.pick());if(o.caption!==false&&window.UI)UI.caption(text,quiet);
  if(k)await this.clip(k);else await new Promise(res=>{const s=window.speechSynthesis,v=this.pick(),est=500+text.length*75;if(quiet){this._done=res;const t1=G.time+Math.min(est,5200)/1000;G.waits.push({e:G.epoch,f:()=>G.time>=t1||this._done!==res,r:()=>{if(this._done===res)this._done=null;res()}});return}
    const u=this._u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=o.rate||this.rate;u.pitch=1.08;let f=0;const d=()=>{if(!f){f=1;clearTimeout(t);res()}},t=setTimeout(()=>{this.dead=(this.dead||0)+1;d()},est*1.7+1300);u.onend=()=>{this.dead=0;d()};u.onerror=d;this._done=d;setTimeout(()=>{if(tok!==this.tok)return d();try{s.resume();s.speak(u)}catch(e){d()}},30)});
  if(tok===this.tok)Snd.talk(0)}
};
