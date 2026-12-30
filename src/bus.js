// ===== bus.js — the ride to the race: her key starts the bus, friends hop on at each stop, the gondola does the rest =====
// Hold right to drive, up to beep and bounce. The bus parks itself at every stop, so there is nothing to miss.
const BUSZ=-.75,SEAT=[1.5,.32,-.84,-1.97,-3.07,-4.12],ROAD0=40;
Object.assign(Village.prototype,{
 roadY(x){const u=x-this.runX,L=this.endX-this.runX,T=this.topY;if(u<=0)return T;const d=x-this.endX-25,e=d<0?0:d<12?d*d*.02:.48*(d-6);
  const base=u=>T-5*sstep(0,L-16,u)+Math.sin(u*TAU/34)*.62*sstep(4,18,u)*sstep(L-2,L-20,u),c=26+34*clamp(Math.round((u-26)/34),0,3),w=1-sstep(9,14.5,Math.abs(u-c));return lerp(base(u),base(c),w)+e}, // flat where the bus stops
 cableY(x){const d=x-this.endX-18;return this.topY-5+5.5+(d<0?0:d<12?d*d*.02:.48*(d-6))},
 layBus(){this.busStops=[['Pip','penguin'],['Gus','bear'],['Meg','fox'],['Sam','rabbit']].map(([n,k],i)=>({n,k,x:this.runX+30+i*34,lit:0,said:0}));
  [2,7,12,38,43,48,53,72,77,82,87,106,111,116,121].forEach((d,i)=>{const x=this.runX+d,hi=i%3===1;if(x<this.endX-6)this.stars.push({x,y:this.roadY(x)+(hi?4.4:1.6),z:BUSZ+1.3,big:hi,bus:1})})},
 // ---------- scenery and vehicles
 buildRoad(slab){const R=G.R,r=rng(77),T=this.topY,e=this.endX;let g=new Geo();
  // bus stop at the Top Hut
  {const X=this.topX+27.5;g.at(X,T,-2.6,g=>{g.cyl(.08,.08,3.1,'#ffffff',9);g.at(0,3.3,0,Math.PI/2,0,0,g=>g.at(0,-.06,0,g=>g.cyl(.62,.62,.12,C.coral,26)));g.at(0,3.3,.08,g=>{g.rbox(.72,.42,.05,.08,'#ffffff');for(const s of[-1,1])g.at(s*.2,-.24,.02,g=>g.ball(.09,.09,.04,'#ffffff',10));g.at(0,.04,.03,g=>g.box(.56,.16,.04,C.coral))})});this.mesh.push({x0:X-1,x1:X+1,m:R.mesh(g)})}
  const a0=this.runX+3,N=8,W=(e+126-a0)/N,Z=[-26,-16,-10,-6,-3.6,-2.5,-2.3,.75,.95,1.8,2.5];
  for(let q=0;q<N;q++){const g=new Geo(),a=a0+q*W,b=a+W,n=Math.round(W/1.15),rows=[],hill=x=>x>e+20;
   const sect=(mat,js,col)=>g.withMat(mat,g=>{const rw=[];for(let k=0;k<=n;k++){const x=lerp(a,b,k/n),y=this.roadY(x),sl=(this.roadY(x+.3)-this.roadY(x-.3))/.6,nn=v3.norm([-sl,1,0]);rw.push(js.map(j=>{const z=Z[j],lift=z<-6?(-6-z)*.17:0;return g.v(x,y+lift-(col&&!hill(x)?.07:0),z,...(z<-6?v3.norm([-sl,1,.17]):nn),col&&!hill(x)?col:j%3===1?'#e2ebfa':'#ffffff')}))}for(let k=0;k<n;k++)for(let j=0;j<js.length-1;j++)g.quad(rw[k][j],rw[k][j+1],rw[k+1][j+1],rw[k+1][j])});
   sect(MAT.snow,[0,1,2,3,4,5,6]);sect(MAT.norm,[6,7],'#8b99ba');sect(MAT.snow,[7,8,9,10]);
   for(let k=0;k<n;k++){const x=lerp(a,b,k/n),x2=lerp(a,b,(k+1)/n),y=this.roadY(x),y2=this.roadY(x2);g.face([[x,y-20,2.5],[x2,y2-20,2.5],[x2,y2-.02,2.5],[x,y-.02,2.5]],'#a3b5d8');if(k%2)g.withMat(MAT.snow,g=>g.at(x,y-.2,2.52,g=>g.ball(.8,.32,.16,C.snow,9)));if(!hill(x)&&k%3===0)g.at(x,y-.055,BUSZ-.05,g=>g.box(1.15,.02,.13,'#ffffff'));if(!hill(x)&&k%4===0&&x>this.runX+4&&x<e-9&&!this.busStops.some(s=>x>s.x-14&&x<s.x+3))g.at(x,y,2.0,g=>{g.cyl(.07,.07,.8,'#ffffff',7);g.at(0,.6,0,g=>g.cyl(.078,.078,.16,C.coral,7))})}
   for(let k=0;k<15;k++){const x=lerp(a,b,r()),z=-8.5-r()*17;if(x>e-14&&x<e+20&&z>-15)continue;g.at(x,this.roadY(x)+Math.max(0,-6-z)*.17-.1,z,0,r()*6,0,g=>pine(g,3.2+r()*4.6,1.5+r()*.6,[C.pine,C.pine2,C.pine3][k%3]))}
   if(!hill(b))for(let k=0;k<2;k++){const x=a+W*(.22+k*.5)+r()*3;if(this.busStops.some(s=>Math.abs(s.x-x)<4.6))continue;g.at(x,this.roadY(x)+.3,-9.6,0,(r()-.5)*.5,0,1.1,g=>chalet(g,{roof:['#b8604a','#5c7fc0','#4f9a86','#c9782f'][(q+k)&3],door:[C.teal,C.coral,C.gold][(q+k)%3]}));if(k&&!this.busStops.some(s=>Math.abs(s.x+.4-x+4)<4))g.at(x-4,this.roadY(x-4)-.05,-4.4,0,.4,0,.95,g=>snowman(g,[C.coral,C.teal,C.violet][q%3]))}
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
  const B=this.bus={x:X+34,v:0,y:this.topY,a:0,roll:0,hop:0,vh:0,t0:G.time,beep:0,riders:[],at:null,drive:0,quiet:0};Snd.sfx('pop');this.burst([B.x-2,B.y+1.5,1],40,1);this.burst([B.x+2,B.y+1.5,1],40,1);await G.say(this.gen?'Look, a bus! Hop on!':'Your key starts the bus! Hop on!');UI.hint('right');
  await G.until(()=>h.x>B.x-3.6&&!h.air);this.goal=null;
  B.riders=[this.rider(this.hero,1.12,[h.x,h.y,h.z],1),this.rider(this.sis,.95,[clamp(this.i.x,h.x-2.4,h.x+1.2),h.y,this.i.z],1)];this.mode='bus';h.v=0;h.air=false;this.sit(B.riders[0],0,0);this.sit(B.riders[1],1,.12);await this.seated();await G.wait(.3);this.beep();this.trail=[[this.len,h.x,h.y,h.z,1,false]];G.press.length=0;B.go=1;UI.hint('right');Snd.play('ride');G.until(()=>B.x>X+40).then(()=>UI.hint(null));
  for(const[i,s]of this.busStops.entries()){await G.until(()=>B.at===s);UI.hint('jump');s.said=G.time;B.called=0;B.quiet=0;
   if(i===0)G.say('Here is Pip! Press the up arrow, to beep!',{prompt:1});else if(i===3)G.say('Who is next? Read the sign, and beep!',{prompt:1});else G.say(`Here is ${s.n}! Beep, beep!`,{prompt:1});
   if(G.bot)G.wait(1.1).then(()=>G.hit('GO'));await G.until(()=>B.called);UI.hint(null);await G.wait(.3);const r=this.rider(this.cast[s.k],1.16,[s.x,this.roadY(s.x),-2.7],-1);r.yaw=-.4;r.kind=s.k;B.riders.push(r);s.gone=1;this.sit(r,i+2,0,1);Snd.sfx('star',i);await this.seated();this.joy=1.6;UI.stars(this.taken+=3);
   if(i===3)G.say('Sam! Hello, Sam!');else if(i===0)G.say('Beep, beep! Hop on, Pip!');s.done=1;B.at=null;UI.hint('right');G.until(()=>B.v>2).then(()=>UI.hint(null))}
  await G.until(()=>B.x>=this.endX-.05);B.go=0;UI.hint(null);await this.gondolaRide()},
 async gondolaRide(){const B=this.bus,h=this.h,L=this.lv;await G.wait(.2);this.cabs=[15.6,11.6,7.6].map((d,i)=>({x:this.endX+d,s:i,v:0}));
  // three cabins, two friends in each: the girls go first
  const C2=this.cabs,put=(r,c,o,d)=>{const at=()=>[C2[c].x+o,this.cableY(C2[c].x)-4.72+.22+this.sway(c),BUSZ-.05],x0=B.x+SEAT[r.seat];r.p=r.loc().slice();r.loc=at;r.stand=1;r.mv=[{wait:d},{hop:()=>[x0,this.floorY(x0),1.42],d:.55,b:1.1},{walk:[[C2[c].x+o,1.42]],v:9.5},{hop:at,d:.6,b:1.0}]};G.say('All out! To the gondola!');await G.wait(.5);this.mode='gondola';this.focusCab=0;
  B.riders.forEach((r,i)=>{const c=i>>1;put(r,c,i%2?-.58:.58,i*.16)});await this.seated();await G.wait(.4);this.joy=3;Snd.sfx('go');if(this.gen){this.goUp=1;Snd.sfx('boost');Snd.sfx('cheer');this.joy=99;this.confetti=G.time+4;await G.wait(4.6);return rkHome(this)}await G.say('Up, up, up, to the race!');this.goUp=1;Snd.sfx('boost');
  const lv=Store.d.progress.levels[L.id]=Store.d.progress.levels[L.id]||{finished:0,wins:0,lastPlayed:''};lv.finished++;lv.wins++;lv.lastPlayed=new Date().toDateString();Store.d.progress.stars+=this.taken;Store.d.log.push(`${new Date().toLocaleString()}: finished ${L.id} ${L.name}`);Store.d.log=Store.d.log.slice(-60);Store.save();
  await G.wait(1.6);this.joy=99;Snd.sfx('cheer');this.confetti=G.time+4;await G.say('You did it! {hero} and {sis} climbed all the way to the top!');await G.wait(2.4);this.play=false;UI.book(L,this.first,this,()=>UI.wipeTo(()=>G.go(new Race('1-1'))))},
 rider(ch,sc,p,dir){return{ch,sc,p,yaw:dir*1.1,mv:[],ph:0,sp:0,loc:()=>p}},
 at(r){return r.mv.length?r.p:r.loc()},
 seated(){return G.until(()=>this.bus.riders.every(r=>!r.mv.length))},
 seat(i){const B=this.bus,o=SEAT[i],q=1.78,c=Math.cos(B.a),s=Math.sin(B.a);return[B.x+o*c-q*s,B.y+B.hop+o*s+q*c-(B.sq>0?B.sq*.35:0),BUSZ+(i%2?.3:-.22)]},
 floorY(x){const d=x-this.endX;return this.roadY(x)+(d>4&&d<19?.2:0)},
 // everybody moves in turns: a walk along the near side of the bus, then one short hop
 sit(r,i,delay,round){const B=this.bus,x=()=>B.x+SEAT[i],w=[];if(round)w.push([B.x+5.7,-1.2],[B.x+5.5,.7]);w.push([x()+(round?.5:-.4),1.42],[x(),1.42]);r.seat=i;r.loc=()=>this.seat(i);r.mv=[{wait:delay},{walk:w,v:round?8.4:7.4},{hop:()=>this.seat(i),d:.62,b:1.45}]},
 moves(r,dt){const m=r.mv[0];if(!m){r.p=r.loc();return}const turn=(y,k)=>{r.yaw+=(y-r.yaw)*Math.min(1,dt*k)};
  if(m.wait!=null){m.wait-=dt;r.sp=0;if(m.wait<=0)r.mv.shift();return}
  if(m.walk){const t=m.walk[0],dx=t[0]-r.p[0],dz=t[1]-r.p[2],d=Math.hypot(dx,dz),go=m.v*dt;r.sp=1;r.ph+=go*2.6;if(d<=go||d<(m.walk.length>1?.45:.02)){if(d<=go){r.p[0]=t[0];r.p[2]=t[1]}m.walk.shift();if(!m.walk.length)r.mv.shift()}else{r.p=[r.p[0]+dx/d*go,0,r.p[2]+dz/d*go];turn(Math.atan2(dx,Math.max(dz,.05)*1.2),12)}r.p[1]=this.floorY(r.p[0]);return}
  if(!m.from){m.from=r.p.slice();m.t=0;Snd.sfx('jump')}m.t=Math.min(1,m.t+dt/m.d);const a=m.from,b=m.hop(),u=m.t,k=sstep(.12,.9,u);r.sp=0;r.p=[lerp(a[0],b[0],k),lerp(a[1],b[1],u)+m.b*4*u*(1-u),lerp(a[2],b[2],k)];turn(.8,9);if(u>=1){r.mv.shift();Snd.sfx('land');if(r.seat!=null&&this.mode==='bus'&&this.bus.hop<=0){this.bus.vh=1.9;this.bus.hop=.01}}},
 sway(c){return Math.sin(this.t*1.5+c)*.03},
 beep(){const B=this.bus;B.beep=.5;Snd.sfx('beep');if(B.at&&!B.called)B.called=1;else if(B.hop<=0&&B.go){B.vh=6.4;B.hop=.01}},
 busUpdate(dt,go){const h=this.h,B=this.bus,K=G.key;B.beep=Math.max(0,B.beep-dt);for(const r of B.riders)this.moves(r,dt);
  if(this.mode==='bus'){if(go)this.beep();const s=this.busStops.find(s=>!s.done),stop=s?s.x-6.1:this.endX,left=stop-B.x;let want=0;if(B.go&&!B.at){want=K.R||G.bot||B.drive>0?12.5:K.L?-3:0;if(K.L||K.R)B.drive=0;if(want>0)want=Math.min(want,Math.sqrt(2*7*Math.max(0,left))+.25);if(B.x<=this.topX+34&&want<0)want=0}
   if(want===0&&!B.at&&B.go){B.quiet+=dt;if(B.quiet>5){B.quiet=0;UI.hint('right')}}else if(B.at){B.quiet+=dt;if(B.quiet>9&&!B.called){B.quiet=0;G.repeat()}}else B.quiet=0;
   B.v=damp(B.v,want,want>B.v?1.6:4.5,dt);if(B.v>0&&left<.02+B.v*dt){B.v=0;B.x=stop;if(s&&B.at!==s){B.at=s;Snd.sfx('land')}}else B.x+=B.v*dt;
   if(B.v>5&&Math.random()<.5)G.R.puff({p:[B.x-4.4,B.y+.15,BUSZ+(Math.random()-.5)*2],v:[-1.5,1.2+Math.random()*1.4,Math.random()],g:5,s:.22,grow:1.6,life:.7,c:[1,1,1],a:.7})}
  else B.v=0;
  B.roll+=B.v*dt/.62;const y1=this.roadY(B.x+2.9),y0=this.roadY(B.x-2.9),gy=(y0+y1)/2-.07;if(B.hop>0||B.vh>0){B.vh-=17*dt;B.hop+=B.vh*dt;if(B.hop<=0){B.hop=0;B.vh=0;B.sq=.25;if(B.v>1)Snd.sfx('land')}}B.sq=Math.max(0,(B.sq||0)-dt);B.y=gy;B.a=Math.atan2(y1-y0,5.8);
  if(this.goUp)for(const c of this.cabs){const gate=c.x>this.endX+15||this.cabs[0].x>this.endX+15.6+(c.s*4);c.v=damp(c.v,(this.cabs[0].x>this.endX+92?0:6.2),1.1,dt);c.x+=c.v*dt}
  Snd.ski(this.mode==='bus'?Math.abs(B.v)/26:0,0);
  if(this.mode==='bus'){h.x=B.x;h.y=B.y+B.hop*.35;h.z=.4;this.i.x=h.x;this.i.y=h.y}else{const c=this.cabs[0];h.x=this.goUp?c.x:Math.max(h.x,Math.min(c.x,B.riders[0].p[0]+5.5));h.y=this.cableY(c.x)-4.5}},
 busStars(s){const B=this.bus;if(!B||!s.bus||B.at)return false;const d=s.x-B.x;return d>-5.5&&d<5.5&&(B.hop>.12?s.y-B.y<6.5:!s.big)},
 busCamera(nar){const B=this.bus;if(this.mode==='gondola'){const c=this.cabs[0],up=sstep(this.endX+16,this.endX+34,c.x);return{dx:lerp(-3.6,.2,up),D:lerp(15.5,12.2,up)*nar,up:lerp(2.5,2.4,up)}}return B.at?{dx:1.75,D:12.2*Math.max(1,nar*.95),up:2.55}:{dx:B.x<this.topX+35?-.6:2.6+B.v*.12,D:(B.x<this.topX+35?13:15)*nar,up:2.5}},
 drawBus(t){const back=u=>1+3.2*(u-1)**3+2.2*(u-1)**2,R=G.R,B=this.bus,near=x=>Math.abs(x-this.h.x)<30;
  for(const s of this.busStops||[]){if(!near(s.x))continue;const y=this.roadY(s.x),hi=s.said&&G.time-s.said<1.6,m=M.trs(s.x+.4,y+4.05,-4.1,-.04,0,0,1.02*(1+(hi?Math.sin((G.time-s.said)*4)*.04:0)));R.draw(this.wordB,m,hi?{tint:'#ffc933',tintAmt:.7}:{});R.draw(this.wordP,M.mul(m,M.trs(0,0,.17)),{tex:wordTex(R,s.n,hi?{bg:'#ffe58a',edge:'#ffc933'}:{})});
   if(!s.gone){const w=B&&B.at===s,peek=s.k==='rabbit'&&!(B&&B.called&&B.at===s);if(peek)continue;drawChar(R,this.cast[s.k],s.x,y,-2.7,w?-.4:-.55,1.16,{skis:0,joy:w?1:0,crouch:.03+Math.sin(t*2+s.x)*.02,arms:w?[-.15,.2,-2.6+Math.sin(t*8)*.15,-.35+Math.sin(t*8)*.35]:[-.1,.15,-.1,-.15]},t)}}
  if(near(this.endX+11)||this.cabs){const e=this.endX,y=this.topY-5;R.draw(this.wheelBig,M.trs(e+3.4,y+5.5,BUSZ,0,t*(this.goUp?1.6:.3),0,1));R.draw(this.signP,M.trs(e+11.5,y+6.75,-2.95),{tex:this.signTex(this.gen?'Top Hut':'To the Race',this.goUp&&!this.gen?2:-1)});
   (this.cabs||[15.6,11.6,7.6].map(d=>({x:e+d}))).forEach((c,i)=>{const sl=Math.sin(t*1.3+i)*.025;R.draw(this.cabM[i],M.trs(c.x,this.cableY(c.x)-4.78+this.sway(i),BUSZ,0,0,sl,1))})}
  if(!B)return;const u=G.time-B.t0,pop=u<.7?back(clamp(u/.6,0,1)):1,m=M.trs(B.x,B.y+B.hop-(B.sq>0?B.sq*.35:0),BUSZ,0,0,B.a,Math.max(.05,pop));R.draw(this.busM,m);for(const x of[-3.1,2.75])for(const z of[-1.08,1.08])R.draw(this.wheelM,M.mul(m,M.trs(x,.62,z,0,0,-B.roll)));R.draw(this.wordP,M.mul(m,M.trs(-.2,1.42,1.215,0,0,0,.46)),{tex:wordTex(R,'bus')});
  const jo=this.joy>0;B.riders.forEach((r,i)=>{const p=this.at(r),m=r.mv[0],wv=Math.sin(t*7+i*1.7);let q,yaw=r.yaw;if(m&&m.walk)q=Object.assign({skis:0,joy:1},stride(r.ph,1));else if(m&&m.hop){const k=Math.sin(Math.PI*(m.t||0));q={skis:0,joy:1,arms:[-.4-1.6*k,.5,-.4-1.6*k,-.5],feet:[[.14*k,.34*k],[-.03*k,.26*k]],crouch:.04+.16*k}}else if(m&&!r.stand)q={skis:0,joy:1,arms:[-.1,.15,-.1,-.15]};else if(r.stand&&(!m||m.wait==null)){q={skis:0,joy:1,arms:i%2?[-.2,.2,-2.6+wv*.2,-.4]:[-2.6+wv*.2,.4,-.2,-.2]};yaw=.45}else{yaw=i?.85+Math.sin(t*.7+i)*.18:1.0;const up=jo||B.hop>.25;q={skis:0,joy:up||i>1?1:0,crouch:.06+Math.abs(Math.sin(t*4+i))*.02*Math.min(1,B.v/6),arms:i===0?(B.beep>0?[-1.1,.1,-1.7,-.1]:[-1.25,.1,-1.25+Math.sin(t*2)*.1,-.1]):up?[-2.6+wv*.2,.4,-2.6-wv*.2,-.4]:[-.3,.2,i%2?-2.4+wv*.2:-.3,-.3],head:[-.02,-.25,wv*.03]}}drawChar(R,r.ch,p[0],p[1],p[2],yaw,r.sc,q,t)})}
});

// ---------- big moments shared by the sledge and the bikes: any word's thing, as large as the hill. z = distance past where it begins ----------
const RKC=['#ff7eb6','#ffc933','#5be0d0','#8a6bf0','#ff7a3d','#3aa7f2'];
const RKQ={
 // jump through one hoop of light for every sound of the word
 hoops(n){const g=n>4?8.6:n>3?10:n>2?12:15,a=9,last=a+g*(n-1),b0=a-g/2,b1=last+g/2;return{end:b1+10,v:14.5,a,g,n,b0,b1,last,x:()=>0,air:z=>z>b0&&z<b1,deck:z=>z<b0-7||z>b1+6?0:z<b0?.5*sstep(b0-7,b0,z):z>b1?.5*(1-sstep(b1,b1+6,z)):.5+2.7*Math.abs(Math.cos(Math.PI*(z-a)/g)),cam:z=>z<last-g*.7?{d:10.5,h:2.7,a:9,ah:1.9}:z<b1+4?{d:11.5,h:3.6,a:0,ah:1.7,o:2.42}:{d:9,h:3.8,a:6,ah:.7}}},
 // a tunnel with the word in lights
 tunnel(n){const a=5,b=a+6*n+5;return{end:b+17,v:12.5,a,b,n,x:()=>0,air:()=>0,deck:()=>0,cam:z=>z<-1?{d:9.5,h:3.2,a:12,ah:2.6}:z<b+2?{d:7.6,h:2.1,a:9,ah:2.3}:{d:11.5,h:3.5,a:0,ah:1.9,o:2.45}}},
 // off the big ramp and right over the top of it
 leap(){return{end:56,v:14.5,x:()=>0,air:z=>z>1&&z<44,deck:z=>z<-8?0:z<1?3*((z+8)/9)**1.6:z<44?(u=>lerp(3,0,u)+4*7.4*u*(1-u))((z-1)/43):0,cam:z=>z<-1?{d:9.5,h:2.6,a:10,ah:2.6}:z<40?{d:16.5,h:-1.2,a:0,ah:-2.5,o:1.75}:{d:10,h:4,a:5,ah:.8}}},
 // two cheering rows
 parade(){return{end:60,v:13,x:()=>0,air:()=>0,deck:()=>0,cam:z=>z<18?{d:9.5,h:3,a:11,ah:1.9}:z<48?{d:11,h:2.7,a:-1,ah:1.7,o:2.8}:{d:9,h:3.8,a:6,ah:.7}}}};
// six pay-offs for this visit: the pool is dealt out like cards, so the next visit starts with the ones not seen yet
function rkDeal(L,pool,six){const i=rkVisit(L),r=rng(L.seed*17+3),o=[];for(let j=0;j<six;j++)o.push(pool[(i*six+j)%pool.length]);for(let k=o.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[o[k],o[j]]=[o[j],o[k]]}return o}
function rkMake(sc,w,Q,leafy){const R=G.R,mk=f=>{const g=new Geo();f(g);return R.mesh(g)};
 if(w==='hoops')return{hoop:mk(g=>g.withMat(MAT.glow,g=>{g.torus(2.75,.2,'#ffffff',44,8);for(let i=0;i<14;i++){const a=i/14*TAU;g.at(Math.cos(a)*2.75,Math.sin(a)*2.75,0,g=>g.ball(.32,.32,.32,'#fff6c8',8))}})),pad:mk(g=>g.withMat(MAT.gloss,g=>{g.lathe([[0,-.9],[2.3,-.9],[2.5,-.2],[2.3,.18],[0,.22]],['#ffffff','#ffffff','#ff8fc4','#ffd84a'],26)}))};
 if(w==='leap')return{ramp:mk(g=>sc.ramp(g,-8,1,Q.deck,2.3,RKC[(rkVisit(sc.lv)*2+1)%6]))};
 if(w==='tunnel'){const{a,b}=Q,n=14,c=leafy?['#4fae3f','#69c247','#8ed956']:['#6f8fd8','#9db8f0','#86a4e6'],at=(z,k,o)=>{const u=k/n*Math.PI;return[-Math.cos(u)*(4.9+o),Math.sin(u)*(5.6+o)-.5*(k===0||k===n),-z]};return{tube:mk(g=>{for(let z=a;z<b-.1;z+=2)for(let k=0;k<n;k++){g.withMat(MAT.glow,g=>g.face([at(z,k,0),at(z+2,k,0),at(z+2,k+1,0),at(z,k+1,0)],mix(c[0],c[1],(k%2*.35)+((z-a)/2%2)*.4)));g.withMat(leafy?MAT.norm:MAT.snow,g=>g.face([at(z,k,.8),at(z,k+1,.8),at(z+2,k+1,.8),at(z+2,k,.8)],leafy?c[(k+(z-a)/2)%3]:'#ffffff'))}
   for(const[z,d]of[[a,1],[b,-1]])for(let k=0;k<n;k++){const q=[at(z,k,0),at(z,k+1,0),at(z,k+1,.8),at(z,k,.8)];g.withMat(MAT.glow,g=>g.face(d<0?q.reverse():q,leafy?'#d9f7a0':'#eef4ff'))}
   g.withMat(MAT.glow,g=>{for(let z=a+.8,j=0;z<b;z+=3,j++)for(let k=1;k<n;k++)g.at(...at(z,k,-.2),g=>g.ball(.15,.18,.15,RKC[(k+j)%6],7));for(let k=0;k<=n;k++)for(const z of[a-.1,b+.1])g.at(...at(z,k,.4),g=>leafy?g.ball(.42,.42,.3,RKC[k%6],9):g.ball(.26,.3,.26,RKC[k%6],9))})})}}
 return{}}
const rkBlock=(sc,m,ch,lit,quiet)=>{const R=G.R;R.draw(sc.blockS||sc.blockM,m,{tint:'#ffc933',tintAmt:lit*.8,glow:lit*.14});R.draw(sc.face,M.mul(m,M.trs(0,0,.325)),{tex:letterTex(R,ch,{...(quiet?{c:'#a3abc4'}:{}),...(lit>.5?{bg:'#ffe58a',edge:'#ffc933'}:{})})})};
// the thing, W wide and H high at most, standing on m; its word on a board above it (a word arch already carries its own)
function rkGiant(sc,D,m,W,H,t,o={}){const R=G.R,T=D.T,s=T.fit(W,H)*(o.k||1);T.draw(R,M.mul(m,T.base(s)),t,{glow:.12});if(!T.arch&&!o.bare){const q=o.sign||Math.min(1.5,W*.2),y=T.H*s+q*1.15;rkSign(sc,M.mul(m,M.trs(0,y,0,0,o.face||0)),D.q.word,q)}}
const rkSign=(sc,m,w,s)=>{const R=G.R,k=M.mul(m,M.trs(0,0,0,0,0,0,s));R.draw(sc.wordB,k,{glow:.1});R.draw(sc.wordP,M.mul(k,M.trs(0,0,.17)),{tex:wordTex(R,w)});R.draw(sc.wordP,M.mul(k,M.trs(0,0,-.17,0,Math.PI)),{tex:wordTex(R,w)})};
// a big thing always turns its face to whoever is looking
const rkSee=(sc,m,k=1)=>{const e=sc.cam.eye;return M.trs(m[12],m[13],m[14],0,Math.atan2(e[0]-m[12],e[2]-m[14])*k,0)};
const rkPop=(u,y=0)=>M.trs(0,y,0,0,0,0,1,Math.max(.03,u),1);
function rkTick(sc,D,z,dt){const w=D.w,Q=D.Q,p=sc.p,h=sc.h;
 if(w==='hoops'){const i=Math.floor((z-Q.a)/Q.g+.02),j=Math.floor((z-Q.b0)/Q.g);if(i>=0&&i<Q.n&&i!==D.i){D.i=i;(D.lit=D.lit||[])[i]=G.time;Snd.sfx('star',i);sc.puffs(v3.add(p,[0,1.4,0]),16,8,1);if(i===Q.n-1){Snd.sfx('cheer');sc.confetti=G.time+1.4;sc.joy=5}}if(j>=0&&j<=Q.n&&j!==D.j){D.j=j;h.sq=.35;Snd.sfx(j<Q.n?'jump':'land');if(j===1)Snd.sfx('giggle');sc.puffs(p,8,4)}}
 if(w==='tunnel'){const i=Math.floor((z+3-Q.a-4)/6);if(i>=0&&i<Q.n&&i!==D.i){D.i=i;(D.lit=D.lit||[])[i]=G.time;Snd.sfx('step',i*2);sc.puffs(v3.add(sc.at(D.k,z+6).slice(12,15),[0,3,0]),7,5,1)}if(z>Q.b&&!D.out){D.out=1;Snd.sfx('pop');Snd.sfx('cheer');sc.confetti=G.time+1.6;sc.joy=5;sc.puffs(p,24,9)}}
 if(w==='leap'){if(z>1&&!D.up){D.up=G.time;Snd.sfx('boost');Snd.sfx('giggle');sc.joy=6}if(z>1&&z<42&&Math.random()<dt*34)G.R.puff({p:[p[0]+(Math.random()-.5)*2,p[1]+Math.random(),p[2]+(Math.random()-.5)*2],v:[0,-.6,0],g:0,s:.24,k:1,w:4,life:1,c:rgb(RKC[Math.random()*6|0]),a:1});if(z>43.5&&!D.down){D.down=1;Snd.sfx('land');Snd.sfx('cheer');sc.puffs(p,26,7);sc.confetti=G.time+1.2}}
 if(w==='parade'){const i=Math.floor((z+7)/5);if(i>=0&&i<11&&i!==D.i){D.i=i;Snd.sfx('step',i%5)}if(z>8&&!D.up){D.up=1;Snd.sfx('cheer');sc.confetti=G.time+3.2;sc.joy=6}}}
function rkDraw(sc,D,t,z,u){const R=G.R,w=D.w,Q=D.Q,k=D.k,X=D.X,m=sc.at(k),jo=Math.abs(Math.sin(t*5)),a=G.time-D.t0,L=D.L;
 if(w==='hoops'){for(let i=0;i<Q.n;i++){const e=bkIn((a-.15-i*.13)/.5);if(e<=.02)continue;const q=D.lit&&D.lit[i]?G.time-D.lit[i]:-1,p=q>=0?1+.35*Math.exp(-q*3)*Math.cos(q*12):1,y=Q.deck(Q.a+Q.g*i)+1.4,c=M.mul(m,M.trs(0,y,-(Q.a+Q.g*i),0,0,0,e*p));R.draw(X.hoop,M.mul(c,M.trs(0,0,0,0,0,t*.7)),{tint:RKC[(i+k)%6],tintAmt:.85,noShadow:1,glow:q>=0?.2:0});rkBlock(sc,M.mul(c,M.trs(0,3.75,0,0,0,0,.92)),L[i],q>=0?1:0,isQuiet(D.q.word,i))}
  for(let i=0;i<=Q.n;i++)R.draw(X.pad,M.mul(m,M.trs(0,.25-(1-u)*2,-(Q.b0+Q.g*i),0,0,0,1,1,.8)),{tint:RKC[(i+k+2)%6],tintAmt:.35});rkGiant(sc,D,M.mul(rkSee(sc,sc.sideAt(k,Q.last+5,7.4)),M.mul(rkPop(u),M.trs(0,jo*(z>Q.last-6?1:.15),0))),5.6,5.6,t)}
 if(w==='tunnel'){R.draw(X.tube,M.mul(m,rkPop(u)),{});for(let i=0;i<Q.n;i++){const q=D.lit&&D.lit[i]?1:0,s=Math.sin(t*3+i)*.05;rkBlock(sc,M.mul(m,M.trs(0,4.35*u,-(Q.a+4+i*6),0,0,s,.86*u*(q?1.1:1))),L[i],q,isQuiet(D.q.word,i))}rkSign(sc,M.mul(m,M.trs(0,7.5*u,-Q.a+.3,0,0,0,u)),D.q.word,1.35);rkGiant(sc,D,M.mul(rkSee(sc,sc.sideAt(k,Q.b+8,7.2)),M.mul(rkPop(u),M.trs(0,z>Q.b-8?jo*1.1:0,0))),5.8,6,t)}
 if(w==='leap'){R.draw(X.ramp,M.mul(m,M.trs(0,(u-1)*3,0)));const q=clamp((z-6)/28,0,1);rkGiant(sc,D,M.mul(m,M.mul(M.trs(0,0,-22.5),M.mul(rkPop(u),M.trs(0,0,0,-Math.sin(q*Math.PI)*.16,-1.3*sstep(0,8,z),0)))),8.5,5.4,t,{bare:1});if(!D.T.arch)rkSign(sc,M.mul(rkSee(sc,sc.sideAt(k,31,7.5)),M.trs(0,2.6*u,0,0,0,0,Math.max(.03,u))),D.q.word,1.35)}
 if(w==='parade'){const n=clamp(Math.floor(44/Math.max(1,D.T.parts)),4,10),g=46/n;for(let i=0;i<n;i++){const e=bkIn((a-.1-i*.12)/.5);if(e<.02)continue;const zz=3+i*g,sd=i&1?-1:1,pass=clamp(1-Math.abs(zz-z-5)/11,0,1),y=Math.abs(Math.sin(t*5.2-i*.8))*(.25+pass*1.5);const q=sc.sideAt(k,zz,sd>0?5.9:-7.2),E=sc.cam.eye,far=sstep(5.5,10.5,Math.hypot(q[12]-E[0],q[13]+1.5-E[1],q[14]-E[2]));if(far<.03)continue;rkGiant(sc,D,M.mul(rkSee(sc,q),M.trs(0,y,0,0,0,Math.sin(t*5.2-i*.8)*.08,Math.max(.03,e*far))),4.1,3.6,t+i*.3,{bare:1})}
  rkSign(sc,M.mul(m,M.trs(0,7.2*u,-52,0,0,0,u)),D.q.word,2.2);for(const s of[-1,1])R.draw(sc.starM,M.mul(m,M.trs(5.2*s,7.2*u,-52,0,t*1.5,0,2.2)),{noShadow:1})}}
