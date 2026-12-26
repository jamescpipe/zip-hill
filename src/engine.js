// ===== engine.js — a tiny hand-written 3D engine (WebGL2). No libraries, so it works offline forever. =====
'use strict';
const clamp=(x,a,b)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt)), TAU=Math.PI*2;
function rng(seed){let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const v3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},lerp:(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]};
const M={ // column-major 4x4
 id:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 trs(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){ // R = Ry*Rx*Rz
  const a=Math.cos(rx),b=Math.sin(rx),c=Math.cos(ry),d=Math.sin(ry),e=Math.cos(rz),f=Math.sin(rz);
  return[(c*e+d*b*f)*sx,a*f*sx,(-d*e+c*b*f)*sx,0,(-c*f+d*b*e)*sy,a*e*sy,(d*f+c*b*e)*sy,0,d*a*sz,-b*sz,c*a*sz,0,x,y,z,1]},
 persp(fov,asp,n,f){const t=1/Math.tan(fov/2),k=1/(n-f);return[t/asp,0,0,0,0,t,0,0,0,0,(f+n)*k,-1,0,0,2*f*n*k,0]},
 ortho(w,h,n,f){return[2/w,0,0,0,0,2/h,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]},
 look(e,t,up=[0,1,0]){const z=v3.norm(v3.sub(e,t)),x=v3.norm(v3.cross(up,z)),y=v3.cross(z,x);
  return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-v3.dot(x,e),-v3.dot(y,e),-v3.dot(z,e),1]},
 pt:(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]],
 proj:(m,p)=>{const w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];const q=M.pt(m,p);return[q[0]/w,q[1]/w,q[2]/w,w]}
};
const _cc={};
function rgb(c){if(Array.isArray(c))return c;if(_cc[c])return _cc[c];let h=c.replace('#','');if(h.length===3)h=[...h].map(x=>x+x).join('');
 const n=parseInt(h,16);return _cc[c]=[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]};
// material ids stored per vertex
const MAT={norm:0,snow:1,glow:2,gloss:3,skin:4,cloth:5,hair:6,fur:7};

