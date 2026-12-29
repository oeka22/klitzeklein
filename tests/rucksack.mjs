// Der Rucksack ist an der eigenen Figur und über das Menü zu finden, zu Hause und unterwegs, am PC und am Handy
import{open,pruefe,ende}from'./browser.mjs';let b,p;
for(const[w,h]of[[1200,760],[390,780]]){if(b)await b.close();({b,p}=await open(w,h));const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
 await E(()=>{KK.W.neu=0;KK.dispatch({t:'add',item:{id:'rs1',type:'teddy',place:'bag',parent:null,slot:null,p:[0,0,0],r:0,s:{mein:1}}},'still')});
 for(const ort of['home','supermarkt']){await E(o=>{KK.hinein(o);KK.blaseZu();KK.openSheet(null);KK.select(KK.ich().id)},ort);await W(900);
  const kn=p.locator('#sel button:has-text("Rucksack")');pruefe(`Rucksack an der eigenen Figur (${ort}, ${w})`,await kn.count()===1);if(process.env.BILD)await p.screenshot({path:`/tmp/w/rs-${ort}-${w}.png`});
  if(await kn.count())await kn.click();await W(500);let t=await p.textContent('#sheet');pruefe(`Er geht auf und zeigt meine Sachen (${ort}, ${w})`,await p.isVisible('#sheet')&&/Teddy/.test(t),t.slice(0,200));if(process.env.BILD)await p.screenshot({path:`/tmp/w/rs-${ort}-${w}-auf.png`});
  await E(()=>{KK.openSheet(null);KK.select(null)});await W(300);if(await p.isVisible('#menue'))await p.click('#menue');await W(300);await p.click(`#tabs button:has-text("${ort==='home'?'Kiste':'Rucksack'}")`);await W(400);if(ort==='home')await p.click('#sheet .reiter button:has-text("Rucksack")');await W(400);t=await p.textContent('#sheet');pruefe(`Auch über das Menü unten (${ort}, ${w})`,/Teddy/.test(t),t.slice(0,200))}
 pruefe(`Fremde Figuren haben keinen (${w})`,await E(()=>{const f=Object.values(KK.W.items).find(i=>i.name==='Frau Aydin');KK.openSheet(null);KK.select(f.id);return!KK.selActs().a.some(x=>x.l==='Rucksack'||x.l==='Einpacken')}))}
await ende(b);
