// Supermarkt: vier Abteilungen, volle Regale, Nehmen, Zurücklegen, Wagen, Bezahlen, Preise, alte Spielstände, Brille
import{open,pruefe,ende}from'./browser.mjs';
const vor=()=>{KK.R.setAnimationLoop(null);window.A=()=>Object.values(KK.W.items);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.05);KK.R.render=r};window.wo=i=>{while(i.parent)i=KK.W.items[i.parent];return i.place};
 window.ware=()=>A().filter(i=>i.s?.ware&&wo(i)==='supermarkt');window.moebel=()=>A().filter(i=>i.place==='supermarkt'&&KK.D[i.type].fach);window.mitte=(m,f)=>f[2]+(['obstregal','eistruhe'].includes(m.type)?0:f[5]);window.finde=t=>{for(const m of moebel())for(const f of KK.D[m.type].fach)if(f[0]===t)return[m,f]};
 window.punkt=t=>{const[m,f]=finde(t);KK.V[m.id].updateWorldMatrix(true,false);const p=KK.V[m.id].localToWorld(KK.V[m.id].position.clone().set(f[1],mitte(m,f),f[3]));return[m,p]};
 window.nimm=t=>{const[m,p]=punkt(t);return KK.fachTipp(m,p)?KK.gezogen:null}};
