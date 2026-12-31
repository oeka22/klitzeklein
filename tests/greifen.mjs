/* Brille in Lebensgröße: Zeigefinger-Knopf greift, lässt los, zieht vorwärts, wirft und gibt weiter */
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(360,280,true);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await p.waitForSelector('#vr:not([hidden])');
await E(()=>{dev.position.set(0,1.5,0);const c=dev.controllers;c.right.position.set(.25,1.1,-.3);c.left.position.set(-.25,1.1,-.3);window.V3=KK.T.Vector3;window.H=s=>KK.hands.find(h=>h.src?.handedness===s);window.kopf=()=>KK.wp(KK.R.xr.getCamera()).toArray();window.trig=(v,s='right')=>c[s].updateButtonValue('trigger',v);
 /* Hand in Schritten bewegen, so schnell wie Bilder kommen */
 window.schub=async(s,dx,dy,dz,n=12)=>{for(let i=0;i<n;i++){const q=c[s].position;q.set(q.x+dx/n,q.y+dy/n,q.z+dz/n);await new Promise(f=>setTimeout(f,60))}};
 window.halte=(id,s)=>{const D=KK.rig.worldToLocal(KK.wp(KK.V[id]).add(new V3(0,.05,0))).sub(KK.rig.worldToLocal(H(s).tip())),q=c[s].position;q.set(q.x+D.x,q.y+D.y,q.z+D.z)};
 KK.setMode('life')});
await p.click('#vr');await W(4000);await E(()=>{KK.panel.visible=false;KK.blaseZu();KK.life.yaw=0;KK.rig.rotation.y=0;KK.rig.position.set(0,KK.rig.position.y,1.6)});await W(1200);
let a=await E(()=>[KK.mode,...kopf()]),z;pruefe('Lebensgröße',a[0]==='life',a);
const ziel=()=>E(()=>{dev.controllers.right.quaternion.set(.35,0,0,.94);dev.controllers.right.position.set(.25,1.2,-.45)});
await ziel();await W(500);
a=await E(()=>kopf());await E(async()=>{trig(1);await new Promise(f=>setTimeout(f,250));await schub('right',.32,0,0,14)});z=await E(()=>[kopf(),!!H('right').pull,KK.held.size]);
pruefe('Ziehen: Knopf halten und Hand bewegen bewegt mich entgegen',z[0][0]<a[0]-.35&&z[1]&&!z[2],[a,z]);
await E(()=>trig(0));await W(1600);const e1=await E(()=>kopf());await W(700);const e2=await E(()=>kopf());pruefe('Loslassen: gleitet aus und steht',Math.hypot(e1[0]-e2[0],e1[2]-e2[2])<.03&&!await E(()=>!!H('right').pull),[e1,e2]);
a=await E(()=>kopf());await E(()=>{const h=H('right');h.down();h.up()});await W(1200);z=await E(()=>kopf());pruefe('Boden antippen springt nicht mehr',Math.hypot(z[0]-a[0],z[2]-a[2])<.05,[a,z]);
/* Greifen und Loslassen */
await E(()=>{const id=window.ID='testball';const k=kopf();KK.dispatch({t:'add',item:{id,type:'ball',place:'home',p:[k[0]+.3,.12,k[2]-.5],r:0,s:{}}},'still')});await W(600);await E(()=>halte(ID,'right'));await W(700);await E(()=>halte(ID,'right'));await W(500);
await E(()=>trig(1));await W(900);z=await E(()=>[...KK.held.keys()]);pruefe('Knopf halten nimmt das Ding',z.includes('testball'),z);
await E(()=>schub('right',-.05,.25,0,8));await W(400);
await E(()=>{const q=H('right').g.position;dev.controllers.left.position.set(q.x-.03,q.y,q.z)});await W(600);await E(()=>trig(1,'left'));await W(600);await E(()=>trig(0));await W(500);z=await E(()=>[H('left').hold?.id,H('right').hold?.id,[...KK.held.keys()]]);pruefe('Von Hand zu Hand geben',z[0]==='testball'&&!z[1]&&z[2].length===1,z);
await E(()=>trig(0,'left'));await W(1200);z=await E(()=>[KK.held.size,KK.W.items.testball?.slot,KK.schilder.map(m=>m.visible),KK.schilder[1].userData.ak,KK.schilder[4].userData.ak]);pruefe('Losgelassen bleibt es in der linken Hand, Schilder mit Taste und Aktion',z[0]===0&&z[1]==='hand2'&&z[2][1]&&!z[2][0]&&z[2][4]&&z[3]==='ablegen'&&z[4]==='tasche',z);if(process.env.BILD)await p.screenshot({path:process.env.BILD+'/schild.png'});
await E(async()=>{dev.controllers.left.updateButtonValue('y-button',1);await new Promise(f=>setTimeout(f,300));dev.controllers.left.updateButtonValue('y-button',0)});await W(900);z=await E(()=>[KK.held.size,KK.W.items.testball?.parent,KK.W.items.testball?.p,KK.schilder.map(m=>m.visible)]);pruefe('Y legt es ab',z[0]===0&&z[1]!==await E(()=>KK.av)&&z[2]&&!z[3].some(Boolean),z);
/* Werfen: Schwung bestimmt die Weite */
z=await E(()=>{const id=ID;KK.grab(id,0);const k=kopf();KK.V[id].position.copy(KK.V[id].parent.worldToLocal(new V3(k[0],1,k[2]-.6)));KK.V[id].updateMatrixWorld(true);const p0=KK.wp(KK.V[id]).toArray();KK.life.x=k[0];const r=KK.werfen(id,new V3(2.4,1.5,0));return[r,p0,KK.wuerfe.size]});for(let i=0;i<40&&await E(()=>KK.wuerfe.size);i++)await W(500);const q=await E(()=>[KK.wp(KK.V[ID]).toArray(),KK.wuerfe.size,KK.held.size,KK.W.items[ID].p]);
pruefe('Mit Schwung geworfen fliegt es weg und bleibt liegen',z[0]&&z[2]===1&&q[0][0]-z[1][0]>.7&&q[1]===0&&!q[2]&&q[0][1]<1,[z,q]);
z=await E(()=>KK.werfen(ID,new V3(.4,0,0)));pruefe('Ruhig losgelassen fliegt nichts',z===false,z);
await ende(b);
