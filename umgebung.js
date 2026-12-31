/* Ortsgeräusche statt Musik: leise, echte Aufnahmen (umgebung/, Herkunft in LIES_MICH.md), je Ort eine Mischung aus höchstens drei.
   Zahlen sind Anteile, die Gesamtlautstärke steht im Admin-Menü (umLaut) */
import{wahl,bereit,entpackt,lang}from'./tonwahl.js';
export const ORTSKLANG={titel:{garten:.45},party:{passage:.8,kinder:.25},
  home:{garten:.35},haus2:{garten:.35},bittyhaus:{garten:.35},villa:{garten:.35},barock:{garten:.3,kamin:.3},schloss:{kamin:.5,garten:.25},garten:{garten:.8},
  restaurant:{restaurant:1},cafe:{cafe:.85,meer:.4},strandclub:{meer:.7,cafe:.45},strand:{meer:1},hafen:{meer:.8,stadt:.35},hotel:{passage:.55,meer:.35},kletterpark:{wald:.7,kinder:.25},
  schule:{schule:.8,kinder:.15},laden:{passage:.8},supermarkt:{markt:.7,passage:.5},tierladen:{passage:.4,garten:.5},friseur:{passage:.5},platz:{brunnen:.5,stadt:.45,garten:.3},wald:{wald:1},sport:{kinder:.4,stadt:.35},
  wache:{stadt:.5,passage:.25},praxis:{klinik:.6},krankenhaus:{klinik:.9},schwimmbad:{brunnen:.7,kinder:.4},
  skihuette:{kamin:.8,wind:.2},winter:{wind:.7},spiele:{wind:.55,kinder:.2},bobbahn:{wind:.6},skisprung:{wind:.7},eisstadion:{passage:.5,kinder:.2},curlinghalle:{passage:.4,wind:.2},gondeltal:{wind:.6},gondelberg:{wind:.9}};
/* Einzelne leise Geräusche aus toene.js dazwischen: Namen, kürzeste und längste Pause in Sekunden, Stärke */
export const EINWURF={restaurant:[['keramik','glas','metall','keramik'],4,12,.2],cafe:[['keramik','glas','keramik'],5,14,.18],strandclub:[['glas'],8,18,.14],supermarkt:[['karton','kasse','papier'],8,20,.12],laden:[['stoff','kasse'],9,22,.12],schule:[['kreide','papier','holz'],8,20,.12],friseur:[['foen','hahn'],10,24,.12],wache:[['papier','schalter'],9,22,.12],praxis:[['papier'],10,25,.1],krankenhaus:[['papier','tuer'],10,25,.1],hotel:[['tuerling','papier'],14,30,.1],tierladen:[['papagei','hase','kueken'],9,22,.13],skihuette:[['holz','keramik'],9,22,.12],schwimmbad:[['wasser'],6,16,.15]};
/* Nachts singen draußen die Grillen, die Kinder sind im Bett */
const beiNacht=m=>{const n={};for(const k in m)if(k==='garten'||k==='wald')n.nacht=Math.max(n.nacht??0,m[k]);else if(k==='brunnen'||k!=='kinder')n[k]=m[k]*(k==='stadt'?.6:1);return n};
export const mischung=(ort,nacht)=>{const m=ORTSKLANG[ort]??ORTSKLANG.home;return nacht?beiNacht(m):m};
const BLENDE=2.5,daten={};let A=null,aus=null;export const an={},ausgang=()=>aus;
const roh=n=>fetch(new URL(`umgebung/${n}.mp3`,import.meta.url)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});
const laden=n=>daten[n]??=bereit().then(()=>wahl['um_'+n]?.daten?entpackt(A,'um_'+n).then(b=>lang(A,b)):roh(n).then(b=>A.decodeAudioData(b))).catch(()=>{setTimeout(()=>delete daten[n],20000);return null});
const KURVE=Float32Array.from({length:32},(_,i)=>Math.sin(i/31*Math.PI/2)),RUECK=KURVE.slice().reverse();
/* Endlos ohne hörbare Naht: jede Runde beginnt, während die letzte ausklingt */
function runde(s,ab){const q=A.createBufferSource(),g=A.createGain(),t=Math.max(A.currentTime+.02,s.nach),d=s.b.duration-ab;q.buffer=s.b;g.gain.setValueAtTime(0,t);g.gain.setValueCurveAtTime(KURVE,t,BLENDE);g.gain.setValueCurveAtTime(RUECK,t+d-BLENDE-.05,BLENDE);q.connect(g).connect(s.g);q.start(t,ab);q.stop(t+d);q.onended=()=>g.disconnect();s.q=[...(s.q??[]),q].slice(-2);s.nach=t+d-BLENDE-.05}
/* laut 0 bis 1; ort und nacht wählen die Mischung */
export function umgebungTick(AC,ort,nacht,laut){if(A!==AC){A=AC;aus=AC.createGain();aus.gain.value=0;aus.connect(AC.destination);for(const k in an)delete an[k];for(const k in daten)delete daten[k]}
  const t=A.currentTime,m={};if(laut>0){const q=mischung(ort,nacht);for(const k in q){const e=wahl['um_'+k];if(!e?.aus)m[k]=q[k]*(e?.laut??1)}}aus.gain.setTargetAtTime(laut,t,.4);
  for(const n in m)if(!an[n]){const s=an[n]={g:A.createGain(),b:null,nach:0,v:-1,leer:0};s.g.gain.value=0;s.g.connect(aus);laden(n).then(b=>{if(!b){if(an[n]===s)delete an[n]}else s.b=b})}
  for(const n in an){const s=an[n],v=m[n]??0;if(!s.b)continue;if(s.v!==v){s.v=v;s.g.gain.setTargetAtTime(v,t,.7);s.leer=v?0:t}if(!v&&t-s.leer>5){for(const q of s.q??[])try{q.stop()}catch{}s.g.disconnect();delete an[n];/* entpackt braucht jede Aufnahme rund 5 MB, deshalb nicht alle behalten */delete daten[n];continue}
    if(t>s.nach-.6)runde(s,s.q?0:Math.random()*s.b.duration*.5)}}

/* Für die Verwaltung: Klang eines Ortsgeräuschs */
export async function probeUm(AC,n){await bereit();return wahl['um_'+n]?.daten?entpackt(AC,'um_'+n):AC.decodeAudioData(await roh(n))}
