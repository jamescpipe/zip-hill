// ===== bus.js — the ride to the race: her key starts the bus, friends hop on at each stop, the gondola does the rest =====
// Hold right to drive, up to beep and bounce. The bus parks itself at every stop, so there is nothing to miss.
const BUSZ=-.75,SEAT=[1.5,.32,-.84,-1.97,-3.07,-4.12],ROAD0=40;
Object.assign(Village.prototype,{
 roadY(x){const u=x-this.runX,L=this.endX-this.runX,T=this.topY;if(u<=0)return T;const d=x-this.endX-25,e=d<0?0:d<12?d*d*.02:.48*(d-6);
  return T-5*sstep(0,L-16,u)+Math.sin(u*TAU/34)*.62*sstep(4,18,u)*sstep(L-2,L-20,u)+e},
 cableY(x){const d=x-this.endX-18;return this.topY-5+5.5+(d<0?0:d<12?d*d*.02:.48*(d-6))},
 layBus(){this.busStops=[['Pip','penguin'],['Gus','bear'],['Meg','fox'],['Sam','rabbit']].map(([n,k],i)=>({n,k,x:this.runX+30+i*34,lit:0,said:0}));
  for(let i=0;i<17;i++){const x=this.runX+15+i*8;if(this.busStops.some(s=>Math.abs(s.x-x)<3))continue;const hi=i%3===1;this.stars.push({x,y:this.roadY(x)+(hi?4.4:1.6),z:BUSZ+1.3,big:hi,bus:1})}},
 // ---------- scenery and vehicles
 buildRoad(slab){const R=G.R,r=rng(77),T=this.topY,e=this.endX;let g=new Geo();
  // bus stop at the Top Hut
  {const X=this.topX+27.5;g.at(X,T,-2.6,g=>{g.cyl(.08,.08,3.1,'#ffffff',9);g.at(0,3.3,0,Math.PI/2,0,0,g=>g.at(0,-.06,0,g=>g.cyl(.62,.62,.12,C.coral,26)));g.at(0,3.3,.08,g=>{g.rbox(.72,.42,.05,.08,'#ffffff');for(const s of[-1,1])g.at(s*.2,-.24,.02,g=>g.ball(.09,.09,.04,'#ffffff',10));g.at(0,.04,.03,g=>g.box(.56,.16,.04,C.coral))})});this.mesh.push({x0:X-1,x1:X+1,m:R.mesh(g)})}
  const a0=this.runX+3,N=8,W=(e+126-a0)/N,Z=[-26,-16,-10,-6,-3.6,-2.5,-2.3,.75,.95,1.8,2.5];
  for(let q=0;q<N;q++){const g=new Geo(),a=a0+q*W,b=a+W,n=Math.round(W/1.15),rows=[],hill=x=>x>e+20;
   const sect=(mat,js,col)=>g.withMat(mat,g=>{const rw=[];for(let k=0;k<=n;k++){const x=lerp(a,b,k/n),y=this.roadY(x),sl=(this.roadY(x+.3)-this.roadY(x-.3))/.6,nn=v3.norm([-sl,1,0]);rw.push(js.map(j=>{const z=Z[j],lift=z<-6?(-6-z)*.17:0;return g.v(x,y+lift-(col&&!hill(x)?.07:0),z,...(z<-6?v3.norm([-sl,1,.17]):nn),col&&!hill(x)?col:j%3===1?'#e2ebfa':'#ffffff')}))}for(let k=0;k<n;k++)for(let j=0;j<js.length-1;j++)g.quad(rw[k][j],rw[k][j+1],rw[k+1][j+1],rw[k+1][j])});
   sect(MAT.snow,[0,1,2,3,4,5,6]);sect(MAT.norm,[6,7],'#8b99ba');sect(MAT.snow,[7,8,9,10]);
   for(let k=0;k<n;k++){const x=lerp(a,b,k/n),x2=lerp(a,b,(k+1)/n),y=this.roadY(x),y2=this.roadY(x2);g.face([[x,y-20,2.5],[x2,y2-20,2.5],[x2,y2-.02,2.5],[x,y-.02,2.5]],'#a3b5d8');if(k%2)g.withMat(MAT.snow,g=>g.at(x,y-.2,2.52,g=>g.ball(.8,.32,.16,C.snow,9)));if(!hill(x)&&k%3===0)g.at(x,y-.055,BUSZ-.05,g=>g.box(1.15,.02,.13,'#ffffff'));if(!hill(x)&&k%4===0)g.at(x,y,2.0,g=>{g.cyl(.07,.07,.8,'#ffffff',7);g.at(0,.6,0,g=>g.cyl(.078,.078,.16,C.coral,7))})}
   for(let k=0;k<15;k++){const x=lerp(a,b,r()),z=-8.5-r()*17;if(x>e-14&&x<e+20&&z>-15)continue;g.at(x,this.roadY(x)+Math.max(0,-6-z)*.17-.1,z,0,r()*6,0,g=>pine(g,3.2+r()*4.6,1.5+r()*.6,[C.pine,C.pine2,C.pine3][k%3]))}
   if(!hill(b))for(let k=0;k<2;k++){const x=a+W*(.22+k*.5)+r()*3;if(this.busStops.some(s=>Math.abs(s.x-x)<4.6))continue;g.at(x,this.roadY(x)+.3,-9.6,0,(r()-.5)*.5,0,1.1,g=>chalet(g,{roof:['#b8604a','#5c7fc0','#4f9a86','#c9782f'][(q+k)&3],door:[C.teal,C.coral,C.gold][(q+k)%3]}));if(k)g.at(x-4,this.roadY(x-4)-.05,-4.4,0,.4,0,.95,g=>snowman(g,[C.coral,C.teal,C.violet][q%3]))}
   this.mesh.push({x0:a-3,x1:b+3,m:R.mesh(g)})}
  // shelters, each with a friend's name on the board
  this.busStops.forEach((s,i)=>{const g=new Geo(),y=this.roadY(s.x),c=['#5c7fc0','#e2604f','#3f9a86','#8a6bf0'][i];g.at(s.x+.4,y-.05,-4.7,g=>{for(const q of[-1,1])g.at(q*1.75,1.3,-.6,g=>g.rbox(.2,2.6,.2,.05,C.wood2));for(const q of[-1,1])g.at(q*1.75,1.3,.8,g=>g.rbox(.2,2.6,.2,.05,C.wood2));g.at(0,1.35,-.75,g=>g.rbox(3.6,2.3,.12,.04,'#e3b483'));g.at(0,.55,-.2,g=>g.rbox(2.9,.14,.6,.05,C.wood));for(const q of[-1,1])g.at(q*1.1,.28,-.2,g=>g.rbox(.14,.5,.5,.03,C.wood2));g.at(0,2.72,.1,.1,0,0,g=>{g.rbox(4.3,.2,2.3,.07,c);g.withMat(MAT.snow,g=>g.at(0,.17,0,g=>g.rbox(4.2,.24,2.2,.12,C.snow)))})});this.mesh.push({x0:s.x-3,x1:s.x+3,m:R.mesh(g)})});
  // the gondola station and its cable
  {const g=new Geo(),y=T-5;g.at(e+11.5,y-.05,-6.4,0,0,0,1.5,g=>chalet(g,{w:9,h:3,d:3.6,roof:'#e2604f',c:'#d8a070',door:C.teal}));g.at(e+11.5,y+.07,-.4,g=>{g.rbox(15,.24,4.4,.08,C.wood);for(let k=-7;k<=7;k++)g.at(k,.125,0,g=>g.box(.03,.02,4.3,C.wood2))});g.at(e+11,y,-3.2,g=>bunting(g,17,6.4,[C.coral,C.gold,C.teal,C.pink,C.blue]));
   for(const q of[3.4,19.2])g.at(e+q,y,-2.6,g=>{g.cyl(.2,.17,6,'#ffffff',12);for(let i=0;i<6;i++)g.at(0,.4+i*.9,0,g=>g.cyl(.215,.21,.42,C.coral,12))});g.at(e+3.4,y+5.55,-.95,g=>{g.rbox(.24,.24,3.5,.07,'#5a6a8c')});this.mesh.push({x0:e+2,x1:e+22,m:R.mesh(g)});
   const h=new Geo(),P=[];for(let x=e+3.4;x<=e+124;x+=3)P.push([x,this.cableY(x),BUSZ]);h.tube(P,.055,'#4d5b7e',6);for(const q of[42,72,102])h.at(e+q,this.roadY(e+q)-.4,-2.5,g=>{const H=this.cableY(e+q)-this.roadY(e+q)+.5;g.cyl(.3,.2,H,'#8d9cc0',10);g.at(0,H,.95,g=>g.rbox(.26,.26,2.2,.08,'#6b7aa2'));g.at(0,H-.14,1.75,Math.PI/2,0,0,g=>g.at(0,-.1,0,g=>g.cyl(.3,.3,.2,C.gold,16)))});this.mesh.push({x0:e+3,x1:e+124,m:R.mesh(h)})}
  g=new Geo();g.withMat(MAT.gloss,g=>g.at(0,-.12,0,g=>{g.torus?g.at(0,.12,0,Math.PI/2,0,0,g=>g.torus(1.15,.14,C.gold,30,8)):0;g.cyl(.24,.24,.24,C.gold,14);for(let i=0;i<5;i++)g.at(0,.12,0,0,i/5*TAU,0,g=>g.at(.58,0,0,g=>g.rbox(1.1,.1,.14,.03,C.gold)))}));this.wheelBig=R.mesh(g);
  // the bus: open top, so everyone's face shows
  g=new Geo();const Y='#ffc933',Yd='#f2ae1c';g.withMat(MAT.gloss,g=>{
   g.at(-1.15,1.22,0,g=>g.rbox(7.7,1.36,2.36,.26,Y));g.at(3.35,1.06,0,g=>g.rbox(2.3,1.04,2.2,.34,Y));g.at(-1.15,1.0,0,g=>g.rbox(7.76,.24,2.42,.08,C.coral));g.at(3.3,1.0,0,g=>g.rbox(2.48,.2,2.26,.08,C.coral));
   g.at(4.42,.62,0,g=>g.rbox(.3,.3,2.4,.12,'#f4f6fb'));g.at(-5.02,.62,0,g=>g.rbox(.3,.3,2.4,.12,'#f4f6fb'));
   for(const s of[-1,1])for(const x of[-3.1,2.75])g.at(x,.78,s*1.12,Math.PI/2,0,0,g=>g.at(0,-.09,0,g=>g.cyl(.86,.86,.18,Yd,26)));
   g.at(4.47,1.06,0,g=>g.rbox(.08,.46,1.1,.03,'#e7ecf6'));
   // windscreen and rail
   for(const s of[-1,1])g.tube([[2.5,1.75,1.04*s],[2.24,3.35,1.0*s]],.055,Yd,7);g.tube([[2.24,3.35,-1],[2.24,3.35,1]],.055,Yd,7);
   for(const s of[-1,1]){const H=s<0?2.55:2.08;g.tube([[-4.85,H,1.06*s],[1.0,H,1.06*s],[1.35,1.86,1.06*s]],.045,C.coral,7);for(const x of[-4.85,-3.6,-2.45,-1.35,-.15,.95])g.at(x,1.84,1.06*s,g=>g.cyl(.035,.035,H-1.84,C.coral,6))}});
  g.at(-1.15,1.8,0,g=>g.box(7.2,.12,1.9,'#a8622f'));for(const x of SEAT)g.at(x-.52,2.3,-.1,g=>g.rbox(.2,1.15,1.6,.09,C.teal));
  g.at(2.12,2.42,-.3,0,0,.5,g=>g.at(0,0,0,0,0,Math.PI/2,g=>g.torus?g.at(0,0,0,Math.PI/2,0,0,g=>g.torus(.3,.05,C.ink,18,6)):0));
  g.withMat(MAT.glow,g=>{for(const s of[-1,1])g.at(4.5,1.12,s*.82,g=>g.ball(.1,.21,.21,'#fff3b8',14));for(const s of[-1,1])g.at(-5.0,1.15,s*.86,g=>g.ball(.07,.14,.14,'#ff6b5a',10))});
  // skis on the back rack
  g.at(-5.22,1.55,0,g=>{[['#ff7eb6',-.8],['#ffffff',-.55],['#8a6bf0',-.1],['#5be0d0',.15],['#3aa7f2',.6],['#ff7a3d',.85]].forEach(([c,z],i)=>g.at(0,.35+i%2*.08,z,0,0,.05,g=>{g.rbox(.09,2.7,.17,.04,c);g.at(.07,1.42,0,0,0,-.5,g=>g.rbox(.09,.32,.17,.04,c))}));g.at(.05,-.3,0,g=>g.rbox(.3,.16,2.1,.05,'#5a6a8c'));g.at(.05,.75,0,g=>g.rbox(.24,.1,2.1,.04,'#5a6a8c'))});
  this.busM=R.mesh(g);g=new Geo();g.at(0,0,0,Math.PI/2,0,0,g=>{g.at(0,-.17,0,g=>g.cyl(.62,.62,.34,'#3a4260',26));for(const s of[-1,1]){g.at(0,s*.17-.02,0,g=>g.cyl(.38,.38,.04,'#f4f6fb',20));for(let i=0;i<5;i++)g.at(Math.cos(i/5*TAU)*.23,s*.2-.015,Math.sin(i/5*TAU)*.23,g=>g.cyl(.055,.055,.03,C.coral,8))}});this.wheelM=R.mesh(g);
  // open gondola cabins
  this.cabM=['#ff6b5a','#3aa7f2','#37c6a0'].map(c=>{const g=new Geo();g.withMat(MAT.gloss,g=>{g.at(0,.1,0,g=>g.rbox(2.7,.24,1.9,.1,dk(c,.12)));for(const s of[-1,1])g.at(0,.56,s*.9,g=>g.rbox(2.7,.9,.14,.06,c));for(const s of[-1,1])g.at(s*1.3,.56,0,g=>g.rbox(.14,.9,1.9,.06,c));for(const s of[-1,1])for(const q of[-1,1])g.at(s*1.28,1.0,q*.88,g=>g.cyl(.06,.06,1.95,c,8));g.at(0,3.0,0,g=>g.rbox(2.95,.3,2.15,.14,c));g.at(0,.62,.98,g=>g.star(.26,.12,.05,'#ffffff'))});g.withMat(MAT.snow,g=>g.at(0,3.16,0,g=>g.rbox(2.6,.16,1.8,.08,C.snow)));g.tube([[0,3.1,0],[0,4.35,-.3],[0,4.78,0]],.08,'#5a6a8c',7);g.at(0,4.78,0,g=>g.rbox(.8,.18,.24,.06,'#5a6a8c'));return R.mesh(g)})},
 // ---------- the story
 async busRide(){const h=this.h,X=this.topX;this.sen=null;this.ch=null;this.st=null;Snd.duck(1);
  const B=this.bus={x:X+34,v:0,y:this.topY,a:0,roll:0,hop:0,vh:0,t0:G.time,beep:0,riders:[],at:null,drive:0,quiet:0};Snd.sfx('pop');this.burst([B.x-2,B.y+1.5,1],40,1);this.burst([B.x+2,B.y+1.5,1],40,1);await G.say('Your key starts the bus! Hop on!');UI.hint('right');
  await G.until(()=>h.x>B.x-3.6&&!h.air);this.goal=null;
  B.riders=[this.rider(this.hero,1.12,[h.x,h.y,h.z],h.dir),this.rider(this.sis,.95,[this.i.x,this.i.y,this.i.z],1)];this.mode='bus';h.v=0;h.air=false;this.sit(B.riders[0],0,0);this.sit(B.riders[1],1,.22);Snd.sfx('jump');await G.wait(1);this.beep();this.trail=[[this.len,h.x,h.y,h.z,1,false]];G.press.length=0;B.go=1;UI.hint('right');Snd.play('ride');G.until(()=>B.x>X+40).then(()=>UI.hint(null));
  for(const[i,s]of this.busStops.entries()){await G.until(()=>B.at===s);UI.hint('jump');s.said=G.time;B.called=0;B.quiet=0;
   if(i===0)G.say('Here is Pip! Press the up arrow, to beep!',{prompt:1});else if(i===3)G.say('Who is next? Read the sign, and beep!',{prompt:1});else G.say(`Here is ${s.n}! Beep, beep!`,{prompt:1});
   if(G.bot)G.wait(1.1).then(()=>G.hit('GO'));await G.until(()=>B.called);UI.hint(null);await G.wait(.3);const r=this.rider(this.cast[s.k],s.k==='bear'?1.08:1.04,[s.x,this.roadY(s.x),-2.7],-1);r.kind=s.k;B.riders.push(r);s.gone=1;this.sit(r,i+2,0);Snd.sfx('jump');Snd.sfx('star',i);await G.wait(.75);this.joy=1.6;UI.stars(this.taken+=3);
   if(i===3)G.say('Sam! Hello, Sam!');else if(i===0)G.say('Beep, beep! Hop on, Pip!');s.done=1;B.at=null;UI.hint('right');G.until(()=>B.v>2).then(()=>UI.hint(null))}
  await G.until(()=>B.x>=this.endX-.05);B.go=0;UI.hint(null);await this.gondolaRide()},
 async gondolaRide(){const B=this.bus,h=this.h,L=this.lv;await G.wait(.2);this.cabs=[15.6,11.6,7.6].map((d,i)=>({x:this.endX+d,s:i,v:0}));
  // three cabins, two friends in each: the girls go first
  const C2=this.cabs,put=(r,c,o,d)=>{r.from=this.at(r);r.loc=()=>[C2[c].x+o,this.cableY(C2[c].x)-4.72+.22+this.sway(c),BUSZ-.05];r.u=-d;r.d=.95;r.big=1.6;r.yaw=.55;r.stand=1};G.say('All out! To the gondola!');await G.wait(.5);this.mode='gondola';this.focusCab=0;
  B.riders.forEach((r,i)=>{const c=i>>1;put(r,c,i%2?-.58:.58,i*.3);G.wait(i*.3).then(()=>Snd.sfx('step',i))});await G.wait(3.1);this.joy=3;Snd.sfx('go');await G.say('Up, up, up, to the race!');this.goUp=1;Snd.sfx('boost');
  const lv=Store.d.progress.levels[L.id]=Store.d.progress.levels[L.id]||{finished:0,wins:0,lastPlayed:''};lv.finished++;lv.wins++;lv.lastPlayed=new Date().toDateString();Store.d.progress.stars+=this.taken;Store.d.log.push(`${new Date().toLocaleString()}: finished ${L.id} ${L.name}`);Store.d.log=Store.d.log.slice(-60);Store.save();
  await G.wait(1.6);this.joy=99;Snd.sfx('cheer');this.confetti=G.time+4;await G.say('You did it! {hero} and {sis} climbed all the way to the top!');await G.wait(2.4);this.play=false;UI.book(L,this.first,this,()=>UI.wipeTo(()=>G.go(new Race('1-1'))))},
 rider(ch,sc,p,dir){return{ch,sc,from:p,loc:()=>p,u:1,d:.7,dir,yaw:dir*1.1,big:1.5}},
 sway(c){return Math.sin(this.t*1.5+c)*.03},
 at(r){const b=r.loc();if(r.u>=1)return b;if(r.u<=0)return r.from.slice();const k=sstep(0,1,r.u),a=r.from;return[lerp(a[0],b[0],k),lerp(a[1],b[1],r.u)+r.big*4*r.u*(1-r.u),lerp(a[2],b[2],k)]},
 sit(r,i,delay){const B=this.bus;r.from=this.at(r);r.u=-delay;r.seat=i;r.loc=()=>{const o=SEAT[i],q=1.5,c=Math.cos(B.a),s=Math.sin(B.a);return[B.x+o*c-q*s,B.y+B.hop+o*s+q*c,BUSZ+(i%2?.3:-.22)]}},
 beep(){const B=this.bus;B.beep=.5;Snd.sfx('beep');if(B.at&&!B.called)B.called=1;else if(B.hop<=0&&B.go){B.vh=6.4;B.hop=.01}},
 busUpdate(dt,go){const h=this.h,B=this.bus,K=G.key;B.beep=Math.max(0,B.beep-dt);for(const r of B.riders){const w=r.u;r.u=Math.min(1,r.u+dt/r.d);if(w<1&&r.u>=1){Snd.sfx('land');if(!r.stand&&B.hop<=0){B.vh=2.2;B.hop=.01}}}
  if(this.mode==='bus'){if(go)this.beep();const s=this.busStops.find(s=>!s.done),stop=s?s.x-6.1:this.endX,left=stop-B.x;let want=0;if(B.go&&!B.at){want=K.R||G.bot||B.drive>0?12.5:K.L?-3:0;if(K.L||K.R)B.drive=0;if(want>0)want=Math.min(want,Math.sqrt(2*7*Math.max(0,left))+.25);if(B.x<=this.topX+34&&want<0)want=0}
   if(want===0&&!B.at&&B.go){B.quiet+=dt;if(B.quiet>5){B.quiet=0;UI.hint('right')}}else if(B.at){B.quiet+=dt;if(B.quiet>9&&!B.called){B.quiet=0;G.repeat()}}else B.quiet=0;
   B.v=damp(B.v,want,want>B.v?1.6:4.5,dt);if(B.v>0&&left<.02+B.v*dt){B.v=0;B.x=stop;if(s&&B.at!==s){B.at=s;Snd.sfx('land')}}else B.x+=B.v*dt;
   if(B.v>5&&Math.random()<.5)G.R.puff({p:[B.x-4.4,B.y+.15,BUSZ+(Math.random()-.5)*2],v:[-1.5,1.2+Math.random()*1.4,Math.random()],g:5,s:.22,grow:1.6,life:.7,c:[1,1,1],a:.7})}
  else B.v=0;
  B.roll+=B.v*dt/.62;const y1=this.roadY(B.x+2.9),y0=this.roadY(B.x-2.9),gy=(y0+y1)/2-.07;if(B.hop>0||B.vh>0){B.vh-=17*dt;B.hop+=B.vh*dt;if(B.hop<=0){B.hop=0;B.vh=0;B.sq=.25;if(B.v>1)Snd.sfx('land')}}B.sq=Math.max(0,(B.sq||0)-dt);B.y=gy;B.a=Math.atan2(y1-y0,5.8);
  if(this.goUp)for(const c of this.cabs){const gate=c.x>this.endX+15||this.cabs[0].x>this.endX+15.6+(c.s*4);c.v=damp(c.v,(this.cabs[0].x>this.endX+92?0:6.2),1.1,dt);c.x+=c.v*dt}
  Snd.ski(this.mode==='bus'?Math.abs(B.v)/26:0,0);
  if(this.mode==='bus'){const u=Math.max(0,B.riders[0].u);h.x=B.x+1.6*0;h.y=B.y+B.hop*.35;h.z=.4;this.i.x=h.x;this.i.y=h.y}else{const c=this.cabs[0];h.x=c.x;h.y=this.cableY(c.x)-4.5}},
 busStars(s){const B=this.bus;if(!B||!s.bus)return false;const d=s.x-B.x;return d>-5.5&&d<5.5&&(B.hop>.12?s.y-B.y<6.5:!s.big)},
 busCamera(nar){const B=this.bus;if(this.mode==='gondola'){const c=this.cabs[0],up=sstep(this.endX+16,this.endX+34,c.x);return{dx:lerp(-3.6,.2,up),D:lerp(15.5,12.2,up)*nar,up:lerp(2.5,2.4,up)}}return{dx:B.at?3.2:B.x<this.topX+35?-1.6:2.6+B.v*.12,D:15.4*nar,up:2.35}},
 drawBus(t){const back=u=>1+3.2*(u-1)**3+2.2*(u-1)**2,R=G.R,B=this.bus,near=x=>Math.abs(x-this.h.x)<30;
  for(const s of this.busStops||[]){if(!near(s.x))continue;const y=this.roadY(s.x),hi=s.said&&G.time-s.said<1.6,m=M.trs(s.x+.4,y+4.05,-4.1,-.04,0,0,1.02*(1+(hi?Math.sin((G.time-s.said)*4)*.04:0)));R.draw(this.wordB,m,hi?{tint:'#ffc933',tintAmt:.7}:{});R.draw(this.wordP,M.mul(m,M.trs(0,0,.17)),{tex:wordTex(R,s.n,hi?{bg:'#ffe58a',edge:'#ffc933'}:{})});
   if(!s.gone){const w=B&&B.at===s,peek=s.k==='rabbit'&&!(B&&B.called&&B.at===s);if(peek)continue;drawChar(R,this.cast[s.k],s.x,y,-2.7,-.55,.98,{skis:0,joy:w?1:0,crouch:.03+Math.sin(t*2+s.x)*.02,arms:w?[-.15,.2,-2.6+Math.sin(t*8)*.15,-.35+Math.sin(t*8)*.35]:[-.1,.15,-.1,-.15]},t)}}
  if(near(this.endX+11)||this.cabs){const e=this.endX,y=this.topY-5;R.draw(this.wheelBig,M.trs(e+3.4,y+5.5,BUSZ,0,t*(this.goUp?1.6:.3),0,1));R.draw(this.signP,M.trs(e+11.5,y+6.75,-2.95),{tex:this.signTex('To the Race',this.goUp?2:-1)});
   (this.cabs||[15.6,11.6,7.6].map(d=>({x:e+d}))).forEach((c,i)=>{const sl=Math.sin(t*1.3+i)*.025;R.draw(this.cabM[i],M.trs(c.x,this.cableY(c.x)-4.78+this.sway(i),BUSZ,0,0,sl,1))})}
  if(!B)return;const u=G.time-B.t0,pop=u<.7?back(clamp(u/.6,0,1)):1,m=M.trs(B.x,B.y+B.hop-(B.sq>0?B.sq*.35:0),BUSZ,0,0,B.a,Math.max(.05,pop));R.draw(this.busM,m);for(const x of[-3.1,2.75])for(const z of[-1.08,1.08])R.draw(this.wheelM,M.mul(m,M.trs(x,.62,z,0,0,-B.roll)));R.draw(this.wordP,M.mul(m,M.trs(-.2,1.42,1.215,0,0,0,.46)),{tex:wordTex(R,'bus')});
  const jo=this.joy>0;B.riders.forEach((r,i)=>{const p=this.at(r),fly=r.u<1&&r.u>0,wv=Math.sin(t*7+i*1.7);let q,yaw=r.yaw;if(r.u<=0&&!r.stand)q={skis:0,joy:1,arms:[-.1,.15,-.1,-.15]};else if(fly){q={skis:0,joy:1,arms:[-2.2,.7,-2.2,-.7],feet:[[.16,.2],[-.04,.14]],crouch:.2};yaw=.9}else if(r.stand){q={skis:0,joy:1,arms:i%2?[-.2,.2,-2.6+wv*.2,-.4]:[-2.6+wv*.2,.4,-.2,-.2]};yaw=.45}else{yaw=i?.85+Math.sin(t*.7+i)*.18:1.0;const up=jo||B.hop>.25;q={skis:0,joy:up||i>1?1:0,crouch:.06+Math.abs(Math.sin(t*4+i))*.02*Math.min(1,B.v/6),arms:i===0?(B.beep>0?[-1.1,.1,-1.7,-.1]:[-1.25,.1,-1.25+Math.sin(t*2)*.1,-.1]):up?[-2.6+wv*.2,.4,-2.6-wv*.2,-.4]:[-.3,.2,i%2?-2.4+wv*.2:-.3,-.3],head:[-.02,-.25,wv*.03]}}drawChar(R,r.ch,p[0],p[1],p[2],yaw,r.sc,q,t)})}
});
