// ===== scenes2.js — the two campfire pictures for every hill level: s = what the sentence says, x = something else =====
// Line up with the words: the wrong picture always breaks one word she has to read. Format: see scenes.js
{const DIRT=(g,x,z,r,h)=>g.at(x,0,z,g=>thDirt(g,r,h));
const nap=(dog)=>prop(1,g=>{const c=dog?'#d99a55':'#ff9d47',b='#fff3df',d=dog?'#8a5230':'#d97a2a';thF(g,g=>{g.at(.25,.42,0,g=>g.ball(.95,.44,.55,c,18));g.at(.3,.3,.2,g=>g.ball(.7,.28,.42,b,13));g.tube(smooth([[1.05,.3,.1],[1.1,.16,.5],[.6,.12,.68],[.05,.13,.7]],12),.11,c,8);if(!dog)for(const x of[-.1,.25,.6])g.at(x,.62,0,0,0,(.25-x)*.3,g=>g.ball(.07,.26,.45,d,8));for(const z of[.32,.55])g.at(-.35,.12,z,g=>g.ball(.3,.12,.13,b,9))});g.at(-.72,.55,.25,0,.12,.28,.82,g=>{thHead(g,{c,b,ear:dog?'flop':'point',e:d,eyes:'shut',n:dog?'#3b2620':'#ff7f9d'});if(!dog)thG(g,g=>{for(const s of[-1,1])for(const y of[-.12,-.22])g.tube([[.3*s,y,.58],[.75*s,y*1.4+.06,.5]],.014,'#ffffff',4)})})},t=>M.trs(0,0,0,0,0,0,1,1+Math.sin(t*1.8)*.04,1));
const ramp=(k,top,side)=>prop(2,g=>{const n=12,Y=x=>1+.345*x*k,Z=.82;for(let i=0;i<n;i++){const a=-2.95+i*5.9/n,b=a+5.9/n;g.face([[a,Y(a),Z],[b,Y(b),Z],[b,Y(b),-Z],[a,Y(a),-Z]],top);g.face([[a,0,Z],[b,0,Z],[b,Y(b),Z],[a,Y(a),Z]],side)}const w=k>0?1:-1;g.at(0,0,0,g=>g.tube([[-2.95,Y(-2.95),Z],[2.95,Y(2.95),Z]],.05,lt(top,.4),6))});
const blobs=c=>prop(1,g=>thG(g,g=>{for(const[x,y,z,r]of[[0,0,0,.3],[.28,-.08,.02,.2],[-.27,-.06,.02,.2],[.1,-.3,.04,.13],[-.14,-.26,.04,.11]])g.at(x,y,z,g=>g.ball(r,r*.9,r*.45,c,11));thL(g,g=>g.at(-.08,.1,.14,g=>g.ball(.06,.04,.02,'#ffffff',6)))}));
Object.assign(PROPS,{catnap:nap(0),dognap:nap(1),hillup:ramp(1,'#7fd06a','#5cb450'),hilldown:ramp(-1,'#7fd06a','#5cb450'),snowdown:ramp(-1,'#ffffff','#bcd6f7'),
 vetgus:prop(2.6,thVet),jamdab:blobs('#e0315a'),muddab:blobs('#8a5a3a'),
 hole:prop(.8,g=>{DIRT(g,0,0,1,.2);g.at(0,.17,0,g=>g.ball(.7,.06,.48,'#4a2f20',16));DIRT(g,1.35,-.25,.75,.75)}),
 clods:R=>{const g=new Geo();for(const[x,y,r]of[[0,0,.13],[.3,.22,.1],[-.22,.3,.09],[.12,.48,.08]])g.at(x,y,0,g=>g.ball(r,r,r,'#8f5f3c',7));const A=R.mesh(g);return{h:1,draw(R,m,t,o){const u=(t*1.3)%1;R.draw(A,M.mul(m,M.trs(u*.9,Math.sin(u*Math.PI)*.9,0,0,0,t*2)),o)}}},
 tramp:prop(.7,g=>thG(g,g=>{g.at(0,.62,0,Math.PI/2,0,0,g=>g.torus(1.35,.13,'#3aa7f2',30,8));g.at(0,.6,0,g=>g.cyl(1.24,1.24,.05,'#2b3a67',26));thRing(6,(s,c)=>g.tube([[s*1.35,.6,c*1.35],[s*1.42,.03,c*1.42]],.07,'#cfd9e8',6))})),
 arch:prop(3,g=>{for(const s of[-1,1])g.at(2.3*s,0,0,g=>{g.cyl(.09,.08,2.9,'#ffffff',9);g.at(0,2.98,0,g=>g.ball(.14,.14,.14,'#ffc933',9))});thL(g,g=>g.at(0,2.45,0,g=>thCheq(g,4.6,.72,16,3)))}),
 rope:R=>{const g=new Geo();thG(g,g=>{g.tube(smooth([[-.85,0,0],[-1.05,.9,0],[-.5,1.65,0],[.5,1.65,0],[1.05,.9,0],[.85,0,0]],20),.05,'#ff5fa2',6);for(const s of[-1,1])g.at(.85*s,0,0,g=>g.ball(.09,.17,.09,'#ffc933',8))});const A=R.mesh(g);return{h:2,draw(R,m,t,o){R.draw(A,M.mul(m,M.trs(0,0,0,Math.sin(t*2.5)*.35,0,0)),o)}}},
 whirl:prop(1,g=>thL(g,g=>{for(const[y,r]of[[.25,1.25],[.7,1.1]])for(const a of[.3,2.4,4.5])g.at(0,y,0,Math.PI/2,0,0,g=>g.torus(r,.04,'#ffffff',9,5,a,a+1.3))}),t=>M.trs(0,0,0,0,t*3)),
 fast:prop(1,g=>thL(g,g=>{for(const[y,l]of[[1.25,.9],[.85,1.2],[.45,.8]])g.tube([[-l,y,0],[0,y,0]],.045,'#ffffff',5)}),t=>M.trs(Math.sin(t*9)*.08,0,0)),
 zigzag:prop(.1,g=>thL(g,g=>{const P=[[-2.6,.55],[-1.5,1.0],[-.6,.1],[.4,1.0],[1.3,.1],[2.3,.75]];for(const d of[0,.13])g.tube(P.map(([x,z])=>[x,.03,z+d]),.035,'#6f9fe0',5)})),
 ramp1:prop(1,g=>{g.prism([[-1.5,0],[.9,0],[.9,1.0],[.2,.62],[-.6,.2]],1.5,'#cfe2fa','#ffffff');g.at(.9,.5,0,g=>g.box(.05,.9,1.4,'#8fb8ee'))}),
 bbub:prop(1,g=>thL(g,g=>{g.ball(.55,.42,.08,'#ffffff',18);g.at(-.4,-.45,0,g=>g.ball(.12,.1,.05,'#ffffff',9))})),
 ball:prop(1,g=>thG(g,g=>g.at(0,.5,0,g=>g.ball(.5,.5,.5,(x,y,z)=>rgb(Math.floor((Math.atan2(x,z)+Math.PI)/(TAU/6)+.001)%2?'#ff5a4f':'#ffffff'),20)))),
 pinkhat:prop(1.7,g=>thC(g,g=>{g.lathe([[0,0],[1.35,.02],[1.4,.1],[.8,.2],[.78,.95],[.6,1.15],[0,1.2]],'#ff6fb5',28);g.lathe([[.82,.22],[.81,.46]],'#ffffff',28)})),
 pinksock:prop(2.6,g=>thC(g,g=>{g.cyl(.45,.45,1.4,'#ff6fb5',20);g.at(0,1.4,0,g=>g.lathe([[.45,-.1],[.54,-.05],[.54,.28],[.4,.28],[.4,.1],[0,.08]],'#ffffff',20));g.tube(smooth([[0,.05,0],[.06,-.15,0],[.35,-.32,0],[.85,-.34,0]],10),.45,'#ff6fb5',16)}))});
// pair(level, stage, both, right, wrong): each part is {items,cast,fx,fxAt,bg}
const J=(a,b,c)=>[].concat(a||[],b||[],c||[]),mk=(bg,...P)=>{const o={bg};for(const p of P)for(const k in p)if(k==='items'||k==='cast')o[k]=J(o[k],p[k]);else o[k]=p[k];return o};
const pair=(id,bg,A,s,x)=>{SCN['s'+id]=mk(bg,A,s);SCN['x'+id]=mk(bg,A,x)};
const HAT=(x,y,z,s=.3,rz=0)=>['hat',x,y,z,s,0,rz];
// the rug model leans towards the reader; here it lies flat
const RUG=(z,s)=>['rug',0,-.25*s,z+.12*s,s,0,0,{rx:-.42}];
// ---- hill 1
pair('1-2','meadow',{cast:[['sam',-.95,.02,1.6,1.05,.55,{pose:'sit',head:[.12,.25,0]}]]},{items:[['map',1.0,0,1.5,.72,-.25]]},{items:[['fan',1.0,0,1.5,.72,-.35]]});
pair('1-3','room',{},{items:[['stool',0,0,1.5,.95]],cast:[['hero',0,.72,1.55,1.05,0,{pose:'seat',joy:1}]],fx:'notes',fxAt:[0,1.9,1.6]},{items:[['.cot',0,0,1.5,1.15]],cast:[['hero',.72,.86,1.6,.95,1.57,'sleep']],fx:'zzz',fxAt:[-1.0,1.7,1.7]});
// ---- hill 2
pair('2-1','room',{},{items:[['map',0,1.18,1.42,.52,0,.1],['tin',0,0,1.6,1.0]]},{items:[['tin',-1.0,0,1.5,.95],['map',1.1,0,1.7,.6,-.2]]});
pair('2-2','top',{items:[['prize',1.25,0,1.5,.62,0,0,{idle:'hop'}]],fx:'stars'},{cast:[['dad',-.55,0,1.5,.82,.12,'cheer']]},{cast:[['sam',-.55,0,1.6,1.1,.12,'cheer']]});
pair('2-3','meadow',{items:[['hill',0,0,1.35,.98]]},{cast:[['hero',0,1.82,1.4,.8,0,'happy']]},{cast:[['hero',-1.75,0,2.35,.8,.3,'cheer']]});
pair('2-4','meadow',{items:[['hole',.55,0,1.75,.95],['clods',.75,.55,1.95,1]]},{items:[['dog',-.75,0,1.7,.72,.35,-.16,{idle:'shake'}]]},{items:[['pig',-.75,0,1.7,.72,.35,-.16,{idle:'shake'}]]});
pair('2-5','road',{items:[['dog',1.15,.05,1.65,.72,.3,0,{idle:'hop'}],['fast',-1.75,.1,1.6,.75]],fx:'puff',fxAt:[-2.0,.8,1.6]},{items:[['pig',-.75,.05,1.65,.72,.3,0,{idle:'hop'}]]},{items:[['cat',-.75,.05,1.65,.68,.5,0,{idle:'hop'}]]});
pair('2-6','meadow',{items:[['hillup',0,0,1.35],['redflag',2.3,1.75,1.4,.55]],cast:[['hero',-1.9,.0,2.45,.72,.7,'point']]},{cast:[['sam',.95,1.32,1.55,.85,.95,'climb']]},{items:[['pig',.95,1.3,1.5,.55,.35,.3]]});
// ---- hill 3
pair('3-1','meadow',{items:[['.sun',1.9,3.0,.7,.75]]},{items:[HAT(-.2,1.56,1.58,.42)],cast:[['sam',-.2,0,1.6,1.1,0,{pose:'shrug',joy:1}]]},{items:[['pot',-.2,0,1.9,.72]],cast:[['sam',-.2,.45,1.55,1.05,0,'cheer']]});
pair('3-2','room',{items:[['cot',0,0,1.5,.98]],fx:'zzz',fxAt:[-.9,1.75,1.8]},{items:[['catnap',.05,.86,1.55,.82]]},{items:[['dognap',.05,.86,1.55,.82]]});
pair('3-3','meadow',{},{items:[['kid',0,.1,1.6,.9,0,0,{idle:'hop'}]]},{items:[['pig',0,.1,1.6,.85,0,0,{idle:'hop'}]]});
pair('3-4','snow',{items:[['hut',0,0,1.3,.78]]},{items:[['cat',0,1.98,1.35,.43]]},{items:[['dog',0,2.02,1.35,.5]]});
pair('3-5','snow',{cast:[['hero',-.95,0,1.75,.92,1.0,'run'],['sis',-2.05,0,1.7,.92,1.0,'run']]},{items:[['hut',1.45,0,1.25,.72,-.2]]},{items:[['bus',1.35,0,1.3,.85,-.2]]});
pair('3-6','meadow',{items:[['.sun',-1.9,3.0,.7,.75],['fast',-1.05,.1,1.6,.7]],fx:'puff',fxAt:[-1.1,.8,1.7]},{items:[['dog',.45,.05,1.65,.85,.35,0,{idle:'hop'}]]},{items:[['cat',.45,.05,1.65,.8,.6,0,{idle:'hop'}]]});
// ---- hill 4
pair('4-1','mud',{cast:[['hero',.75,0,1.65,.95,.95,'run'],['sis',-1.0,0,1.65,.95,.95,'run']]},{items:[['mud',-.15,0,2.35,.42],['mud',2.1,0,1.7,.4],['muddab',.95,.85,2.0,.3],['muddab',-.8,.7,2.0,.28]]},{bg:'snow',items:[['.pine',2.3,0,1.2,.6]],fx:'snow'});
pair('4-2','meadow',{items:[['pig',0,0,1.5,.98,.25],HAT(.42,1.98,1.68,.46)]},{items:[['muddab',.28,2.5,2.2,.62],['muddab',.66,2.3,2.2,.42],['muddab',.42,2.88,2.0,.4]]},{items:[['bug',.42,2.55,1.72,.36]]});
pair('4-3','top',{items:[['prize',1.45,0,1.6,.62]],fx:'stars'},{items:[['dog',-.45,0,1.6,.88,.15,0,{idle:'hop'}]]},{items:[['hen',-.45,0,1.6,.8,.15,0,{idle:'hop'}]]});
pair('4-4','mud',{},{items:[['mud',0,0,1.25,.8],['hen',0,.05,1.75,.8],['muddab',-.3,.75,2.32,.5],['muddab',.28,.5,2.3,.4],['mud',1.75,0,2.2,.3],['mud',-1.75,0,2.2,.3]],fx:'rain'},{bg:'room',items:[RUG(1.6,.9),['hen',0,.06,1.6,.8]]});
pair('4-5','meadow',{cast:[['hero',-.8,0,1.55,1.05,.95,{pose:'reach',joy:1}]],fx:'hearts',fxAt:[.6,1.6,1.7]},{items:[['hen',.85,0,1.65,.62,-.3]]},{items:[['dog',.95,0,1.65,.6,-.2]]});
pair('4-6','room',{items:[['bed',.3,0,1.5,.98]],cast:[['hero',-2.25,0,1.9,.8,.75,'shrug']]},{items:[['pig',.35,.72,1.5,.82,.1]]},{items:[['hen',.35,.8,1.5,.68,.1]]});
// ---- hill 5
pair('5-1','road',{cast:[['sis',-1.55,0,1.75,1.1,1.0,'run']]},{items:[['jet',.95,-.35,1.55,.78]]},{items:[['bus',1.05,0,1.55,.92,-.15]]});
pair('5-2','road',{items:[['van',-1.0,0,1.15,.88,.1],['vetgus',.55,0,2.0,.66,.1]]},{items:[['dog',1.95,0,1.95,.6,-.35]]},{items:[['pig',1.95,0,1.95,.58,-.35]]});
pair('5-3','meadow',{},{items:[['jam',1.15,0,1.9,.5],['bun',.42,.85,2.15,.27]],cast:[['sam',-.1,0,1.6,1.2,.1,'eat']],fx:'hearts',fxAt:[0,2.1,1.6]},{items:[['jam',1.95,0,2.0,.42],['yak',-.2,0,1.5,.95,.25,0,{idle:'sway'}]],fx:'hearts',fxAt:[.6,2.1,1.6]});
pair('5-4','room',{items:[['fox',-1.25,0,1.6,.75,.25]]},{items:[HAT(.55,.92,1.35,.34,.25),HAT(1.25,.95,1.4,.36,-.15),HAT(.92,1.3,1.4,.34,0),['openbox',.9,0,1.55,1.05]]},{items:[['cup',.5,.95,1.4,.42,0,.2],['cup',1.3,.95,1.4,.42,0,-.2],['cup',.92,1.35,1.4,.42],['openbox',.9,0,1.55,1.05]]});
pair('5-5','snow',{},{items:[['zigzag',0,0,1.35],['prize',2.2,0,1.25,.42]],cast:[['hero',.55,0,1.95,.95,.7,'ski'],['sis',-1.05,0,1.85,.95,.7,'ski']],fx:'stars'},{items:[['hole',.05,0,1.9,.75],['clods',.3,.4,2.0,.9]],cast:[['hero',-1.15,0,1.75,.95,.8,'dig'],['sis',1.95,0,1.85,.95,-.8,'dig']]});
pair('5-6','meadow',{},{bg:'mud',cast:[['hero',-.65,0,1.7,1.05,.45,{pose:'walk',joy:1}],['sis',.85,0,1.7,1.05,.45,{pose:'walk',joy:1}]],fx:'rain'},{items:[['.sun',1.9,3.0,.7,.75],RUG(1.6,1.1)],cast:[['hero',-.65,.06,1.6,1.05,.1,'doze'],['sis',.75,.06,1.6,1.05,-.1,'doze']],fx:'zzz',fxAt:[-.2,1.7,1.6]});
// ---- hill 6
pair('6-1','snow',{items:[['duck',.65,0,1.7,.92]],cast:[['hero',-1.6,0,1.55,.95,.6,'shrug']]},{items:[['sock',1.82,.55,1.95,.42,0,.2]]},{items:[HAT(1.9,.98,1.95,.36,-.25)]});
pair('6-2','meadow',{items:[['fast',-.35,.1,1.6,.75]],cast:[['hero',-1.95,0,1.95,.9,.8,'point']],fx:'puff',fxAt:[-.1,.8,1.6]},{items:[['duck',1.15,.05,1.6,.85,.15,0,{idle:'hop'}]]},{items:[['dog',1.15,.05,1.6,.75,.35,0,{idle:'hop'}]]});
pair('6-3','meadow',{},{items:[['hill',0,0,1.3,.98]],cast:[['hero',-.36,1.74,1.4,.72,.05,'happy'],['sis',.4,1.74,1.4,.72,-.05,'happy']]},{bg:'room',items:[['bed',0,0,1.5,1.05]],cast:[['hero',-.25,.95,1.5,.85,.05,'sitjoy'],['sis',.75,.95,1.5,.85,-.05,'sitjoy']]});
pair('6-4','room',{cast:[['hero',-1.75,0,1.6,.95,.7,'point'],['sis',1.9,0,1.5,.95,-.6,'shrug']]},{items:[['mess',.05,.03,1.6,.72]]},{items:[['mud',.05,.03,1.6,.68]]});
pair('6-5','snow',{},{items:[['hillup',0,0,1.4]],cast:[['hero',.75,1.26,1.6,.85,.95,'climb'],['sis',-.85,.72,1.6,.85,.95,'climb']],fx:'puff',fxAt:[-1.1,6,1.7],bg:'meadow'},{bg:'meadow',items:[['hilldown',0,0,1.4],['.sledge',.2,.95,1.6,.85,0,-.332]],cast:[['hero',.48,1.16,1.6,.72,1.1,'sledge'],['sis',-.22,1.4,1.6,.72,1.1,'sledge']]});
pair('6-6','room',{items:[['pack',-.55,0,1.45,.68]],cast:[['hero',-2.0,0,1.8,.92,.6,'shrug']]},{items:[['sock',.75,0,1.35,.42,0,.1],['sock',1.45,0,1.6,.42,.3,-.15],['sock',2.15,0,1.4,.42,0,.05],['sock',1.0,0,2.2,.4,.2,.1],['sock',1.85,0,2.25,.4,.1,-.1]]},{items:[HAT(.85,0,1.35,.42),HAT(1.75,0,1.35,.42),HAT(1.3,.55,1.35,.42),HAT(1.0,0,2.2,.4),HAT(1.95,0,2.25,.4)]});
// ---- hill 7
pair('7-1','village',{items:[['shop',.85,0,1.1,.82]],cast:[['hero',-1.75,0,1.9,.9,.3,{pose:'carry',joy:1}],['sis',-.55,0,2.15,.9,-.1,'happy']]},{items:[['fish',-1.5,.28,2.4,.4]]},{items:[['jam',-1.5,.5,2.4,.28]]});
pair('7-2','lake',{cast:[['hero',-1.35,0,1.95,1.05,.55,'point']],fx:'stars'},{items:[['shell',.95,0,1.95,.62]]},{items:[['fish',.95,0,1.95,.72]]});
pair('7-3','room',{},{cast:[['sam',0,-.6,1.6,1.95,0,'happy']],items:[['jamdab',0,1.6,2.3,.48]]},{cast:[['sam',0,-.6,1.6,1.95,0,'happy']],items:[['jamdab',0,2.6,2.12,.55]]});
pair('7-4','meadow',{},{cast:[['hero',-.6,0,1.6,1.15,.3,'dance'],['sis',.7,0,1.6,1.15,-.3,'dance']],fx:'stars'},{cast:[['hero',0,0,1.6,1.15,.2,'sad']],bg:'mud'});
pair('7-5','meadow',{},{items:[['slide',.9,0,1.25,.85]],cast:[['hero',-1.75,0,1.8,.95,.3,'cheer'],['sis',-.75,0,2.1,.95,.1,'cheer']],fx:'stars'},{bg:'mud',cast:[['hero',-.65,0,1.7,1.05,.2,'sad'],['sis',.7,0,1.7,1.05,-.2,'sad']],fx:'rain'});
pair('7-6','night',{},{cast:[['gus',-1.35,0,1.6,.95,.25,'sing'],['pip',.1,0,1.8,1.1,0,'sing'],['meg',1.4,0,1.6,1.05,-.25,'sing']],fx:'notes',fxAt:[0,2.1,1.7]},{cast:[['gus',-1.35,0,1.6,.95,.25,'doze'],['pip',.1,0,1.8,1.1,0,'doze'],['meg',1.4,0,1.6,1.05,-.25,'doze']],fx:'zzz',fxAt:[-.2,1.6,1.7]});
pair('7-7','room',{cast:[['hero',-1.0,0,1.6,1.1,.45,{pose:'carry',joy:1}],['meg',1.45,0,1.6,1.05,-.5,'wave']],fx:'hearts',fxAt:[.1,2.0,1.4]},{items:[['pinkhat',-.5,.78,2.3,.4]]},{items:[['pinksock',-.62,1.1,2.25,.36]]});
// ---- hill 8
pair('8-1','meadow',{},{items:[['tramp',.7,0,1.45,.95]],cast:[['sis',.7,.95,1.45,.95,0,'cheer'],['hero',-1.45,0,1.75,1.0,.85,{pose:'reach',joy:1}]]},{bg:'snow',items:[['sled',.75,0,1.6,.8,.15]],cast:[['sis',.65,.62,1.6,.9,.9,'sledge'],['hero',-1.45,0,1.75,1.0,1.1,'push']]});
pair('8-2','snow',{fx:'stars'},{items:[['ramp1',-1.35,0,1.45,.9],['fast',-.25,1.6,1.5,.6]],cast:[['hero',.75,1.75,1.55,.95,.7,{pose:'ski',joy:1}],['sis',2.1,0,2.1,.85,-.6,'clap']]},{items:[['cake',.35,0,1.5,.88]],cast:[['hero',-1.65,0,1.8,.95,.5,'cheer'],['sis',2.1,0,2.1,.85,-.6,'clap']]});
pair('8-3','snow',{cast:[['hero',-.55,0,1.75,1.1,.2,{pose:'skistand'}]]},{items:[['flag',1.55,0,1.4,.85]]},{items:[['flag',1.55,0,1.4,.85,0,0,{tint:'#1f6df0',amt:.92}]]});
pair('8-4','lake',{items:[['splash',.85,0,1.25,1.25]],cast:[['hero',-1.75,0,2.1,1.0,.75,'look']]},{items:[['frog',.85,-.42,1.2,.85]]},{items:[['duck',.85,-.3,1.2,.8]]});
pair('8-5','meadow',{items:[['frog',0,.2,1.6,.6,0,0,{idle:'hop'}]]},{items:[['rope',0,.45,1.65,1.05],['whirl',0,.05,1.6,.9]]},{bg:'room',items:[['drum',0,0,2.2,.42]]});
pair('8-6','road',{cast:[['hero',-1.75,0,1.7,1.0,.4,'happy']],items:[['pack',2.15,0,1.4,.55]]},{items:[['snack',.35,0,1.9,.82]]},{items:[['snack',-.55,0,2.0,.4],['snack',.55,0,2.45,.4],['snack',.5,0,1.35,.4],['snack',1.65,0,2.15,.4]]});
pair('8-7','top',{items:[['hill',.25,0,1.3,.98,0,0,{tint:'#ffffff',amt:.6}]]},{cast:[['hero',.25,1.82,1.35,.82,0,'happy']]},{cast:[['hero',-1.9,0,2.3,.82,.2,'sad']]});
// ---- hill 9
pair('9-1','lake',{},{items:[['cake',0,0,1.95,.72]],cast:[['hero',-1.6,0,1.9,.95,.6,'reach'],['sis',1.6,0,1.9,.95,-.6,'reach']]},{items:[['bike',-1.1,0,1.85,.68],['bike',1.2,0,1.85,.62]],cast:[['hero',-1.35,.72,1.85,.72,1.2,'ride'],['sis',.97,.68,1.85,.72,1.2,'ride']]});
pair('9-2','meadow',{},{items:[['hillup',0,0,1.35],['bike',.15,1.02,1.5,.78,.1,.332]],cast:[['hero',-.38,1.86,1.5,.82,1.25,{pose:'ride',joy:1}]]},{items:[['hilldown',0,0,1.35],['sled',.1,.93,1.55,.7,.2,-.332]],cast:[['hero',-.05,1.42,1.55,.9,1.0,'sledge']]});
pair('9-3','meadow',{items:[['ball',0,0,2.1,.75,0,0,{idle:'hop'}]],cast:[['hero',-1.35,0,1.7,1.1,.6,'happy']]},{cast:[['sis',1.35,0,1.7,1.1,-.6,'happy']]},{items:[['dog',1.4,0,1.6,.75,-.3,0,{idle:'hop'}]]});
pair('9-4','sunset',{items:[['bike',-1.25,0,1.85,.72,.1]],cast:[['hero',-1.67,.78,1.85,.78,1.25,{pose:'ride',joy:1}]]},{items:[['home',1.35,0,1.25,.72,-.15]]},{items:[['shop',1.35,0,1.2,.72,-.15]]});
pair('9-5','snow',{},{items:[['arch',0,0,1.0,.98]],cast:[['hero',-.75,0,1.8,1.0,.3,'ski'],['sis',.85,0,1.8,1.0,.3,'ski']],fx:'stars'},{bg:'room',items:[['bed',0,0,1.5,1.05]],cast:[['hero',-.25,.95,1.5,.85,.05,'doze'],['sis',.75,.95,1.5,.85,-.05,'doze']],fx:'zzz',fxAt:[-.3,2.0,1.6]});
pair('9-6','meadow',{cast:[['sam',-1.35,0,1.9,1.1,.25,'wave']]},{items:[['gate',.85,0,1.35,.82]]},{items:[['van',.95,0,1.35,.9,-.1]]});
pair('9-7','room',{},{items:[['cat',-.7,0,1.6,.82,.15,0,{idle:'sway'}]],fx:'notes',fxAt:[1.15,1.3,1.9]},{items:[['catnap',.1,.06,1.7,1.15],RUG(1.6,1.1)],fx:'zzz',fxAt:[-.9,1.4,1.8]});
// ---- hill 10
pair('10-1','snow',{fx:'snow'},{items:[['snowdown',0,0,1.35]],cast:[['hero',.75,.76,1.6,.95,.8,'ski'],['sis',-.95,1.35,1.6,.95,.8,'ski']]},{items:[['snowman',0,0,1.55,.95]],cast:[['hero',-1.55,0,1.8,1.0,.5,'reach'],['sis',1.55,0,1.8,1.0,-.5,'reach']]});
pair('10-2','snow',{},{items:[['snowdown',0,0,1.35],['.sledge',.1,.98,1.55,1.0,0,-.332]],cast:[['hero',.45,1.18,1.55,.85,.75,{pose:'sledge',arms:[-.9,.2,-2.65,-.5],joy:1}],['sis',-.45,1.48,1.55,.85,.75,{pose:'sledge',arms:[-.9,.2,-2.65,-.5],joy:1}]]},{items:[['snowdown',0,0,1.35],['.sledge',1.7,.42,1.55,.6,0,-.332]],cast:[['hero',-.75,1.27,1.6,.9,-.9,'climb'],['sis',.55,.83,1.6,.9,-.9,'climb']]});
pair('10-3','meadow',{cast:[['hero',-1.75,0,1.8,1.0,.3,'think'],['sis',1.8,0,1.8,1.0,-.3,'look']]},{items:[['picnic',0,0,1.75,.7]]},{items:[['drum',0,0,1.75,.72]]});
pair('10-4','sunset',{},{items:[['.bench',-1.2,0,1.75,.95,.35]],cast:[['hero',-1.2,.6,1.8,.95,.75,{pose:'seat',head:[-.12,.45,0]}]],fx:'hearts',fxAt:[-1.1,2.0,1.8]},{bg:'mud',items:[['.bench',-1.2,0,1.75,.95,.35]],cast:[['hero',-1.2,.6,1.8,.95,.75,{pose:'seat',head:[-.12,.45,0]}]],fx:'rain'});
pair('10-5','snow',{},{bg:'top',items:[['arch',0,0,1.0,.98]],cast:[['hero',-1.35,0,1.8,.9,.3,'ski'],['sis',0,0,1.9,.9,.3,'ski'],['gus',1.35,0,1.8,.85,.3,'ski']]},{bg:'meadow',items:[['picnic',0,0,1.9,.6]],cast:[['hero',-1.75,.02,1.7,.95,.5,'sitjoy'],['sis',1.75,.02,1.7,.95,-.5,'sitjoy'],['gus',.1,.02,1.05,.9,0,'sitjoy']]});
pair('10-6','room',{},{items:[['shelf',1.55,0,1.15,.72,-.15]],cast:[['hero',-.55,0,1.75,1.25,.1,{pose:'read',joy:1}]]},{items:[['shelf',1.55,0,1.15,.72,-.15],['drum',-.45,0,2.3,.42]],cast:[['hero',-.55,0,1.65,1.25,.1,'clap']]});
}
