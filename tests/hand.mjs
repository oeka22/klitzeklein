// In die Hand nehmen und übergeben: Wunsch merken, Rucksack, von selbst geben, Tausch, Fremdes bleibt am Ort
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(390,780,false);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms),W2=ms=>new Promise(r=>setTimeout(r,ms));
const bild=async f=>{if(process.env.BILD){await E(()=>{KK.R.render=malen;KK.step(.001);KK.R.render=()=>{}});await p.screenshot({path:f})}};
await E(()=>{KK.R.setAnimationLoop(null);window.malen=KK.R.render;KK.R.render=()=>{};window.run=(n,d=.05)=>{for(let i=0;i<n;i++)KK.step(d)};window.neu=(type,place='bag')=>{const id='h'+Math.random().toString(36).slice(2,8);KK.dispatch({t:'add',item:{id,type,place,parent:null,slot:null,p:place==='bag'?[0,0,0]:[0,.1,2],r:0,s:{}}});return id};KK.W.neu=0;
 KK.hinein('strand');run(30);window.nahe=(x=.9)=>{const q=KK.wp(KK.V[KK.ich().id]),c=KK.W.items[wer];KK.walkers.delete(wer);KK.dispatch({t:'put',id:wer,place:c.place,parent:null,slot:null,p:[q.x+x,q.y,q.z],r:0,d:0},'still');run(1)};
 const l=Object.values(KK.W.items).filter(i=>i.type==='figur'&&i.place==='strand'&&!i.s?.eigen);window.wer=l[0].id;for(const i of l)KK.dran[i.id]=1e9});
