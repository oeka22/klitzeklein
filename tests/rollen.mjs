// Aushelfen: nur in der passenden Berufskleidung, die im selben Ort zu finden ist. Kellnern als Merkspiel
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(390,780,false,{karte:1});const E=(f,a)=>p.evaluate(f,a);let z;
await E(()=>{KK.R.setAnimationLoop(null);window.run=n=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<n;i++)KK.step(.05);KK.R.render=r};KK.W.neu=0;KK.wahl(false);
 window.finde=a=>{const k=Object.values(KK.W.items).find(i=>KK.D[i.type].kk&&i.s?.k===a&&i.place===KK.place);if(!k)return null;KK.kostHeraus(k);run(5);return Object.values(KK.W.items).find(i=>i.type==='kostuem'&&i.s?.k===a&&i.place===KK.place)?.id}});
const O=[['friseur','friseur'],['restaurant','kellner'],['krankenhaus','arzt'],['praxis','arzt']];
for(const[ort,art]of O){z=await E(([o,a])=>{KK.hinein(o);run(40);const me=KK.ich(),vor=(document.getElementById('spKn').click(),!!KK.spiel),zu=document.getElementById('spKn').classList.contains('zu'),t=document.getElementById('toast').textContent,id=finde(a);const an=id&&KK.anziehen(me.id,id,1);run(5);const offen=!document.getElementById('spKn').classList.contains('zu');document.getElementById('spKn').click();const art=KK.spiel?.art;KK.spZu();run(3);KK.ausziehen(me.id,1);run(3);KK.miniSpiel(a);const nach=!!KK.spiel;return{vor,zu,t,id:!!id,an,offen,art,nach}},[ort,art]);
 pruefe('Aushelfen '+ort+': erst Kleidung finden, dann geht es',!z.vor&&z.zu&&/Zum Aushelfen/.test(z.t)&&z.id&&z.an&&z.offen&&z.art===art&&!z.nach,z)}
z=await E(()=>{KK.kostGeben('kellner');KK.hinein('restaurant');run(30);KK.miniSpiel('kellner');return[KK.spiel?.art,KK.ich().look.an?.k]});pruefe('Kleidung aus dem eigenen Schrank zieht sich von selbst an',z[0]==='kellner'&&z[1]==='kellner',z);
z=await E(()=>{const s=KK.spiel,w=document.getElementById('spWerk');for(let i=0;i<60&&s.k?.ph!=='da';i++)run(1);const k=s.k,a=[w.hidden,k.merk>9,k.need.length];s.waehl(k.need[0]);a.push(k.auf.length);run(180);a.push(w.hidden);run(25);a.push(w.hidden,w.querySelectorAll('button').length);return a});
pruefe('Bestellung zehn Sekunden zu sehen, erst danach die Auswahl',z[0]&&z[1]&&z[2]>=2&&z[3]===0&&z[4]&&!z[5]&&z[6]===9,z);
z=await E(()=>{const s=KK.spiel,k=s.k;s.waehl('quatsch');for(const x of k.need)s.waehl(x);const x=k.wahl.find(x=>!k.need.includes(x));s.waehl(x);const n=k.auf.length;s.waehl(x);const m=k.auf.length,vor=s.z;s.waehl('fertig');const ph=k.ph;run(120);return[n-m,m===k.need.length,vor,s.z,ph,s.erg.length]});
pruefe('Alles richtig aus dem Kopf: ein Punkt, falsch Hingestelltes lässt sich zurücknehmen',z[0]===1&&z[1]&&z[2]===0&&z[3]===1&&z[4]==='froh'&&z[5]===1,z);
z=await E(()=>{const s=KK.spiel;for(let i=0;i<90&&!(s.k?.ph==='da'&&s.k.merk<=0);i++)run(5);const k=s.k;s.waehl(k.need[0]);s.waehl('fertig');const a=[s.z,k.ph,s.erg.at(-1)];run(120);return[...a,s.k!==k]});pruefe('Etwas vergessen: kein Punkt, der Nächste kommt',z[0]===1&&z[1]==='schade'&&z[2]===false&&z[3],z);
await ende(b);
