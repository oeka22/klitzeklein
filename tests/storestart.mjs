// Start als App: aus dem Meta Store (?app=quest) geht es ohne Knopf in die Brille, im Browser nie von selbst. Dazu Manifest, Symbole, Datenschutzseite und keine fremden Server
import fs from'fs';import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(360,280,true);
pruefe('Im Browser startet VR nicht von selbst',await p.evaluate(()=>!KK.R.xr.isPresenting));
const fremd=[];p.on('request',r=>{const u=r.url();if(!/^(http:\/\/localhost:8099|blob:|data:)/.test(u))fremd.push(u)});
await p.goto('http://localhost:8099/?app=quest');await p.waitForFunction(()=>window.KK?.R?.xr?.isPresenting,null,{timeout:90000});await p.waitForTimeout(4000);
pruefe('Als Store-App direkt in der Brille',await p.evaluate(()=>KK.R.xr.isPresenting&&!document.getElementById('wahl').offsetParent));
await p.evaluate(()=>{KK.goPlace('home');KK.setMode('life')});await p.waitForTimeout(2500);await p.evaluate(()=>KK.R.xr.getSession().end());await p.waitForTimeout(2500);await p.screenshot({path:'storestart.png'});
pruefe('Nach dem Beenden bleibt der Knopf',await p.isVisible('#vr'));await p.click('#vr');await p.waitForTimeout(2000);pruefe('Der Knopf führt wieder hinein',await p.evaluate(()=>KK.R.xr.isPresenting));
pruefe('Keine fremden Server beim Start',!fremd.length,fremd);
const m=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));for(const i of m.icons)pruefe('Symbol '+i.src,fs.existsSync(i.src));
pruefe('Datenschutzseite da',/Datenschutz/.test(fs.readFileSync('datenschutz.html','utf8')));
/* Der Weg zum Probekauf: Brille beenden, siebenmal auf den Schriftzug des Titelbilds */
await p.setViewportSize({width:1100,height:700});await p.goto('http://localhost:8099/?app=quest');await p.waitForFunction(()=>window.KK?.R?.xr?.isPresenting,null,{timeout:90000});await p.waitForTimeout(2000);await p.evaluate(()=>KK.R.xr.getSession().end());await p.waitForTimeout(2500);/* die nachgestellte Brille hängt das Spielbild danach ans Ende der Seite, in der echten bleibt es an seinem Platz */await p.evaluate(()=>document.body.prepend(document.getElementById('c')));await p.screenshot({path:'storeende.png'});
const m0=await p.evaluate(()=>{const r=document.getElementById('logo').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});for(let i=0;i<7;i++)await p.mouse.click(...m0);await p.waitForURL('**/admin.html',{timeout:8000}).catch(()=>{});pruefe('Vom Titelbild der App geht es in die Verwaltung',/admin/.test(p.url()),p.url());
await ende(b);
