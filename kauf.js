/* Käufe mit echtem Geld (1.1.2027, Preisliste vom Nutzer beschlossen). Einmal kaufen, für immer behalten.
   Vier Zustände: aus (alles offen, Vorgabe), an (config.json: {"kauf":{"an":true}}, gilt für alle), probe (nur dieses Gerät, Käufe nur gespielt, zum Ansehen),
   echt (nur dieses Gerät, echter Kauf über den Laden der App, für den Probekauf vor dem Einschalten. Der Code „Alles offen“ zählt dabei nicht, sonst gäbe es nichts zu kaufen).
   Gekauft wird über den Laden der App: Digital Goods API und Payment Request (Meta Quest, später Google Play). Im Browser gibt es den Dienst nicht, dort steht nur, wo man kaufen kann.
   Die Kennungen sind mit dem Store abgestimmt und ändern sich nie. Preise zeigt das Spiel nur so an, wie der Laden sie nennt. */
import {dateiInhalt,lies,schreib} from './online.js';
export const PRODUKTE={
 ort_friseur:{n:'Friseursalon',orte:['friseur'],plan:1.99},ort_restaurant:{n:'Restaurant',orte:['restaurant'],plan:1.99},ort_wald:{n:'Wald',orte:['wald'],plan:1.99},ort_schloss:{n:'Schloss',orte:['schloss'],plan:4.99},
 paket_sonnenbucht:{n:'Sonnenbucht',orte:['schwimmbad','cafe','strandclub','kletterpark','hafen','praxis','hotel'],plan:4.99},
 paket_schneetal:{n:'Schneetal',orte:['skihuette','bobbahn','spiele','skisprung','eisstadion','curlinghalle','gondeltal','gondelberg'],plan:4.99},
 moebel_boho:{n:'Boho',moebel:'bo',plan:1.99},moebel_neon:{n:'Neon',moebel:'ne',plan:1.99},moebel_landhaus:{n:'Landhaus',moebel:'la',plan:1.99},moebel_samtgold:{n:'Samt und Gold',moebel:'ro',plan:1.99},
 alles:{n:'Alles zusammen',plan:14.99}};
const KB='klitzeklein-kaeufe',KT='klitzeklein-kauf-probe',ORT={},MOEBEL={};for(const[s,p]of Object.entries(PRODUKTE)){for(const k of p.orte??[])ORT[k]=s;if(p.moebel)MOEBEL[p.moebel]=s}
const DIENSTE=['https://quest.meta.com/billing','https://play.google.com/billing'];
let dienst=null,methode='',preise={},besitz=lies(KB,{}),melde=()=>{};
const nimm=s=>{besitz[s]=besitz[s]==='code'||besitz[s]==='beides'?'beides':'laden'};
/* besitz: {Kennung: 'laden' | 'code' | 'beides' | 'probe'}. Nur was aus dem Laden kommt, kann dort auch wieder wegfallen (Erstattung) */
const merke=()=>{schreib(KB,besitz);melde()};
export const modus=()=>lies(KT,false)==='echt'?'echt':lies(KT,false)?'probe':dateiInhalt().kauf?.an===true?'an':'aus';
export const aktiv=()=>modus()!=='aus';
const zaehlt=s=>besitz[s]&&(besitz[s]!=='probe'||modus()==='probe')&&(besitz[s]!=='code'||modus()!=='echt');
export const hat=s=>!!(zaehlt('alles')||zaehlt(s));
/* Kennung, die für diesen Ort noch fehlt. Das Schloss gibt es auch für Münzen, das regelt ortOffen im Spiel */
export const ortZu=k=>aktiv()&&k!=='schloss'&&ORT[k]&&!hat(ORT[k])?ORT[k]:null;
export const schlossDa=()=>aktiv()&&hat('ort_schloss');
export const moebelVon=p=>MOEBEL[p],moebelDa=p=>aktiv()&&hat(MOEBEL[p]);
export const fehlend=()=>aktiv()?Object.keys(PRODUKTE).filter(s=>!hat(s)):[];
/* Gibt es hier einen Laden, der dieses Produkt verkauft? */
export const kaufbar=s=>modus()==='probe'||!!(dienst&&preise[s]);
export const preis=(s,sprache='de')=>{const p=modus()==='probe'?{value:PRODUKTE[s].plan,currency:'EUR'}:preise[s];if(!p)return null;try{return new Intl.NumberFormat(sprache,{style:'currency',currency:p.currency}).format(+p.value)}catch{return p.value+' '+p.currency}};
/* Was die fehlenden Dinge einzeln kosten würden, damit man „Alles zusammen“ ehrlich vergleichen kann */
export const einzeln=(sprache='de',ohne=()=>false)=>{const l=fehlend().filter(s=>s!=='alles'&&!ohne(s)),z=l.map(s=>modus()==='probe'?{value:PRODUKTE[s].plan,currency:'EUR'}:preise[s]);if(l.length<2||z.some(p=>!p||p.currency!==z[0].currency))return null;const n=z.reduce((a,p)=>a+ +p.value,0),a=modus()==='probe'?PRODUKTE.alles.plan:+(preise.alles?.value??0);let t;try{t=new Intl.NumberFormat(sprache,{style:'currency',currency:z[0].currency}).format(n)}catch{return null}return{text:t,lohnt:a>0&&a<n}};
/* Beim Start: Laden suchen, Preise und frühere Käufe holen. Ohne Laden passiert nichts */
export async function starte(f){melde=f??melde;if(typeof window.getDigitalGoodsService!=='function')return false;
  for(const m of DIENSTE)try{dienst=await window.getDigitalGoodsService(m);methode=m;break}catch{dienst=null}
  if(!dienst)return false;try{for(const d of await dienst.getDetails(Object.keys(PRODUKTE)))if(d?.price&&PRODUKTE[d.itemId])preise[d.itemId]=d.price}catch{}
  try{await abgleich()}catch{}melde();return true}
