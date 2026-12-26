// ===== store.js — saving. One small, readable JSON object. =====
const KEY='ziphill.save',TRAILS=['snow','rainbow','stars','hearts'];
const Store={d:null,ok:true,handle:null,linked:false,
 fresh:()=>({game:'Zip Hill',version:2,howToEdit:'This is a plain text file. Change names, looks or settings, keep the quotes and commas, then load it from Grown-ups > Load save.',
  hero:{name:'Poppy',skin:LOOK.skin[1],hair:LOOK.hair[0],style:'pigtails',hat:'bunny',suit:LOOK.suit[0],trim:LOOK.trim[0],ski:LOOK.ski[0],pat:'hearts',eyes:LOOK.eyes[0]},
  sister:{name:'Dot',skin:LOOK.skin[1],hair:LOOK.hair[2],style:'bob',hat:'unicorn',suit:LOOK.suit[5],trim:LOOK.trim[3],ski:LOOK.ski[2],pat:'stars',eyes:LOOK.eyes[1]},
  settings:{grownUpBeside:true,captions:false,openAll:false,music:.55,sounds:.8,voice:'',voiceSpeed:.86},
  progress:{dressed:false,hill:0,levels:{},stars:0,trails:['snow'],trail:'snow'},words:{},log:[],saved:''}),
 // Fill gaps and throw away nonsense rather than refusing an edited file.
 clean(x){const f=this.fresh();if(!x||typeof x!=='object'||(!x.hero&&!x.progress&&!x.words))return null;
  // first saves had the girls' hair colours the wrong way round: put that right unless somebody chose a colour
  if(!(x.version>=2)&&x.hero&&x.sister&&x.hero.hair==='#c98b3c'&&x.sister.hair==='#f3cf6b')x={...x,hero:{...x.hero,hair:f.hero.hair},sister:{...x.sister,hair:f.sister.hair}};const o=(a,b)=>{const r={};for(const k in a)r[k]=b&&typeof b[k]===typeof a[k]&&b[k]!==null&&Array.isArray(a[k])===Array.isArray(b[k])?b[k]:a[k];return r};
  const hex=c=>/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(c),one=(v,L,d)=>L.includes(v)?v:d;
  for(const w of['hero','sister']){const a=f[w],b=o(a,x[w]);b.name=String(b.name).trim().slice(0,14)||a.name;for(const k of['skin','hair','suit','trim','ski','eyes'])if(!hex(b[k]))b[k]=a[k];b.style=one(b.style,LOOK.style,a.style);b.hat=one(b.hat,LOOK.hat,a.hat);b.pat=one(b.pat,LOOK.pat,a.pat);f[w]=b}
  f.settings=o(f.settings,x.settings);f.settings.music=clamp(f.settings.music,0,1);f.settings.sounds=clamp(f.settings.sounds,0,1);f.settings.voiceSpeed=clamp(f.settings.voiceSpeed,.5,1.3);
  f.progress=o(f.progress,x.progress);f.progress.trails=f.progress.trails.filter(t=>TRAILS.includes(t));if(!f.progress.trails.includes('snow'))f.progress.trails.unshift('snow');f.progress.trail=one(f.progress.trail,f.progress.trails,'snow');
  const lv={};for(const k in f.progress.levels){const q=f.progress.levels[k];if(/^(\d+|[a-z])-\d+$/.test(k)&&q&&typeof q==='object')lv[k]={finished:+q.finished||0,wins:+q.wins||0,lastPlayed:String(q.lastPlayed||'')}}f.progress.levels=lv;f.progress.stars=Math.max(0,+f.progress.stars||0);
  if(x.words&&typeof x.words==='object')for(const w of Object.keys(x.words).slice(0,2000)){const q=x.words[w];if(/^[A-Za-z][A-Za-z' .!?,-]{0,60}$/.test(w)&&q&&typeof q==='object')f.words[w]={seen:+q.seen||0,firstTry:+q.firstTry||0,helped:+q.helped||0,readToGrownUp:+q.readToGrownUp||0,days:Array.isArray(q.days)?q.days.filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)).slice(-12):[]}}
  if(Array.isArray(x.log))f.log=x.log.filter(l=>typeof l==='string').slice(-60);f.saved=String(x.saved||'');return f},
 load(){for(const k of[KEY,KEY+'.backup']){try{const t=localStorage.getItem(k);if(t){const c=this.clean(JSON.parse(t));if(c){this.d=c;break}}}catch(e){}}if(!this.d)this.d=this.fresh();
  try{localStorage.setItem(KEY+'.test','1');this.ok=localStorage.getItem(KEY+'.test')==='1';localStorage.removeItem(KEY+'.test')}catch(e){this.ok=false}},
 text(){return JSON.stringify(this.d,null,2)},
 save(){this.d.saved=new Date().toLocaleString();try{const old=localStorage.getItem(KEY);if(old)localStorage.setItem(KEY+'.backup',old);localStorage.setItem(KEY,this.text());this.ok=true}catch(e){this.ok=false}this.writeLinked()},
 word(w,how){const q=this.d.words[w]=this.d.words[w]||{seen:0,firstTry:0,helped:0,readToGrownUp:0,days:[]};q.seen++;if(how==='first')q.firstTry++;if(how==='helped')q.helped++;if(how==='aloud'){q.readToGrownUp++}const n=new Date(),d=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;if(!q.days.includes(d))q.days.push(d);this.save()},
 known(q){return q.firstTry>=3&&q.days.length>=3},
 download(name,text,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},
 // ---- small IndexedDB cupboard for voice recordings and the linked save file
 db(){return this._db=this._db||new Promise((y,n)=>{try{const r=indexedDB.open('ziphill',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)}catch(e){n(e)}})},
 async kv(k,v){const db=await this.db();return new Promise((y,n)=>{const t=db.transaction('kv',v===undefined?'readonly':'readwrite'),s=t.objectStore('kv'),r=v===undefined?s.get(k):v===null?s.delete(k):s.put(v,k);r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)})},
 async initLinked(){try{const c=await this.kv('voice');if(c&&typeof c==='object')Voice.clips=c}catch(e){}try{this.handle=await this.kv('file')||null;if(this.handle&&await this.handle.queryPermission({mode:'readwrite'})==='granted')this.linked=true}catch(e){}},
 async link(){this.handle=await showSaveFilePicker({suggestedName:'zip-hill-save.json',types:[{description:'Zip Hill save',accept:{'application/json':['.json']}}]});this.linked=true;try{await this.kv('file',this.handle)}catch(e){}await this.writeLinked(true)},
 async relink(){if(await this.handle.requestPermission({mode:'readwrite'})!=='granted')return null;let t='';try{t=await(await this.handle.getFile()).text()}catch(e){}let j=null;try{j=this.clean(JSON.parse(t))}catch(e){}
  if(j&&t!==this.text())return j; // the file differs: ask before replacing either one
  this.linked=true;await this.writeLinked(true);return null},
 async writeLinked(loud){if(!this.linked||!this.handle)return;if(this._w){this._again=true;return}this._w=true;try{const w=await this.handle.createWritable();await w.write(this.text());await w.close()}catch(e){this.linked=false;this.lost=true;if(loud)throw e}finally{this._w=false;if(this._again){this._again=false;this.writeLinked()}}}
};
