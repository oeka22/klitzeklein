/* Umgebung (umfeld.js): Häuser und Bäume der Karte rings um jeden Ort, nichts ragt hinein, auf Quest und Handy sparsam */
import{open,pruefe,ende}from'./browser.mjs';
let last;const QUA='Mozilla/5.0 (X11; Linux x86_64; Quest 3S) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/35.0 Chrome/126.0 VR Safari/537.36';
for(const[wo,opt,max]of[['PC',{},700000],['Quest',{userAgent:QUA},150000]]){const{b,p}=await open(900,560,false,opt);
 const z=await p.evaluate(()=>{const o={rein:[],viel:[],leer:[],rest:[]},v=new KK.T.Vector3;let vor=null;for(const k in KK.P){try{KK.goPlace(k)}catch(e){o.leer.push([k,e.message]);continue}for(let i=0;i<2;i++)KK.step(.05);const g=KK.UM[k]?.g;if(!g){o.leer.push(k);continue}if(vor&&vor!==k&&KK.UM[vor]&&o.rest.length<9&&Object.keys(KK.UM).length>3)o.rest.push(vor);vor=k;
   const e=KK.weite(k),haus=KK.P[k].kind==='haus';let n=0;for(const q of g.children){if(!q.isMesh||q.geometry.attributes.position.count<9000)continue;const a=q.geometry.attributes.position;n+=(q.geometry.index?.count??a.count)/3;let r=0;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(q.matrixWorld);if(v.x>e.x0+.1&&v.x<e.x1-.1&&v.y>-.1&&v.z>-3.6&&v.z<(haus?4:3.4))r++}if(r)o.rein.push([k,r])}if(n<8000)o.leer.push([k,n|0]);o.viel.push([k,n|0])}
  o.viel.sort((a,b)=>b[1]-a[1]);return o});
 pruefe(wo+': jeder Ort hat eine gefüllte Umgebung',!z.leer.length,z.leer);pruefe(wo+': nichts ragt in den Ort hinein',!z.rein.length,z.rein);pruefe(wo+': nicht zu viele Flächen',z.viel[0][1]<max,z.viel.slice(0,4));pruefe(wo+': verlassene Orte geben ihre Umgebung frei',!z.rest.length,z.rest);last?.close();last=b}
await ende(last)
