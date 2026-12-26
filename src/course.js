// ===== course.js — the ski run: shape, snow, scenery. s = distance downhill, x = left/right. =====
class Course{
 constructor(R,lv){this.R=R;this.len=lv.len;this.seed=lv.seed||7;this.stops=lv.stops;this.ramps=lv.ramps||[];this.slope=.17;this.chunk=60;this.end=lv.len+110;this.build()}
 cx(s){const k=sstep(20,120,s)*(1-sstep(this.len-90,this.len-10,s));return (Math.sin(s*.0125)*11+Math.sin(s*.027+1.3)*3.6)*k}
 base(s){const L=this.len-30;const d=s<L?s:L+55*(1-Math.exp(-(s-L)/55));return -this.slope*d+Math.sin(s*.045)*.7*(1-sstep(L-40,L,s))}
 side(x,s){const a=Math.abs(x);if(a<5.6)return 0;let y=Math.pow(a-5.6,1.35)*.2;y=Math.min(y,4+a*.05);const n=Math.sin(s*.07+x*.3)*.8+Math.sin(s*.031-x*.17+3)*1.7;return (y+n*sstep(9,24,a))*(1-.97*sstep(this.len-34,this.len-6,s)*(1-sstep(24,40,a)))}
 ramp(s,x){for(const r of this.ramps){if(s>r.s-9&&s<=r.s&&Math.abs(x-(r.x||0))<(r.w||2.2)){const t=(s-r.s+9)/9;return t*t*(r.h||1.7)}}return 0}
 y(s,x=0){return this.base(s)+this.side(x,s)}
 dir(s){const d=(this.cx(s+1)-this.cx(s-1))/2,l=Math.hypot(d,1);return[d/l,-1/l]}
 yaw(s){const d=this.dir(s);return Math.atan2(d[0],d[1])} // yaw that makes a +z-facing model look downhill
 P(s,x=0,h=0){const d=this.dir(s);return[this.cx(s)-d[1]*x,this.y(s,x)+h,-s+d[0]*x]}
 clear(s,m=16){return this.stops.every(q=>s<q-4||s>q+m)}
 build(){const R=this.R,cols=[-62,-44,-31,-23,-17,-13,-10.5,-8.6,-7,-6.1];for(let x=-5.4;x<=5.41;x+=.6)cols.push(+x.toFixed(2));cols.push(6.1,7,8.6,10.5,13,17,23,31,44,62);
  this.chunks=[];const step=2.5;for(let c=-1;c*this.chunk<this.end;c++){const g=new Geo(),n=this.chunk/step,rows=[];
   g.withMat(MAT.snow,g=>{for(let j=0;j<=n;j++){const s=c*this.chunk+j*step,row=[];for(let i=0;i<cols.length;i++){const x=cols[i],p=this.P(s,x),e=.6,A=this.P(s+e,x),B=this.P(s-e,x),D=this.P(s,x+e),E=this.P(s,x-e),N=v3.norm(v3.cross(v3.sub(D,E),v3.sub(A,B)));const inn=Math.abs(x)<5.7;row.push(g.v(...p,...(N[1]<0?v3.mul(N,-1):N),inn?(i%2?'#ffffff':'#c6d8f4'):Math.abs(x)<8?'#ffffff':'#f0f5ff'))}rows.push(row)}
    for(let j=0;j<n;j++)for(let i=0;i<cols.length-1;i++)g.quad(rows[j][i],rows[j][i+1],rows[j+1][i+1],rows[j+1][i])});
   const near=new Geo();this.dress(g,near,c);this.chunks.push({s:c*this.chunk,mesh:R.mesh(g),props:R.mesh(near)})}
  const M1=mountains();this.mount=R.mesh(M1);const cg=new Geo();for(let i=0;i<9;i++){const a=i/9*TAU+.3;cg.at(Math.sin(a)*190,58+((i*37)%30),Math.cos(a)*190,0,a,0,2.2+(i%3)*.8,g=>cloud(g,i+1))}this.clouds=R.mesh(cg);
  const bg=new Geo();balloon(bg,'#ff7eb6','#fff1c9');this.bal=R.mesh(bg);const b2=new Geo();balloon(b2,'#5bc8f2','#ffffff');this.bal2=R.mesh(b2);
  this.gon=['#ff6b5a','#ffc933','#37c6a0'].map(c=>{const g=new Geo();gondola(g,c);return R.mesh(g)});
  const rg=new Geo();rg.withMat(MAT.gloss,g=>{const n=8;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,h=t=>t*t*1.7,c=i%2?'#ff9ac8':'#ffffff';g.face([[-2.1,h(a)+.03,-9*a],[2.1,h(a)+.03,-9*a],[2.1,h(b)+.03,-9*b],[-2.1,h(b)+.03,-9*b]],c);for(const s of[-1,1]){const q=[[2.1*s,-.6,-9*a],[2.1*s,-.6,-9*b],[2.1*s,h(b)+.03,-9*b],[2.1*s,h(a)+.03,-9*a]];g.face(s>0?q:q.reverse(),'#ff7eb6')}}g.face([[2.1,-.6,-9],[-2.1,-.6,-9],[-2.1,1.73,-9],[2.1,1.73,-9]],'#ff7eb6')});this.rampM=R.mesh(rg)}
 dress(gs,g,c){const r=rng(this.seed*100+c+7),s0=c*this.chunk,put=(s,x,fn,sc=1,ry=r()*6)=>{const p=this.P(s,x);g.at(p[0],p[1]-.08,p[2],0,ry,0,sc,fn)};
  const finish=this.len;
  for(let i=0;i<46;i++){const s=s0+r()*this.chunk,sd=r()<.5?-1:1,x=sd*(10+Math.pow(r(),1.4)*42);if(s>finish-24&&Math.abs(x)<26)continue;if(Math.abs(x)<15&&!this.clear(s-6,34))continue;const h=3.4+r()*3.6;put(s,x,g=>pine(g,h,h*.34,[C.pine,C.pine2,C.pine3][i%3]))}
  for(let i=0;i<5;i++){const s=s0+r()*this.chunk,sd=r()<.5?-1:1;if(this.clear(s-4,30)&&s<finish-20)put(s,sd*(8.4+r()*3),i%2?g=>roundTree(g,1+r()*.4):g=>rock(g,.5+r()*.6))}
  if(c>=0&&s0<finish-60){const s=s0+18+r()*24,sd=c%2?-1:1;if(this.clear(s-6,30)){if(c%3===1)put(s,sd*15.5,g=>chalet(g,{roof:['#b8604a','#5c7fc0','#4f9a86'][c%3],c:['#c98b5a','#b97a4b'][c%2]}),1,this.yaw(s)+Math.PI+sd*.9);else put(s,-sd*8.6,g=>snowman(g,[C.coral,C.teal,C.violet][c%3]),1,this.yaw(s)+Math.PI+sd*.5)}
   for(let i=0;i<6;i++){const q=s0+i*10+3;if(this.clear(q-3,18))for(const x of[-6.5,6.5]){const p=this.P(q,x);g.at(p[0],p[1]-.1,p[2],0,this.yaw(q),0,g=>flagPole(g,[C.coral,C.gold,C.teal,C.blue,C.violet,C.pink][(i+c*2)%6]))}}
   if(c%2===0){const q=s0+52;if(this.clear(q-3,18)){const p=this.P(q,0);g.at(p[0],p[1]-.1,p[2],0,this.yaw(q),0,g=>bunting(g,14.4,5.4,[C.coral,C.gold,C.teal,C.pink,C.blue]))}}}
  // start hut and village
  if(c===0){const p=this.P(-1,0);g.at(p[0],p[1]-.1,p[2],0,this.yaw(0),0,g=>{for(const s of[-1,1])g.at(6.4*s,0,0,g=>{g.cyl(.24,.2,4.6,'#ffffff',10);for(let i=0;i<6;i++)g.at(0,.3+i*.74,0,g=>g.cyl(.26,.255,.36,C.blue,10));g.at(0,4.7,0,g=>g.ball(.34,.34,.34,C.gold,10))});g.at(0,4.4,0,g=>g.rbox(13.4,.9,.3,.2,C.blue));for(let i=0;i<9;i++)g.at((i-4)*1.4,4.4,.18,g=>g.star(.28,.13,.08,i%2?'#ffffff':C.gold))})}
  if(s0<=finish&&finish<s0+this.chunk){const q=finish;let p=this.P(q,0);g.at(p[0],p[1]-.1,p[2],0,this.yaw(q),0,g=>{for(const s of[-1,1])g.at(6.8*s,0,0,g=>{g.cyl(.3,.24,5,'#ffffff',12);for(let i=0;i<6;i++)g.at(0,.35+i*.8,0,g=>g.cyl(.32,.31,.4,C.coral,12));g.at(0,5.2,0,g=>g.star(.6,.28,.2,C.gold))});g.at(0,4.7,0,g=>{for(let i=0;i<20;i++)for(let j=0;j<2;j++)g.at((i-9.5)*.68,(j-.5)*.6,0,g=>g.box(.68,.6,.24,(i+j)%2?'#ffffff':C.ink))});for(let i=0;i<18;i++)for(let j=0;j<2;j++)g.at((i-8.5)*.62,.14,(j-.5)*.62,g=>g.box(.62,.03,.62,(i+j)%2?'#ffffff':C.ink))});
   const V=[[14,-15,.8,'#c98b5a','#b8604a'],[14,15,-.8,'#b97a4b','#5c7fc0'],[36,-20,.5,'#d8a070','#4f9a86'],[36,20,-.5,'#c98b5a','#c9782f'],[58,-19,.35,'#b97a4b','#8a6bf0'],[58,20,-.35,'#d8a070','#b8604a']];
   for(const[ds,x,ry,cc,rf]of V){p=this.P(q+ds,x);g.at(p[0],this.base(q+ds)-.2,p[2],0,ry,0,1.15,g=>chalet(g,{c:cc,roof:rf,door:[C.teal,C.coral,C.blue][Math.abs(x)%3|0]}))}
   p=this.P(q+48,0);g.at(p[0],p[1]-.3,p[2],0,0,0,2,g=>chalet(g,{w:6,c:'#d8a070',roof:'#e2604f',door:C.gold}));
   for(let i=0;i<7;i++)for(const x of[-8.5,8.5]){p=this.P(q+6+i*8,x);g.at(p[0],this.base(q+6+i*8),p[2],g=>lantern(g,['#ffd978','#ffb3d6','#a8f0e6'][i%3]))}}}
 draw(s,t,cam){const R=this.R,o={scene:1};for(const c of this.chunks){if(c.s+this.chunk<s-26||c.s>s+215)continue;R.draw(c.mesh,M.id(),{scene:1,noShadow:1});R.draw(c.props,M.id(),{scene:1,noShadow:c.s>s+40||c.s+this.chunk<s-14})}
  for(const r of this.ramps)if(r.s>s-20&&r.s<s+160&&!r.hidden){const p=this.P(r.s-9,r.x||0);R.draw(this.rampM,M.trs(p[0],p[1],p[2],-Math.atan(this.slope)*.98,this.yaw(r.s-4)+Math.PI,0),o)}
  const e=cam.eye;R.draw(this.mount,M.trs(e[0],e[1]*.96-26,e[2]),{noShadow:1,fog:.42,scene:1});R.draw(this.clouds,M.trs(e[0],e[1]-4,e[2],0,t*.004,0),{noShadow:1,fog:.25,scene:1});
  const b=this.P(s+90,-46);R.draw(this.bal,M.trs(b[0],this.base(s)+20+Math.sin(t*.4)*1.2,b[2],0,t*.1,0,1.6),{noShadow:1,fog:.4,scene:1});const b2=this.P(s+140,40);R.draw(this.bal2,M.trs(b2[0],this.base(s)+26+Math.sin(t*.3+2)*1.5,b2[2],0,-t*.08,0,1.9),{noShadow:1,fog:.4,scene:1});
  for(let i=0;i<7;i++){const q=Math.floor(s/34)*34+i*34-((t*5)%34)-20;if(q>this.len+30)continue;const p=this.P(q,20);R.draw(this.gon[((Math.floor((q+t*5)/34)%3)+3)%3],M.trs(p[0],this.base(q)+13,p[2],0,this.yaw(q),Math.sin(t+i)*.05,1.15),{scene:1,noShadow:1})}}
 free(){for(const c of this.chunks){this.R.free(c.mesh);this.R.free(c.props)}for(const m of[this.mount,this.clouds,this.bal,this.bal2,this.rampM,...this.gon])this.R.free(m)}
}
