// ===== chars.js — the cast. One jointed rig, many looks. Models face +z. =====
const LOOK={
 skin:['#ffe0c7','#f7c9a3','#e2a676','#c07f4f','#8f5a36','#5f3a24'],
 hair:['#f3cf6b','#c98b3c','#8a5228','#4a2c1c','#1f1a1c','#e0703a','#ff8fc4','#8d7bf0'],
 eyes:['#6b4226','#3f8ad0','#4f9a5a','#8a7a3c','#5f6f86','#2f1d14'],
 style:['pigtails','ponytail','plaits','bob','curls','short'],
 hat:['bunny','unicorn','cat','bobble','crown','dino','plain'],
 suit:['#ff5fa2','#ff7a3d','#ffc93c','#37c6a0','#3aa7f2','#8a6bf0','#f0483e','#ffffff'],
 trim:['#ffd23f','#ffffff','#ff5fa2','#5be0d0','#8a6bf0','#2b3a67'],
 ski:['#ffd23f','#ff5fa2','#5be0d0','#8a6bf0','#ff7a3d','#3aa7f2'],
 pat:['hearts','stars','stripes','dots','plain']};
const dk=(c,a=.25)=>mix(c,'#27305a',a), lt=(c,a=.35)=>mix(c,'#ffffff',a);
const HS=.8,THIGH=.262,SHIN=.262,UPARM=.205; // head size and bone lengths
const ANIMALS={penguin:{c:'#34508f',b:'#ffffff',s:'#ffb02e',scarf:'#ff6b6b',trim:'#ffe3a8'},fox:{c:'#ee7f35',b:'#fff3e4',s:'#3b2620',scarf:'#3aa7f2',trim:'#ffffff'},bear:{c:'#a06c43',b:'#ecd0ae',s:'#3b2620',scarf:'#ffc933',trim:'#e8574a'},rabbit:{c:'#cfc4dd',b:'#ffffff',s:'#ff8fb4',scarf:'#37c6a0',trim:'#fff1c9'},owl:{c:'#8a6bf0',b:'#e8defd',s:'#ffb02e',scarf:'#ffd23f',trim:'#ffffff'}};
function hatParts(g,t,c,trim){ // helmet shell sits on a head of radius ~.36 at origin
 g.withMat(MAT.gloss,g=>g.at(0,.075,-.035,-.14,0,0,g=>g.ball(.4,.375,.4,c,32,0,.5)));
 for(const x of[-.1,0,.1])g.at(x,.4-Math.abs(x)*.35,.06,-.35,0,-x*1.3,g=>g.rbox(.04,.03,.14,.014,dk(c,.45)));
 g.withMat(MAT.cloth,g=>g.at(0,.075,-.035,-.3,0,0,g=>g.at(0,.15,0,Math.PI/2,0,0,1,1,.8,g=>g.torus(.372,.024,dk(trim,.35),34,6))));
 g.at(0,.075,-.035,Math.PI/2-.14,0,0,g=>g.torus(.395,.03,trim,34,8));
 g.at(0,.285,.265,-.62,0,0,g=>{g.rbox(.46,.16,.11,.07,dk(trim,.1));g.withMat(MAT.gloss,g=>g.at(0,0,.035,g=>g.rbox(.38,.105,.09,.045,'#7fd6ff')));});
 if(t==='bunny')for(const s of[-1,1])g.at(.15*s,.36,-.04,-.12,0,-.16*s,g=>{g.at(0,.2,0,g=>g.ball(.085,.25,.06,c,12));g.at(0,.2,.035,g=>g.ball(.045,.18,.045,'#ffc4dd',10))});
 if(t==='cat')for(const s of[-1,1])g.at(.22*s,.33,-.02,0,0,-.35*s,g=>{g.cyl(.12,.01,.24,c,10);g.at(0,.02,.045,g=>g.cyl(.075,.005,.16,'#ffc4dd',8))});
 if(t==='unicorn'){g.at(0,.38,.12,.4,0,0,g=>{for(let i=0;i<5;i++)g.at(0,i*.07,0,g=>g.cyl(.075-i*.014,.064-i*.014,.075,i%2?'#ffd23f':'#fff1b0',10))});for(const s of[-1,1])g.at(.24*s,.32,-.02,0,0,-.3*s,g=>g.cyl(.07,.005,.18,c,8));
  ['#ff8fc4','#ffd23f','#5be0d0','#8a6bf0'].forEach((k,i)=>g.at(0,.33-i*.13,-.27-Math.sin(i*.9)*.12,g=>g.ball(.085,.11,.1,k,9)))}
 if(t==='bobble'){g.at(0,.46,-.02,g=>g.ball(.13,.13,.13,trim,12));for(let i=0;i<7;i++){const a=i/7*TAU;g.at(Math.sin(a)*.09,.46,-.02+Math.cos(a)*.09,g=>g.ball(.06,.06,.06,trim,7))}}
 if(t==='crown'){g.at(0,.31,-.02,g=>{g.lathe([[.24,0],[.26,.1],[.23,.1],[.21,0]],'#ffd23f',18);for(let i=0;i<7;i++){const a=i/7*TAU;g.at(Math.sin(a)*.245,.1,Math.cos(a)*.245,g=>{g.cyl(.055,.005,.13,'#ffd23f',6);g.at(0,.15,0,g=>g.ball(.03,.03,.03,i%2?'#ff5fa2':'#5be0d0',7))})}})}
 if(t==='dino')for(let i=0;i<5;i++){const a=.35-i*.5;g.at(0,Math.cos(a)*.39+.03,Math.sin(a)*.4-.02,Math.PI*0-(-a),0,0,g=>g.at(0,-.02,0,g=>g.cyl(.09-Math.abs(i-1.5)*.012,.005,.17,trim,5)))}
}
function patMark(g,p,c){if(p==='plain')return;if(p==='hearts')g.at(0,0,0,g=>{for(const s of[-1,1])g.at(.035*s,.02,0,g=>g.ball(.05,.05,.03,c,9));g.at(0,-.02,0,0,0,Math.PI/4,g=>g.rbox(.088,.088,.045,.015,c))});if(p==='stars')g.star(.1,.05,.035,c);if(p==='dots')g.ball(.055,.055,.03,c,9);if(p==='stripes')g.rbox(.2,.05,.05,.02,c)}

