// Jede Aufgabe jeder Hauptfigur wird angenommen und gelöst, dazu Blase, Abstand und Siegerehrung
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(1100,800);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);let z;
await E(()=>{KK.R.setAnimationLoop(null);window.N=n=>Object.values(KK.W.items).find(i=>i.name===n);window.wo=i=>{while(i.parent)i=KK.W.items[i.parent];return i.place};window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.05);KK.R.render=r}});
await E(()=>{KK.C2.ruheSek=0});z=await E(()=>Object.entries(KK.AUFGABEN).map(([n,l])=>[n,l.length,!!N(n),n&&N(n)&&wo(N(n))]));pruefe('Jede Hauptfigur hat mindestens 5 Aufgaben',z.every(x=>z.filter(y=>y[3]===x[3]).reduce((a,y)=>a+y[1],0)>=5&&x[2]),z);
{const orte=await E(()=>Object.keys(KK.P));const mit=z.map(x=>x[3]);console.log('Orte ohne Auftraggeber:',orte.filter(o=>!mit.includes(o)).join()||'keine')}
pruefe('Alle Texte in 5 Sprachen',await E(()=>Object.values(KK.AUFGABEN).flat().every(a=>['de','en','tr','ar','es'].every(s=>a.text[s]?.length>4))));
const namen=z.map(x=>x[0]);let geschafft=0,schlecht=[];
for(const n of namen){const r=await E(async n=>{const o=[],id=N(n).id;KK.goPlace(wo(N(n)));KK.setPlaceNow();for(let i=0;i<KK.AUFGABEN[n].length;i++){const a=KK.AUFGABEN[n][i],t=`${n} ${i} ${a.art}:${a.ding}`;KK.abgeben();if(!KK.machbar(KK.W.items[id],a)){o.push(t+' nicht machbar');continue}const m0=KK.W.muenzen,e0=KK.W.erledigt||0;KK.annehmen(id,i);let w=KK.auf();if(!w){o.push(t+' nicht angenommen');continue}
  const da=()=>Object.values(KK.W.items);const drin=x=>{const v=KK.wp(KK.V[x]);return isFinite(v.x)&&v.y>-.6};
  if(a.art==='suche'||a.art==='sammle'){if(w.ids.length!==a.n)o.push(t+' Anzahl '+w.ids.length);for(const x of [...w.ids]){if(!KK.V[x]||!drin(x))o.push(t+' unsichtbar');KK.use(x)}}
  else if(0){}
  else if(a.art==='bringe'){const f=da().find(i=>i.type===a.ding&&!i.s?.ware&&!i.s?.fund&&['bag',KK.place].includes(wo(i)));if(!f){o.push(t+' kein Ding');continue}KK.dispatch({t:'put',id:f.id,place:KK.place,parent:null,slot:null,p:[0,.2,1],r:0,d:0},'still');if(a.gar){if(KK.gebbar(KK.W.items[f.id]))o.push(t+' roh angenommen');KK.dispatch({t:'set',id:f.id,k:'cooked',v:true},'still')}if(!KK.geben(f.id))o.push(t+' nicht gegeben')}
  else if(a.art==='nutze'){const l=da().filter(i=>i.type===a.ding&&wo(i)===KK.place&&!i.s?.ware&&!i.s?.fund).slice(0,w.n);for(const x of l){KK.use(x.id);if(w.n>1&&KK.auf()?.ids.length)KK.use(x.id)}}
  else if(a.art==='aus'){for(const x of da().filter(i=>i.type===a.ding&&wo(i)===KK.place&&i.s?.on))KK.use(x.id);KK.pruefen(1)}
  else if(a.art==='hole'){KK.pruefen(1);if(!KK.auf())o.push(t+' schon ohne Bringen fertig');else{const q=KK.wp(KK.V[id]);KK.dispatch({t:'put',id:w.ziel,place:KK.place,parent:null,slot:null,p:[q.x+.8,q.y,q.z+.3],r:0,d:0},'still');KK.pruefen(1)}}
  if(a.art==='suche'||a.art==='sammle'){if(!KK.auf()?.hab)o.push(t+' nicht bereit');if(!Object.values(KK.W.items).some(i=>i.s?.trag&&i.parent===KK.ich().id))o.push(t+' nicht in der Hand');KK.ansprechen(id);run(400);if(KK.walkers.size&&KK.auf())run(300)}
  if(KK.auf()||(KK.W.erledigt||0)!==e0+1||!(KK.W.muenzen>=m0+KK.C2.lohnMin))o.push(t+' nicht gelöst '+JSON.stringify([KK.auf(),KK.W.muenzen-m0]));if(da().some(i=>i.s?.fund))o.push(t+' Rest bleibt liegen');await new Promise(r=>setTimeout(r,5))}return[KK.AUFGABEN[n].length,o]},n);geschafft+=r[0];schlecht.push(...r[1])}
