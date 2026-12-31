// Brille: Die Welt steht immer auf Tischhöhe vor dem Spieler, auch wenn die Brille beim Start als App ihre Lage noch nicht kennt oder den Boden erst später erkennt. Konfetti, Schnee und Glühwürmchen bleiben klein
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(360,360,true,{userAgent:'Mozilla/5.0 (X11; Linux x86_64; Quest 3S) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/38.0 Chrome/136.0 VR Safari/537.36'});
await p.addInitScript(()=>{const o=XRFrame.prototype.getViewerPose;XRFrame.prototype.getViewerPose=function(...a){window.ersteLage??=performance.now();return window.ohneLage||performance.now()-window.ersteLage<1500?null:o.apply(this,a)};dev.position.set(0,1.6,0);
/* Die echte Brille braucht eine Weile, bis die Sitzung läuft. So lange rechnet die normale Ansicht weiter */const q=XRSession.prototype.requestReferenceSpace;XRSession.prototype.requestReferenceSpace=async function(...a){await new Promise(f=>setTimeout(f,900));return q.apply(this,a)}});
await p.goto('http://localhost:8099/?app=quest');await p.waitForFunction(()=>window.KK?.R?.xr?.isPresenting&&KK.XRS.t===0&&KK.XRS.y!==null&&KK.rig.scale.x>2,null,{timeout:90000});
const W=n=>p.waitForTimeout(n),E=f=>p.evaluate(f),tisch=()=>E(()=>{const r=KK.rig,s=r.scale.x,h=KK.XRS.y;return{unter:+(h+r.position.y/s).toFixed(2),kopf:+h.toFixed(2),mode:KK.mode}}),gut=z=>z.unter>.4&&z.unter<1.2;
await W(500);let z=await tisch();pruefe('Start als App: Karte steht unter Augenhöhe, obwohl die Lage zuerst fehlte',z.mode==='karte'&&gut(z),z);
await E(()=>dev.position.set(0,1.05,0));await W(1500);z=await tisch();pruefe('Boden neu erkannt: Karte zieht mit nach unten',gut(z)&&z.kopf<1.2,z);
await E(()=>{KK.rig.position.y=-KK.rig.scale.x*2.4});for(let i=0;i<30;i++){await W(400);z=await tisch();if(gut(z))break}pruefe('Karte über dem Kopf kommt von selbst wieder herunter',gut(z),z);
await E(()=>{KK.goPlace('home');dev.position.set(0,1.6,0)});await W(2000);z=await tisch();pruefe('Auch das Puppenhaus steht richtig',z.mode==='doll'&&gut(z),z);
await E(()=>{KK.rig.position.y=KK.rig.scale.x*-.4});await W(1500);z=await tisch();pruefe('Selbst tiefer oder höher gezogen bleibt es so, solange es nicht über dem Kopf hängt',Math.abs(z.unter-1.2)<.05,z);
const nah=()=>E(()=>({near:KK.cam.near,far:KK.cam.far,sitzung:KK.R.xr.getSession().renderState.depthNear}));z=await nah();pruefe('Nichts wird in der Nähe abgeschnitten, auch wenn der Start lange dauert',z.near<.06&&z.sitzung<.06&&z.far>1000,z);
/* Konfetti: scheinbare Größe in echten Metern */
z=await E(async()=>{const r=[];for(const k of[()=>KK.zurKarte('hometown'),()=>KK.goPlace('home'),()=>KK.setMode('life')]){k();await new Promise(f=>setTimeout(f,1500));const l=[];let S=KK.rig;while(S.parent)S=S.parent;S.traverse(o=>{if(o.isPoints&&o.visible&&o.userData.g)l.push(o.userData.g/KK.rig.scale.x,o.material.size)});r.push([KK.mode,KK.rig.scale.x,...l].map(v=>typeof v==='number'?+v.toFixed(3):v))}return r});
pruefe('Punkte in der Brille sind kleiner als 12 cm',z.every(q=>q.slice(2).every(v=>v<.12)),z);
await ende(b);