// ---------- heads: a sphere pushed and pulled like clay. f(dir) gives the skin point in that direction.
function clay(base,bumps,jaw=0){const B=bumps.map(([x,y,z,s,a,push])=>[...v3.norm([x,y,z]),1/(2*s*s),a,push]);return d=>{const t=sstep(.15,-.95,d[1]);let p=[d[0]*base[0]*(1-jaw*t),d[1]*base[1],d[2]*base[2]*(1-jaw*.35*t)];for(const[x,y,z,k,a,push]of B){const q=(d[0]-x)**2+(d[1]-y)**2+(d[2]-z)**2,w=a*Math.exp(-q*k);if(push)p=v3.add(p,v3.mul(push,w));else{p[0]+=d[0]*w;p[1]+=d[1]*w;p[2]+=d[2]*w}}return p}}
const near=(d,x,y,z,s)=>{const c=v3.norm([x,y,z]);return Math.exp(-((d[0]-c[0])**2+(d[1]-c[1])**2+(d[2]-c[2])**2)/(2*s*s))};
const faceDir=(u,v)=>{const a=Math.PI*Math.pow(v,1.2),b=u*TAU,s=Math.sin(a);return[s*Math.cos(b),s*Math.sin(b),Math.cos(a)]}; // rings start at the nose, where detail matters
function headShape(kind){const pr=(...a)=>a;return{
 kid:clay([.325,.362,.33],[pr(.6,-.3,.74,.25,.026),pr(-.6,-.3,.74,.25,.026),pr(0,-.8,.6,.2,.022),pr(.37,-.01,.93,.15,-.03),pr(-.37,-.01,.93,.15,-.03),pr(0,-.11,1,.088,.052),pr(0,-.17,1,.07,.012),pr(0,-.42,.9,.17,.012)],.13),
 fox:clay([.33,.32,.32],[pr(.75,-.3,.6,.25,.05),pr(-.75,-.3,.6,.25,.05),pr(0,-.3,1,.2,.17),pr(0,-.22,1,.1,.05),pr(.38,.12,.92,.15,-.025),pr(-.38,.12,.92,.15,-.025)],.12),
 bear:clay([.345,.33,.325],[pr(0,-.3,1,.25,.095),pr(.65,-.35,.65,.28,.02),pr(-.65,-.35,.65,.28,.02),pr(.36,.12,.93,.14,-.025),pr(-.36,.12,.93,.14,-.025)],.05),
 rabbit:clay([.31,.335,.32],[pr(.2,-.32,.94,.15,.052),pr(-.2,-.32,.94,.15,.052),pr(0,-.2,1,.1,.035),pr(.6,-.35,.7,.25,.025),pr(-.6,-.35,.7,.25,.025),pr(.4,.12,.9,.15,-.022),pr(-.4,.12,.9,.15,-.022)],.12),
 penguin:clay([.335,.335,.325],[pr(.5,-.3,.8,.3,.02),pr(-.5,-.3,.8,.3,.02),pr(.36,.1,.93,.14,-.02),pr(-.36,.1,.93,.14,-.02)],0),
 owl:clay([.345,.33,.31],[pr(.38,.08,.92,.2,.02),pr(-.38,.08,.92,.2,.02)],0)}[kind]}
const EYE={kid:[.36,0,.082,.098],fox:[.37,.14,.066,.078],bear:[.35,.14,.062,.074],rabbit:[.4,.13,.072,.086],penguin:[.36,.12,.068,.08],owl:[.37,.1,.095,.1]};
function eyeAt(kind,k,g,fn){const[dx,dy,w,h]=EYE[kind],f=headShape(kind),p=f(v3.norm([dx*k,dy,.93]));return g.at(p[0],p[1],p[2]-w*.62,0,dx*k*.35,0,w,h,w*.92,fn)}
function eyeball(g,iris){const ring=(a,b,c)=>g.at(0,0,0,Math.PI/2,0,0,g=>g.ball(1,1,1,c,22,a,b));g.withMat(MAT.gloss,g=>{ring(0,.115,'#17121c');ring(.115,.205,(x,y)=>mix(lt(iris,.28),dk(iris,.12),clamp((.95-y)*4.4,0,1)));ring(.205,.232,dk(iris,.5));ring(.232,.62,'#fdfaf6')});
 g.withMat(MAT.glow,g=>{g.at(.27,.36,.88,g=>g.ball(.17,.17,.08,'#ffffff',9));g.at(-.2,-.28,.93,g=>g.ball(.08,.08,.05,'#ffffff',7))})}
