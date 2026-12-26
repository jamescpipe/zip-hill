// ===== curriculum.js — ten hills of reading, as data. Each row: id, name, game, new heart words, new words, sentence, new sounds =====
// game: R ski race, B bikes, S sledge, V village, D dice board, G groomer, H hot choc hut
const HILLN=[["First Snow","ski","Nursery slope, golden morning"],["Pine Loop","bike","Sunny woods with a soft dirt track"],["Frost Top","ski","High white peak with little huts"],["Puddle Farm","bike","Warm farm lanes and splashy puddles"],["Lantern Run","ski","Pink dawn, trail lined with lanterns"],["Hill Village","bike","Cobbled village street with shops waking up"],["Singing Lake","both","Lakeside bike path, then the first snow on the shore"],["Jump Park","ski","Snow park with low, floaty jumps"],["Long Way Home","bike","Rolling evening-gold hills and a lake road"],["Story Summit","both","The top of the hill, the lodge library"]];
const CUR=[
 ["1-2","Map Stop","V","a","map nap at","Sam sat at a map.","p"],
 ["1-3","Tip Tap","G","I","sit tip tap","I tip, I tap, I sit.","i"],
 ["2-1","The Tin","B","the is","pin in tin","The map is in the tin.",""],
 ["2-2","Dad Did It","S","","dad did it","Dad did it!","d"],
 ["2-3","On Top","V","","on top pot","I am on the top!","o"],
 ["2-4","Dig, Dog","D","","dog dig pig","Dig, dog, dig!","g"],
 ["2-5","Dog and Pig","G","go","and got","The dog and the pig go!",""],
 ["2-6","To the Top","B","to no","not pop","Go to the top, Sam!",""],
 ["3-1","Hot Hat","R","he","hat hot hop","Sam is in a hat. He is hot!","h"],
 ["3-2","Cat Nap","H","","cat cot can","The cat can nap on a cot.","c"],
 ["3-3","Hop, Kid","S","","kid kit","Can the kid hop? He can!","k"],
 ["3-4","Up the Hut","V","","up cup hut","The cat is up on the hut.","u"],
 ["3-5","Run, Run","D","we","ran run rug","We ran up to the hut.","r"],
 ["3-6","Sun Fun","R","my","fun sun mud","My dog can run in the sun.",""],
 ["4-1","Mud Lap","B","","log lap lot","We ran a lap in the mud.","l"],
 ["4-2","Pig in a Hat","H","me","has his hug","The pig has mud on his hat.",""],
 ["4-3","Wag and Win","G","","win wig wag","My dog can win! Wag, wag, wag!","w"],
 ["4-4","Wet Hen","V","was","wet hen red","The wet hen was in the mud.","e"],
 ["4-5","Pet the Hen","D","she her","pet get ten","She can pet her hen.",""],
 ["4-6","Big Bed","B","","big bed bus","The big pig is in my bed!","b"],
 ["5-1","Jog to the Jet","R","you","jet jog jam","You can jog to the red jet.","j"],
 ["5-2","The Vet Van","S","for","van vet","The vet has a van for the dog.","v"],
 ["5-3","Yum, Yak","H","said","yes yum yak","\"Yum, yum!\" said Sam.","y"],
 ["5-4","Fox in a Box","V","of","fox box six","The fox has a box of hats.","x"],
 ["5-5","Zig and Zag","D","","zip zig zag","We zig, we zag, we win!","z"],
 ["5-6","We Did Not Quit","R","be","quit but let","We got wet, but we did not quit.","qu"],
 ["6-1","Duck Sock","B","","back sock duck","The duck has my sock!","ck"],
 ["6-2","Quick Duck","S","look","quick rock","Look! The duck is quick.",""],
 ["6-3","Zip Hill","V","are","hill bell will","We are on Zip Hill!","ll"],
 ["6-4","Jam Mess","H","","mess kiss","Look at the mess! It is jam.","ss"],
 ["6-5","Puff, Puff","D","have","off puff buzz","Puff, puff! We have to go up.","ff zz"],
 ["6-6","Pack the Socks","B","do all","tell pack","Do we have to pack all the socks?",""],
 ["7-1","Fish Shop","H","they","ship shop fish","They got fish at the shop.","sh"],
 ["7-2","My Shell","B","come","wish shell shed","Come and look at my shell!",""],
 ["7-3","Jam Chin","V","some","chin chip much","Sam has some jam on his chin!","ch"],
 ["7-4","This and That","S","","this that with","This is fun with you!","th"],
 ["7-5","What Fun","D","what","when which them","What fun! When can we go back?","wh"],
 ["7-6","Long Song","R","","sing song long","They sing a long song.","ng"],
 ["7-7","Pink Hat","H","","think pink thank","Thank you for the pink hat!","nk"],
 ["8-1","Help Me Jump","R","","jump hand help","I can help you jump!",""],
 ["8-2","Best Jump","S","","went best lamp","That was the best jump of all!",""],
 ["8-3","Red Flag","V","","stop flag sled","Stop at the red flag!",""],
 ["8-4","Frog Swim","H","see","frog swim drum","I can see a frog swim.",""],
 ["8-5","Skip and Spin","D","put little","skip spin clap","The little frog can skip and spin.",""],
 ["8-6","Snack Trip","B","one","snack trip truck","One snack for the trip!",""],
 ["8-7","Top Spot","R","so your","stand crunch grin","Stand at the top and grin!",""],
 ["9-1","Lake Cake","H","","make cake lake","We can make a cake at the lake.","a-e"],
 ["9-2","My Bike","B","","bike ride time","I ride my bike up the hill.","i-e"],
 ["9-3","Time to Play","S","play","like smile shine","I like to play with {sis}.",""],
 ["9-4","Ride Home","V","","home nose hope","It is time to ride home.","o-e"],
 ["9-5","Nice Race","B","","race nice ice","We had a nice time in the race.",""],
 ["9-6","Wave at the Gate","D","there","game gate wave","Sam is there! Wave at the gate.",""],
 ["9-7","Cute Tune","B","","cute tune","The cat hums a cute tune.","u-e"],
 ["10-1","Snow Slope","R","ski snow","slope slide flake","We ski on the slope in the snow.",""],
 ["10-2","Down We Go","S","down out","brave plane stone","We slide down the hill and wave.",""],
 ["10-3","Picnic","H","where","picnic lunch","Where can we have a picnic lunch?",""],
 ["10-4","Sunset","D","love","sunset hilltop","I love to sit and look at the sunset.",""],
 ["10-5","Race Day","R","good day","finish prize","It was a good day for a race.",""],
 ["10-6","I Can Read","V","read book","shelf bench","I can read this book!",""]];