const{b,p}=await open(1200,800,false,{kauf:1});const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);let z;
await E(vor);await E(()=>{KK.goPlace('supermarkt');KK.setPlaceNow();run(3)});
z=await E(()=>Object.values(KK.W.rooms).filter(r=>r.place==='supermarkt').map(r=>r.type).join());pruefe('Vier Abteilungen',z==='obst,waren,kuehl,kassen',z);
z=await E(()=>{const f=moebel().flatMap(m=>KK.D[m.type].fach);return[f.length,new Set(f.map(x=>x[0])).size,[...new Set(f.map(x=>x[0]))].filter(t=>!KK.D[t]||!(KK.C2['ware_'+t]>=1))]});pruefe('Volle Regale, viele Sorten, jede mit Preis',z[0]>80&&z[1]>=30&&!z[2].length,z);
z=await E(()=>KK.NEUWARE.filter(t=>!finde(t)));pruefe('Jede neue Ware steht irgendwo',!z.length,z);
z=await E(()=>{const r=[];for(const m of moebel())for(const f of KK.D[m.type].fach){const[a]=[KK.fachBei(m.type,{x:f[1],y:mitte(m,f),z:f[3]})];if(a?.[0]!==f[0])r.push([m.type,f[0],a?.[0]])}return r});pruefe('Jedes Fach gibt seine Ware',!z.length,z);
z=await E(()=>{const a=nimm('muesli'),b=KK.W.items[a]?.type,n=ware().length,c=nimm('reis');return[b,n,ware().length,!!KK.W.items[a],KK.W.items[c].type]});pruefe('Antippen zieht genau eine Ware heraus',z.join()==='muesli,1,1,false,reis',z);
await W(60);z=await E(()=>[document.querySelector('#sel b').textContent,[...document.querySelectorAll('#sel button')].map(x=>x.textContent).join()]);pruefe('Preis und Auswahl erscheinen',/2 Münzen/.test(z[0])&&/In den Wagen/.test(z[1])&&/Zurücklegen/.test(z[1])&&!/Einpacken/.test(z[1]),z);
await p.click('#sel button:has-text("Zurücklegen")');pruefe('Zurücklegen räumt sie weg',await E(()=>ware().length)===0);
await E(()=>{nimm('avocado');KK.inWagen(KK.gezogen);nimm('tkpizza');KK.inWagen(KK.gezogen);nimm('limo');KK.select(null)});z=await E(()=>[ware().length,KK.imKorb().map(i=>i.type).sort().join()]);pruefe('Zwei im Wagen, die dritte ging von selbst zurück',z.join('|')==='2|avocado,tkpizza',z);
await E(()=>{KK.dispatch({t:'muenze',n:20-KK.W.muenzen},'still');const k=A().find(i=>i.type==='kasse'&&wo(i)==='supermarkt');KK.use(k.id);if(!KK.W.items[k.id].s?.on)KK.use(k.id)});await W(80);pruefe('Kasse öffnet die Rechnung',/6 Münzen/.test(await p.textContent('#sheet')),await p.textContent('#sheet'));
await p.click('#sheet button:has-text("Bezahlen")');await W(80);if(await p.locator('button:has-text("Ja")').count())await p.locator('button:has-text("Ja")').first().click();await W(60);
z=await E(()=>[KK.W.muenzen,ware().length,A().filter(i=>i.place==='bag'&&['avocado','tkpizza'].includes(i.type)&&!i.s?.ware).length]);pruefe('Bezahlt, Ware gehört mir',z.join()==='14,0,2',z);
// Preis aus der Verwaltung
z=await E(()=>{const a=KK.C2.ware_reis;KK.C2.ware_reis=9;KK.marktMalen();nimm('reis');const t=KK.selActs?.()?.n;KK.C2.ware_reis=a;KK.marktMalen();KK.select(null);return t});if(z!==undefined)pruefe('Preis folgt der Verwaltung',/9 Münzen/.test(z),z);
// Mit der Maus: antippen und herausziehen
await E(()=>{KK.openSheet(null);KK.zimmerZoom(KK.roomsOf('supermarkt').find(r=>r.type==='obst')??KK.roomsOf('supermarkt')[0]);run(60);KK.step(.01)});
const schirm=t=>E(t=>{const[m,p]=punkt(t);p.z+=.05;p.project(KK.cam);const r=document.querySelector('canvas').getBoundingClientRect();return[r.left+(p.x+1)/2*r.width,r.top+(1-p.y)/2*r.height]},t);
let q=await schirm('paprika');await p.mouse.click(...q);await W(80);z=await E(()=>[ware().map(i=>i.type).join(),!!document.querySelector('#sel button')]);pruefe('Mausklick auf die Kiste nimmt Ware',z[0].length>0&&z[1],z);
await E(()=>{KK.select(null);run(2)});q=await schirm('paprika');await p.mouse.move(...q);await p.mouse.down();for(let i=1;i<9;i++){await p.mouse.move(q[0]-i*8,q[1]+i*18);await E(()=>run(2))}await p.mouse.up();await W(60);await E(()=>run(20));
z=await E(()=>ware().map(i=>[i.type,KK.D[KK.W.items[i.parent]?.type]?.fach?1:0]));pruefe('Herausziehen mit der Maus legt sie draußen ab',z.length===1&&!z[0][1],z);
await E(()=>{KK.goPlace('home');KK.goPlace('supermarkt');KK.setPlaceNow();run(2)});
// Alter Spielstand mit drei Räumen
z=await E(()=>{const w=structuredClone(KK.W);for(const i in w.items)if(w.items[i].place==='supermarkt'&&w.items[i].type!=='figur')delete w.items[i];for(const i in w.items)if(w.items[i].parent&&!w.items[w.items[i].parent])delete w.items[i];for(const r in w.rooms)if(w.rooms[r].place==='supermarkt')delete w.rooms[r];
 [['obst',-1],['waren',0],['kassen',1]].forEach(([type,c])=>{const id=`supermarkt-${type}-0`;w.rooms[id]={id,place:'supermarkt',c,f:0,type}});const add=(id,type,p,s={},parent=null)=>w.items[id]={id,type,place:'supermarkt',parent,slot:null,p,r:0,s};
 add('o1','obststand',[-5,.1,-2]);add('o2','apfel',[0,.5,0],{ware:1},'o1');add('o3','warenregal',[0,.1,-2]);add('o4','kuehlregal',[1.4,.1,-2]);add('o5','band',[4.6,.1,-.6]);add('o6','kasse',[5.4,.8,-.6]);add('o7','wagen',[8.2,0,3.4]);add('o8','teddy',[0,1,0],{mein:1},'o3');add('o9','ball',[1,.1,1],{mein:1});
 const l=Object.values(w.items).find(i=>i.name==='Frau Aydin');Object.assign(l,{p:[4.6,.1,-1.45]});KK.loadWorld(w);KK.setPlaceNow();run(3);const n=t=>A().filter(i=>wo(i)==='supermarkt'&&i.type===t).length;
 return[Object.values(KK.W.rooms).filter(r=>r.place==='supermarkt').map(r=>r.type).join(),['o1','o2','o3','o4','o5','o6','o7'].filter(i=>KK.W.items[i]).join(),KK.W.items.o8?.place,KK.W.items.o9?.place,moebel().length,n('kasse'),n('wagen'),n('band'),A().filter(i=>i.name==='Frau Aydin').length,KK.W.items[l.id].p[0],A().filter(i=>i.parent&&!KK.W.items[i.parent]).length,KK.W.m]});