const smooth=(pts,n=9)=>{const o=[];for(let i=0;i<n;i++){const t=i/(n-1)*(pts.length-1),k=Math.min(pts.length-2,t|0),u=t-k,a=pts[Math.max(0,k-1)],b=pts[k],c=pts[k+1],d=pts[Math.min(pts.length-1,k+2)];o.push([0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u**3)))}return o};
function faces(kind,skin,brow){ // three expressions, all sitting on the sculpted surface
 const f=headShape(kind),out={},on=(x,y,o=.006)=>{const z=Math.sqrt(Math.max(.02,1-x*x-y*y)),d=v3.norm([x,y,z]),p=f(d);return v3.add(p,v3.mul(d,o))},kid=kind==='kid',lid=kid?mix(skin,'#c9705e',.10):skin,ink=kid?mix(brow,'#1d1420',.65):'#241a26';
 for(const s of['open','blink','joy']){const g=new Geo();for(const k of[-1,1]){eyeAt(kind,k,g,g=>{
   const cap=(al,ti,r=1.07)=>g.withMat(kid?MAT.skin:MAT.fur,g=>g.at(0,0,0,ti,0,0,g=>g.ball(r,r,r,lid,20,0,al)));
   const lash=(al,ti,w=1.25,r=.075)=>{const P=[];for(let i=0;i<=12;i++){const q=lerp(-w,w,i/12);P.push([Math.sin(al*Math.PI)*Math.sin(q)*1.08,Math.cos(al*Math.PI)*1.08,Math.sin(al*Math.PI)*Math.cos(q)*1.08])}g.at(0,0,0,ti,0,0,g=>g.tube(P,u=>r*(.35+.65*Math.sin(Math.PI*clamp(u*.8+.1,0,1))),ink,5))};
   if(s==='open'){const al=kid?.2:.165;cap(al,.0);lash(al,0,1.35,.06);if(kid)for(const[a,b]of[[.95,1.32],[1.2,1.3]]){const q=a*k,A=.2*Math.PI,P=[Math.sin(A)*Math.sin(q)*1.08,Math.cos(A)*1.08,Math.sin(A)*Math.cos(q)*1.08];g.tube([P,[P[0]*b+.06*k,P[1]*1.12,P[2]*1.08]],u=>.055*(1-u*.8),ink,4)}}
   else if(s==='blink'){cap(.6,0);lash(.6,0,1.15,.07)}
   else{g.withMat(kid?MAT.skin:MAT.fur,g=>g.ball(1.09,1.08,1.13,lid,20));const P=[];for(let i=0;i<=12;i++){const q=lerp(-1.02,1.02,i/12),e=.34-.62*(q/1.02)**2;P.push([Math.sin(q)*Math.cos(e)*1.12,Math.sin(e)*1.1,Math.cos(q)*Math.cos(e)*1.16])}g.tube(P,u=>.085*(.4+.6*Math.sin(Math.PI*u)),ink,6)}});
   if(kid){const up=s==='joy'?.045:0;g.withMat(MAT.hair,g=>g.tube(smooth([on(.17*k,.325+up,.004),on(.35*k,.385+up,.008),on(.56*k,.29+up,.004)],8),u=>.0125*(.55+.45*Math.sin(Math.PI*u)),dk(brow,.18),6))}}
  const mx=kid?.24:kind==='bear'?.17:.14,my=kid?-.47:kind==='fox'?-.44:-.5,red=kid?mix(skin,'#b23a4a',.72):'#3b2620';
  if(kind!=='penguin'&&kind!=='owl'){if(s==='joy'){const c=on(0,my-.02,-.012);g.at(...c,.32,0,0,g=>{const w=kid?.1:.07,h=kid?.085:.06,grin=(W,H,z,c,top=.012,lift=.03)=>g.surf(26,5,(u,v)=>{const a=u*TAU,x=Math.cos(a)*v,q=Math.sin(a)*v;return[x*W,(q>0?q*top:q*H)+lift*x*x,z+.022*(1-v*v)]},c);grin(w*1.1,h*1.1,-.004,kid?dk(red,.15):'#3b2620',.02,.034);grin(w,h,.002,'#6d1f33');g.at(0,-h*.5,.0,g=>g.ball(w*.55,h*.4,.026,'#ff7f8f',12));if(kid)g.at(0,.004,.012,g=>g.rbox(w*1.15,h*.24,.022,.009,'#ffffff'))})}
   else g.tube(smooth([on(-mx,my+.07,.003),on(-mx*.55,my-.012,.005),on(0,my-.035,.006),on(mx*.55,my-.012,.005),on(mx,my+.07,.003)],11),u=>(kid?.0105:.011)*(.45+.55*Math.sin(Math.PI*u)),red,6)}
  out[s]=g}return out}
