// Hügelstadt: Straße in Schlangenform, Häuser stehen frei, jeder Ort lässt sich antippen, große Häuser kosten Münzen
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(1280,760,false,{karte:1});const E=(f,a)=>p.evaluate(f,a);let z;
await E(()=>{KK.R.setAnimationLoop(null);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};try{for(let i=0;i<n;i++)KK.step(.05)}finally{KK.R.render=r}KK.rig.parent.updateMatrixWorld(true);KK.cam.updateMatrixWorld()};KK.W.neu=0;KK.wahl(false);KK.zurKarte('hometown');run(80)});
z=await E(()=>{const G=KK.wegJetzt(),K=KK.karten.hometown;let sprung=0,steil=0,v=G.at(0);for(let s=.25;s<G.L;s+=.25){const q=G.at(s);sprung=Math.max(sprung,Math.hypot(q[0]-v[0],q[1]-v[1]));steil=Math.max(steil,Math.abs(q[3]-v[3])/.25);v=q}
 const eng=[];for(const l of K.lots){if(KK.P[l.k].kind!=='haus')continue;for(let s=0;s<G.L;s+=.25){const[x,y]=G.at(s);if(Math.abs(x-l.X)<l.b/2&&Math.abs(y-l.Z)<1.4){eng.push(l.k);break}}}
 return{L:G.L,sprung,steil,unten:G.at(0)[3],oben:G.at(G.L)[3],eng,kehren:[...Array(Math.floor(G.L))].map((_,i)=>Math.sign(Math.sin(G.at(i)[2]))).filter((q,i,a)=>i&&q!==a[i-1]).length}});
pruefe('Straße läuft als Schlange von unten bis oben, kein Haus steht darauf',z.sprung<.3&&z.steil<.45&&z.unten<.1&&z.oben>1.9&&!z.eng.length&&z.kehren>=2,z);
z=await E(()=>{const f=[];for(const l of KK.karten.hometown.lots){const v=new KK.T.Vector3(l.X,l.M,l.Z).project(KK.cam);KK.ray.setFromCamera(new KK.T.Vector2(v.x,v.y),KK.cam);const h=KK.ray.intersectObjects(KK.karten.hometown.lots.map(q=>q.box),false)[0]?.object.userData.lot;if(h!==l.k||Math.abs(v.x)>1||Math.abs(v.y)>1)f.push([l.k,h,v.x,v.y])}return[f,KK.karten.hometown.lots.length]});
pruefe('Alle 11 Orte sind im Bild und einzeln antippbar',!z[0].length&&z[1]===11,z);
z=await E(async()=>{window.KKAUTO=1;const o=[];for(const k of['schloss','wald','laden']){if(KK.GRUND[k])KK.dispatch({t:'world',k:'frei',v:{...KK.W.frei,[k]:true}},'still');KK.zurKarte('hometown');run(20);KK.betreten(k);let n=0,neben=0;while(KK.mode==='karte'&&n++<200){run(1);const g=KK.fz.g.position,q=KK.wegJetzt().at(KK.fz.s);if(Math.hypot(g.x-q[0],g.z-q[1])>.01||g.y<q[3])neben++}o.push([KK.place===k,n,neben])}KK.dispatch({t:'world',k:'frei',v:{}},'still');return o});
pruefe('Das eigene Auto fährt die Schlange entlang bis zum Ziel',z.every(q=>q[0]&&q[1]<150&&!q[2]),z);
z=await E(()=>{KK.zurKarte('hometown');run(20);const o=[];for(const k of['schloss']){KK.dispatch({t:'muenze',n:-(KK.W.muenzen||0)},'still');const st=KK.W.sterne;KK.grundKaufen(k);const zu=!KK.ortOffen(k);KK.dispatch({t:'muenze',n:3000},'still');KK.grundKaufen(k);run(5);o.push([zu,KK.ortOffen(k),3000-KK.W.muenzen,KK.W.sterne===st])}return o});
pruefe('Das Schloss kostet Münzen, keine Sterne',z.map(q=>q.join()).join('|')==='true,true,2500,true',z);
z=await E(async()=>{const o=[];for(const k of['schloss']){KK.hinein(k);run(20);const n=KK.raeume(k).length,h=KK.raeume('home').length;KK.openSheet('bauen');await new Promise(r=>setTimeout(r,120));const t=document.getElementById('sheet').textContent;KK.openSheet(null);const d={id:'t'+k,type:'sofa',place:k,parent:null,slot:null,p:[1,.1,0],r:0,s:{}};KK.dispatch({t:'add',item:d});o.push([KK.place===k,n,/Ausbau|Stock/.test(t),/Farbe/.test(t),KK.meins(KK.W.items[d.id])&&!KK.fest(KK.W.items[d.id]),KK.raeume('home').length===h])}return o});
pruefe('Die neuen Häuser gehören einem: einrichten und streichen, kein Ausbau',z.every(q=>q[0]&&!q[2]&&q[3]&&q[4]&&q[5])&&z.map(q=>q[1]).join()==='12',z);
z=await E(()=>{const w=structuredClone(KK.W);for(const id in w.rooms)if(['schloss'].includes(w.rooms[id].place))delete w.rooms[id];KK.loadWorld(w);return['schloss','home'].map(k=>KK.raeume(k).length)});
pruefe('Alte Spielstände bekommen die neuen Häuser dazu',z[0]===12&&z[1]>5,z);
await ende(b);
