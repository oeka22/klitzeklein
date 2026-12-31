// Kleinere Karte seit dem 1.1.2027: ein echter Spielstand von vorher (tests/altstand.json.gz) zieht um, nichts Eigenes geht verloren
import{readFileSync}from'fs';import{gunzipSync}from'zlib';import{open,pruefe,ende}from'./browser.mjs';
const{w,ich,tier}=JSON.parse(gunzipSync(readFileSync('tests/altstand.json.gz')));const{b,p}=await open(900,600);let z;
z=await p.evaluate(({w,ich,tier})=>{const alt=Object.values(w.items),vor={n:alt.filter(i=>i.type==='figur').map(i=>i.name)};KK.R.setAnimationLoop(null);KK.loadWorld(w);const W=KK.W,A=Object.values(W.items),da=id=>W.items[id]&&[W.items[id].place,W.items[id].parent];const wo=i=>{while(i.parent)i=W.items[i.parent];return i.place};
 const namen=A.filter(i=>i.type==='figur').map(i=>i.name),z=(o,t)=>A.filter(i=>i.place===o&&i.type===t).length;
 return{m:W.m,orte:[...new Set(Object.values(W.rooms).map(r=>r.place).concat(A.map(wo)))].filter(k=>k!=='bag'&&!KK.P[k]),ich:da(ich),buch:da('buch1'),tier:tier&&da(tier),sofa:da('meinsofa'),tisch:da('meintisch'),apfel:da('meinapfel'),ball:da('meinball'),st:W.sterne,mu:W.muenzen,frei:W.frei,
 fehlt:vor.n.filter(n=>!namen.includes(n)),doppelt:namen.filter((n,i)=>namen.indexOf(n)!==i),zimmer:KK.raeume('praxis').length,wo:Object.fromEntries(['Dr. Adler','Paul','Frau Lind','Pia','Polizist Yilmaz','Herr Okafor'].map(n=>[n,wo(A.find(i=>i.name===n)??{place:'weg'})])),
 teich:KK.raeume('wald').some(r=>r.type==='teich'),enten:z('wald','ente'),rutsche:z('sport','rutsche'),tafel:z('sport','tafel'),home:Object.values(w.rooms).filter(r=>r.place==='home').length,waisen:A.filter(i=>i.parent&&!W.items[i.parent]).length,bittys:[1,3,12].map(n=>A.filter(i=>i.s?.fig===n).map(wo).join())}},{w,ich,tier});
pruefe('Kein Ort von früher bleibt übrig, Stand 13',z.m===13&&!z.orte.length&&!z.waisen,z);
pruefe('Eigene Figur und Tier kommen nach Hause, Getragenes bleibt in der Hand',z.ich?.[0]==='home'&&z.buch?.[1]===ich&&(!z.tier||z.tier[0]==='home'),z);
pruefe('Eigene Möbel liegen im Rucksack, was darauf stand auch',z.sofa?.[0]==='bag'&&z.tisch?.[0]==='bag'&&!!z.apfel&&z.ball?.[0]==='bag',z);
pruefe('Gekaufte Häuser gibt es zurück',z.st===67&&z.mu===620&&z.frei.garten&&!z.frei.villa,z);
pruefe('Alle Bewohner sind noch da, jeder einmal',!z.fehlt.length&&!z.doppelt.length&&z.wo['Dr. Adler']==='praxis'&&z.wo.Paul==='praxis',z);
pruefe('Strandpraxis, Ententeich, Spielplatz und Tafel stehen am neuen Platz',z.zimmer===6&&z.teich&&z.enten===2&&z.rutsche===1&&z.tafel===1,z);
pruefe('Die Bittys haben neue Verstecke',z.bittys.join()==='supermarkt,sport,praxis',z);
z=await p.evaluate(()=>{const s=JSON.stringify(KK.W),n=Object.keys(KK.W.items).length;KK.loadWorld(JSON.parse(s));return[n,Object.keys(KK.W.items).length]});pruefe('Zweites Laden ändert nichts',z[0]===z[1],z);
await p.addInitScript(s=>localStorage.setItem('klitzeklein-2',s),JSON.stringify(w));await p.reload();await p.waitForFunction(()=>window.KK?.V&&Object.keys(KK.V).length>50);
z=await p.evaluate(()=>{const e=[];for(const k in KK.P){try{KK.goPlace(k);KK.step(.05)}catch(x){e.push(k+': '+x.message)}}return[KK.W.m,e]});pruefe('Mit altem Stand gestartet lässt sich jeder Ort öffnen',z[0]===13&&!z[1].length,z);
await ende(b);