// ---------- hair: tapering locks, not balls
function lock(g,pts,r,c,sh=0){const col=dk(lt(c,Math.max(0,sh)*.16),Math.max(0,-sh)*.2),tip=lt(col,.12);g.tube(smooth(pts,8),u=>r*(u<.18?.72+u*1.55:Math.pow(1-(u-.18)/.86,.55)),u=>mix(col,tip,u),6)}
function hairParts(g,st,c){const r=rng(9),j=a=>(r()-.5)*a;g.withMat(MAT.hair,g=>{
 g.at(0,0,-.085,g=>g.ball(.352,.352,.292,(x,y,z)=>dk(c,.10-.06*Math.sin(Math.atan2(x,z)*14)),30,.12,.74));
 for(let i=-4;i<=4;i++){const x=i*.056;const zz=y=>.33*Math.sqrt(Math.max(.05,1-(x/.33)**2-(y/.37)**2));lock(g,[[x*.8,.24,zz(.24)-.02],[x+.01,.18,zz(.18)+.0],[x+.034+j(.02),.108-Math.abs(i)*.012+j(.025),zz(.11)+.008]],.034,c,j(2))}
 for(const s of[-1,1])for(let i=0;i<3;i++)lock(g,[[.3*s,.1,.17-i*.07],[(.338+i*.006)*s,-.03,.155-i*.075],[(.325-i*.004)*s,-.17-i*.02+j(.03),.135-i*.07]],.04,c,j(2));
 if(st==='pigtails')for(const s of[-1,1])for(let i=0;i<8;i++){const a=i/8*TAU,cx=Math.cos(a)*.034,cz=Math.sin(a)*.034;lock(g,[[.33*s+cx*.4,-.05,-.11+cz*.4],[.425*s+cx,-.1,-.1+cz],[.485*s+cx*1.7,-.27,-.07+cz*1.7],[.455*s+cx*1.5,-.43+j(.05),-.03+cz*1.5]],.05,c,j(2.4))}
 if(st==='ponytail')for(let i=0;i<11;i++){const a=i/11*TAU,cx=Math.cos(a)*.045,cy=Math.sin(a)*.04;lock(g,[[cx*.4,.02+cy*.4,-.34],[cx,.03+cy,-.47],[cx*1.7,-.17+cy,-.555],[cx*1.7,-.39+cy,-.51],[cx*1.1,-.53+j(.07),-.43]],.058,c,j(2.4))}
 if(st==='plaits')for(const s of[-1,1]){for(let i=0;i<8;i++){const o=i%2?1:-1,w=.052-.002*i;g.at((.318+i*.004)*s+o*.018,-.13-i*.052,-.06+i*.012,0,0,o*.62,g=>g.ball(w,.047,w*.86,i%2?c:lt(c,.07),12))}for(let i=0;i<5;i++)lock(g,[[.35*s,-.55,.03],[.35*s+j(.05),-.62,.04+j(.04)],[.35*s+j(.07),-.68,.05+j(.04)]],.025,c,j(2))}
 if(st==='bob')for(let i=0;i<26;i++){const a=.95+i/25*(TAU-1.9),x=Math.sin(a),z=Math.cos(a);lock(g,[[x*.315,.08,z*.3-.05],[x*.378,-.1,z*.355-.045],[x*.385,-.25,z*.36-.04],[x*.325,-.355+j(.025),z*.315-.02]],.052,c,j(2.2))}
 if(st==='curls')for(let i=0;i<20;i++){const a=.95+i/19*(TAU-1.9),x=Math.sin(a),z=Math.cos(a),L=.2+r()*.1,ph=r()*6,P=[];for(let k=0;k<=18;k++){const u=k/18,q=ph+u*13;P.push([x*(.345+u*.03)+Math.cos(q)*.03,.0-u*L,z*(.32+u*.03)-.04+Math.sin(q)*.03])}g.tube(P,u=>.021*(1-u*.45),dk(lt(c,r()*.14),r()*.12),5)}
 if(st==='short')for(let i=0;i<18;i++){const a=1.25+i/17*(TAU-2.5),x=Math.sin(a),z=Math.cos(a);lock(g,[[x*.3,.04,z*.28-.06],[x*.352,-.08,z*.32-.06],[x*.335,-.19+j(.05),z*.31-.05]],.045,c,j(2.2))}});
 const tie=(x,y,z,k,rz=0)=>g.at(x,y,z,0,0,rz,g=>{g.withMat(MAT.cloth,g=>{for(const s of[-1,1]){g.at(.058*s,.01,0,0,0,s*.35,g=>g.ball(.062,.042,.026,k,12));g.at(.034*s,-.045,0,0,0,s*-.45,g=>g.rbox(.026,.07,.014,.006,dk(k,.08)))}g.ball(.026,.028,.03,dk(k,.12),9)})});
 if(st==='pigtails')for(const s of[-1,1])tie(.385*s,-.075,-.05,'#ff5fa2',-.4*s);if(st==='ponytail')tie(0,.09,-.42,'#ffc933');if(st==='plaits')for(const s of[-1,1])g.at(.35*s,-.545,.03,Math.PI/2,0,0,g=>g.torus(.03,.013,'#5be0d0',12,6));
}
function headKid(L){const g=new Geo(),s=L.skin,f=headShape('kid'),rose=mix(s,'#ff5a6c',.5);
 g.withMat(MAT.skin,g=>{g.surf(40,32,(u,v)=>f(faceDir(u,v)),(u,v)=>{const d=faceDir(u,v);let c=mix(s,rose,.62*Math.min(1,near(d,.6,-.28,.75,.17)+near(d,-.6,-.28,.75,.17)));c=mix(c,rose,.35*near(d,0,-.13,1,.08));return mix(c,dk(s,.2),.35*(near(d,.37,.08,.93,.1)+near(d,-.37,.08,.93,.1)))});
  for(const k of[-1,1])g.at(.318*k,-.02,-.02,0,.35*k,-.12*k,g=>{g.ball(.032,.072,.05,s,12);g.at(.012*k,0,.012,g=>g.ball(.024,.05,.034,rose,10))});
  g.at(0,-.33,-.03,g=>g.cyl(.105,.1,.09,dk(s,.08),16))});
 for(const k of[-1,1])eyeAt('kid',k,g,g=>eyeball(g,L.eyes||'#6b4226'));
 if(L.beard)g.withMat(MAT.hair,g=>{const r=rng(3);for(let i=0;i<30;i++){const a=-1.35+i/29*2.7,x=Math.sin(a),z=Math.cos(a);for(const y of[-.2,-.29]){const q=f(v3.norm([x*.8,y*2.6,z*.75]));lock(g,[q,[q[0]*1.08,q[1]-.05,q[2]*1.08],[q[0]*.95,q[1]-.13-r()*.03,q[2]*1.02]],.036,L.hair,(r()-.5)*2)}}for(const k of[-1,1])lock(g,[[.012*k,-.115,.372],[.075*k,-.135,.36],[.14*k,-.115,.315]],.03,L.hair,.4)});
 hairParts(g,L.style,L.hair);g.at(0,.045,-.008,g=>hatParts(g,L.hat,L.suit,L.trim));
 g.withMat(MAT.cloth,g=>{for(const k of[-1,1])g.tube(smooth([[1,.2,.05],[.95,-.3,.2],[.62,-.75,.3],[.25,-.97,.33],[0,-1,.33]].map(([x,y,z])=>{const d=v3.norm([x*k,y,z]);return v3.add(f(d),v3.mul(d,.009))}),12),.0095,'#2b3454',6)});{const q=f(v3.norm([0,-1,.33]));g.at(q[0],q[1]-.008,q[2]+.004,g=>g.rbox(.05,.02,.032,.008,'#2b3454'))};return g}
