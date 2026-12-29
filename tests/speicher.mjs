// Speicher: Beim Ortswechsel darf der Verbrauch nicht wachsen (sonst schließt der Browser auf dem iPhone die Seite), und in jedem Ort muss trotzdem alles zu sehen sein
import{open}from'./browser.mjs';
const{b,p}=await open(390,780,false,{hasTouch:true,isMobile:true,deviceScaleFactor:1,karte:1}),errs=[];p.on('pageerror',e=>errs.push(e.message));
let ok=1;const sag=(n,g,x='')=>{if(!g)ok=0;console.log((g?'ok  ':'FEHLT ')+n,x)};
await p.evaluate(()=>{KK.R.setAnimationLoop(null);window.lauf=n=>{for(let i=0;i<n;i++)KK.step(.05)};let S=KK.ring;while(S.parent)S=S.parent;
  window.mb=()=>{const g=new Set;let v=0;S.traverse(o=>{const q=o.geometry;if(!q||g.has(q))return;g.add(q);for(const k in q.attributes)v+=q.attributes[k].array.byteLength;v+=q.index?.array.byteLength??0});return v/1e6};
  window.wurzel=i=>{while(i.parent&&KK.W.items[i.parent])i=KK.W.items[i.parent];return i.place};
  window.leer=k=>Object.values(KK.W.items).filter(i=>wurzel(i)===k&&KK.V[i.id]).filter(i=>{let n=0;KK.V[i.id].userData.vis.traverse(m=>{if(m.geometry===KK.LEER)n++});return n||KK.V[i.id].userData.schlaf}).map(i=>i.type)});
const orte=await p.evaluate(()=>Object.values(KK.STADT).flatMap(s=>s.lots.map(l=>l[0])).filter(k=>KK.P[k]));
const geh=k=>p.evaluate(k=>{KK.hinein(k);lauf(3);return{mb:mb(),g:KK.R.info.memory.geometries,leer:leer(k),wach:KK.wach.length,stat:Object.keys(KK.stat).length}},k);
const eins=[],fehl=[];for(const k of orte){const r=await geh(k);eins.push([k,r]);if(r.leer.length||r.wach>1||r.stat>1)fehl.push(k+':'+r.leer.slice(0,3)+' '+r.wach+' '+r.stat)}
sag('in jedem der '+orte.length+' Orte sind alle Dinge da, nur der eine wach',!fehl.length,fehl.slice(0,5).join(' | '));
const max=Math.max(...eins.map(e=>e[1].mb)),vor=eins[0][1],nach=await geh(orte[0]);
sag('Formen bleiben unter 220 MB',max<220,max.toFixed(0)+' MB, am meisten: '+eins.sort((a,b)=>b[1].mb-a[1].mb)[0][0]);
sag('nach der Runde nicht mehr als vorher',nach.mb<vor.mb+70&&nach.g<vor.g+200,`${vor.mb.toFixed(0)} dann ${nach.mb.toFixed(0)} MB, ${vor.g} dann ${nach.g} Netze`);
// Ein Ding aus einem schlafenden Ort herholen: muss samt Inhalt sofort zu sehen sein
const q=await p.evaluate(()=>{const o=Object.values(KK.W.items).find(i=>KK.D[i.type].char&&!i.s?.kunde&&!i.parent&&KK.V[i.id].userData.schlaf);if(!o)return'nichts schläft';KK.dispatch({t:'put',id:o.id,place:KK.place,parent:null,p:[0,0,1],r:0,d:0});lauf(4);const l=[];KK.V[o.id].traverse(m=>{if(m.geometry===KK.LEER)l.push(1)});return l.length});
sag('geholte Figur ist gleich zu sehen',q===0,q);
// Landkarten: nur die gezeigte bleibt
const kz=await p.evaluate(()=>{const r=[];for(const s of Object.keys(KK.STADT)){KK.zurKarte(s);lauf(3);r.push(Object.keys(KK.karten).length)}return r});
sag('immer nur eine Landkarte im Speicher',kz.every(n=>n===1),kz.join(','));
sag('keine Fehler',!errs.length,errs.slice(0,3).join(' | '));
await b.close();process.exit(ok?0:1);
