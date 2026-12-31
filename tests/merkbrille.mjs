// Merkspiele in der Brille: Zeigefinger und Griff zusammen gedrückt zählen als ein Druck, alles richtig gibt den Punkt
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(360,280,true);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);let z;
await p.waitForSelector('#vr:not([hidden])');await E(()=>{window.V3=KK.T.Vector3;dev.position.set(0,1.55,.3);window.RC=dev.controllers.right;RC.position.set(.2,1.2,.1);window.w=ms=>new Promise(r=>setTimeout(r,ms));
 window.bis=async(f,ms=15000)=>{const t=performance.now();while(!f()&&performance.now()-t<ms)await w(60);return!!f()};
 window.beide=async f=>{const s=KK.spiel;await bis(()=>s.kn.find(k=>f(k)));const k=s.kn.find(k=>f(k)),g=s.taf.geometry.parameters;if(!k)return false;s.taf.updateMatrixWorld(true);const q=s.taf.localToWorld(new V3(((k.x+k.w/2)/1024-.5)*g.width,(.5-(k.y+k.h/2)/700)*g.height,0)),l=KK.rig.worldToLocal(q),c=RC,m=new KK.T.Matrix4().lookAt(new V3(c.position.x,c.position.y,c.position.z),l,new V3(0,1,0)),r=new KK.T.Quaternion().setFromRotationMatrix(m);c.quaternion.set(r.x,r.y,r.z,r.w);await bis(()=>s.hov===k.l,4000);await w(400);c.updateButtonValue('trigger',1);c.updateButtonValue('squeeze',1);await w(300);c.updateButtonValue('trigger',0);c.updateButtonValue('squeeze',0);await w(300);return true}});
await p.click('#vr');await W(4000);
for(const[art,ort]of[['arzt','praxis'],['kellner','restaurant']]){
 z=await E(async([art,ort])=>{KK.panel.visible=false;KK.kostGeben(art);KK.goPlace(ort);KK.setMode('life');await w(2000);KK.blaseZu?.();for(let i=0;i<12&&!KK.spiel;i++){KK.miniSpiel(art);await w(900)}await bis(()=>KK.spiel?.k?.ph==='da');const s=KK.spiel,k=s.k;k.merk=.01;await bis(()=>k.merk<=0&&s.kn.length>3);
  const name=x=>art==='arzt'?KK.GEHT.arzt.find(a=>a[0]===x)[1]:KK.D[x].n,L=KK.L||(t=>t),r=[];
  for(const x of k.need)r.push(await beide(q=>q.l===L(name(x))));if(art==='kellner')r.push(await beide(q=>q.l===L('Servieren')));await w(300);const o=[r.every(Boolean),k.fehler,s.z,s.erg[0]];KK.spZu();await w(1200);return o},[art,ort]);
 pruefe('Brille '+art+': Zeigefinger und Griff zusammen, alles richtig, Punkt',z.join()==='true,0,1,true',z)}
// Auswahl: jedes Bild ist da, auch gleich nach einer Auswahl. Servieren steht als Haken allein unten
for(const[art,ort]of[['kellner','restaurant'],['friseur','friseur']]){
 z=await E(async([art,ort])=>{KK.kostGeben(art);KK.goPlace(ort);KK.setMode('life');await w(1500);KK.blaseZu?.();for(let i=0;i<12&&!KK.spiel;i++){KK.miniSpiel(art);await w(900)}await bis(()=>KK.spiel?.k?.ph==='da');const s=KK.spiel,k=s.k;k.merk=.01;await bis(()=>k.merk<=0&&s.kn.length>1);if(art==='friseur'){s.waehl('waschen');await w(300)}
  const F=KK.L('Fertig'),S=KK.L('Servieren'),wahl=()=>s.kn.filter(q=>q.l!==F&&q.l!==S),leer=()=>{const x=s.taf.material.map.image.getContext('2d');return wahl().filter(q=>{const d=x.getImageData(q.x+q.w/2-45,q.y+12,90,90).data,f=new Set;for(let i=0;i<d.length;i+=16)f.add(d[i]+'_'+d[i+1]+'_'+d[i+2]);return f.size<12}).map(q=>q.l)};
  await bis(()=>wahl().length>2&&!leer().length,12000);const a=leer(),n=wahl().length;let b=[],u=true;if(art==='kellner'){for(const t of k.wahl.slice(0,2)){s.waehl(t);await w(500);b.push(...leer())}const q=s.kn.find(q=>q.l===S);u=!!q&&wahl().every(o=>o.y+o.h<=q.y)}
  const r=[a,b,n>2,u];window.BILDDA=1;return r},[art,ort]);pruefe('Brille '+art+': alle Bilder in der Auswahl, Servieren allein unten',!z[0].length&&!z[1].length&&z[2]&&z[3],z);
 if(process.env.BILD){const u=await E(()=>KK.spiel.taf.material.map.image.toDataURL());(await import('fs')).writeFileSync(process.env.BILD+'/tafel_'+art+'.png',Buffer.from(u.split(',')[1],'base64'))}
 await E(async()=>{KK.spZu();await w(1200)})}
await ende(b);
