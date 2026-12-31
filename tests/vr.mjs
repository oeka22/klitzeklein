import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(360,280,true);
const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await p.waitForSelector('#vr:not([hidden])');await E(()=>{dev.position.set(.2,1.5,.3);dev.controllers.right.position.set(.4,1.2,0);dev.controllers.left.position.set(0,1.1,0);
 window.V3=KK.T.Vector3;window.F=(t,n=0)=>Object.values(KK.W.items).filter(i=>i.type===t&&i.place==='home')[n];
 // Weltpunkt -> lokaler Raum der Brille
 window.toL=v=>KK.rig.worldToLocal(v.clone());window.put=(v,s='right')=>{const l=toL(v);dev.controllers[s].position.set(l.x,l.y,l.z)};
 window.aimAt=(v,s='right')=>{const l=toL(v),c=dev.controllers[s];const h=KK.hands.find(h=>h.src?.handedness===s);const from=new V3(c.position.x,c.position.y,c.position.z);const m=new KK.T.Matrix4().lookAt(from,l,new V3(0,1,0));const q=new KK.T.Quaternion().setFromRotationMatrix(m);c.quaternion.set(q.x,q.y,q.z,q.w)}});
await p.click('#vr');await W(4000);
const pruefung={
 'Session':x=>x[0]&&x[1]>3&&x[3],
 'nah gegriffen':x=>x[0]==="apfel",
 'gefuettert':x=>x===1,
 'Kuehlschrank per Strahl':x=>x===true,
 'Tafel':x=>x===1,
 'lebensgross':x=>x[0]==="life"&&x[1]>.45&&x[1]<=1.5,
 'teleport':x=>x.weg<.2,
 'zurueck':x=>x===1,
 'klein':x=>x[0]==="doll"&&x[1]>1.9,
 'Hand':x=>x[0],
 'Pinch haelt':x=>x[0]==="teddy",
 'Ende':x=>!x[0]&&x[1]===1&&x[2]===0,
};
const T2=(n,x)=>pruefe(n,x===1,x);
const T=(n,x)=>pruefe(n,!!pruefung[n](x),x);
T('Session',await E(()=>[KK.R.xr.isPresenting,KK.rig.scale.x,KK.rig.position.toArray(),KK.leiste.visible&&!KK.panel.visible,KK.hands.map(h=>h.src?.handedness),KK.R.info.render.calls]));