function headAnimal(t){const A=ANIMALS[t],g=new Geo(),f=headShape(t),c=rgb(A.c),b=rgb(A.b);
 const mask={penguin:d=>Math.max(near(d,.4,.02,.9,.3),near(d,-.4,.02,.9,.3),near(d,0,-.5,.85,.42))*1.5-.45,fox:d=>Math.max(near(d,0,-.55,.85,.3),near(d,.6,-.42,.68,.24),near(d,-.6,-.42,.68,.24))*1.7-.5,bear:d=>near(d,0,-.32,.95,.24)*1.8-.55,rabbit:d=>Math.max(near(d,.16,-.38,.92,.17),near(d,-.16,-.38,.92,.17))*1.7-.5,owl:d=>Math.max(near(d,.38,.08,.92,.24),near(d,-.38,.08,.92,.24))*2.2-.8}[t];
 g.withMat(MAT.fur,g=>{g.surf(40,32,(u,v)=>f(faceDir(u,v)),(u,v)=>{const d=faceDir(u,v);return mix(mix(c,dk(A.c,.16),clamp(-d[1]*.7,0,1)),b,clamp(mask(d)*1.6,0,1))});g.at(0,-.31,-.02,g=>g.cyl(.13,.12,.1,A.c,16));
  const ear=(x,y,z,rz,w,h,tip,inner)=>{for(const s of[-1,1])g.at(x*s,y,z,-.06,0,-rz*s,g=>{g.surf(18,12,(u,v)=>{const a=u*TAU,q=Math.sin(Math.PI*Math.min(1,.5+v*.5))*(1-v*tip*.0),r=w*Math.pow(1-v**2.2,.55);return[Math.sin(a)*r,v*h,Math.cos(a)*r*.42]},(u,v)=>v>.72&&t==='fox'?dk(A.c,.62):A.c);g.at(0,.02,w*.24,g=>g.surf(14,8,(u,v)=>{const a=u*TAU,r=w*.62*Math.pow(1-v**2.2,.55);return[Math.sin(a)*r,v*h*.82,Math.cos(a)*r*.36]},inner))})};
  if(t==='fox')ear(.2,.2,-.03,.3,.115,.3,1,'#ffe9d6');if(t==='rabbit')ear(.115,.26,-.04,.13,.085,.52,0,'#ffc4d6');if(t==='bear')for(const s of[-1,1])g.at(.245*s,.235,-.02,g=>{g.ball(.105,.105,.06,A.c,16);g.at(0,-.005,.04,g=>g.ball(.066,.066,.036,A.b,12))});if(t==='owl')ear(.2,.23,.0,.5,.08,.2,1,A.b);
  if(t==='rabbit'||t==='fox')for(let i=-1;i<=1;i++)lock(g,[[i*.03,.3,.1],[i*.05,.37,.12],[i*.07,.4,.16]],.035,A.c,.6)});
 const tip=f([0,-.0,1]),nz=f(v3.norm([0,t==='fox'?-.2:-.17,1]));
 if(t==='penguin'||t==='owl')g.withMat(MAT.gloss,g=>g.at(0,-.055,.3,Math.PI/2+.12,0,0,g=>{g.surf(16,8,(u,v)=>{const a=u*TAU,r=.075*Math.pow(1-v,.7);return[Math.sin(a)*r,v*.16,Math.cos(a)*r*.62]},A.s)}));
 else g.withMat(MAT.gloss,g=>g.at(nz[0],nz[1]+.01,nz[2]+.004,g=>g.ball(t==='rabbit'?.03:.045,t==='rabbit'?.022:.032,.026,A.s,14)));
 if(t==='rabbit')g.at(0,f(v3.norm([0,-.52,1]))[1]-.012,f(v3.norm([0,-.5,1]))[2]-.004,g=>{for(const s of[-1,1])g.at(.0155*s,0,0,g=>g.rbox(.029,.05,.016,.008,'#ffffff'))});
 for(const k of[-1,1])eyeAt(t,k,g,g=>eyeball(g,{fox:'#8a5a1c',bear:'#4a2c1a',rabbit:'#4f6fae',penguin:'#35281f',owl:'#e09a1c'}[t]));return g}
