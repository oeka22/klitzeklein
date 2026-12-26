// Fahrstuhl in der Brille: Schild antippen, Stockwerk wählen, mitfahren
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(+process.env.B||360,+process.env.H||280,true);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);let z;
await p.waitForSelector('#vr:not([hidden])');await E(()=>{window.V3=KK.T.Vector3;dev.position.set(.2,1.55,.3);window.RC=dev.controllers.right;RC.position.set(.4,1.1,.1);window.w=ms=>new Promise(r=>setTimeout(r,ms));
 window.ziel=q=>{const l=KK.rig.worldToLocal(new V3(...q)),f=new V3(RC.position.x,RC.position.y,RC.position.z),m=new KK.T.Matrix4().lookAt(f,l,new V3(0,1,0)),k=new KK.T.Quaternion().setFromRotationMatrix(m);RC.quaternion.set(k.x,k.y,k.z,k.w)};
 window.druck=async()=>{RC.updateButtonValue('trigger',1);await w(500);RC.updateButtonValue('trigger',0);await w(400)};
 window.bis=async(f,ms=15000)=>{const t=performance.now();while(!f()&&performance.now()-t<ms)await w(100);return!!f()};
 window.tafel=async l=>{const k=KK.pbtn.find(k=>k.k.startsWith(l));if(!k)return'fehlt: '+KK.pbtn.map(k=>k.k);ziel(KK.panel.localToWorld(new V3(((k.x+k.w/2)/896-.5)*.56,(.5-(k.y+32)/992)*.62,0)).toArray());await w(700);await druck();return'ok'}});
await p.click('#vr');await W(4000);
z=await E(async()=>{KK.panel.visible=false;KK.goPlace('laden');const i=Object.values(KK.W.items).find(i=>i.s?.eigen&&i.type==='figur');KK.dispatch({t:'put',id:i.id,place:'laden',parent:null,slot:null,p:[5.4,.1,1.2],r:Math.PI/2,d:0});await w(1500);KK.setMode('life');await w(3500);KK.panel.visible=false;const b=KK.LF.box.position;ziel([b.x,1.2,b.z]);await w(900);await druck();await bis(()=>KK.panel.visible,4000);await w(600);return[KK.mode,KK.panel.visible,KK.pbtn.map(k=>k.k)]});
pruefe('Auf den Fahrstuhl zeigen öffnet die Stockwerke',z[1]&&z[2].some(k=>k.startsWith('1. Stock')),z);await p.screenshot({path:'v-lift1.png'});
z=await E(async()=>{const t=await tafel('1. Stock'),a=await bis(()=>KK.fahrt?.ph===2),b=KK.wp(KK.cam).toArray();window.mitte=0;await bis(()=>KK.LF.y>1);return[t,a,b,KK.rig.position.y,KK.life.y,KK.LF.y]});
pruefe('In der Kabine nach oben',z[1]&&Math.abs(z[4]-z[5])<.2&&z[5]>1,z);await p.screenshot({path:'v-lift2.png'});
z=await E(async()=>{await bis(()=>!KK.fahrt,30000);await w(2500);return[!!KK.fahrt,KK.life.y,KK.wp(KK.cam).toArray(),KK.fade]});pruefe('Oben ausgestiegen',!z[0]&&Math.abs(z[1]-2.85)<.02&&Math.abs(z[2][1]-3.95)<1&&z[3]<=0,z);await p.screenshot({path:'v-lift3.png'});
await ende(b);