// short books: id, read after level, title, pages
const BOOKS=[
 ["r-1","2-6","A Nap on Top",["Dad and Sam got a map.","Dig, dog, dig! It is a tin.","Go, go, go to the top!","Sam and the dog nap on top."]],
 ["r-2","3-6","My Cat Can Hop",["My cat can hop on the rug.","My cat can hop on a cup!","Hop, hop, hop! He got up on the hut.","My cat had fun in the sun."]],
 ["r-3","4-6","The Big Red Bus",["The big red bus has ten pets.","A hen got on. A pig got on.","The bus got wet in the mud.","Sam and the pets had a big hug."]],
 ["r-4","5-6","Six in a Van",["The fox has a van for six.","\"Can I get in?\" said the yak.","\"Yes! You can sit on the box.\"","Zig, zag! We had jam and a lot of fun."]],
 ["r-5","6-6","The Duck on the Hill",["Look! The duck has a red sock.","Quick, duck! Run up Zip Hill.","Puff, puff! The duck got to the bell.","All the pets ran up to hug the duck."]],
 ["r-6","7-7","The Fish That Can Sing",["This is a pink fish with a bell.","\"Come and sing with me,\" said the fish.","\"Ding, dong!\" They sang a long song.","\"Thank you!\" said the duck. \"That was such fun!\""]],
 ["r-7","8-7","The Best Flag",["Gus has a big sled with a red flag.","Meg has a little sled with no flag.","\"Can I help you?\" said {sis}.","They put a pink sock on a stick.","Jump on! The sled went zip, zip, zip!","\"This is the best flag of all!\" said Meg."]],
 ["r-8","9-7","The Long Ride Home",["It is time to ride home with Dad.","{sis} sits at the back of my bike.","We wave to the man at the gate.","We stop at the lake for a snack.","A little frog jumps on my bike!","\"Can you take me home?\" said the frog.","We ride up the hill and sing a tune.","We are home! Let us all make a cake."]],
 ["r-9","10-2","The Snow Dog",["Look at all the snow!","We make a big snow dog.","I put a black stone on his nose.","{sis} gets a red hat for him.","\"He is so cute!\" I said.","Snow is on my chin. Snow is on your chin!","The sun is out. The snow dog has a big smile.","\"Come and play with us, snow dog!\""]],
 ["r-10","10-4","The Picnic on the Hill",["We pack a big picnic for lunch.","There is jam and there are chips.","\"Where is the cake?\" said Dad.","It is not in the box.","It is not in the van.","\"Look at the duck!\" said {sis}.","He has cake on his bill!","We all grin. He is such a cute duck.","We have jam and chips with him.","We all sit and look at the sunset. I love this."]],
 ["r-11","10-6","The Zip Hill Race",["It is a good day for a race.","{hero} and {sis} stand at the top.","Sam is there. So are Pip, Gus and Meg.","\"Get set, go!\" said Dad.","We zip down the slope in the snow.","Sam jumps. Gus slides. Meg spins!","Stop! Pip has lost a ski.","\"We can help you,\" said {sis}.","Click! The ski is back on.","We all race down to the red flag.","What a good race! We clap and smile.","I can read this book, and so can you!"]]];