async function abgleich(){const l=await dienst.listPurchases(),da=new Set(l.map(p=>p.itemId).filter(s=>PRODUKTE[s]));for(const s in besitz)if(!da.has(s)){if(besitz[s]==='laden')delete besitz[s];else if(besitz[s]==='beides')besitz[s]='code'}for(const s of da)nimm(s);schreib(KB,besitz);return da.size}
/* Frühere Käufe wiederherstellen: Anzahl, oder null ohne Laden oder Verbindung */
export async function wieder(){if(modus()==='probe')return Object.values(besitz).filter(a=>a==='probe').length;if(!dienst)return null;try{const n=await abgleich();melde();return n}catch{return null}}
/* Das Kauffenster braucht einen frischen Druck. In der Brille zählt der erst beim Loslassen, deshalb kurz warten */
const druck=async()=>{const a=navigator.userActivation;if(!a)return;for(let i=0;i<40&&!a.isActive;i++)await new Promise(r=>setTimeout(r,50))};
let laeuft=false;
/* Ergebnis: 'da' | 'nein' (abgebrochen) | 'fehler' | 'laeuft' */
export async function kaufe(s){if(laeuft)return'laeuft';if(hat(s))return'da';if(modus()==='probe'){besitz[s]='probe';merke();return'da'}if(!kaufbar(s))return'fehler';laeuft=true;
  try{await druck();const r=await new PaymentRequest([{supportedMethods:methode,data:{sku:s}}],{total:{label:PRODUKTE[s].n,amount:{currency:preise[s].currency,value:String(preise[s].value)}}}).show();
    /* immer abschließen, sonst bleibt die Eingabe im Spiel hängen */try{await r.complete('success')}catch{}nimm(s);merke();return'da'}
  catch(e){/* schon gekauft, oder die Antwort ging unterwegs verloren: der Laden weiß es */try{await abgleich()}catch{}melde();return hat(s)?'da':e?.name==='AbortError'?'nein':'fehler'}finally{laeuft=false}}
/* Code „Alles offen“: für den Besitzer und für Tester */
export const schenkeAlles=()=>{besitz.alles='code';merke()};
/* Was der Laden hier hergibt, für die Verwaltung */
export const ladenStand=()=>({da:!!dienst,preise:Object.keys(preise).length,von:Object.keys(PRODUKTE).length});
/* Probe auf diesem Gerät: true (gespielt), 'echt' oder false (Verwaltung). Gespielte Käufe verschwinden dabei */
export const probe=an=>{schreib(KT,an||null);for(const s in besitz)if(besitz[s]==='probe')delete besitz[s];schreib(KB,besitz)};
