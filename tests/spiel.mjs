import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(1000,760);
const E=(f,a)=>p.evaluate(f,a);
await E(()=>{KK.R.setAnimationLoop(null);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.04);KK.R.render=r;KK.step(.001)};KK.setPlaceNow();run(1);
window.F=(t,n=0)=>Object.values(KK.W.items).filter(i=>i.type===t&&i.place==='home')[n];
window.scr=id=>{const o=KK.V[id],b=o.userData.bb,v=o.localToWorld(b.getCenter(new KK.T.Vector3())).project(KK.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
window.mv=(id,v)=>{KK.grab(id,'t');KK.V[id].position.set(...v);KK.drop(id)};window.ops=[];window.W0=JSON.parse(JSON.stringify(KK.W));KK.net.send=o=>ops.push(JSON.parse(JSON.stringify(o)))});
const pruefung={
 'Apfel gegessen':x=>x&&x.t==="del"&&!!x.eat,
 'Kuehlschrank':x=>x[0]&&x[1],
 'Ei in':x=>x.t==="put"&&!!x.parent,
 'roh verweigert':x=>x[0]==="hand"&&x[1],
 'kochen':x=>x.some(s=>s?.cooked),
 'Sofa':x=>x[0]===1,
 'Hut':x=>x==="head",
 'Bett':x=>x===0,
 'Wanne':x=>x===0,
 'Moebel nimmt Dinge mit':x=>x[0]&&x[1]!==x[2],
 'gerutscht':x=>x[0]===null&&x[1][1]<.2,
 'Rucksack':x=>x[0]==="bag"&&x[1]==="schule",
 'Replay==Zustand':x=>x[1],
 'scale':x=>x===0,
 'Laden':x=>x[0]===x[1],
};
const T=(n,x)=>pruefe(n,!!pruefung[n](x),x);
// echte Zeigerbedienung: Apfel zu Mila ziehen
let a=await E(()=>{KK.goRoom('kueche');KK.setPlaceNow();run(1);const m=KK.mouth(F('figur')).project(KK.cam);return[scr(F('apfel',1).id),[(m.x+1)/2*innerWidth,(1-m.y)/2*innerHeight]]});
await p.mouse.move(...a[0]);await p.mouse.down();await p.mouse.move(a[0][0]-40,a[0][1]-30,{steps:3});await p.mouse.move(...a[1],{steps:4});await p.mouse.up();
T('Apfel gegessen',await E(()=>!F('apfel',1)&&ops.at(-1)));await E(()=>run(4));
// Kuehlschrank per Tipp
let f=await E(()=>scr(F('kuehlschrank').id));await p.mouse.click(...f);
T('Kuehlschrank',await E(()=>{run(30);return[F('kuehlschrank').s.on,KK.V[F('milch').id].visible,KK.V[F('milch').id].getWorldPosition(new KK.T.Vector3()).toArray()]}));
// Ei per Maus in die Pfanne
a=await E(()=>[scr(F('ei').id),scr(F('pfanne').id)]);await p.mouse.move(...a[0]);await p.mouse.down();await p.mouse.move(a[0][0]+30,a[0][1],{steps:3});await p.mouse.move(...a[1],{steps:5});await p.mouse.up();
T('Ei in',await E(()=>ops.at(-1)));
T('roh verweigert',await E(()=>{const e=F('wurst');const m=KK.mouth(F('figur'));mv(e.id,m.toArray());return[W=KK.W.items[e.id]?.slot,!!KK.W.items[e.id]]}));
T('kochen',await E(()=>{KK.use(F('herd').id);run(150);const e=Object.values(KK.W.items).filter(i=>i.type==='ei');return e.map(x=>x.s)}));

T('Sofa',await E(()=>{const g=F('figur',1);const s=F('sofa');mv(g.id,KK.seatPos(s,1).toArray());run(10);return[KK.W.items[g.id].slot,KK.V[g.id].getWorldPosition(new KK.T.Vector3()).toArray()]}));
T('Hut',await E(()=>{KK.use(F('kleiderschrank').id);run(20);const k=F('krone');mv(k.id,KK.mouth(F('figur',2)).toArray());return KK.W.items[k.id].slot}));
T('Bett',await E(()=>{const g=F('figur',0);mv(g.id,KK.seatPos(F('bett'),0).toArray());run(12);return KK.W.items[g.id].slot}));
T('Wanne',await E(()=>{KK.use(F('badewanne').id);const g=F('figur',2);mv(g.id,KK.seatPos(F('badewanne'),0).toArray());run(12);return KK.W.items[g.id].slot}));
T('Moebel nimmt Dinge mit',await E(()=>{const t=F('tisch'),pl=F('teller',2);const x0=KK.wp(KK.V[pl.id]).x;mv(t.id,[-1.6,.6,1]);run(12);return[pl.parent===t.id,x0,KK.wp(KK.V[pl.id]).x]}));
await E(()=>{KK.dispatch({t:'world',k:'night',v:true});KK.use(F('nachtlampe').id);KK.use(F('tv').id);KK.goPlace('home');KK.setPlaceNow();run(20)});
await E(()=>{KK.goPlace('platz');const g=Object.values(KK.W.items).find(i=>i.name==='Pia'),r=Object.values(KK.W.items).find(i=>i.type==='rutsche');window.G=g.id;mv(g.id,KK.seatPos(r,0).toArray())});await p.waitForTimeout(900);
T('gerutscht',await E(()=>{run(40);return[KK.W.items[G].slot,KK.wp(KK.V[G]).toArray()]}));
T('Rucksack',await E(()=>{KK.select(G);return new Promise(r=>setTimeout(()=>{[...document.querySelectorAll('#sel button')].find(b=>b.textContent==='Einpacken').click();const a=KK.W.items[G].place;KK.goPlace('schule');KK.openSheet('tasche');setTimeout(()=>{[...document.querySelectorAll('#sheet button')][0].click();run(10);r([a,KK.W.items[G].place])},50)},50))}));
await E(()=>{KK.openSheet('figur');KK.setPlaceNow();run(2)});await p.waitForTimeout(80);await p.setViewportSize({width:400,height:800});await p.waitForTimeout(100);await E(()=>{KK.closeUp();KK.setPlaceNow();run(1)});
T('Replay==Zustand',await E(()=>{const w=W0;ops.forEach(o=>KK.reduce(w,o));const n=x=>JSON.stringify(Object.keys(x.items).sort().map(k=>x.items[k]));return[ops.length,n(w)===n(KK.W)]}));
T('scale',await E(()=>Object.values(KK.V).filter(o=>Math.abs(o.scale.x-1)>.01).length));
await E(()=>{KK.openSheet(null);KK.dispatch({t:'world',k:'night',v:false});KK.goPlace('home');KK.select(F('figur',0).id);KK.closeUp();KK.setPlaceNow();run(1)});await E(()=>{KK.select(F('figur',1).id);KK.openSheet('figur');KK.setPlaceNow();run(1)});await p.waitForTimeout(60);await p.waitForTimeout(600);const n=await E(()=>Object.keys(KK.W.items).length+':'+KK.W.night);await p.reload();await p.waitForFunction(()=>window.KK?.V&&Object.keys(KK.V).length>50);T('Laden',[n,await E(()=>Object.keys(KK.W.items).length+':'+KK.W.night)]);
await ende(b);
