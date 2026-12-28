// Elfmeter, Torwart, Angeln und Kuscheln in der Brille: nur mit bewegten Controllern gespielt
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(+process.env.B||360,+process.env.H||280,true);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);let z;
await p.waitForSelector('#vr:not([hidden])');await E(()=>{window.V3=KK.T.Vector3;dev.position.set(.2,1.55,.3);window.RC=dev.controllers.right;window.LC=dev.controllers.left;RC.position.set(.4,1.1,.1);LC.position.set(0,1.1,.1);window.w=ms=>new Promise(r=>setTimeout(r,ms));
 // Weltpunkt der Hand anfahren
 window.hin=(q,c=RC)=>{const l=KK.rig.worldToLocal(new V3(...q));c.position.set(l.x,l.y,l.z)};
 window.ziel=(q,c=RC)=>{const l=KK.rig.worldToLocal(new V3(...q)),f=new V3(c.position.x,c.position.y,c.position.z),m=new KK.T.Matrix4().lookAt(f,l,new V3(0,1,0)),k=new KK.T.Quaternion().setFromRotationMatrix(m);c.quaternion.set(k.x,k.y,k.z,k.w)};
 window.druck=async(c=RC)=>{c.updateButtonValue('trigger',1);await w(500);c.updateButtonValue('trigger',0);await w(400)};
 window.knopf=async n=>{const s=KK.spiel,k=s.kn.find(k=>k.l===n);if(!k)return'fehlt: '+s.kn.map(k=>k.l);const g=s.taf.geometry.parameters;s.taf.updateMatrixWorld(true);const q=s.taf.localToWorld(new V3(((k.x+k.w/2)/1024-.5)*g.width,(.5-(k.y+k.h/2)/700)*g.height,0));ziel(q.toArray());await w(500);await druck();await w(300);return'ok'};
 window.bis=async(f,ms=9000)=>{const t=performance.now();while(!f()&&performance.now()-t<ms)await w(100);return!!f()}});
