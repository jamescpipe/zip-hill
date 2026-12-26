// ===== levels.js — levels are data. A stop = one reading moment in the race. =====
// kind 'pics'  : slide the letters, then pick the picture        (reading for meaning)
// kind 'words' : slide the letters, then find the word you hear  (telling look-alikes apart)
// kind 'build' : hear the word, choose the missing letter        (spelling)
const LEVELS={'1-1':{id:'1-1',name:'First Snow',seed:7,len:1230,again:1112, // a word she missed comes back here
  letters:['a','m','s','n','f','t'],
  stops:[
   {s:215,word:'am', kind:'words',from:['am','at','sat'],say:'I am {hero}! am.',at:'gate'},
   {s:360,word:'man',kind:'pics', from:['man','fan','mat'],say:'man! Hello, man!',at:'side'},
   {s:510,word:'fan',kind:'build',slot:0,from:['f','m','s'],say:'fan! Whoosh!',at:'side'},
   {s:665,word:'Sam',kind:'pics', from:['Sam','fan','mat'],say:'Sam! Hello, Sam!',at:'sam'},
   {s:815,word:'mat',kind:'build',slot:2,from:['t','n','m'],say:'mat! Bouncy mat!',at:'bounce'},
   {s:965,word:'sat',kind:'words',from:['sat','Sam','mat'],say:'sat! {sis} sat down!',at:'sis'}],
  ramps:[62,300,450,600,905,1060,1175].map(s=>({s,x:0})),
  alike:{am:['at','Sam'],man:['mat','fan'],fan:['man','sat'],Sam:['sat','man'],mat:['man','sat'],sat:['Sam','mat']},
  sentence:{words:['Sam','sat.'],text:'Sam sat.',right:'sat',wrong:'Sam',say:'Sam sat. You read a whole sentence!'},
  passOn:[0,1,3,5]},
 // the village: a climb instead of a race. 'up' is what the word turns into: the way to the next street.
 'v-1':{id:'v-1',name:'Village Climb',
  stops:[
   {word:'man',kind:'pics', from:['man','mat','fan'],say:'man! Hello, man!',up:'lift'},
   {word:'fan',kind:'build',slot:0,from:['f','m','s'],say:'fan! Whoosh!',up:'wind'},
   {word:'Sam',kind:'pics', from:['Sam','man','fan'],say:'Sam! Hello, Sam!',up:'saw'},
   {word:'mat',kind:'build',slot:2,from:['t','n','m'],say:'mat! Bouncy mat!',up:'bounce'},
   {word:'sat',kind:'words',from:['sat','mat','Sam'],say:'sat! {sis} sat down!',up:'balloon'},
   {word:'at', kind:'words',from:['at','am','an'],say:'at! We are at the top!',up:'stairs'}],
  shops:[{name:"Pip's Hats!",goods:'hats',who:'penguin',wall:'#8fc7ee',door:'#e8574a'},{name:"Gus's Jam!",goods:'jam',who:'bear',wall:'#f4b08e',door:'#3f8a78'},{name:"{hero}'s Cakes!",goods:'cakes',wall:'#ffb9d3',door:'#8a6bf0'},{name:"Meg's Maps!",goods:'maps',who:'fox',wall:'#ffd98a',door:'#3a78c0'},{name:"{sis}'s Toys!",goods:'toys',wall:'#cdb8f7',door:'#e8574a'},{name:'The Bun Hut!',goods:'buns',who:'owl',wall:'#a9dcb8',door:'#d0732e'}],
  sentence:{words:['A','man','sat.'],text:'A man sat.',right:'mansat',wrong:'sat',say:'A man sat. You read a whole sentence!'}}};
const WORLDS=[['First Snow','ski','am, man, sat',3],['Pine Loop','bike','The map is in the tin.',6],['Frost Top','ski','The cat is up on the hut.',6],['Puddle Farm','bike','The pig has mud on his hat.',6],['Lantern Run','ski','We zig, we zag, we win!',6],['Hill Village','bike','We are on Zip Hill!',6],['Singing Lake','both','They got fish at the shop.',7],['Jump Park','ski','I can help you jump!',7],['Long Way Home','bike','It is time to ride home.',7],['Story Summit','both','I can read this book!',6]];
