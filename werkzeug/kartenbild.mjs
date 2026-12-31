/* Kleine Kartenbilder für die Karten-Auswahl in der Brille: symbol/karte-….jpg. Nach Änderungen an einer Landkarte neu machen:
   ECHT=1 node werkzeug/kartenbild.mjs */
import{open}from'../tests/browser.mjs';import fs from'fs';
const{b,p}=await open(1200,760,false,{karte:1});await p.waitForTimeout(3000);
for(const s of await p.evaluate(()=>Object.keys(KK.STADT))){const d=await p.evaluate(s=>{KK.R.setAnimationLoop(null);return KK.stadtBild(s).toDataURL('image/jpeg',.86)},s);fs.writeFileSync(new URL(`../symbol/karte-${s}.jpg`,import.meta.url),Buffer.from(d.split(',')[1],'base64'));console.log(s,Math.round(d.length*.75/1024)+' KB')}
await b.close();process.exit();