class Geo{ // builds coloured triangle meshes
 constructor(){this.p=[];this.n=[];this.c=[];this.idx=[];this.m=M.id();this.st=[];this.mat=0}
 at(...a){let fn=a.pop();this.st.push(this.m);this.m=M.mul(this.m,M.trs(...a));fn(this);this.m=this.st.pop();return this}
 v(x,y,z,nx,ny,nz,c){const m=this.m;this.p.push(m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]);
  // normal by cofactor matrix
  const a=m[0],b=m[1],d=m[2],e=m[4],f=m[5],g=m[6],h=m[8],i=m[9],j=m[10];
  let X=(f*j-g*i)*nx+(d*i-b*j)*ny+(b*g-d*f)*nz,Y=(g*h-e*j)*nx+(a*j-d*h)*ny+(d*e-a*g)*nz,Z=(e*i-f*h)*nx+(b*h-a*i)*ny+(a*f-b*e)*nz;
  const l=Math.hypot(X,Y,Z)||1;this.n.push(X/l,Y/l,Z/l);c=rgb(c);this.c.push(c[0],c[1],c[2],this.mat);return this.p.length/3-1}
 tri(a,b,c){this.idx.push(a,b,c)} quad(a,b,c,d){this.idx.push(a,b,c,a,c,d)}
 withMat(k,fn){const o=this.mat;this.mat=k;fn(this);this.mat=o;return this}
 face(pts,col){const n=v3.norm(v3.cross(v3.sub(pts[1],pts[0]),v3.sub(pts[2],pts[0])));const i=pts.map(p=>this.v(...p,...n,col));for(let k=2;k<i.length;k++)this.tri(i[0],i[k-1],i[k]);return this}
 box(w,h,d,col){const x=w/2,y=h/2,z=d/2;this.face([[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]],col).face([[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z]],col)
  .face([[x,-y,z],[x,-y,-z],[x,y,-z],[x,y,z]],col).face([[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z]],col).face([[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z]],col).face([[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z]],col);return this}
 rbox(w,h,d,r,col,seg=2){ // soft rounded box
  r=Math.min(r,w/2,h/2,d/2);const g=[];for(let i=0;i<=seg;i++)g.push(-Math.tan((1-i/seg)*Math.PI/4));const G=[...g.map((x,i)=>i===seg?-1e-6:x),...g.slice().reverse().map((x,i)=>i===0?1e-6:-x)];
  const I=[w/2-r,h/2-r,d/2-r],N=G.length;
  const F=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,0,-1],[0,1,0],[1,0,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[1,0,0],[0,0,1],[0,-1,0]]];
  for(const[U,V,W]of F){const b=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=[0,1,2].map(k=>U[k]*G[i]+V[k]*G[j]+W[k]),n=v3.norm(q);
    const s=[0,1,2].map(k=>U[k]?Math.sign(U[k]*G[i]):V[k]?Math.sign(V[k]*G[j]):W[k]);b.push(this.v(s[0]*I[0]+n[0]*r,s[1]*I[1]+n[1]*r,s[2]*I[2]+n[2]*r,...n,col))}
   for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++)this.quad(b[j*N+i],b[j*N+i+1],b[(j+1)*N+i+1],b[(j+1)*N+i])}return this}
 ball(rx,ry,rz,col,n=14,from=0,to=1){ // ellipsoid, optional vertical slice (0=top)
  if(typeof ry!=='number'){n=rz||14;col=ry;ry=rz=rx}
  const R=Math.max(3,Math.round(n*.7*(to-from))+(to-from<1?1:0)),rows=[];for(let j=0;j<=R;j++){const a=Math.PI*lerp(from,to,j/R),y=Math.cos(a),s=Math.sin(a),row=[];for(let i=0;i<=n;i++){const b=i/n*TAU,x=s*Math.sin(b),z=s*Math.cos(b),nn=v3.norm([x/rx,y/ry,z/rz]);row.push(this.v(x*rx,y*ry,z*rz,...nn,typeof col==='function'?col(x,y,z):col))}rows.push(row)}
  for(let j=0;j<R;j++)for(let i=0;i<n;i++)this.quad(rows[j][i],rows[j+1][i],rows[j+1][i+1],rows[j][i+1]);return this}
 lathe(pr,col,n=12,o={}){ // profile [[r,y],..] bottom->top
  for(let k=0;k<pr.length-1;k++){const[r0,y0]=pr[k],[r1,y1]=pr[k+1],cc=Array.isArray(col)&&Array.isArray(col[0])||Array.isArray(col)&&typeof col[0]==='string'?col[k%col.length]:col;let ny=r0-r1,nr=y1-y0,l=Math.hypot(ny,nr)||1;ny/=l;nr/=l;
   if(o.flat){for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2,N=[Math.sin(m)*nr,ny,Math.cos(m)*nr];
     this.quad(this.v(Math.sin(a)*r0,y0,Math.cos(a)*r0,...N,cc),this.v(Math.sin(b)*r0,y0,Math.cos(b)*r0,...N,cc),this.v(Math.sin(b)*r1,y1,Math.cos(b)*r1,...N,cc),this.v(Math.sin(a)*r1,y1,Math.cos(a)*r1,...N,cc))}}
   else{const A=[],B=[];for(let i=0;i<=n;i++){const a=i/n*TAU,s=Math.sin(a),c=Math.cos(a);A.push(this.v(s*r0,y0,c*r0,s*nr,ny,c*nr,cc));B.push(this.v(s*r1,y1,c*r1,s*nr,ny,c*nr,cc))}for(let i=0;i<n;i++)this.quad(A[i],A[i+1],B[i+1],B[i])}}return this}
 cyl(r0,r1,h,col,n=12,cap=true,o={}){const p=[[r0,0],[r1,h]];if(cap){p.unshift([0,0]);p.push([0,h])}return this.lathe(p,col,n,o)}
 cap(r,h,col,n=10){ // capsule standing on y=0..h
  const p=[],k=4;for(let i=0;i<=k;i++){const a=-Math.PI/2+i/k*Math.PI/2;p.push([Math.cos(a)*r,r+Math.sin(a)*r])}for(let i=0;i<=k;i++){const a=i/k*Math.PI/2;p.push([Math.cos(a)*r,h-r+Math.sin(a)*r])}
  const rows=[];p.forEach(([R,y],j)=>{const cy=j<=k?r:h-r,row=[];for(let i=0;i<=n;i++){const a=i/n*TAU,nn=v3.norm([Math.sin(a)*R,y-cy,Math.cos(a)*R]);row.push(this.v(Math.sin(a)*R,y,Math.cos(a)*R,...nn,col))}rows.push(row)});
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++)this.quad(rows[j][i],rows[j][i+1],rows[j+1][i+1],rows[j+1][i]);return this}
 tube(pts,r,col,n=7){ // round tube along points
  const rows=[];let up=[0.13,0.98,0.11];pts.forEach((p,i)=>{const d=v3.norm(v3.sub(pts[Math.min(i+1,pts.length-1)],pts[Math.max(i-1,0)]));let x=v3.cross(up,d);if(Math.hypot(...x)<.1)x=v3.cross([1,0,.1],d);x=v3.norm(x);const y=v3.cross(d,x),R=typeof r==='function'?r(i/(pts.length-1)):r,row=[];
   for(let k=0;k<=n;k++){const a=k/n*TAU,N=v3.add(v3.mul(x,Math.cos(a)),v3.mul(y,Math.sin(a)));row.push(this.v(...v3.add(p,v3.mul(N,R)),...N,typeof col==='function'?col(i/(pts.length-1)):col))}rows.push(row)});
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++)this.quad(rows[j][i],rows[j][i+1],rows[j+1][i+1],rows[j+1][i]);
  for(const e of[0,pts.length-1]){const d=v3.norm(e?v3.sub(pts[e],pts[e-1]):v3.sub(pts[0],pts[1])),R=typeof r==='function'?r(e?1:0):r,cc=typeof col==='function'?col(e?1:0):col;this.at(...pts[e],g=>g.ball(R,R,R,cc,6))}return this}
 torus(R,r,col,n=24,k=8,a0=0,a1=TAU){const pts=[];for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);pts.push([Math.cos(a)*R,Math.sin(a)*R,0])}return this.tube(pts,r,col,k)}
 prism(poly,d,col,side=col){ // extrude a 2D ccw polygon along z
  const f=poly.map(p=>[p[0],p[1],d/2]),b=poly.map(p=>[p[0],p[1],-d/2]).reverse();this.face(f,col).face(b,col);for(let i=0;i<poly.length;i++){const a=poly[i],c=poly[(i+1)%poly.length];this.face([[a[0],a[1],-d/2],[c[0],c[1],-d/2],[c[0],c[1],d/2],[a[0],a[1],d/2]],side)}return this}
 // smooth closed or open surface from a function of (u,v); u goes round, normals come from the finished shape
 surf(nu,nv,f,col){const P=[];for(let j=0;j<=nv;j++){const r=[];for(let i=0;i<nu;i++)r.push(f(i/nu,j/nv));P.push(r)}const N=[];let sg=0,c=[0,0,0];for(const r of P)for(const p of r)c=v3.add(c,p);c=v3.mul(c,1/(nu*(nv+1)));
  for(let j=0;j<=nv;j++){const r=[];for(let i=0;i<nu;i++){const a=P[j][(i+1)%nu],b=P[j][(i+nu-1)%nu],d=P[Math.min(nv,j+1)][i],e=P[Math.max(0,j-1)][i];let n=v3.cross(v3.sub(a,b),v3.sub(d,e));const l=Math.hypot(...n);if(l<1e-9){const q=P[j===0?1:nv-1],w=P[j===0?Math.min(2,nv):Math.max(0,nv-2)];n=v3.sub(P[j][i],w.reduce((s,x)=>v3.add(s,x),[0,0,0]).map(x=>x/nu));n=v3.norm(n);r.push([n,1]);continue}n=v3.mul(n,1/l);sg+=v3.dot(n,v3.sub(P[j][i],c));r.push([n,0])}N.push(r)}
  const s=sg<0?-1:1,I=[];for(let j=0;j<=nv;j++){const r=[];for(let i=0;i<=nu;i++){const k=i%nu,[n,pole]=N[j][k],q=pole?n:v3.mul(n,s);r.push(this.v(...P[j][k],...q,typeof col==='function'?col(k/nu,j/nv,P[j][k]):col))}I.push(r)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)s>0?this.quad(I[j][i],I[j][i+1],I[j+1][i+1],I[j+1][i]):this.quad(I[j][i],I[j+1][i],I[j+1][i+1],I[j][i+1]);return this}
 star(R,r,d,col,n=5){ // puffy star
  const P=[];for(let i=0;i<n*2;i++){const a=Math.PI/2+i*Math.PI/n,q=i%2?r:R;P.push([Math.cos(a)*q,Math.sin(a)*q,0])}for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];this.face([a,b,[0,0,d]],col);this.face([b,a,[0,0,-d]],col)}return this}
}

