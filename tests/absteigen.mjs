// Wer auf einem Gegenstand sitzt, verschwindet nicht mit ihm
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(900,700);const E=(f,a)=>p.evaluate(f,a);let z;
await E(()=>{KK.R.setAnimationLoop(null);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.05);KK.R.render=r}});
await E(()=>{KK.openSheet(null);KK.goPlace('home');run(5)});
z=await E(()=>{const r=[],me=KK.ich(),pet=()=>Object.values(KK.W.items).find(i=>KK.D[i.type].pet);for(const[t,wer]of[['stuhl',me],['bett',me],['koerbchen',pet()]]){if(!wer)continue;const id='sitz'+t;KK.dispatch({t:'add',item:{id,type:t,place:'home',parent:null,slot:null,p:[1,.1,1.2],r:0,s:{}}},'still');const s=KK.D[t].seats?0:null;KK.dispatch({t:'put',id:wer.id,place:'home',parent:id,slot:s,p:[0,.3,0],r:0},'still');run(3);KK.select(id);const w=KK.selActs().a.find(a=>a.l==='Weg');w.f();run(20);const i=KK.W.items[wer.id];r.push([t,!KK.W.items[id],!!i,i?.parent??null,i?.place,!!KK.V[wer.id]?.parent,+KK.wp(KK.V[wer.id]).y.toFixed(1)])}return r});
pruefe('Gegenstand unter der Figur weg: sie bleibt und steht am Boden',z.length>=2&&z.every(q=>q[1]&&q[2]&&q[3]===null&&q[4]==='home'&&q[5]&&q[6]<.3),z);
z=await E(async()=>{const me=KK.ich(),id='sitzU';KK.dispatch({t:'add',item:{id,type:'stuhl',place:'home',parent:null,slot:null,p:[1,.1,1.2],r:0,s:{}}},'still');KK.dispatch({t:'put',id:me.id,place:'home',parent:id,slot:0,p:[0,0,0],r:0},'still');await new Promise(r=>setTimeout(r,20));KK.dispatch({t:'del',id});await new Promise(r=>setTimeout(r,20));KK.undo();const a=[!!KK.W.items[id],KK.W.items[me.id].parent];KK.dispatch({t:'put',id,place:'bag',parent:null,slot:null,p:[0,0,0],r:0});return[...a,KK.W.items[me.id].place,KK.W.items[me.id].parent]});
pruefe('Rückgängig setzt sie wieder hin, Einpacken lässt sie stehen',z[0]&&z[1]==='sitzU'&&z[2]==='home'&&z[3]===null,z);
// Ist die einzige eigene Figur schon verloren, kommt beim nächsten Laden eine zurück
z=await E(()=>{const w=structuredClone(KK.W);for(const i in w.items)if(w.items[i].s?.eigen)delete w.items[i];for(const i in w.items)if(w.items[i].parent&&!w.items[w.items[i].parent])delete w.items[i];KK.loadWorld(w);const l=KK.eigene();return[l.length,l[0]?.name,l[0]?.place]});pruefe('Verlorene Hauptfigur kommt beim Laden zurück',z[0]===1&&z[1]==='Liya'&&z[2]==='home',z);
await ende(b);