pruefe('Alter Supermarkt wird neu eingerichtet, Eigenes bleibt',z[0]==='obst,waren,kuehl,kassen'&&!z[1]&&z[2]==='bag'&&z[3]==='supermarkt'&&z[4]===7&&z[5]===1&&z[6]===3&&z[7]===1&&z[8]===1&&z[9]===8.95&&!z[10]&&z[11]===12,z);
z=await E(()=>{const n=A().length;KK.loadWorld(structuredClone(KK.W));return A().length-n});pruefe('Beim zweiten Laden ändert sich nichts',z===0,z);
await b.close();
// Brille: Fach mit der Hand antippen und herausgreifen
const v=await open(360,280,true),F=(f,a)=>v.p.evaluate(f,a);await v.p.waitForSelector('#vr:not([hidden])');await F(vor.toString().replace('KK.R.setAnimationLoop(null);','').replace(/^/,'(')+')()');
await F(()=>{dev.position.set(0,1.5,0);const c=dev.controllers;c.right.position.set(.25,1.1,-.3);c.left.position.set(-.25,1.1,-.3);KK.goPlace('supermarkt');KK.setMode('life');window.H=()=>KK.hands.find(h=>h.src?.handedness==='right');window.trig=v=>c.right.updateButtonValue('trigger',v);window.warte=ms=>new Promise(r=>setTimeout(r,ms))});
await v.p.click('#vr');await v.p.waitForTimeout(3500);
const hin=t=>F(async t=>{KK.panel.visible=false;KK.blaseZu();const[m,q]=punkt(t);KK.rig.rotation.y=0;KK.life.yaw=0;KK.rig.position.set(q.x,KK.rig.position.y,q.z+.75);await warte(900);for(let i=0;i<3;i++){const c=dev.controllers.right.position,D=KK.rig.worldToLocal(punkt(t)[1]).sub(KK.rig.worldToLocal(H().tip()));c.set(c.x+D.x,c.y+D.y,c.z+D.z+.06);await warte(300)}},t);
await hin('tomate');z=await F(async()=>{trig(1);for(let i=0;i<60&&!H().press;i++)await warte(15);trig(0);await warte(900);return[ware().map(i=>i.type),KK.held.size]});pruefe('Brille: Antippen zieht Ware heraus',z[0].length===1&&!z[1],z);
await F(()=>KK.select(null));await hin('tomate');z=await F(async()=>{trig(1);await warte(900);const a=[ware().map(i=>i.type),KK.held.size];for(let i=0;i<10;i++){dev.controllers.right.position.z+=.04;await warte(50)}return[...a,KK.held.size]});pruefe('Brille: Halten greift die Ware',z[0].length===1&&z[1]===1&&z[2]===1,z);
await F(async()=>{trig(0);await warte(900)});z=await F(()=>[KK.held.size,ware().filter(i=>!KK.D[KK.W.items[i.parent]?.type]?.fach).length]);pruefe('Brille: Losgelassen liegt sie draußen',!z[0]&&z[1]<=1,z);
await ende(v.b);