await p.click('#vr');await W(4000);
// Elfmeter über das Schild am Tor
z=await E(async()=>{KK.panel.visible=false;KK.goPlace('sport');KK.setMode('life');await w(3500);await bis(()=>KK.spSch?.visible);const q=KK.wp(KK.spSch).toArray();ziel(q);await w(900);await druck();await bis(()=>KK.spiel);await w(1500);return[KK.spiel?.art,KK.rig.parent===KK.spiel?.S,KK.wp(KK.cam).toArray()]});
pruefe('Schild am Tor startet das Elfmeterschießen',z[0]==='tor'&&z[1]&&Math.abs(z[2][0])<.05&&Math.abs(z[2][2]-.66)<.06,z);await p.screenshot({path:'v-tor.png'});
z=await E(async()=>{let n=0;for(let i=0;i<14&&!n;i++){hin([.02,1,.55]);await w(250);for(let k=0;k<12;k++){hin([.02,.86+k*.004,.5-k*.09]);await w(16)}await w(300);if(KK.spiel.flug||KK.spiel.erg.length)n=1;hin([.3,1.2,.6]);await w(200)}const f=KK.spiel.flug;return[n,f&&[f.tx,f.ty]]});
pruefe('Armschwung schießt den Ball',z[0]===1,z);await bisRuhe();
async function bisRuhe(){await E(()=>bis(()=>!KK.spiel.flug,15000))}
z=await E(async()=>{for(let i=0;i<9&&KK.spiel.erg.length<5&&!KK.spiel.aus;i++){hin([.3,1.3,.6]);ziel([i%2?2:-2,1.3,-7]);await w(400);await druck();await bis(()=>!KK.spiel.flug,20000)}await bis(()=>KK.spiel.aus,15000);await w(900);return[KK.spiel.erg.length,KK.spiel.kn.map(k=>k.l)]});
pruefe('Zielen und abdrücken, Ergebnis auf der Tafel',z[0]===5&&z[1].includes('Ich gehe ins Tor')&&z[1].includes('Fertig'),z);await p.screenshot({path:'v-ergebnis.png'});
// Torwart
z=await E(async()=>{const k=await knopf('Ich gehe ins Tor');await bis(()=>KK.spiel?.art==='halten');await w(1500);return[k,KK.spiel?.art,KK.wp(KK.cam).toArray()]});pruefe('Selbst im Tor',z[1]==='halten'&&Math.abs(z[2][2]+6.55)<.1,z);await p.screenshot({path:'v-halten.png'});
z=await E(async()=>{const s=KK.spiel;let t=performance.now();while(!s.aus&&performance.now()-t<70000){const f=s.flug;if(f&&!f.r&&s.erg.length%5!==2)hin([f.x*.98,f.y+.12,-6.05]);else hin([f&&f.x>0?-1.6:1.6,3.2,-6.9]);await w(30)}return[s.erg,s.z]});pruefe('Halten mit der Hand, einen durchgelassen',z[0].length===5&&z[1]>=3&&z[0].includes(false),z);
z=await E(async()=>{await w(900);const k=await knopf('Fertig');await bis(()=>!KK.spiel);await w(1500);return[k,!KK.spiel,KK.mode,KK.place,!!KK.rig.parent&&KK.V[KK.av]?.parent!==undefined,KK.rig.scale.x<2]});pruefe('Zurück auf dem Platz als Figur',z[1]&&z[2]==='life'&&z[3]==='sport'&&z[5],z);
// Angeln
z=await E(async()=>{KK.goPlace('platz');await w(2500);KK.miniSpiel('angeln');await bis(()=>KK.spiel);await w(1500);hin([.25,1.05,.15]);RC.quaternion.set(0,0,0,1);await w(700);return[KK.spiel.art,KK.spiel.sp.toArray(),KK.spiel.h.toArray()]});pruefe('Angel in der Hand',z[0]==='angeln'&&z[1][2]<-1&&z[2][1]>-.5,z);await p.screenshot({path:'v-angeln.png'});
z=await E(async()=>{const s=KK.spiel,t=performance.now();while(s.z<2&&!s.aus&&performance.now()-t<60000){if(s.fest){for(let i=0;i<20;i++){RC.position.y+=.045;await w(30)}await w(500);continue}const f=s.fi[0];if(!f)break;const o=f.o.position,d=[o.x-s.h.x,-.8-s.h.y,o.z-s.h.z];RC.position.x+=d[0]*.25;RC.position.y=Math.max(.2,RC.position.y+d[1]*.25);RC.position.z+=d[2]*.25;await w(40)}return[s.z,Object.keys(KK.W.fisch||{})]});pruefe('Haken senken, Fisch beißt, hochziehen',z[0]>=2,z);await p.screenshot({path:'v-angeln2.png'});
await E(async()=>{hin([.3,1.3,.2]);await w(400);await knopf('Fertig');await bis(()=>!KK.spiel);await w(1200)});
// Kuscheln
z=await E(async()=>{KK.goPlace('home');await w(2500);let i=Object.values(KK.W.items).find(i=>KK.D[i.type].pet&&i.place==='home');if(!i){KK.dispatch({t:'add',item:{id:'pet1',type:'hund',place:'home',parent:null,slot:null,p:[0,.1,1],r:0,s:{}}});i=KK.W.items.pet1}window.T0=i;KK.dispatch({t:'set',id:i.id,k:'fell',v:20});KK.inBeutel('tierbuerste');KK.miniSpiel('tier',i.id);await bis(()=>KK.spiel);await w(1800);const a=KK.liebe(i.type);for(let k=0;k<90;k++){hin([Math.sin(k*.5)*.4,1.4+Math.cos(k*.3)*.2,.45]);await w(30)}return[KK.liebe(i.type)-a,KK.spiel.kn.length]});pruefe('Streicheln mit der Hand',z[0]>=2&&z[1]>=10,z);await p.screenshot({path:'v-tier.png'});
z=await E(async()=>{hin([.7,1.3,1]);await w(300);const k=await knopf('Bürsten 5');for(let y=2.1;y>.5;y-=.09)for(let x=-.5;x<=.5;x+=.16){hin([x,y,.5]);await w(18)}await w(200);const d=KK.spiel.dreck.length;hin([.7,1.3,1]);await w(300);const q=await knopf('Sitz');const tr=KK.spiel.trT>0?'Sitz':null;await bis(()=>!KK.spiel.tr);await p2();return[k,d,q,tr,KK.W.items[T0.id].s.fell];async function p2(){await w(200)}});pruefe('Bürsten und Trick über die Tafel',z[1]===0&&z[3]==='Sitz'&&z[4]>=50,z);
z=await E(async()=>{const k=await knopf('Fertig');await bis(()=>!KK.spiel);await w(1500);return[k,!KK.spiel,KK.R.xr.isPresenting,KK.rig.scale.x]});pruefe('Fertig bringt zurück ins Spiel',z[1]&&z[2],z);
await ende(b);