class Renderer{
 constructor(cv){this.cv=cv;const gl=this.gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.__keepBuffer});if(!gl)throw new Error('no-webgl2');
  this.q=[];this.scale=1;this.sky={top:'#3f8fe0',mid:'#9bd2fb',low:'#fdeedd',sun:[.45,.42,-.78],sunCol:'#fff3cf'};this.light=v3.norm([.55,.95,.35]);this.fog=[60,230];
  this.SH=1024;this.init()}
 prog(vs,fs){const gl=this.gl,p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,'#version 300 es\nprecision highp float;precision highp int;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)&&!gl.isContextLost())throw new Error(gl.getShaderInfoLog(h)+s);gl.attachShader(p,h)}
  gl.bindAttribLocation(p,0,'aP');gl.bindAttribLocation(p,1,'aN');gl.bindAttribLocation(p,2,'aC');gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}}
 init(){const gl=this.gl;
  const skyF=`uniform vec3 uTop,uMid,uLow,uSunC,uSunD;vec3 sky(vec3 d){float h=d.y;vec3 c=mix(uLow,uMid,smoothstep(-.05,.18,h));c=mix(c,uTop,smoothstep(.12,.75,h));float s=max(dot(d,uSunD),0.);return min(c+uSunC*(pow(s,900.)*2.+pow(s,24.)*.12)+vec3(.09,.06,.0)*pow(s,4.),vec3(1.));}`;
  this.pm=this.prog(`in vec3 aP,aN;in vec4 aC;uniform mat4 uVP,uM,uSM;out vec3 vN,vW,vO;out vec4 vC;out vec4 vS;void main(){vec4 w=uM*vec4(aP,1.);vW=w.xyz;vO=aP;vN=mat3(uM)*aN;vC=aC;vS=uSM*w;gl_Position=uVP*w;}`,
  skyF+`in vec3 vN,vW,vO;in vec4 vC,vS;uniform vec3 uEye,uL;uniform vec2 uFog;uniform float uT,uGlow,uAlpha,uFogK,uHush;uniform vec4 uTint;uniform highp sampler2DShadow uShadow;out vec4 o;
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 n=normalize(vN),v=normalize(uEye-vW);float m=vC.a*255.;vec3 base=pow(mix(vC.rgb,uTint.rgb,uTint.a),vec3(2.2));float dist=length(uEye-vW);
   if(m>.5&&m<1.5){float g=vnoise(vW.xz*.35)*.6+vnoise(vW.xz*1.7)*.4;n=normalize(n+vec3(g-.5,0.,vnoise(vW.zx*.5+9.)-.5)*.22);}
   float ndl=dot(n,uL);float sh=1.;vec3 s=vS.xyz/vS.w*.5+.5;if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){float a=0.,b=max(.0012,.004*(1.-ndl));for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)a+=texture(uShadow,vec3(s.xy+vec2(x,y)*1.3/1024.,s.z-b));vec2 e=smoothstep(.5,.42,abs(s.xy-.5));sh=mix(1.,a/9.,e.x*e.y);}
   float d=smoothstep(-.25,.85,ndl)*mix(.0,1.,sh);
   vec3 hem=mix(vec3(.42,.46,.62),vec3(.60,.74,1.0),n.y*.5+.5);vec3 c=base*(hem*.62+vec3(.98,.88,.72)*d);
   float rim=pow(1.-max(dot(n,v),0.),3.);
   if(m>.5&&m<1.5){c*=mix(vec3(.80,.86,.96),vec3(.93,.91,.88),d);c+=rim*vec3(.04,.06,.10);float gl=hash(floor(vW.xz*22.));c+=step(.9965,gl)*pow(max(0.,sin(uT*2.+gl*4000.)),6.)*sh*smoothstep(38.,6.,dist)*.9;}
   else c+=rim*.16*(base+.25)*(.4+.6*sh);
   if(m>2.5&&m<3.5){vec3 h=normalize(uL+v);c+=pow(max(dot(n,h),0.),70.)*sh*.9+rim*.12;}
   if(m>3.5){float nh=max(dot(n,normalize(uL+v)),0.),fz=pow(1.-max(dot(n,v),0.),2.2);
    if(m<4.5){float dw=smoothstep(-.6,.9,ndl)*mix(.3,1.,sh);c=base*(hem*.68+vec3(1.0,.88,.74)*dw);c+=base*vec3(.20,.045,.03)*(1.-smoothstep(0.,.55,abs(ndl-.05)));c+=pow(nh,16.)*.06*sh+fz*base*.10;}
    else if(m<5.5){c*=.95+.08*vnoise(vO.xy*70.+vO.z*50.);c+=fz*.20*(base+.10)*(.5+.5*sh);}
    else if(m<6.5){float st=vnoise(vec2(atan(vO.x,vO.z+.0001)*22.,vO.y*5.));c*=.84+.28*st;c+=pow(nh,20.)*.30*(base+.22)*sh+fz*.08*(base+.2);}
    else{float fu=vnoise(vO.xy*46.+vO.zx*17.)*.6+vnoise(vO.yz*95.)*.4;c*=.84+.28*fu;c+=fz*.30*(base+.12)*(.5+.5*sh);}}
   if(m>1.5&&m<2.5)c=base*1.25;c+=base*uGlow;
   float f=smoothstep(uFog.x,uFog.y,dist)*uFogK;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,sky(-v*vec3(1.,.6,1.)),f*.94);if(uHush>0.){float gy=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(gy),vec3(.86,.92,1.),.45),uHush);}o=vec4(c,uAlpha);}`);
  this.ps=this.prog(`in vec3 aP;uniform mat4 uVP,uM;void main(){gl_Position=uVP*uM*vec4(aP,1.);}`,`out vec4 o;void main(){o=vec4(1.);}`);
  this.pk=this.prog(`out vec2 q;void main(){q=vec2(gl_VertexID%2*4-1,gl_VertexID/2*4-1);gl_Position=vec4(q,.99999,1.);}`,skyF+`in vec2 q;uniform vec3 uR,uU,uF;out vec4 o;void main(){o=vec4(sky(normalize(uF+uR*q.x+uU*q.y)),1.);}`);
  this.pt=this.prog(`in vec3 aP,aN;in vec4 aC;uniform mat4 uVP,uM;out vec2 t;out vec3 vW;void main(){t=aC.xy;vec4 w=uM*vec4(aP,1.);vW=w.xyz;gl_Position=uVP*w;}`,`in vec2 t;in vec3 vW;uniform sampler2D uTex;uniform float uAlpha,uGlow;out vec4 o;void main(){vec4 c=texture(uTex,t);if(c.a<.02)discard;o=vec4(c.rgb*(1.+uGlow),c.a*uAlpha);}`);
  this.pp=this.prog(`layout(location=0) in vec3 aP;layout(location=1) in vec4 aN;layout(location=2) in vec4 aC;uniform mat4 uVP;uniform vec3 uR,uU;out vec2 q;out vec4 c;flat out float k;void main(){q=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;float s=sin(aN.y),d=cos(aN.y);vec2 r=vec2(q.x*d-q.y*s,q.x*s+q.y*d)*aN.x;c=aC;k=aN.z;gl_Position=uVP*vec4(aP+uR*r.x+uU*r.y,1.);}`,
  `in vec2 q;in vec4 c;flat in float k;out vec4 o;void main(){float a;float r=length(q);if(k<.5)a=smoothstep(1.,.0,r);else if(k<1.5){float w=abs(fract(atan(q.x,q.y)/1.25664+.5)-.5)*1.25664;float R=.45*.58779/(sin(w)+.45*sin(.62832-w));a=smoothstep(R,R-.14,r);}else if(k<2.5)a=step(abs(q.x),.55)*step(abs(q.y),.9);else{a=smoothstep(1.,.86,r)*smoothstep(.66,.8,r);}if(a*c.a<.01)discard;o=vec4(c.rgb,c.a*a);}`);
  // shadow target
  this.st=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.st);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,this.SH,this.SH);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  this.sf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.sf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,this.st,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  this.empty=gl.createVertexArray();
  // particles
  this.MAXP=900;this.pd=new Float32Array(this.MAXP*11);this.pva=gl.createVertexArray();this.pvb=gl.createBuffer();gl.bindVertexArray(this.pva);gl.bindBuffer(gl.ARRAY_BUFFER,this.pvb);gl.bufferData(gl.ARRAY_BUFFER,this.pd.byteLength,gl.DYNAMIC_DRAW);
  for(const[i,n,o]of[[0,3,0],[1,4,12],[2,4,28]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,44,o);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);this.parts=[]}
 mesh(g){const gl=this.gl,n=g.p.length/3,b=new ArrayBuffer(n*28),f=new Float32Array(b),u=new Uint8Array(b);let r=0;
  for(let i=0;i<n;i++){f.set(g.p.slice(i*3,i*3+3),i*7);f.set(g.n.slice(i*3,i*3+3),i*7+3);for(let k=0;k<3;k++)u[i*28+24+k]=Math.round(clamp(g.c[i*4+k],0,1)*255);u[i*28+27]=g.c[i*4+3];r=Math.max(r,Math.hypot(g.p[i*3],g.p[i*3+1],g.p[i*3+2]))}
  const va=gl.createVertexArray();gl.bindVertexArray(va);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,b,gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,28,24);
  const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(g.idx),gl.STATIC_DRAW);gl.bindVertexArray(null);const o={va,vb,ib,n:g.idx.length,r};if(this.track)this.track.push(o);return o}
 free(m){if(!m)return;const gl=this.gl;gl.deleteVertexArray(m.va);gl.deleteBuffer(m.vb);gl.deleteBuffer(m.ib)}
 panel(w,h){const g=new Geo();const q=[[-w/2,-h/2,0,0,1],[w/2,-h/2,0,1,1],[w/2,h/2,0,1,0],[-w/2,h/2,0,0,0]].map(p=>g.v(p[0],p[1],p[2],0,0,1,[p[3],p[4],0]));g.quad(...q);return this.mesh(g)}
 tex(cv){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
 draw(mesh,mat,o){this.q.push({mesh,mat,o:o||{}})}
 puff(p){if(this.parts.length<this.MAXP)this.parts.push(Object.assign({v:[0,0,0],s:.2,g:0,life:1,t:0,c:[1,1,1],a:1,k:0,r:0,w:0,grow:0},p))}
 resize(cap=1.75){const c=this.cv,d=Math.min(window.devicePixelRatio||1,cap)*this.scale,w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}}
 render(cam,dt,time,focus){const gl=this.gl;if(gl.isContextLost()){this.q.length=0;return}const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight,asp=W/H,P=M.persp(cam.fov,asp,.15,600),Vw=M.look(cam.eye,cam.at,cam.up||[0,1,0]),VP=M.mul(P,Vw);this.VP=VP;
  const R=[Vw[0],Vw[4],Vw[8]],U=[Vw[1],Vw[5],Vw[9]],F=[-Vw[2],-Vw[6],-Vw[10]],L=this.light,S=this.shadowSize||46;
  const tx=S/this.SH;let f=focus||cam.at;f=f.map(x=>Math.round(x/tx)*tx);const SV=M.look(v3.add(f,v3.mul(L,70)),f,[0,0,1]),SM=M.mul(M.ortho(S,S,1,150),SV);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);
  // shadow pass
  gl.bindFramebuffer(gl.FRAMEBUFFER,this.sf);gl.viewport(0,0,this.SH,this.SH);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(this.ps.p);gl.uniformMatrix4fv(this.ps.u.uVP,false,SM);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,3);
  for(const d of this.q){if(d.o.noShadow||d.o.tex||d.o.alpha<1)continue;gl.uniformMatrix4fv(this.ps.u.uM,false,d.mat);gl.bindVertexArray(d.mesh.va);gl.drawElements(gl.TRIANGLES,d.mesh.n,gl.UNSIGNED_INT,0)}
  gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const K=this.sky,su=(u)=>{gl.uniform3fv(u.uTop,rgb(K.top));gl.uniform3fv(u.uMid,rgb(K.mid));gl.uniform3fv(u.uLow,rgb(K.low));gl.uniform3fv(u.uSunC,rgb(K.sunCol));gl.uniform3fv(u.uSunD,v3.norm(K.sun))};
  // solid pass
  const u=this.pm.u;gl.useProgram(this.pm.p);su(u);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniformMatrix4fv(u.uSM,false,SM);gl.uniform3fv(u.uEye,cam.eye);gl.uniform3fv(u.uL,L);gl.uniform2fv(u.uFog,this.fog);gl.uniform1f(u.uT,time);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.st);gl.uniform1i(u.uShadow,1);gl.activeTexture(gl.TEXTURE0);
  const one=d=>{gl.uniformMatrix4fv(u.uM,false,d.mat);gl.uniform1f(u.uGlow,d.o.glow||0);gl.uniform1f(u.uFogK,d.o.fog==null?1:d.o.fog);gl.uniform1f(u.uHush,d.o.scene?(this.hush||0):0);gl.uniform1f(u.uAlpha,d.o.alpha==null?1:d.o.alpha);const t=d.o.tint;gl.uniform4f(u.uTint,...(t?[...rgb(t),d.o.tintAmt==null?1:d.o.tintAmt]:[0,0,0,0]));gl.bindVertexArray(d.mesh.va);gl.drawElements(gl.TRIANGLES,d.mesh.n,gl.UNSIGNED_INT,0)};
  for(const d of this.q)if(!d.o.tex&&!(d.o.alpha<1))one(d);
  // sky
  const k=this.pk.u,th=Math.tan(cam.fov/2);gl.useProgram(this.pk.p);su(k);gl.uniform3fv(k.uR,v3.mul(R,th*asp));gl.uniform3fv(k.uU,v3.mul(U,th));gl.uniform3fv(k.uF,F);gl.bindVertexArray(this.empty);gl.depthFunc(gl.LEQUAL);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthFunc(gl.LESS);
  // see-through + textured
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(this.pm.p);gl.depthMask(false);for(const d of this.q)if(!d.o.tex&&d.o.alpha<1)one(d);gl.depthMask(true);
  const t=this.pt.u;gl.useProgram(this.pt.p);gl.uniformMatrix4fv(t.uVP,false,VP);gl.uniform1i(t.uTex,0);gl.disable(gl.CULL_FACE);
  for(const d of this.q)if(d.o.tex){gl.uniformMatrix4fv(t.uM,false,d.mat);gl.uniform1f(t.uAlpha,d.o.alpha==null?1:d.o.alpha);gl.uniform1f(t.uGlow,d.o.glow||0);gl.bindTexture(gl.TEXTURE_2D,d.o.tex);gl.bindVertexArray(d.mesh.va);gl.drawElements(gl.TRIANGLES,d.mesh.n,gl.UNSIGNED_INT,0)}
  // particles
  let n=0;this.parts=this.parts.filter(p=>{p.t+=dt;if(p.t>=p.life)return false;p.v[1]-=p.g*dt;p.p[0]+=p.v[0]*dt;p.p[1]+=p.v[1]*dt;p.p[2]+=p.v[2]*dt;p.r+=p.w*dt;const q=p.t/p.life,a=p.a*Math.min(1,(1-q)*2.2);this.pd.set([p.p[0],p.p[1],p.p[2],p.s*(1+p.grow*q),p.r,p.k,0,p.c[0],p.c[1],p.c[2],a],n*11);n++;return true});
  if(n){gl.depthMask(false);gl.useProgram(this.pp.p);gl.uniformMatrix4fv(this.pp.u.uVP,false,VP);gl.uniform3fv(this.pp.u.uR,R);gl.uniform3fv(this.pp.u.uU,U);gl.bindVertexArray(this.pva);gl.bindBuffer(gl.ARRAY_BUFFER,this.pvb);gl.bufferSubData(gl.ARRAY_BUFFER,0,this.pd.subarray(0,n*11));gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.depthMask(true)}
  gl.bindVertexArray(null);gl.enable(gl.CULL_FACE);this.q.length=0}
}
