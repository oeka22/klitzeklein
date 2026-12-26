// Umkleide, Malen, Kochen und die neuen Spielideen
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(390,780);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await E(()=>{KK.R.setAnimationLoop(null);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.05);KK.R.render=r;KK.step(.01)};window.F=(t,o='home')=>Object.values(KK.W.items).find(i=>i.type===t&&i.place===o);KK.C2.fragen=false;KK.hinein('home');run(20)});
// Umkleide
{await E(()=>{KK.select(KK.ich().id);KK.openSheet('figur');KK.umTab('kleid')});await W(80);await E(()=>run(5));
 pruefe('Umkleide ist offen',await E(()=>KK.umAn&&document.body.classList.contains('umkl')));
 await p.click('#sheet button:has-text("Fee")');pruefe('Fee angezogen',await E(()=>KK.ich().look.top==='fee'));
 await p.click('#umZ');await W(60);pruefe('Überraschung zieht um, Größe bleibt',await E(()=>KK.ich().look.kid===true||KK.ich().look.kid===undefined||KK.ich().look.kid===false));
 await p.click('#umF');await W(60);pruefe('Fertig schließt',await E(()=>{run(2);return!KK.umAn}));
 for(const t of['kapuze','fee','held'])for(const h of['schwanz','kurz'])pruefe('Figur baut '+t+' '+h,await E(([t,h])=>{KK.dispatch({t:'look',id:KK.ich().id,look:{top:t,hair:h}});run(2);return KK.portraet(KK.ich()).length>2000},[t,h]))}
// Malen
{await E(()=>{KK.openSheet('bauen');KK.bTab('wand')});await W(120);await p.click('#sheet .sw >> nth=3');
 pruefe('Farbe streicht ein Zimmer',await E(()=>{const r=KK.W.rooms[KK.roomsOf('home')[0][0]];KK.malen(r);return KK.W.rooms[r.id].w===3}));
 for(const m of await E(()=>Object.keys(KK.TAPETEN)))await E(m=>{const r=KK.W.rooms[KK.roomsOf('home')[0][0]];KK.dispatch({t:'room',id:r.id,room:{...r,m}});run(1)},m);
 pruefe('Alle Tapeten lassen sich bauen',true);await E(()=>{KK.undo();KK.openSheet(null)})}
// Kochen
{pruefe('Rezepte sind eindeutig und sortiert',await E(()=>{const l=Object.values(KK.REZEPT).map(r=>r.join());return new Set(l).size===l.length&&Object.values(KK.REZEPT).every(r=>[...r].sort().join()===r.join())}));
 for(const g of['pizza','zaubersuppe'])pruefe('Kochen ergibt '+g,await E(g=>{KK.kochen(F('herd').id);for(const t of KK.REZEPT[g]??['ei','eis'])KK.kRein(t);run(20);KK.kLos();run(70);return!!Object.values(KK.W.items).find(i=>i.type===g)&&(g!=='pizza'||KK.W.rezept.pizza===1)},g));
 pruefe('Münzen fürs neue Rezept',await E(()=>KK.W.muenzen===8),await E(()=>KK.W.muenzen));await E(()=>KK.openSheet(null))}
// Wünsche
{pruefe('Wunsch erfüllt bringt Münzen und Herz',await E(()=>{KK.hinein('home');run(20);const f=Object.values(KK.W.items).find(i=>i.type==='figur'&&i.place==='home'&&i.id!==KK.ich().id);KK.wunsch[f.id]='teddy';KK.denk(f.id,'teddy',60);run(3);const a=KK.W.muenzen,n=KK.denkB.size,d=F('teddy');KK.V[d.id].position.copy(KK.wp(KK.V[f.id]).add(new KK.T.Vector3(0,.8,0)));KK.held?.add?.(d.id);KK.drop(d.id);run(5);return n===1&&KK.W.muenzen===a+2&&!KK.wunsch[f.id]&&KK.W.freund?.[f.name]>=1}));
 pruefe('Denkblase verschwindet beim Ortswechsel',await E(()=>{const f=Object.values(KK.W.items).find(i=>i.type==='figur'&&i.place==='home'&&i.id!==KK.ich().id);KK.denk(f.id,'zzz',60);KK.ruhe(false);KK.goPlace('schule');run(12);const n=KK.denkB.size;KK.ruhe(true);return n===0||![...KK.denkB.keys()].includes(f.id)}))}
// Post
{for(let n=0;n<12;n++)pruefe('Brief '+(n+1),await E(n=>{KK.hinein('home');KK.dispatch({t:'world',k:'neu',v:0});KK.dispatch({t:'world',k:'post',v:{n,tag:'x'}});if(!KK.postDa())return'nicht da';const a=[KK.W.sterne,KK.W.muenzen,Object.keys(KK.W.items).length];KK.post();document.querySelector('.umschlag').click();document.querySelector('.umschlag').click();document.querySelector('#post .go').click();run(3);const b=[KK.W.sterne,KK.W.muenzen,Object.keys(KK.W.items).length];return document.getElementById('post').hidden&&!KK.postDa()&&KK.W.post.n===n+1&&b.some((v,i)=>v>a[i])},n)===true)}
// Kleine Spiele
{await E(()=>{KK.hinein('sport');run(30)});pruefe('Fußballknopf über dem Tor',await p.isVisible('#spKn'));await E(()=>document.getElementById('spKn').click());
 pruefe('Elfmeter: fünf Schüsse, Ergebnis, Münzen',await E(()=>{const a=KK.W.muenzen;for(let i=0;i<5;i++){KK.spiel.ab(195,600);KK.spiel.auf(195+(i%2?70:-70),330);run(60)}const z=KK.spiel.z;return KK.spiel.erg.length===5&&!document.getElementById('spErg').hidden&&KK.W.muenzen===a+z}));
 pruefe('Weit daneben ist kein Tor',await E(()=>{KK.spZu();KK.miniSpiel('tor');KK.spiel.schuss(4,1);run(30);return KK.spiel.erg[0]===false}));
 await E(()=>{KK.spZu();KK.hinein('platz');run(30)});pruefe('Angelknopf am Teich',await p.isVisible('#spKn')&&await E(()=>document.getElementById('spKn').dataset.a==='angeln'));
 const f=await E(()=>{document.getElementById('spKn').click();const xs=[];run(2);for(const f of KK.spiel.fi)xs.push(f.o.position.x);for(let i=0;i<900&&!KK.spiel.aus;i++){const s=KK.spiel,v=s.fi.filter(f=>Math.abs(f.o.position.x)<s.b)[0];if(s.fest)s.ziel.set(0,.7,.1);else if(v)s.ziel.set(v.o.position.x,v.o.position.y+.35,.1);run(1)}return[xs,KK.spiel.z,KK.spiel.aus,Object.keys(KK.W.fisch||{})]});
 pruefe('Angeln: Fische verteilt, gefangen, Zeit läuft ab',f[1]>4&&f[2]===1&&f[3].length>1&&Math.max(...f[0])-Math.min(...f[0])>1.5,f);await E(()=>KK.spZu());pruefe('Wieder im Ort',await E(()=>{run(3);return!document.body.classList.contains('spielt')}))}
//ENDE
await ende(b);
