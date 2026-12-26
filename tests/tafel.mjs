// Menütafel in der Brille: Bilder statt Wörter, Foto, Freunde
import fs from'fs';import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(360,280,true);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await p.waitForSelector('#vr:not([hidden])');await E(()=>{dev.position.set(.2,1.5,.3);dev.controllers.right.position.set(.4,1.2,0);dev.controllers.left.position.set(0,1.1,0)});await p.click('#vr');await W(4000);
for(const t of['kiste','figur','shop','freunde','kochen']){await E(t=>{KK.goPlace('home');if(t==='kochen')KK.kochen(Object.values(KK.W.items).find(i=>i.type==='herd'&&i.place==='home').id);else KK.openSheet(t)},t);await W(1200);await p.waitForFunction(()=>!KK.xrQ.length,null,{timeout:60000});await W(700);
 const z=await E(()=>({n:KK.pbtn.length,b:Object.values(KK.xrB).filter(Boolean).length,u:KK.panel.material.map.image.toDataURL()}));fs.writeFileSync('t_'+t+'.png',Buffer.from(z.u.split(',')[1],'base64'));pruefe('Tafel '+t+' hat Knöpfe und Bilder',z.n>8&&z.b>4,[z.n,z.b])}
await E(()=>{localStorage.removeItem('klitzeklein-2-fotos');KK.xrFoto()});await W(600);
const f=await E(()=>KK.fotos()[0]);pruefe('Foto in der Brille landet im Album',f?.length>4000,f?.length);if(f)fs.writeFileSync('t_foto.jpg',Buffer.from(f.split(',')[1],'base64'));
pruefe('Brille läuft weiter',await E(async()=>{const a=KK.R.info.render.frame;await new Promise(r=>setTimeout(r,1500));return KK.R.info.render.frame>a&&KK.R.xr.isPresenting&&KK.R.xr.enabled}));
await ende(b);
