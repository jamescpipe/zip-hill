// ===== plug.js — every playable level registers itself here; the map, book, saves and voice pick it up =====
const ORDER=['1-1','v-1','s-1','b-1','c-1','g-1','k-1'],PLAY={
 '1-1':{make:k=>new Race(k),color:'#ff6b5a',aria:'Play the ski race',icon:'<g fill="#fff" stroke="#ff6b5a" stroke-width="2.5"><g transform="rotate(32)"><rect x="-5" y="-33" width="10" height="62" rx="5"/><path d="M-5-26q0-10 9-11l1 9z"/></g><g transform="rotate(-32) scale(-1 1)"><rect x="-5" y="-33" width="10" height="62" rx="5"/><path d="M-5-26q0-10 9-11l1 9z"/></g></g>'},
 'v-1':{make:k=>new Village(k),color:'#8a6bf0',aria:'Play the village climb',icon:'<path d="M0-28-28-4h7v26h42V-4h7z" fill="#fff"/><path d="M-6 22V6H6v16z" fill="#8a6bf0"/>'}};
// save the win, then open the Hill Book (then a sparkle prize if any are left, then the map)
function saveWin(sc){const L=sc.lv,P=Store.d.progress,first=!(P.levels[L.id]||{}).finished,q=P.levels[L.id]=P.levels[L.id]||{finished:0,wins:0,lastPlayed:''};q.finished++;q.wins++;q.lastPlayed=new Date().toDateString();P.stars+=sc.taken||0;Store.d.log.push(`${new Date().toLocaleString()}: finished ${L.id} ${L.name}`);Store.d.log=Store.d.log.slice(-60);Store.save();return first}
function finishLevel(sc){const f=saveWin(sc);return UI.wipe(()=>UI.book(sc.lv,f,sc))}