// Wunsch hören, nach Hause gehen, Gitarre holen
let z=await E(()=>{KK.wunsch[wer]='gitarre';KK.use(wer);return[document.getElementById('blaseText').textContent,KK.W.wu?.[wer]]});pruefe('Person sagt, was zu tun ist, Wunsch wird gemerkt',/Gitarre/.test(z[0])&&/in die Hand/.test(z[0])&&z[1]==='gitarre',z);
await E(()=>{KK.blaseZu();KK.hinein('home');run(1800)});pruefe('Schild erinnert auch zu Hause',await p.isVisible('#aufgabe')&&/Gitarre/.test(await p.textContent('#aufgabe')),await p.textContent('#aufgabe'));
await E(()=>{window.g1=neu('gitarre','home');window.g2=neu('teddy','home');KK.select(g1);run(2)});await W(80);await p.click('#sel button:has-text("In die Hand")');
z=await E(()=>[KK.handDing(KK.ich())?.id===g1,KK.W.items[g1].s.mein]);pruefe('Knopf „In die Hand“',z[0]&&z[1]===1,z);await W(80);pruefe('Hand-Knopf sichtbar',await p.isVisible('#traeg'));await E(()=>run(20));await bild('/tmp/k0.png');
await E(()=>{KK.indieHand(g2);run(3)});z=await E(()=>[KK.W.items[g1].slot,KK.W.items[g2].slot]);pruefe('Neues kommt in die zweite Hand',z.join()==='hand,hand2',z);await E(()=>{KK.wegpacken(KK.W.items[g1]);KK.wegpacken(KK.W.items[g2]);run(3)});
// zurück an den Strand: Rucksack öffnen, antippen, hingehen
await E(()=>{KK.hinein('strand');run(40)});pruefe('Wunsch ist beim Zurückkommen noch da',await E(()=>KK.wunsch[wer]==='gitarre'));
await E(()=>KK.openSheet('tasche'));await W(100);await p.click('#sheet button:has-text("Gitarre")');z=await E(()=>[KK.handDing(KK.ich())?.id===g1,KK.W.items[g2].place,KK.sheet]);pruefe('Im Rucksack antippen nimmt in die Hand',z[0]&&z[1]==='bag'&&!z[2],z);
await bild('/tmp/k1.png');
await E(()=>{nahe(4);run(8)});pruefe('Weit weg wird nichts gegeben',await E(()=>KK.handDing(KK.ich())?.id===g1));
z=await E(()=>{const m=KK.W.muenzen;nahe();run(12);return[KK.W.items[g1].parent===wer,KK.wunsch[wer]??null,KK.W.wu?.[wer]??null,KK.W.muenzen-m,!!KK.handDing(KK.ich())]});pruefe('Hingehen übergibt von selbst',z[0]&&z[1]===null&&z[2]===null&&z[3]===2&&!z[4],z);await E(()=>run(12));await bild('/tmp/k2.png');
// nur im Rucksack: Person antippen genügt
z=await E(()=>{KK.blaseZu();nahe(3);KK.wunsch[wer]='teddy';KK.use(wer);run(140);return[KK.W.items[g2].parent===wer,KK.wunsch[wer]??null]});pruefe('Antippen: Figur nimmt es aus dem Rucksack und bringt es hin',z[0]&&z[1]===null,z);
z=await E(()=>{const a=neu('apfel');nahe();KK.wunsch[wer]='apfel';KK.indieHand(a);run(12);return[!KK.W.items[a],KK.wunsch[wer]??null]});pruefe('Essen wird gegessen',z[0]&&z[1]===null,z);
// aus der Sicht der Figur
z=await E(()=>{nahe(5);KK.enter(KK.ich().id);KK.setMode('life');run(50);const a=neu('ball');KK.wunsch[wer]='ball';KK.indieHand(a);run(4);const v=KK.handDing(KK.ich())?.id===a;window.bl=a;return v});await bild('/tmp/k3.png');z=[z,await E(()=>{const q=KK.wp(KK.V[wer]);KK.life.x=KK.lifeT.x=q.x+.9;KK.life.z=KK.lifeT.z=q.z+.6;run(15);return KK.W.items[bl]?.parent===wer})];pruefe('Beim Laufen übergibt die Figur ebenso',z[0]&&z[1],z);
// Fremdes: am Ort in den Rucksack, beim Weggehen bleibt es da
z=await E(()=>{KK.setMode('doll');run(40);const f=neu('buch','strand'),h=neu('krone');KK.indieHand(f);KK.indieHand(h);const im=KK.W.items[f].place;KK.hinein('home');run(10);return[im,KK.W.items[f].place,KK.W.items[f].parent??null,rootPlace(h)];function rootPlace(i){let x=KK.W.items[i];while(x.parent)x=KK.W.items[x.parent];return x.place}});pruefe('Fremdes bleibt am Ort, Eigenes kommt mit',z.join()==='strand,strand,,home',z);
// Auftrag: Ding in der Hand, hingehen
z=await E(()=>{const n=Object.keys(KK.AUFGABEN).find(n=>KK.AUFGABEN[n].some(a=>a.art==='bringe'&&!a.gar)&&Object.values(KK.W.items).some(i=>i.name===n&&i.place!=='bag'&&!i.parent)),c=Object.values(KK.W.items).find(i=>i.name===n);KK.hinein(c.place);run(30);KK.blaseZu();wer=c.id;KK.dran[wer]=1e9;const i=KK.AUFGABEN[n].findIndex(a=>a.art==='bringe'&&!a.gar);KK.annehmen(wer,i);nahe(3);const d=neu(KK.AUFGABEN[n][i].ding),m=KK.W.muenzen;KK.indieHand(d);run(6);const noch=!!KK.auf();nahe();run(12);return[n,noch,!KK.auf(),KK.W.muenzen>m,!KK.W.items[d]]});pruefe('Auftrag erledigt sich beim Hingehen',z.slice(1).every(Boolean),z);
await b.close();
// In der Brille: Ding hängt an der freien Hand und wird beim Hingehen übergeben
{const{b,p}=await open(360,280,true);const E=(f,a)=>p.evaluate(f,a);await p.waitForSelector('#vr:not([hidden])');await E(()=>{dev.position.set(.2,1.5,.3);dev.controllers.right.position.set(.4,1.2,0);dev.controllers.left.position.set(0,1.1,0)});await p.click('#vr');await W2(4000);await E(()=>{KK.goPlace('schule');KK.setMode('life')});await W2(3000);
 const v=await E(async()=>{const w=n=>new Promise(r=>setTimeout(r,n)),f=Object.values(KK.W.items).find(i=>i.name==='Frau Lind'),k=KK.wp(KK.cam),hin=d=>KK.dispatch({t:'put',id:f.id,place:'schule',parent:null,slot:null,p:[k.x,.1,k.z-d],r:0,d:0},'still');KK.blaseZu();KK.dran[f.id]=1e9;KK.walkers.delete(f.id);hin(3.2);KK.dispatch({t:'add',item:{id:'xt',type:'teddy',place:'bag',parent:null,slot:null,p:[0,0,0],r:0,s:{}}});KK.wunsch[f.id]='teddy';KK.indieHand('xt');await w(1200);const o=KK.handBild,a=[KK.W.items.xt.slot,!!o?.visible,o?o.position.distanceTo(KK.wp(KK.cam)):9];hin(.9);for(let i=0;i<40&&KK.W.items.xt.parent!==f.id;i++)await w(200);return[...a,KK.W.items.xt.parent===f.id]});
 pruefe('Brille: Ding in der Hand sichtbar, wird beim Hingehen übergeben',v[0]==='hand'&&v[1]&&v[2]<1.2&&v[3],v);await ende(b)}
