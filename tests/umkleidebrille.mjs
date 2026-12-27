// Umkleideraum in der Brille: Kostüm greifen, auf die Figur ziehen, wieder ausziehen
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
z=await E(async()=>{KK.panel.visible=false;KK.goPlace('strand');KK.setMode('life');await w(2500);KK.blaseZu();for(const c of Object.values(KK.W.items))if(KK.D[c.type].kk&&c.place==='strand')KK.kostHeraus(c);await w(600);KK.miniSpiel('umkleide');await bis(()=>KK.spiel);await w(1800);const s=KK.spiel;if(!s.d)return[Object.keys(s),s.art];return[s.art,KK.rig.parent===s.S,KK.wp(KK.cam).toArray(),s.d.map(d=>[d.art,d.type||d.s.k,...KK.wp(d.o).toArray().map(v=>+v.toFixed(2))]),KK.wp(s.fig).toArray()]});
pruefe('Umkleideraum steht um den Spieler: Schrank links, Stange rechts',z[0]==='umkleide'&&z[1]&&z[3].some(d=>d[0]==='k'&&d[2]>.5)&&z[3].some(d=>d[0]==='h'&&d[2]<-.5)&&z[2][2]>1&&z[2][2]<2.6,z);await p.screenshot({path:'v-umkleide.png'});
const zieh=(art,direkt)=>E(async([art,direkt])=>{const s=KK.spiel,d=s.d.find(d=>d.art===art&&!d.s?.o),q=d.o.position.clone();if(art==='k')q.y-=.5;if(direkt)hin(q.toArray());else{hin([.25,1.1,1.5]);ziel(q.toArray())}await w(500);RC.updateButtonValue('trigger',1);await w(500);const fest=!!s.zieh;for(let i=0;i<=10;i++){hin([q.x*(1-i/10)*(direkt?1:.3),1.0,direkt?q.z*(1-i/10)+.35*i/10:.45]);await w(60)}await w(900);RC.updateButtonValue('trigger',0);await w(900);return[fest,d.s?.k||d.type,KK.ich().look.an?.k,Object.values(KK.W.items).filter(i=>i.parent===KK.ich().id&&i.slot==='head').map(i=>i.type),s.d.some(d=>d.s?.o)]},[art,direkt]);
z=await zieh('k',true);pruefe('Kostüm mit der Hand gegriffen und angezogen, Eigenes hängt auf der Stange',z[0]&&z[1]===z[2]&&z[4],z);
z=await zieh('h',false);pruefe('Kopfteil mit dem Strahl aus dem Regal geholt',z[0]&&z[3][0]===z[1],z);await p.screenshot({path:'v-umkleide2.png'});
z=await E(async()=>{hin([0,.75,.35]);await w(400);const f=KK.wp(KK.spiel.fig);hin([.05,1,1.1]);ziel([0,f.y+.5,0]);await w(400);RC.updateButtonValue('trigger',1);await w(400);const fest=KK.spiel.zieh?.ab;for(let i=0;i<=8;i++){hin([i*.12,1,.4]);await w(60)}await w(700);RC.updateButtonValue('trigger',0);await w(700);return[fest,KK.ich().look.an]});pruefe('Von der Figur gezogen: wieder ausgezogen',z[0]==='k'&&!z[1],z);
z=await E(async()=>{hin([.3,1.1,1.3]);const k=await knopf('Fertig');await bis(()=>!KK.spiel);await w(1500);return[k,!KK.spiel,KK.mode,KK.place]});pruefe('Fertig auf der Tafel führt zurück',z[1]&&z[2]==='life'&&z[3]==='strand',z);
await ende(b);
