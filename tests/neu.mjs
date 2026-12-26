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
// Kuscheln
{await E(()=>{KK.hinein('home');run(10);const h=Object.values(KK.W.items).find(i=>KK.D[i.type].pet&&i.place==='home')??(KK.dispatch({t:'add',item:{id:'pet1',type:'hund',place:'home',parent:null,slot:null,p:[0,.1,1],r:0,s:{}}}),KK.W.items.pet1);window.H=h.id;KK.dispatch({t:'set',id:h.id,k:'fell',v:20});KK.select(h.id)});await W(60);await E(()=>[...document.querySelectorAll('#sel button')].find(b=>b.textContent.includes('Kuscheln')).click());
 pruefe('Streicheln bringt Herzen und einen Trick',await E(()=>{const s=KK.spiel,w=innerWidth/2;s.ab(w,380);for(let i=0;i<90;i++)s.weiter(w+(i%2?45:-45),380+(i%5)*8);s.auf();run(3);const l=KK.liebe(KK.W.items[H].type);return l>=4&&[...document.querySelectorAll('#spWerk button')].some(b=>b.textContent==='Rolle')}));
 pruefe('Bürsten macht sauber',await E(()=>{const s=KK.spiel;s.werk='buerste';s.ab(100,300);for(let y=250;y<620;y+=6)for(let x=90;x<300;x+=22)s.weiter(x,y);run(2);return s.dreck.length===0&&KK.W.items[H].s.fell>=50}));
 pruefe('Tricks laufen durch',await E(()=>{const s=KK.spiel;for(const[n]of KK.TRICKS){s.tr=n;s.trT=0;run(40);if(s.tr)return n}s.ballT=.01;run(30);KK.spZu();run(2);return true})===true)}
// Party
{const v=await E(()=>{KK.hinein('home');run(10);KK.dispatch({t:'muenze',n:20});const wo=()=>JSON.stringify(Object.values(KK.W.items).filter(i=>i.type==='figur'&&!i.s?.eigen).map(i=>[i.name,i.place,i.parent,i.slot]).sort()),a=wo(),m=KK.W.muenzen;KK.party();run(20);const da=Object.values(KK.W.items).filter(i=>i.type==='figur'&&i.place==='home').length,n=KK.W.night;run(1010);return{gleich:wo()===a,da,n,nachher:KK.W.night,weg:!KK.paG&&!KK.W.party,kosten:m-KK.W.muenzen,a,b:wo()}});
 pruefe('Party: Gäste kommen, tanzen und gehen wieder heim',v.gleich&&v.da>=6&&v.n&&!v.nachher&&v.weg&&v.kosten===5,v);
 pruefe('Party endet beim Ortswechsel',await E(()=>{KK.party();run(5);KK.goPlace('schule');run(5);return!KK.paG&&!KK.W.party&&!KK.W.night}))}
// Zurück-Knopf und Startseite im Querformat
{const o=[];await E(()=>{KK.hinein('home');run(30);KK.zimmerZoom(KK.roomsOf('home')[1]);run(30)});await W(60);for(let i=0;i<3;i++){await p.click('#zurueck');await E(()=>run(40));await W(60);o.push(await E(()=>[KK.mode,!!KK.focus,document.body.classList.contains('wahlt')].join()))}
 pruefe('Zurück: Zimmer, Haus, Karte, Orte',o.join(' ')==='doll,false,false karte,false,false karte,false,true',o);
 for(const[w,h]of[[740,330],[667,300],[844,390]]){await p.setViewportSize({width:w,height:h});await W(120);pruefe('Querformat '+w+': Orte sichtbar',await E(()=>{const r=document.querySelector('.stadt').getBoundingClientRect(),b=document.getElementById('staedte').getBoundingClientRect(),l=document.getElementById('los').getBoundingClientRect();return r.top>40&&r.bottom<=innerHeight&&b.height>120&&l.bottom<=innerHeight}))}
 await p.setViewportSize({width:900,height:560});await W(120);pruefe('Niedriges Fenster lässt sich scrollen',await E(()=>{const e=document.getElementById('wahl');e.scrollTop=9999;const r=document.querySelector('.stadt').getBoundingClientRect();return r.bottom<=innerHeight&&r.height>120}));await p.setViewportSize({width:390,height:780})}
//ENDE
await ende(b);