// ---------- bodies: soft quilted clothes made of rings
function rings(g,R,nu,nv,col,puff=0,pitch=.07,sq=2.35){const at=v=>{const t=v*(R.length-1),k=Math.min(R.length-2,t|0),u=t-k,a=R[Math.max(0,k-1)],b=R[k],c=R[k+1],d=R[Math.min(R.length-1,k+2)];return[0,1,2,3].map(j=>{const A=a[j]||0,B=b[j]||0,C=c[j]||0,D=d[j]||0;return .5*(2*B+(C-A)*u+(2*A-5*B+4*C-D)*u*u+(3*B-A-3*C+D)*u**3)})};
 g.surf(nu,nv,(u,v)=>{const[y,rx,rz,zc]=at(v),a=u*TAU,s=Math.sin(a),c=Math.cos(a),q=Math.pow(Math.pow(Math.abs(s),sq)+Math.pow(Math.abs(c),sq),-1/sq),p=puff*Math.pow(Math.abs(Math.sin(Math.PI*y/pitch)),.6)*sstep(0,.05,Math.min(rx,rz));return[s*q*(Math.max(0,rx)+p),y,c*q*(Math.max(0,rz)+p)+zc]},(u,v)=>typeof col==='function'?col(at(v)[0],u):col)}
function torsoGeo(L,o={}){const g=new Geo(),c=L.suit,seam=dk(c,.2);g.withMat(MAT.cloth,g=>{
  rings(g,[[-.085,0,0],[-.082,.13,.1],[-.055,.178,.14],[.01,.184,.146,.004],[.1,.176,.14,.006],[.2,.178,.14,.004],[.3,.184,.134],[.375,.165,.118],[.425,.11,.092],[.47,.072,.07],[.485,0,0]],30,44,(y,u)=>y<-.045?dk(c,.32):y>.285&&y<.312?L.trim:y>.312?lt(c,.1):Math.abs(Math.sin(Math.PI*y/.075))<.16?seam:c,.0125,.075);
  rings(g,[[.40,.108,.098],[.44,.112,.102],[.5,.104,.096],[.515,.09,.082],[.47,.078,.07]],26,16,L.trim);
  g.at(0,.4,-.125,.25,0,0,g=>g.surf(20,10,(u,v)=>{const a=u*TAU,r=Math.sin(Math.PI*(.12+v*.88));return[Math.sin(a)*.115*r,Math.cos(a)*.075*r-.01,-.055*Math.cos(Math.PI*v)*.9]},dk(c,.08)));
  for(const k of[-1,1])g.at(.098*k,.045,.143,0,.28*k,-.22*k,g=>{g.rbox(.085,.014,.018,.006,dk(c,.35));g.at(0,-.012,-.004,g=>g.rbox(.09,.05,.014,.006,lt(c,.06)))})});
 g.tube(smooth([[0,-.06,.15],[0,.05,.163],[0,.18,.157],[0,.3,.148],[0,.4,.118]],14),.0085,'#e9eef7',5);g.at(0,.375,.142,.2,0,0,g=>g.rbox(.018,.04,.012,.005,'#cfd8e8'));
 for(const k of[-1,1])g.at(.092*k,.205,.147,-.02,.3*k,0,.74,g=>patMark(g,L.pat||'plain',L.trim));g.at(0,.19,-.152,0,Math.PI,0,1.35,g=>patMark(g,L.pat||'plain',L.trim));
 if(o.tail)o.tail(g);return g}
function upArmGeo(L){const g=new Geo();g.withMat(MAT.cloth,g=>rings(g,[[.072,0,0],[.06,.045,.045],[.01,.078,.078],[-.07,.071,.071],[-.15,.063,.063],[-.21,.06,.06],[-.25,.035,.035],[-.258,0,0]],16,22,y=>Math.abs(Math.sin(Math.PI*y/.068))<.17?dk(L.suit,.2):L.suit,.008,.068,2));return g}
function foreArmGeo(L,paw){const g=new Geo();g.withMat(MAT.cloth,g=>{rings(g,[[.052,0,0],[.045,.04,.04],[0,.063,.063],[-.08,.058,.058],[-.15,.052,.052],[-.172,.05,.05],[-.18,0,0]],16,18,y=>y<-.145?L.trim:Math.abs(Math.sin(Math.PI*y/.068))<.17?dk(L.suit,.2):L.suit,.007,.068,2);
  const c=paw||dk(L.trim,.2),m=()=>{g.at(0,-.215,.004,g=>g.ball(.041,.052,.033,c,14));for(let i=-1;i<=1;i++)g.tube(smooth([[i*.023,-.245,.006],[i*.025,-.283,.012],[i*.022,-.29,.036]],6),u=>.0165*(1-u*.25),c,7);g.tube(smooth([[.0,-.2,.026],[.006,-.222,.05],[.008,-.25,.054]],6),u=>.016*(1-u*.2),c,7)};if(paw)g.withMat(MAT.fur,m);else{m();g.at(0,-.178,0,g=>g.torus(.0,.0,c,3,3));rings(g,[[-.165,.054,.054],[-.185,.058,.056],[-.2,.046,.042]],18,8,dk(c,.12))}});return g}