const trig=(v,s='right')=>E(([v,s])=>dev.controllers[s].updateButtonValue('trigger',v),[v,s]);
await E(()=>put(KK.wp(KK.V[F('apfel',1).id])));await W(700);await E(()=>{const h=KK.hands.find(h=>h.src?.handedness==='right'),D=toL(KK.wp(KK.V[F('apfel',1).id])).sub(toL(h.tip())),l=dev.controllers.right.position;window.OFF=D;l.set(l.x+D.x,l.y+D.y,l.z+D.z)});await W(900);await trig(1);await W(1200);
T('nah gegriffen',await E(()=>[...KK.held.keys()].map(i=>KK.W.items[i].type)));
await E(()=>put(KK.mouth(F('figur'))));await W(900);await trig(0);await W(900);
T('gefuettert',await E(()=>Object.values(KK.W.items).filter(i=>i.type==='apfel'&&i.place==='home').length));
// Strahl: erst ins Zimmer zoomen, dann den Kuehlschrank kurz antippen
/* der Kühlschrank steht links, dort liegen sonst die festen Knöpfe davor */await E(()=>KK.C2.knopfW=-24);
for(let i=0;i<2;i++){
await E(()=>{dev.controllers.right.position.set(-.1,1.02,.2);aimAt(KK.wp(KK.V[F('kuehlschrank').id]).add(new V3(0,1.6,.4)))});await W(900);
/* Loslassen, sobald der Druck angekommen ist, sonst wird auf langsamen Rechnern ein Festhalten daraus */await E(()=>new Promise(r=>{const h=KK.hands.find(h=>h.src?.handedness==='right'),d=h.down;h.down=function(){d.call(h);h.down=d;dev.controllers.right.updateButtonValue('trigger',0);r()};dev.controllers.right.updateButtonValue('trigger',1)}));await W(1200);
if(i&&!await E(()=>F('kuehlschrank').s.on))console.log(JSON.stringify(await E(()=>{const h=KK.hands.find(h=>h.src?.handedness==='right');const t=h.target();return[!!h.onPanel(),t?.it?.type,t?.near,t?.p,h.tip().toArray(),KK.W.items[Object.keys(KK.W.items)[0]]&&document.querySelector('#sel b')?.textContent]})));
if(!i){await W(600);await p.waitForFunction(()=>!KK.vrZ,null,{timeout:20000});await W(300);const z=await E(()=>[KK.focusRaum?.(),F('kuehlschrank').s.on,KK.vr().s]);pruefe('Antippen zoomt zuerst ins Zimmer',!z[1]&&z[2]<5,z)}else T('Kuehlschrank per Strahl',await E(()=>F('kuehlschrank').s.on));
}
await E(()=>KK.C2.knopfW=24);
// Tafel: als eigene Figur hinein
await E(()=>KK.leiste.children[2].userData.f());await W(700);
const press=l=>E(l=>{const b=KK.pbtn.find(b=>b.k.startsWith(l));if(!b)return'fehlt '+l;const v=KK.panel.localToWorld(new V3(((b.x+b.w/2)/896-.5)*.56,(.5-(b.y+32)/992)*.62,0));aimAt(v);return 1},l);
await E(()=>KK.leiste.children[1].userData.f());await W(2500);
T('lebensgross',await E(()=>[KK.mode,KK.rig.scale.x,KK.wp(KK.R.xr.getCamera()).toArray()]));await E(()=>dev.quaternion.set(0,.35,0,.94));await W(700);await E(()=>dev.quaternion.set(0,0,0,1));await W(500);
await E(()=>{KK.C2.sprung=true;KK.panel.visible=false;});for(const[x,z]of[[-4.2,1.2],[-4,2],[-6.6,2],[-3.6,1.6],[-5.2,2.1],[-6.8,1.4]]){await E(([x,z])=>{window.ZP=[x,z];aimAt(new V3(x,.1,z))},[x,z]);await W(700);if(await E(()=>{const t=KK.hands.find(h=>h.src?.handedness==='right').target();return t&&!t.it&&t.p.y<.15}))break}const ziel=await E(()=>{const h=KK.hands.find(h=>h.src?.handedness==='right'),t=h.target();return[!!h.onPanel(),t?.it?.type,t?.p,t?.near]});/* direkt auslösen: das Testbild läuft zu langsam für einen kurzen Druck */await E(()=>{const h=KK.hands.find(h=>h.src?.handedness==='right');KK.leiste.visible=false;h.down();h.up()});await W(3500);
T('teleport',await E(()=>{const c=KK.wp(KK.R.xr.getCamera());return{weg:Math.hypot(c.x-ZP[0],c.z-ZP[1]),c:c.toArray(),ZP}}));
// Welt ziehen im Puppenhausmodus + Handtracking
await E(()=>KK.leiste.children[1].userData.f());await W(2500);await E(()=>{KK.panel.visible=true;KK.openSheet('orte')});await W(500);
T('klein',await E(()=>[KK.mode,KK.rig.scale.x]));
// Rückgängig über die Tafel, danach im Editor bis "Neue Figur" blättern
{const n=await E(()=>KK.hist.length);T2('Tafel: Rückgängig',await press('Rückgängig'));await W(900);await trig(1);await W(400);await trig(0);await W(900);pruefe('VR: Rückgängig',n-1===await E(()=>KK.hist.length),n)}
await press('Figur');await W(900);await trig(1);await W(400);await trig(0);await W(900);
await E(()=>{KK.select(F('figur').id);KK.umTab('wer')});await W(500);
for(let i=0;i<4&&await press('Platz für noch eine')!==1;i++){await press('▼');await W(900);await trig(1);await W(400);await trig(0);await W(900)}
pruefe('VR: Figurenmenü bis unten erreichbar',await press('Platz für noch eine')===1,await E(()=>[KK.phase,KK.pbtn.map(b=>b.k)]));
await E(()=>{const c=document.createElement('canvas');c.width=896;c.height=992;c.getContext('2d').drawImage(KK.panel.material.map.image,0,0);window.png=c.toDataURL()});(await import('fs')).writeFileSync('panel.png',Buffer.from((await E(()=>png)).split(',')[1],'base64'));
// Figur mit dem Strahl losschicken
await E(()=>{const o=Object.values(KK.W.items).find(i=>i.id===KK.ich().id);window.OMA=o.id;KK.goPlace('home')});await W(1500);
await E(()=>{dev.controllers.right.position.set(.05,1.35,.1);aimAt(new V3(1.6,.1,1.5))});await W(900);await E(()=>{const h=KK.hands.find(h=>h.src?.handedness==='right');KK.panel.visible=KK.leiste.visible=false;h.down();h.up()});await W(900);
{const g=await E(()=>KK.walkers.has(OMA));await W(3500);const q=await E(()=>KK.wp(KK.V[OMA]).toArray());pruefe('VR: Figur per Strahl losschicken',g||Math.abs(q[0]-1.6)<.5,[g,q])}
await E(()=>{dev.primaryInputMode='hand'});await W(1500);await E(()=>{const l=toL(KK.wp(KK.V[F('teddy').id]).add(new V3(0,.1,0)));dev.hands.right.position.set(l.x,l.y,l.z)});await W(1200);
const d=await E(()=>{const h=KK.hands.find(h=>h.src?.handedness==='right');const t=h.tip(),g=KK.wp(KK.V[F('teddy').id]).add(new V3(0,.1,0));const l=dev.hands.right.position,D=toL(g).sub(toL(t));dev.hands.right.position.set(l.x+D.x,l.y+D.y,l.z+D.z);return[!!h.src.hand,t.toArray()]});T('Hand',d);await W(900);
await E(()=>dev.hands.right.updatePinchValue(1));await W(1300);T('Pinch haelt',await E(()=>[...KK.held.keys()].map(i=>KK.W.items[i].type)));await E(()=>dev.hands.right.updatePinchValue(0));await W(800);
await E(()=>KK.R.xr.getSession().end());await W(1500);T('Ende',await E(()=>[KK.R.xr.isPresenting,KK.rig.scale.x,KK.held.size]));
await ende(b);