const CURINFO={};
(()=>{const known=['am','man','fan','Sam','mat','sat'],cons=['m','s','n','f','t'],hearts=[],V='aeiou',at0=[215,360,510,665,815,965],like={b:'dp',d:'bg',p:'bd',m:'n',n:'m',t:'f',f:'t',h:'n',g:'d',w:'m',v:'w',j:'g',y:'w',l:'t',r:'n',sh:['ch','th'],ch:['sh','th'],th:['sh','ch'],ng:['nk','ck'],nk:['ng','ck'],ck:['ng','sh'],ll:['ss','ck'],ss:['ll','ff'],ff:['ss','ll'],wh:['sh','th'],zz:['ll','ss'],qu:['w','k']},same=[['c','k','ck'],['s','ss','z','zz'],['f','ff'],['l','ll'],['w','wh'],['j','g']],
 sim=(a,b)=>{let n=a.length===b.length?.5:0;const x=SEG(a),y=SEG(b);x.forEach((c,i)=>n+=y[i]===c?1:0);return n+(x[x.length-1]===y[y.length-1]?.6:0)},near=(w,L,k)=>L.filter(q=>q!==w).map((q,i)=>[sim(w,q)+i*.001,q]).sort((a,b)=>b[0]-a[0]).slice(0,k).map(q=>q[1]);
 CUR.forEach(([id,name,ride,hw,nw,sen,gr],n)=>{const N=nw.split(' '),G0=gr?gr.split(' '):[],R=rng(n*97+5);G0.forEach(g=>{if(!V.includes(g[0])||g.length>1)cons.push(g)});const rev=known.slice(-14).filter(w=>w.length>2),all=[...known,...N],pick=()=>rev.splice(Math.floor(R()*rev.length),1)[0]||N[0];
  const seq=N.length>2?[[N[0]],[N[1]],[pick()],[N[2]],[N[0],1],[N[1+(n&1)],1]]:N.length>1?[[N[0]],[pick()],[N[1]],[N[0],1],[pick()],[N[1],1]]:[[N[0]],[pick()],[pick()],[N[0],1],[pick()],[N[0],1]];
  const stops=seq.map(([w,b],i)=>{const s=SEG(w),q={s:at0[i],word:w,say:w+'! You did it!',at:hasThing(w)?'side':'gate'};
   if(b){let k=s.findIndex(c=>G0.includes(c));if(k<0||i===5)k=magic(w)?s.length-3:s.findIndex(c=>V.includes(c));if(k<0)k=0;const c=s[k],bad=same.find(x=>x.includes(c))||[c],pool=(V.includes(c)?[...V]:c.length>1?[...(like[c]||[]),'m','t']:[...(like[c]||''),...cons.filter(x=>x.length===1)]).filter((x,j,a)=>!bad.includes(x)&&a.indexOf(x)===j&&!all.includes(s.map((y,z)=>z===k?x:y).join('')));const o=V.includes(c)?[pool.splice(Math.floor(R()*pool.length),1)[0],pool[Math.floor(R()*pool.length)]]:pool.slice(0,2);return{...q,kind:'build',slot:k,from:[c,...o]}}
   const P=all.filter(x=>hasThing(x)&&x!=='am'&&x!=='sat');if(hasThing(w)&&w!=='am'&&w!=='sat'&&P.length>3)return{...q,kind:'pics',from:[w,...near(w,P,2)]};return{...q,kind:'words',from:[w,...near(w,all,2)]}});
  const hn=hw?hw.split(' '):[];hearts.push(...hn);known.push(...N);const letters=[];for(const w of N)for(const c of SEG(w))if(c.length===1&&!letters.includes(c))letters.push(c);
  LEVELS[id]={id,name,gen:true,ride,seed:11+n*3,len:1230,again:1112,letters:letters.slice(0,6),stops,ramps:LEVELS['1-1'].ramps,alike:Object.fromEntries([...new Set(stops.map(q=>q.word))].map(w=>[w,near(w,all,2)])),passOn:[0,1,3,5],fresh:N,newHearts:hn,hearts:hearts.slice(),words:[...new Set(stops.map(q=>q.word))],known:known.slice(),
   sentence:{words:sen.split(' '),text:sen,say:'You read a whole sentence!'}}});
 for(const[id,after,title,pages]of BOOKS)LEVELS[id]={id,name:title,book:true,gen:true,after,pages,stops:[],words:[],sentence:{words:title.split(' '),text:title,say:''}}})();
