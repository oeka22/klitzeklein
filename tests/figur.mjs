// In eine Figur schlüpfen: Bildschirm (Handy) und VR (Armschwung, selbst essen)
import{open,pruefe,ende}from'./browser.mjs';
const helfer=()=>{window.F=(t,n=0)=>Object.values(KK.W.items).filter(i=>i.type===t&&i.place==='home')[n];window.N=n=>Object.values(KK.W.items).find(i=>i.name===n);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.04);KK.step(.001);KK.R.render=r;KK.rig.parent.updateMatrixWorld(true);KK.cam.updateMatrixWorld()}};
{const{b,p}=await open(390,760,false,{hasTouch:true,isMobile:true});const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);await E(helfer);await E(()=>{KK.R.setAnimationLoop(null);KK.select(N('Liya').id)});await W(50);
 pruefe('Knopf nennt Figur',await p.textContent('#mode')==='Als Liya rein',await p.textContent('#mode'));
 await p.click('#mode');await E(()=>run(60));
 let z=await E(()=>({av:KK.av===N('Liya').id,vis:KK.V[KK.av].userData.vis.visible,auge:KK.wp(KK.cam).y,parent:N('Liya').parent,stick:!document.querySelector('#stick').hidden,pos:N('Liya').p}));
 pruefe('Liya: Puppensicht',z.av&&!z.vis&&Math.abs(z.auge-.1-await E(()=>KK.eyeH()))<.03&&!z.parent&&z.stick,z);
 await p.screenshot({path:'f1.png'});
 const s=await(await p.$('#stick')).boundingBox();const v=await E(()=>[KK.life.x,KK.life.z,KK.life.yaw]);
 await p.mouse.move(s.x+58,s.y+58);await p.mouse.down();await p.mouse.move(s.x+58,s.y+6,{steps:3});await E(()=>run(12));const n=await E(()=>[KK.life.x,KK.life.z]);await p.screenshot({path:'f2.png'});await p.mouse.up();pruefe('Laufkreis losgelassen',await E(()=>KK.joy.y===0));
 pruefe('Laufkreis bewegt',Math.hypot(n[0]-v[0],n[1]-v[1])>.15,[v,n]);
 const w=await E(()=>{KK.life.x=KK.lifeT.x=-5.2;KK.life.z=KK.lifeT.z=1.3;KK.life.yaw=Math.PI/2;KK.joy.y=-1;run(120);const x=KK.life.x;KK.joy.y=0;return x});pruefe('Wand hält auf',w>-7.5&&w<-6,w);
 const d=await E(()=>{KK.life.x=KK.lifeT.x=-3.6;KK.life.z=KK.lifeT.z=1.4;KK.life.yaw=-Math.PI/2;KK.joy.y=-1;run(60);KK.joy.y=0;return KK.life.x});pruefe('Durch die Tür',d>-1.8,d);
 {const h=await E(()=>{KK.life.x=KK.lifeT.x=7;KK.life.z=KK.lifeT.z=-1.9;KK.life.y=.1;KK.life.yaw=Math.PI/2;KK.joy.y=-1;run(75);const o=KK.life.y;KK.life.yaw=-Math.PI/2;run(75);KK.joy.y=0;return[o,KK.life.y]});pruefe('Selbst die Treppe rauf und runter',Math.abs(h[0]-2.85)<.05&&h[1]<.4,h)}
 pruefe('Nichts davon in Rückgängig',await E(()=>KK.hist.length)===0,await E(()=>KK.hist.length));
 pruefe('Selbst essen',await E(()=>{const a=F('banane').id;KK.self(a);return!KK.W.items[a]}));
 pruefe('Geht mit in die Schule',await E(()=>{KK.goPlace('schule');run(5);return N('Liya').place})==='schule');
 await E(()=>{KK.select(N('Frau Lind').id)});await W(50);pruefe('Bewohner: nur reden, nicht reinschlüpfen',await p.$$eval('#sel button',l=>l.map(b=>b.textContent).join())==='Reden');await E(()=>{KK.enter?.(N('Frau Lind').id);run(3)});pruefe('Ich bleibe Liya',await E(()=>KK.av===N('Liya').id));await p.click('#sel button:has-text("Reden")');await E(()=>run(3));pruefe('Reden öffnet die Sprechblase',await E(()=>KK.blase?.id===N('Frau Lind').id));await E(()=>KK.blaseZu());
 await p.screenshot({path:'f3.png'});
 await p.click('#mode');await E(()=>run(40));pruefe('Zurück im Puppenhaus',await E(()=>!KK.av&&KK.V[N('Liya').id].userData.vis.visible&&KK.mode==='doll'));
 const knopf=async t=>{await E(t=>KK.select(Object.values(KK.W.items).find(i=>i.type===t&&i.place==='schule').id),t);await W(50);return p.$$eval('#sel button',l=>l.map(b=>b.textContent))};
 pruefe('Möbel und Figuren nicht einpackbar',!(await knopf('schultisch')).includes('Einpacken')&&!(await knopf('teddy')).includes('Einpacken')&&!(await knopf('figur')).includes('Einpacken'));
 for(const n of['Juri','Oma Rosi','Pia'])pruefe('Startplatz '+n,await E(n=>{const it=N(n);KK.goPlace(it.place);const q=KK.standAt(it.id);return q.y<.2&&Math.abs(q.x)<11},n));
 pruefe('Nur eine Ansicht für Figuren',await E(()=>{KK.dispatch({t:'world',k:'style',v:'puppe'},'still');run(2);return!!KK.V[N('Liya').id].userData.vis.userData.rig.anime&&(KK.openSheet('mehr'),1)})&&!/Puppe/.test(await(async()=>{await W(60);const x=await p.textContent('#sheet');await E(()=>KK.openSheet(null));return x})()));
 await b.close()}
{const{b,p}=await open(360,280,true);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);await E(helfer);await p.waitForSelector('#vr:not([hidden])');
 await E(()=>{dev.position.set(0,1.6,0);dev.controllers.right.position.set(.2,1.1,-.25);dev.controllers.left.position.set(-.2,1.1,-.25);KK.select(N('Liya').id);KK.setMode('life')});await p.click('#vr');await p.waitForFunction(()=>KK.leiste.visible,null,{timeout:30000});await W(1200);
 let z=await E(()=>({s:KK.rig.scale.x,y:KK.wp(KK.R.xr.getCamera()).y,p:KK.wp(KK.R.xr.getCamera()).toArray(),yaw:KK.life.yaw}));pruefe('VR: Augenhöhe wie ein Erwachsener, auch als Kind',Math.abs(z.y-.1-1.42)<.05&&await E(()=>KK.eyeH())<1,z);
 await W(1500);let r=await E(()=>KK.wp(KK.R.xr.getCamera()).toArray());pruefe('VR: Ruhige Hände, kein Laufen',Math.hypot(r[0]-z.p[0],r[2]-z.p[2])<.02,[z.p,r]);
 await E(()=>{const t0=performance.now();window.iv=setInterval(()=>{const a=Math.sin((performance.now()-t0)/1000*7)*.17;dev.controllers.right.position.z=-.25+a;dev.controllers.left.position.z=-.25-a},8)});for(let i=0;i<14;i++){await W(500);const c=await E(()=>KK.wp(KK.R.xr.getCamera()).toArray());if(i>1&&Math.hypot(c[0]-r[0],c[2]-r[2])>.4)break}
 const q=await E(()=>{clearInterval(iv);return[KK.wp(KK.R.xr.getCamera()).toArray(),KK.swing.v,KK.V[KK.av].position.toArray(),KK.life.yaw]});
 const dx=q[0][0]-r[0],dz=q[0][2]-r[2],vor=-(Math.sin(z.yaw)*dx+Math.cos(z.yaw)*dz);pruefe('VR: Armschwung läuft vorwärts',vor>.25,[r,q,vor]);
 await W(2600);const e1=await E(()=>KK.wp(KK.R.xr.getCamera()).toArray());await W(700);const e2=await E(()=>KK.wp(KK.R.xr.getCamera()).toArray());pruefe('VR: Stopp nach dem Schwingen',Math.hypot(e1[0]-e2[0],e1[2]-e2[2])<.02,[e1,e2]);
 pruefe('VR: Zum Mund führen',await E(()=>{const id=F('banane').id;KK.grab(id,0);const c=KK.R.xr.getCamera();KK.V[id].position.copy(c.localToWorld(new KK.T.Vector3(0,-.1,-.1)));KK.drop(id);return!KK.W.items[id]}));
 await p.screenshot({path:'f4.png'});
 await ende(b)}
