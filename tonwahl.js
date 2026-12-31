/* Eigene Töne: jeder Klang des Spiels lässt sich in admin.html anhören, leiser stellen, stummschalten oder durch eine Datei oder Aufnahme ersetzen.
   Reihenfolge: Klang des Spiels < eigene-toene.json (gilt für alle Spieler) < Auswahl auf diesem Gerät (IndexedDB).
   Schlüssel: Namen aus toene.js und tierlaute.js, Ortsgeräusche mit um_ davor. Eintrag: {aus, laut (1 = normal), name, daten (ArrayBuffer)} */
export const wahl={};
const DB='klitzeklein-toene',bank=()=>new Promise((f,x)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('t');r.onsuccess=()=>f(r.result);r.onerror=()=>x(r.error)});
const frage=async(art,tu)=>{const d=await bank();try{return await new Promise((f,x)=>{const t=d.transaction('t',art),r=tu(t.objectStore('t'));t.oncomplete=()=>f(r?.result);t.onerror=t.onabort=()=>x(t.error)})}finally{d.close()}};
const zuText=b=>{const u=new Uint8Array(b);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},ausText=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer;
const gut=e=>{if(!e||typeof e!=='object')return null;const l=+e.laut,o={aus:!!e.aus,laut:Number.isFinite(l)?Math.min(2,Math.max(0,l)):1};if(e.name)o.name=String(e.name).slice(0,80);if(e.daten instanceof ArrayBuffer)o.daten=e.daten;else if(typeof e.daten==='string')try{o.daten=ausText(e.daten)}catch{}return o};
export const geraet={},alle={};
const mischen=()=>{for(const k in wahl)delete wahl[k];Object.assign(wahl,alle,geraet)};
export async function wahlLaden(){for(const o of[alle,geraet])for(const k in o)delete o[k];try{const r=await fetch('./eigene-toene.json',{cache:'no-store'});if(r.ok){const j=await r.json();for(const k in j){const e=gut(j[k]);if(e)alle[k]=e}}}catch{}
 try{let k,v;await frage('readonly',s=>{k=s.getAllKeys();v=s.getAll()});k.result.forEach((n,i)=>{const e=gut(v.result[i]);if(e)geraet[n]=e})}catch{}mischen();return wahl}
let ge=null;export const bereit=()=>ge??=wahlLaden();
/* null löscht die Auswahl dieses Geräts, dann gilt wieder, was für alle gilt */
export async function setzeTon(n,o){const e=o&&gut({...geraet[n]??alle[n],...o});await frage('readwrite',s=>e?s.put(e,n):s.delete(n));if(e)geraet[n]=e;else delete geraet[n];mischen()}
/* Datei für alle Spieler */
export const alsDatei=()=>JSON.stringify(Object.fromEntries(Object.entries(wahl).filter(([,e])=>e.aus||e.laut!==1||e.daten).map(([k,e])=>[k,{...(e.aus?{aus:true}:{}),...(e.laut!==1?{laut:e.laut}:{}),...(e.name?{name:e.name}:{}),...(e.daten?{daten:zuText(e.daten)}:{})}])));
/* Gleiche Lautstärke wie die anderen Klänge, egal wie laut die Datei ist */
export async function entpackt(AC,n){const d=wahl[n]?.daten;if(!d)return null;const b=await AC.decodeAudioData(d.slice(0)),N=Math.floor(.08*b.sampleRate);let m=0,g=0;for(let c=0;c<b.numberOfChannels;c++){const a=b.getChannelData(c);let e=0;for(let i=0;i<a.length;i++){m=Math.max(m,Math.abs(a[i]));e+=a[i]*a[i]-(i>=N?a[i-N]**2:0);g=Math.max(g,e)}}const k=Math.min(.5/(m||1),.21/(Math.sqrt(g/N)||1));for(let c=0;c<b.numberOfChannels;c++){const a=b.getChannelData(c);for(let i=0;i<a.length;i++)a[i]*=k}return b}
/* Kurze Ortsgeräusche aneinanderhängen, damit sie sich weich überblenden lassen */
export function lang(AC,b,sek=14){if(b.duration>=sek)return b;const n=Math.ceil(sek/b.duration),r=AC.createBuffer(b.numberOfChannels,b.length*n,b.sampleRate);for(let c=0;c<b.numberOfChannels;c++)for(let i=0;i<n;i++)r.getChannelData(c).set(b.getChannelData(c),i*b.length);return r}