function thighGeo(c,fur,st){const g=new Geo();g.withMat(fur?MAT.fur:MAT.cloth,g=>{rings(g,[[.06,0,0],[.055,.06,.06],[0,.094,.098],[-.09,.087,.09],[-.2,.072,.076],[-.262,.068,.073],[-.31,.045,.05],[-.318,0,0]],24,20,(y,u)=>st&&Math.abs(Math.sin(u*TAU))>.96?st:c,fur?0:.004,.09,2.1)});return g}
function shinGeo(c,fur,st){const g=new Geo();g.withMat(fur?MAT.fur:MAT.cloth,g=>{rings(g,[[.05,0,0],[.045,.045,.05],[0,.071,.076],[-.08,.066,.07],[-.16,.068,.072],[-.205,.077,.082],[-.222,.074,.079],[-.226,0,0]],24,20,(y,u)=>y<-.198?dk(c,.25):st&&Math.abs(Math.sin(u*TAU))>.96?st:c,fur?0:.004,.09,2.1);if(!fur)g.at(0,-.02,.066,-.05,0,0,g=>g.rbox(.075,.085,.022,.011,dk(c,.18)));});return g}
function bootGeo(c){const g=new Geo(),d=dk(c,.32);g.at(0,-.086,.036,g=>g.rbox(.124,.03,.222,.014,'#2b3454'));g.withMat(MAT.gloss,g=>{g.at(0,-.045,.04,g=>g.surf(24,14,(u,v)=>{const a=u*TAU,h=Math.sin(Math.PI*(.2+v*.78)),s=Math.sin(a),q=Math.cos(a);return[s*.068*Math.pow(h,.5)*(1-.1*Math.max(0,q)),-.045+v*.1-(q>0?v*v*q*.028:0),q*(q>0?.115:.095)*Math.pow(h,.5)]},c));g.at(0,.022,-.018,.13,0,0,g=>g.lathe([[.05,-.05],[.06,-.03],[.061,.03],[.056,.045]],c,20));g.at(0,.015,.052,.13,0,0,g=>g.rbox(.072,.1,.024,.011,lt(c,.2)))});
 for(const y of[-.03,.012,.055])g.at(.0,y,.066-.012*(y>0),.1,0,0,g=>{g.rbox(.112,.012,.02,.005,d);g.at(.045,0,.008,g=>g.rbox(.03,.02,.012,.004,'#dfe6f2'))});return g}
function skiGeo(c,len=1.5,mark='#ffffff'){const g=new Geo();g.withMat(MAT.gloss,g=>{const w=.085,n=16,p=[];for(let i=0;i<=n;i++){const u=i/n,z=(u-.46)*len,up=u>.8?((u-.8)/.2)**2*.16:u<.08?((.08-u)/.08)**2*.04:0,ww=w*(u>.9?Math.sqrt(1-((u-.9)/.1)**2)*.95+.05:u<.05?.8:1);p.push([z,up,ww])}
   for(let i=0;i<n;i++){const[a,b,q]=p[i],[d,e,r]=p[i+1],C=(i%5===2)?mark:c;g.face([[-q,b+.03,a],[-r,e+.03,d],[r,e+.03,d],[q,b+.03,a]],C);g.face([[-q,b,a],[q,b,a],[r,e,d],[-r,e,d]],'#cfd9e8');g.face([[q,b,a],[q,b+.03,a],[r,e+.03,d],[r,e,d]],dk(c));g.face([[-q,b+.03,a],[-q,b,a],[-r,e,d],[-r,e+.03,d]],dk(c))}});return g}

function poleGeo(c){const g=new Geo();g.at(0,-.6,0,g=>g.cyl(.0095,.0125,.6,'#dfe7f5',8));g.at(0,-.32,0,g=>g.cyl(.0125,.013,.07,c,8));g.at(0,-.53,0,g=>g.lathe([[0,0],[.05,.0],[.054,.012],[0,.022]],c,14));g.at(0,-.64,0,g=>g.cyl(.002,.009,.05,'#8b97b5',7));g.at(0,-.035,0,g=>g.cap(.019,.12,'#2b3454',9));g.tube([[0,.07,0],[.02,.02,-.03],[.012,-.05,-.028],[0,-.02,0]],.005,'#2b3454',5);return g}
function buildChar(R,spec){if(spec.kind==='kid'&&!spec.keep)return makeChar(R,spec);R._cast=R._cast||{};const k=JSON.stringify(spec);if(!R._cast[k]){const t=R.track;R.track=null;R._cast[k]=makeChar(R,spec);R._cast[k].keep=true;R.track=t}return Object.assign({},R._cast[k],{blink:Math.random()*3})}
function makeChar(R,spec){ // spec.kind: 'kid' or an animal name
 const kid=spec.kind==='kid',A=ANIMALS[spec.kind],L=kid?spec:{suit:A.scarf,trim:A.trim,pat:'plain',ski:spec.ski||A.scarf},m={},pant=kid?dk(L.suit,.5):A.c;
 m.head=kid?headKid(L):headAnimal(spec.kind);
 const tail={fox:g=>g.withMat(MAT.fur,g=>g.tube(smooth([[0,-.02,-.12],[0,-.06,-.28],[.02,.05,-.42],[.03,.2,-.46]],14),u=>.03+.085*Math.sin(Math.PI*Math.min(1,u*.92+.04)),u=>u>.7?rgb(A.b):rgb(A.c),14)),rabbit:g=>g.withMat(MAT.fur,g=>g.at(0,-.02,-.165,g=>g.ball(.07,.07,.065,A.b,14))),bear:g=>g.withMat(MAT.fur,g=>g.at(0,-.01,-.16,g=>g.ball(.045,.045,.04,A.c,12))),penguin:g=>g.withMat(MAT.fur,g=>g.at(0,-.06,-.15,.6,0,0,g=>g.ball(.07,.025,.09,A.c,12)))}[spec.kind];
 m.torso=torsoGeo(L,{tail});m.arm=upArmGeo(L);m.fore=foreArmGeo(L,kid?null:A.c);m.thigh=thighGeo(pant,!kid,kid?L.trim:null);m.shin=shinGeo(pant,!kid,kid?L.trim:null);m.boot=bootGeo(kid?L.trim:dk(A.scarf,.15));m.ski=skiGeo(L.ski||L.trim,1.45);m.pole=poleGeo(L.trim);
 const F=faces(kid?'kid':spec.kind,kid?L.skin:A.c,kid?L.hair:A.c),out={spec,kid,parts:Object.keys(m)};for(const k in m)out[k]=R.mesh(m[k]);out.face={};for(const k in F)out.face[k]=R.mesh(F[k]);out.blink=Math.random()*3;return out}
