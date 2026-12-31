// Menü: feste Gruppen, Reiter in Shop und Mehr, nichts doppelt oder verloren, Tafel in der Brille ohne Überdeckungen
import{open,pruefe,ende}from'./browser.mjs';
const SOLL={shop:{tiere:/Tierball/,kleid:/Hüte, Mützen/,welt:/Eigene Figuren/,muenzen:/gegen \d+ Münzen/},mehr:{ton:/Vorlesen|Ortsgeräusche/,bild:/Comic/,sprache:/Türkçe/,stand:/Neu anfangen/}};
let z;{const{b,p}=await open(390,780);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await E(()=>{KK.W.neu=0;KK.wahl(false);KK.goPlace('home')});await W(500);
z=await E(()=>[...document.querySelectorAll('#tabs button')].map(e=>(e.classList.contains('gr')?'| ':'')+e.textContent).join(' '));pruefe('Leiste in Gruppen',z==='Figur Tiere Freunde | Haus Kiste | Shop | Mehr',z);
for(const m in SOLL)for(const k in SOLL[m]){z=await E(([m,k])=>{KK[m==='shop'?'sTab':'mTab']=k;KK.openSheet(m);return new Promise(r=>setTimeout(()=>r([document.getElementById('sheet').textContent,document.querySelectorAll('#sheet .reiter .on').length,document.documentElement.scrollWidth<=innerWidth]),200))},[m,k]);pruefe(`${m} ${k}`,SOLL[m][k].test(z[0])&&z[1]===1&&z[2],z)}
await p.click('#sheet .reiter button:has-text("Sprache")');await W(200);z=await p.textContent('#sheet');pruefe('Reiter antippen wechselt',/Español/.test(z)&&!/Neu anfangen/.test(z),z);await b.close()}
{const{b,p}=await open(360,280,true);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await p.waitForSelector('#vr:not([hidden])');await E(()=>{dev.position.set(.2,1.5,.3)});await p.click('#vr');await W(4000);await E(()=>{KK.goPlace('home');KK.hinein?.('home')});await W(2500);
/* Kein Knopf liegt auf einem anderen oder außerhalb der Tafel */
const eng=()=>E(()=>{const l=KK.pbtn,x=[];for(let i=0;i<l.length;i++){const a=l[i];if(a.x<0||a.y<0||a.x+a.w>896||a.y+a.h>992)x.push('raus '+a.k);for(let j=i+1;j<l.length;j++){const c=l[j];if(a.x<c.x+c.w-1&&c.x<a.x+a.w-1&&a.y<c.y+c.h-1&&c.y<a.y+a.h-1)x.push(a.k+' auf '+c.k)}}return[x,l.map(b=>b.k)]});
for(const t of['orte','figur','tiere','freunde','bauen','kiste','shop','mehr']){await E(t=>KK.openSheet(t),t);await W(500);z=await eng();pruefe('Tafel '+t,!z[0].length&&['Ortet','Figurt','Tieret','Freundet','Haust','Kistet','Shopt','Mehrt','Nach Hauset','Zut','Fotot'].every(k=>z[1].includes(k)),z)}
await E(()=>{KK.umTab('wer');KK.openSheet('figur')});await W(500);z=await eng();pruefe('Tafel Figuren: Bild und Knopf übereinander',!z[0].length,z);
await E(()=>{KK.mTab='brille';KK.openSheet('mehr')});await W(500);z=await eng();pruefe('Brille beenden und Herholen unter Mehr',['Brille beenden','Herholen'].every(k=>z[1].some(l=>l.startsWith(k))),z[1]);
await E(()=>KK.zurKarte('hometown'));await W(3000);await E(()=>KK.openSheet('orte'));await W(500);z=await eng();const alle=await E(()=>{const l=[];for(const r of KK.model('orte'))for(const b of r.b??[])l.push(b.l);return[l,KK.STADT.hometown.lots.map(q=>KK.P[q[0]].n)]});pruefe('Karte: jeder Ort genau einmal, Karten-Auswahl dabei',!z[0].length&&alle[1].every(n=>alle[0].filter(x=>x===n).length===1)&&alle[0].includes('Karten-Auswahl'),[z[0],alle]);
await ende(b)}
