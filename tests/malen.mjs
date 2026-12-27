// Malen an Tafel und Staffelei: heranfahren, Werkzeuge, Farben, Rückgängig, Zoom, Speichern, Bild bleibt am Ding
import{open,pruefe,ende}from'./browser.mjs';import fs from'fs';
const{b,p}=await open(390,780,false,{karte:1});const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);let z;
await E(()=>{KK.R.setAnimationLoop(null);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.05);KK.R.render=r;KK.step(.01)};KK.W.neu=0;KK.wahl(false);window.D1=(t,o)=>Object.values(KK.W.items).find(i=>i.type===t&&i.place===o);
 window.farbe=(x,y)=>[...KK.spiel.cv.getContext('2d').getImageData(x*KK.spiel.masse[0]|0,y*KK.spiel.masse[1]|0,1,1).data].slice(0,3)});
const auf=async(t,o)=>{await E(([t,o])=>{KK.hinein(o);run(30);KK.use(D1(t,o).id);run(5)},[t,o]);await p.waitForFunction(()=>KK.spiel?.art==='malen');for(let i=0;i<3;i++){await W(120);await E(()=>run(2))}};
const knopf=async l=>{await p.locator(`#spWerk button:has-text("${l}")`).first().click();await E(()=>run(1))};
await auf('tafel','schule');z=await E(()=>({art:KK.spiel?.art,kn:[...document.querySelectorAll('#spWerk .mr button')].map(b=>b.textContent),f:document.querySelectorAll('#spWerk .mf button').length,u:document.getElementById('spWerk').getBoundingClientRect().toJSON(),h:innerHeight,w:innerWidth}));
pruefe('Tafel antippen: Malen geht auf, mit Kreide, Schwamm und Farben',z.art==='malen'&&z.kn.includes('Kreide')&&z.kn.includes('Schwamm')&&z.f===10&&z.u.left>=0&&z.u.right<=z.w&&z.u.bottom<=z.h,z);
const strich=async(...l)=>{await p.mouse.move(...l[0]);await p.mouse.down();for(const q of l.slice(1))await p.mouse.move(...q,{steps:8});await p.mouse.up();await E(()=>run(1))};
const mitte=await E(()=>{const s=KK.spiel,v=new KK.T.Vector3(0,1.6,0);s.C.updateMatrixWorld();v.project(s.C);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]});
const leer=await E(()=>farbe(.5,.5));await knopf('Dicke Kreide');await strich([mitte[0]-80,mitte[1]],[mitte[0]+80,mitte[1]]);z=await E(()=>{const s=KK.spiel,d=s.cv.getContext('2d').getImageData(0,(s.masse[1]/2|0)-8,s.masse[0],16).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>120)n++;return n});pruefe('Kreidestrich dort, wo der Finger ist',z>500,z);
if(process.env.BILD)await p.screenshot({path:process.env.BILD+'1.png'});
await knopf('Rückgängig');z=await E(()=>farbe(.5,.5));pruefe('Rückgängig nimmt den Strich weg',z.join()===leer.join(),[z,leer]);
await strich([mitte[0]-80,mitte[1]-20],[mitte[0],mitte[1]+30],[mitte[0]+80,mitte[1]-20]);await knopf('Stern');await p.mouse.click(mitte[0],mitte[1]-40);await E(()=>run(1));
await p.mouse.move(...mitte);for(let i=0;i<4;i++)await p.mouse.wheel(0,120);await W(100);z=await E(()=>{run(3);const i=D1('tafel','schule');let n=0;KK.V[i.id].traverse(m=>{if(m.userData.bild)n++});return{zu:!KK.spiel,b:i.s.bild?.slice(0,16),l:i.s.bild?.length,n}});pruefe('Herauszoomen beendet das Malen, das Bild ist auf der Tafel',z.zu&&/^data:image/.test(z.b)&&z.l<90000&&z.n===1,z);
if(process.env.BILD){await W(500);await E(()=>run(4));await p.screenshot({path:process.env.BILD+'2.png'})}
z=await E(()=>{const w=JSON.parse(JSON.stringify(KK.W));KK.loadWorld(w);KK.hinein('schule');run(10);const i=D1('tafel','schule');const v=i.s.bild?.length;KK.vonSelbst?.(()=>KK.use(i.id));return[v>500,!!D1('tafel','schule').s.bild,!!KK.spiel]});pruefe('Bild überlebt Speichern und Laden, Bewohner wischen es nicht weg',z[0]&&z[1]&&!z[2],z);
await auf('staffelei','home');z=await E(()=>[...document.querySelectorAll('#spWerk .mr button')].map(b=>b.textContent));pruefe('Staffelei: Buntstift, Filzstift, Pinsel, Sprühfarbe, Farbeimer, Radiergummi',['Buntstift','Filzstift','Pinsel','Sprühfarbe','Farbeimer','Radiergummi'].every(n=>z.includes(n)),z);
const m2=await E(()=>{const s=KK.spiel,v=new KK.T.Vector3(0,1.6,0);s.C.updateMatrixWorld();v.project(s.C);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]});
await knopf('Filzstift');const R1=60;await strich(...[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>[m2[0]+Math.sin(i/12*6.4)*R1,m2[1]-Math.cos(i/12*6.4)*R1]));await p.locator('#spWerk .mf button').nth(3).click();await knopf('Farbeimer');await p.mouse.click(...m2);await E(()=>run(1));z=await E(()=>[farbe(.5,.5),farbe(.03,.03)]);pruefe('Farbeimer füllt nur im Kreis',z[0][0]>230&&z[0][1]>180&&z[0][2]<80&&z[1][2]>230,z);
for(const[t,f,dy]of[['Pinsel',1,95],['Sprühfarbe',6,-95],['Buntstift',5,120]]){await p.locator('#spWerk .mf button').nth(f).click();await knopf(t);await strich([m2[0]-110,m2[1]+dy],[m2[0]+110,m2[1]+dy-12])}
if(process.env.BILD)await p.screenshot({path:process.env.BILD+'3.png'});
await p.locator('#spPunkte button:has-text("Fertig")').click();await W(100);z=await E(()=>{run(3);const i=Object.values(KK.W.items).filter(i=>i.type==='staffelei'&&i.s?.bild);return[!KK.spiel,i.length]});pruefe('Fertig speichert das Bild auf der Staffelei',z[0]&&z[1]===1,z);
if(process.env.BILD){await W(500);await E(()=>{KK.zimmerZoom(KK.roomsOf('home').find(r=>/telier/.test(r.join())));run(60)});await p.screenshot({path:process.env.BILD+'4.png'})}
await ende(b);