function freeChar(R,c){if(!c||c.keep)return;for(const k of c.parts)R.free(c[k]);for(const k in c.face)R.free(c.face[k])}
// pose: crouch 0-1, lean, pitch, bend, twist, arms [Lx,Lz,Rx,Rz], elb [l,r], head [pitch,yaw,roll], joy, skis, poles, pole,
//       feet [[z,lift],[z,lift]] (walking, jumping) or legs [l,r] (sitting). Knees and elbows are worked out here.
function drawChar(R,c,x,y,z,yaw,sc,p,t){p=p||{};const cr=p.crouch||0,ln=p.lean||0,mul=M.mul,T=M.trs,o=p.opt,sk=p.skis!==0,sp=p.spread||0,sit=p.legs&&p.legs[0]<-1;
 const root=mul(T(x,y,z,p.pitch||0,yaw,0,sc),T(0,0,0,0,0,ln*.5)),lift=sk?.03:0,hipY=sit?.52:.605+lift-cr*.2+(p.bob||0),hipZ=sit?0:-cr*.13;
 for(const s of[-1,1]){const k=s<0?0:1,ft=p.feet?p.feet[k]:[0,0],fx=.098*s*(1+sp*1.1);let th,sh,rz=0,ank;
  if(p.legs){th=p.legs[k];sh=th+(sit?1.25:.1)}
  else{const dy=hipY-(.1+lift+ft[1]),dz=ft[0]-hipZ+cr*.02,d=Math.min(THIGH+SHIN-.004,Math.hypot(dy,dz)),al=Math.atan2(dz,dy),be=Math.acos(clamp(d/(2*THIGH),-1,1));th=-(al+be);sh=-(al-be);rz=Math.atan2(fx-.09*s,dy)}
  const hipM=mul(root,T(.09*s,hipY,hipZ,0,0,rz)),tM=mul(hipM,T(0,0,0,th)),kM=mul(tM,T(0,-THIGH,0,sh-th));R.draw(c.thigh,tM,o);R.draw(c.shin,kM,o);ank=M.pt(mul(T(.09*s,hipY,hipZ,0,0,rz),mul(T(0,0,0,th),T(0,-THIGH,0,sh-th))),[0,-SHIN,0]);
  const toe=sit?-.15:p.feet?clamp(ft[1]*3.2,-.5,.6)*(ft[0]<0?1:-.35):0;R.draw(c.boot,mul(root,T(ank[0],ank[1],ank[2],toe+(sk?(p.skiPitch||0)*.6:0),sk?(p.wedge||0)*-s:0,0)),o);
  if(sk)R.draw(c.ski,mul(root,T(fx,(p.skiLift||[0,0])[k],0,p.skiPitch||0,(p.wedge||0)*-s,0)),o)}
 const torL=T(0,hipY,hipZ,cr*.62+(p.bend||0),p.twist||0,0,1,1+(p.breathe||0),1),tor=mul(root,torL);R.draw(c.torso,tor,o);
 const a=p.arms||[-.5,.35,-.5,-.35],E=p.elb;for(const s of[-1,1]){const k=s<0?0:2,up=a[k]<-1.9,e=E?E[k>>1]:p.poles?(p.pole>1.2?.35:.95):up?.3:.38,aL=T(.178*s,.352,0,a[k]+(p.poles&&p.pole<1.2?.25:0),0,-a[k+1]*.85+.1*s),fL=mul(aL,T(0,-UPARM,0,-e,0,0));R.draw(c.arm,mul(tor,aL),o);R.draw(c.fore,mul(tor,fL),o);if(p.poles){const hd=M.pt(mul(torL,fL),[.004*s,-.25,.03]);R.draw(c.pole,mul(root,T(hd[0],hd[1],hd[2],p.pole==null?.5:p.pole,0,.1*s)),o)}}
 const h=p.head||[0,0,0],hs=HS*(c.spec.headScale||1),H=mul(mul(tor,T(0,.455,.012,h[0]-cr*.52-(p.bend||0),h[1],h[2]-ln*.25)),T(0,.36*hs-.02,.012,0,0,0,hs));R.draw(c.head,H,o);c.blink-=.016;if(c.blink<-.12)c.blink=2+Math.random()*3;
 R.draw(c.face[p.joy?'joy':c.blink<0?'blink':'open'],H,o);return H}
// a natural stride: ph is distance walked, amp 0..1
function stride(ph,amp=1){const f=a=>[Math.sin(a)*.19*amp,Math.max(0,Math.cos(a))*.085*amp];return{feet:[f(ph),f(ph+Math.PI)],bob:-.012-Math.abs(Math.sin(ph))*.018*amp,twist:Math.sin(ph)*.10*amp,arms:[Math.sin(ph)*.6*amp,.14,-Math.sin(ph)*.6*amp,-.14],elb:[.32+.28*amp*Math.max(0,-Math.sin(ph)),.32+.28*amp*Math.max(0,Math.sin(ph))],bend:.05*amp}}
