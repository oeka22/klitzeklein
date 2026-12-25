// Große Orte: Laufbefehle, Treppen, Bauen, Haustiere, Umzug alter Spielstände
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(1000,760);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
const helfer=()=>{KK.R.setAnimationLoop(null);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.04);KK.R.render=r;KK.step(.001)};window.N=n=>Object.values(KK.W.items).find(i=>i.name===n);window.I=(t,k)=>Object.values(KK.W.items).filter(i=>i.type===t&&i.place===k);window.pos=id=>KK.wp(KK.V[id]).toArray();window.snap=()=>JSON.stringify([Object.keys(KK.W.rooms).sort().map(k=>KK.W.rooms[k]),KK.W.found,...Object.keys(KK.W.items).sort().map(k=>{const i=KK.W.items[k];const T=KK.D[i.type].pet;return[i.id,i.type,i.place,!T&&i.parent,i.slot,!T&&i.p,!T&&i.r,Object.entries(i.s||{}).filter(e=>e[1]).sort(),i.look,i.name]})])};
await E(helfer);
// Alle Zimmer jedes Ortes sind zu Fuß erreichbar
pruefe('Wege zwischen allen Zimmern',await E(()=>{const bad=[];for(const k of['home','schule','laden','platz','wald']){KK.goPlace(k);const l=KK.raeume(k),q=r=>({x:r.c*(k==='platz'||k==='wald'?7:5),z:1.3,f:r.f});for(const a of l)for(const c of l)if(!KK.weg(k,q(a),q(c)))bad.push(a.id+'>'+c.id)}KK.goPlace('home');return bad}).then(x=>(globalThis.x=x,!x.length)),globalThis.x);
pruefe('Alle sitzenden Figuren kommen los',await E(()=>{const bad=[];for(const i of Object.values(KK.W.items).filter(i=>i.type==='figur')){let r=i;while(r.parent)r=KK.W.items[r.parent];KK.goPlace(r.place);const v=KK.wp(KK.V[i.id]),f=r.place==='platz'||r.place==='wald'?0:Math.max(0,Math.floor((v.y+.4)/2.75));if(!KK.weg(r.place,{x:v.x,z:v.z,f},{x:0,z:3,f:0}))bad.push(i.name)}KK.goPlace('home');return bad}).then(x=>(globalThis.x=x,!x.length)),globalThis.x);
// Mit der Maus: Mila antippen, Boden antippen
const klick=async(x,y,z)=>{const q=await E(([x,y,z])=>{const v=new KK.T.Vector3(x,y,z).project(KK.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},[x,y,z]);await p.mouse.click(...q);await W(40)};
await E(()=>{KK.setPlaceNow();run(2)});await klick(...await E(()=>{const v=KK.V[N('Mila').id].userData.vis.getObjectByName('head');return KK.wp(v).toArray()}));
pruefe('Mila gewählt',await p.textContent('#sel b')==='Mila');await E(()=>run(30));
const h0=await E(()=>KK.hist.length);await klick(1.2,.1,1.2);pruefe('Mila läuft los',await E(()=>KK.walkers.size>=1&&KK.walkers.has(N('Mila').id)));await E(()=>run(8));const m=await E(()=>pos(N('Mila').id));await E(()=>run(140));
let z=await E(()=>[pos(N('Mila').id),KK.walkers.has(N('Mila').id),KK.hist.length,document.querySelector('#sel b')?.textContent,N('Mila').parent]);pruefe('Mila kommt an',Math.hypot(z[0][0]-1.2,z[0][2]-1.2)<.35&&!z[1]&&z[2]===h0+1&&z[3]==='Mila',[m,z]);
await E(()=>{KK.undo();run(12)});pruefe('Laufen rückgängig',await E(()=>N('Mila').slot===0));
// In den 2. Stock, dabei über die Treppe
z=await E(()=>{const id=N('Mila').id;KK.gehe(id,-5,1.5,2);let hoch=0,q=0;for(let i=0;i<600&&KK.walkers.has(id);i++){run(1);const v=pos(id);if(v[1]>.7&&v[1]<2.5){hoch++;if(Math.abs(v[0]-5)>2.6)q++}}return[pos(id),hoch,q]});pruefe('Über die Treppen in den 2. Stock',Math.abs(z[0][1]-5.6)<.06&&Math.abs(z[0][0]+5)<.4&&z[1]>5&&!z[2],z);
z=await E(()=>{KK.select(N('Mila').id);const s=I('bett','home').at(-1),v=KK.seatPos(s,0);KK.befehl({p:v,n:new KK.T.Vector3(0,1,0),it:s});run(200);return[N('Mila').parent===s.id,N('Mila').slot]});pruefe('Läuft ins Bett',z[0]&&z[1]===0,z);
// Haustiere
z=await E(()=>{const s=snap();const b=I('busch','home').find(i=>i.s.pet);KK.use(b.id);run(20);const h=I('hase','home')[0];const r=[!!h,KK.W.found.hase,h&&pos(h.id)];return{r,s}});pruefe('Hase gefunden',z.r[0]&&z.r[1],z.r);
pruefe('Finden rückgängig',await E(s=>{KK.undo();run(3);return snap()===s},z.s));
z=await E(()=>{const b=I('busch','home').find(i=>i.s.pet);KK.use(b.id);run(20);const h=I('hase','home')[0];KK.select(N('Oma Rosi').id);KK.folgen(h.id);const o=N('Oma Rosi');KK.gehe(o.id,-5,1.2,1);run(420);const a=pos(o.id),c=pos(h.id);return[h.s.owner===o.id,a,c,Math.hypot(a[0]-c[0],a[2]-c[2]),a[1]-c[1]]});pruefe('Hase folgt Oma Rosi nach oben',z[0]&&z[3]<1.7&&Math.abs(z[4])<.1,z);
pruefe('Tier füttern',await E(()=>{const h=I('hase','home')[0],a=I('moehre','home')[0]??I('apfel','home')[1];KK.grab(a.id,'t');KK.V[a.id].position.copy(KK.mouth(h));KK.drop(a.id);return!KK.W.items[a.id]}));
z=await E(()=>{const r=[];for(const k of['schule','laden','platz','wald']){KK.goPlace(k);for(const i of Object.values(KK.W.items).filter(i=>i.place===k&&i.s?.pet))KK.use(i.id)}run(3);r.push(Object.keys(KK.W.found).length,KK.TIERE.length);KK.goPlace('home');KK.rufen('drache');run(3);r.push(I('drache','home').length);return r});pruefe('Alle zehn Tiere zu finden, Rufen geht',z[0]===10&&z[1]===10&&z[2]===1,z);
await W(30);
// Bauen
z=await E(()=>{KK.goPlace('home');KK.openSheet('bauen');return KK.plaetze('home')});pruefe('Bauplätze',z.length===3,z);
const vor=await E(()=>snap());await p.click('#sheet button:has-text("+ Erdgeschoss ganz links")');await W(40);await p.click('#sheet button:has-text("Kino")');await W(60);
z=await E(()=>{const r=KK.raeume('home').find(r=>r.type==='kino');run(3);return[!!r,r?.c,I('leinwand','home').length,!!KK.weg('home',{x:0,z:1,f:0},{x:-10,z:1.5,f:0})]});pruefe('Kino angebaut und begehbar',z[0]&&z[1]===-2&&z[2]===1&&z[3],z);
await p.click('#sheet button[aria-label="Farbe Wand 6"]');await W(40);pruefe('Tapete gewechselt',await E(()=>KK.raeume('home').find(r=>r.type==='kino').w===5));
z=await E(()=>{KK.bauen({c:1,f:3},'flur');KK.fit();return[KK.raeume('home').filter(r=>r.f===3).length,!!KK.weg('home',{x:0,z:1,f:0},{x:5,z:1.3,f:3}),KK.plaetze('home').some(s=>s.f===3)]});pruefe('3. Stock mit Treppe',z[0]===1&&z[1]&&z[2],z);await W(30);
await p.screenshot({path:'w1.png'});
await E(()=>{KK.gehe(N('Juri').id,-10,1.5,0);run(250)});await W(30);z=await E(()=>{const r=KK.raeume('home').find(r=>r.type==='kino'),m=N('Juri');const da=pos(m.id)[0]<-8;const s=snap(),n=KK.hist.length;KK.abreissen(r);const weg=!KK.W.rooms[r.id],lebt=!!N('Juri');return{da,weg,lebt,leinwand:I('leinwand','home').length,s,n}});await W(30);pruefe('Abreißen, Juri bleibt',z.da&&z.weg&&z.lebt&&!z.leinwand,[z.da,z.weg,z.lebt,z.leinwand]);
{const q=await E(o=>{const h=KK.hist.length;KK.undo();run(3);const A=JSON.parse(o.s),B=JSON.parse(snap()),d=[];for(let i=0;i<Math.max(A.length,B.length);i++)if(JSON.stringify(A[i])!==JSON.stringify(B[i]))d.push([A[i],B[i]]);return{d:d.slice(0,3),h,n:o.n,j:KK.hist.length}},z);pruefe('Abreißen rückgängig',!q.d.length&&q.j===q.n,q)}
await E(()=>{while(KK.hist.length>0&&KK.raeume('home').length>9)KK.undo()});pruefe('Alles Gebaute rückgängig',await E(()=>KK.raeume('home').length)===9);
pruefe('Einbauten im Bauen-Modus frei',await E(()=>KK.pick&&(KK.openSheet('bauen'),true)));
// Alter Spielstand zieht um
await E(()=>{const f={id:'aaaaaa1',type:'figur',place:'home',parent:null,slot:null,p:[-1,.1,1],r:0,s:{},name:'Selbstgemacht',look:{skin:'#ffdcc2',hair:'lang',hairC:'#2d1f1c',top:'shirt',topC:'#f2664f',botC:'#33507d',mouth:'froh'}},s={id:'aaaaaa2',type:'sofa',place:'home',parent:null,slot:null,p:[2,.1,-1.2],r:0,s:{}},h={id:'aaaaaa3',type:'hut',place:'home',parent:'aaaaaa1',slot:'head',p:[0,0,0],r:0,s:{}},g={id:'aaaaaa4',type:'teddy',place:'bag',parent:null,slot:null,p:[0,0,0],r:0,s:{}};window.stop();localStorage.clear();localStorage.setItem('klitzeklein-1',JSON.stringify({v:1,night:true,items:{[f.id]:f,[s.id]:s,[h.id]:h,[g.id]:g}}));window.saveOff=1;KK.W.v=0;const x=localStorage.setItem.bind(localStorage);Storage.prototype.setItem=()=>{}});
await p.reload();await p.waitForFunction(()=>window.KK?.V&&Object.keys(KK.V).length>50);await E(helfer);
z=await E(()=>{const i=N('Selbstgemacht');return[i?.p,KK.W.items.aaaaaa3?.parent,KK.W.items.aaaaaa2?.p,KK.W.items.aaaaaa4?.place,KK.W.night,KK.raeume('home').length,Object.values(KK.W.items).filter(i=>i.place==='home'&&i.type==='herd').length,I('klavier','schule').length]});pruefe('Alter Spielstand zieht um',z[0]&&Math.abs(z[0][0]+4)<.01&&z[1]==='aaaaaa1'&&Math.abs(z[2][0])<.01&&z[3]==='bag'&&z[4]&&z[5]===9&&z[6]===0&&z[7]===1,z);
await ende(b);