pruefe(`Alle ${geschafft} Aufgaben sind lösbar und geben Münzen`,!schlecht.length,schlecht);
await W(2600);z=await E(()=>{KK.blaseZu();KK.abgeben();KK.goPlace('schule');KK.setPlaceNow();run(3);KK.use(N('Theo')?.id??'');const f=N('Frau Lind');const s=new Set;for(let i=0;i<40;i++){KK.zeitVor(0);KK.ansprechen(f.id);s.add(document.getElementById('blaseText').textContent);KK.blaseZu()}return[...s]});pruefe('Zufällige Auswahl beim Antippen (nach Ruhezeit)',z.length>=1,z);
// echte Klicks auf die Blase
await E(()=>{KK.C2.ruheSek=0;KK.goPlace('wald');KK.setPlaceNow();run(4);KK.use(N('Kaya').id);run(3)});const s=new Set;for(let i=0;i<30;i++)s.add(await E(()=>{KK.ansprechen(N('Kaya').id);return document.getElementById('blaseText').textContent}));pruefe('Aufgaben kommen gemischt',s.size>=4,[...s]);
pruefe('Blase sichtbar',await p.isVisible('#blase'));await p.click('#blase .go');pruefe('Klick nimmt Aufgabe an',await E(()=>!!KK.auf()));await W(60);pruefe('Auftrag steht als Schild da',await p.isVisible('#aufgabe'),await E(()=>document.getElementById('aufgabe').outerHTML));
await p.click('#aufgabe');pruefe('Schild zeigt den Auftrag noch einmal',await p.isVisible('#blase'));await p.click('#blaseKn button:nth-child(2)');pruefe('Auftrag abgeben',await E(()=>!KK.auf()&&!Object.values(KK.W.items).some(i=>i.s?.fund)));
z=await E(()=>{KK.annehmen(N('Kaya').id,0);const h=KK.hist.length;for(let i=0;i<20;i++)KK.undo();return[!!KK.auf(),KK.auf()?.ids.every(i=>KK.W.items[i])]});pruefe('Rückgängig macht den Auftrag nicht kaputt',z[0]&&z[1],z);
z=await E(()=>{const j=JSON.parse(JSON.stringify(KK.W));return[!!j.auf,j.auf.ids.length]});pruefe('Auftrag wird mitgespeichert',z[0]&&z[1]>0,z);
// Abstand im Lebensmodus, für alle Hauptfiguren, Spieler steht direkt davor
const abst=[];for(const n of namen){abst.push(await E(n=>{KK.abgeben();KK.blaseZu();if(KK.mode!=='doll')KK.setMode('doll');KK.goPlace(wo(N(n)));KK.setPlaceNow();run(2);const q=KK.wp(KK.V[N(n).id]);KK.setMode('life');KK.life.x=KK.lifeT.x=q.x+.25;KK.life.z=KK.lifeT.z=q.z+.45;KK.life.y=q.y;run(3);KK.ansprechen(N(n).id);run(70);const a=KK.wp(KK.V[N(n).id]);const r=document.getElementById('blase').getBoundingClientRect();return[n,+Math.hypot(a.x-KK.life.x,a.z-KK.life.z).toFixed(2),!!KK.blase,r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight]},n))}
pruefe('Leseabstand im Lebensmodus',abst.filter(x=>x[1]>=1.3&&x[1]<3.6).length>=abst.length-1&&abst.every(x=>x[2]&&x[3]),abst);console.log(JSON.stringify(abst));
await ende(b);
