/* Einstellungen, Codes und (optional) Server. Wird vom Spiel und von admin.html benutzt.
   Reihenfolge: STANDARD < config.json < Server < Einstellungen auf diesem Gerät */
export const FELDER=[// [Schlüssel, Bezeichnung, Gruppe, Standard, min, max]  bool wenn Standard true/false
 ['aufgaben','Figuren stellen Aufgaben','Spielregeln',true],['tagSek','Ein ganzer Tag dauert … Sekunden','Spielregeln',480,60,7200],['fragen','Hauptfiguren sprechen dich von selbst an','Spielregeln',true],['bewohner','Bewohner bewegen sich von selbst','Spielregeln',true],['bezahlen','Waren müssen bezahlt werden','Spielregeln',true],['pflege','Tiere brauchen Futter und Pflege','Spielregeln',true],['vorlesen','Sprechblasen vorlesen (Voreinstellung)','Spielregeln',true],['spiegel','Echte Spiegel (braucht Leistung)','Spielregeln',true],['kaufFrage','Vor jedem Kauf nachfragen','Spielregeln',true],['jobKleid','Aushelfen nur in der passenden Berufskleidung','Spielregeln',true],['merkSek','Kellnern: Bestellung … Sekunden zeigen','Spielregeln',10,2,60],['arztSek','Arzt: Behandlungsplan … Sekunden zeigen','Spielregeln',8,2,60],
 ['curlSteine','Curling: Steine je Runde','Winterspiele',5,2,10],['curlKraft','Curling in der Brille: Kraft in Prozent','Winterspiele',100,30,300],['schwungKraft','Skispringen in der Brille: Armschwung in Prozent','Winterspiele',100,30,300],['eisRunden','Eislauf: Runden','Winterspiele',2,1,5],['gondelZeit','Gondelbahn: Fahrzeit in Sekunden','Gondelbahn',45,20,180],['gondelFarben','Gondelbahn: Farben zum Merken','Gondelbahn',4,2,6],['gondelPause','Gondelbahn: Stunden bis zum nächsten großen Geschenk','Gondelbahn',20,0,168],['gondelSterne','Gondelbahn: Sterne beim großen Geschenk','Gondelbahn',2,0,20],
 ['bittyProTag','Bittys: so viele verstecken sich jeden Tag neu','Spielregeln',3,0,20],['sterneGreifen','Sterne auf Rutschen und Bobbahn mit der Hand greifen','Bahnen',true],['vogelSterne','Vogel, der vorbeifliegt: Sterne beim Berühren','Bahnen',3,0,20],['vogelChance','Vogel: Chance je Fahrt in Prozent','Bahnen',60,0,100],['vogelPause','Vogel: Pause in Minuten nach einem Fang','Bahnen',5,0,1440],['bahnTempo','Rutschen, Bob und Rodel: Tempo in Prozent','Bahnen',100,30,250],['bahnTempoVr','Das gleiche in der Brille','Bahnen',85,30,250],['bahnLift','Mit dem Fahrstuhl zum Start hochfahren','Bahnen',true],['rodelHuetchen','Hütchen auf der Rodelbahn, sie bremsen','Bahnen',true],['rodelSchlitten','Rodelbahn nur mit Schlitten am Band oder in der Hand','Bahnen',true],
 ['zug','Vorwärts ziehen: Weg in Prozent des Handwegs','Brille',250,100,600],['griff','Mit dem Strahl greifen bis … Zentimeter','Brille',130,20,1000],['sprung','Boden antippen springt dorthin','Brille',false],
 ['startSterne','Sterne zu Beginn','Sterne und Münzen',0,0,999],['startMuenzen','Münzen zu Beginn','Sterne und Münzen',5,0,999],['kurs','Münzen für einen Stern','Sterne und Münzen',5,1,100],['lohnMin','Lohn je Aufgabe, mindestens','Sterne und Münzen',5,0,500],['lohnMax','Lohn je Aufgabe, höchstens','Sterne und Münzen',10,0,500],['jobMin','Kleine Spiele und Aushelfen: neue Münzen erst nach … Minuten','Sterne und Münzen',10,0,1440],['bonusAlle','Extra-Stern alle … Aufgaben (0 = nie)','Sterne und Münzen',5,0,100],['sternSek','Neuer versteckter Stern alle … Sekunden','Sterne und Münzen',150,10,3600],['sternMax','Höchstens versteckte Sterne','Sterne und Münzen',30,0,200],
 ['pauseSek','Verschobene Bewohner warten … Sekunden','Bewohner und Aufgaben',30,0,600],['ruheSek','Pause bis zur nächsten Aufgabe derselben Figur (Sekunden)','Bewohner und Aufgaben',15,0,3600],['fragenSek','Von selbst fragen, frühestens alle … Sekunden','Bewohner und Aufgaben',60,5,3600],['abstand','Gesprächsabstand im Lebensmodus (Meter)','Bewohner und Aufgaben',1.9,1,4],
 ['hungerMin','Tier wird hungrig in … Spielminuten','Tierpflege',25,1,600],['pflegeMin','Tier braucht Bürsten nach … Spielminuten','Tierpflege',35,1,600],['notMin','So lange darf es dann noch fehlen (Spielminuten)','Tierpflege',6,1,600],['holPreis','Tier zurückholen (Münzen)','Tierpflege',8,0,999],
 ['platz2','Platz für die 2. Figur (Sterne)','Preise in Sternen',10,0,999],['platz3','Platz für die 3. Figur (Sterne)','Preise in Sternen',20,0,999],['ort_schneetal','Schneetal freischalten','Preise in Sternen',25,0,999],['garten','Eigener Garten','Preise in Sternen',30,0,999],['haus2','Zweites Haus','Preise in Sternen',60,0,999],['stock1','Neues Stockwerk, das erste','Preise in Sternen',15,0,999],['stock2','Neues Stockwerk, das zweite','Preise in Sternen',25,0,999],['stock3','Neues Stockwerk, jedes weitere','Preise in Sternen',35,0,999],['lift','Fahrstuhl','Preise in Sternen',20,0,999],['themen','Themenmöbel, je Paket','Preise in Sternen',8,0,999],
 ...Object.entries({katze:14,hase:15,igel:15,kueken:16,schildkroete:17,hund:18,papagei:19,fuchs:22,einhorn:30,drache:35}).map(([k,v])=>['tier_'+k,'Tier: '+k[0].toUpperCase()+k.slice(1).replace('kroete','kröte').replace('ueken','üken'),'Preise in Sternen',v,0,999]),
 ...Object.entries({apfel:1,banane:1,orange:1,tomate:1,moehre:1,brot:2,ei:1,milch:2,kaese:3,joghurt:2,wurst:3,nudeln:2,saft:2,kekse:2,schokolade:2,kuchen:4,futter_fleisch:3,futter_gruen:2,futter_koerner:2,futter_zauber:5}).map(([k,v])=>['ware_'+k,'Ware: '+k.replace('futter_','Futter ').replace('koerner','Körner').replace('gruen','Grün').replace('moehre','Möhre').replace('kaese','Käse').replace(/^./,c=>c.toUpperCase()),'Preise in Münzen',v,0,999]),
 ['party','Party feiern','Preise in Münzen',5,0,999],
 ...Object.entries({held:['Superheld',310],monster:['Monster',290],pirat:['Pirat',250],zauber:['Zauberer',290],astro:['Astronaut',390],ninja:['Ninja',270],robo:['Roboter',370],hai:['Hai',270],kuerbis:['Kürbis',250],prinz:['König',350],polizei:['Polizei',210],feuer:['Feuerwehr',230],arzt:['Arzt',190],koch:['Koch',170],kellner:['Kellner',150],friseur:['Friseur',150],bade:['Rettungsschwimmer',150],forst:['Förster',190],page:['Hotelpage',170],ski:['Skianzug',230],tier:['Tierpflege',150],fussball:['Fußballer',170]}).map(([k,[n,v]])=>['kost_'+k,'Kostüm: '+n,'Kostüme in Münzen',v,0,9999]),
 ...Object.entries({hut:['Strohhut',8],brille:['Brille',10],hasenohren:['Hasenohren',12],k_sonne:['Sonnenbrille',14],muetze:['Mütze',15],k_katze:['Katzenohren',15],kochmuetze:['Kochmütze',18],k_arzt:['Stirnspiegel',18],k_page:['Pagenkappe',20],k_ski:['Skimütze mit Brille',20],k_ninja:['Ninjamaske',20],k_held:['Heldenmaske',22],pmuetze:['Polizeimütze',22],k_kuerbis:['Kürbishut',24],k_zauber:['Zauberhut',26],k_pirat:['Piratenhut',28],k_monster:['Monsterkapuze',28],k_hai:['Haikapuze',28],k_feuer:['Feuerwehrhelm',30],k_robo:['Roboterhelm',38],k_astro:['Astronautenhelm',40],krone:['Krone',45]}).map(([k,[n,v]])=>['hut_'+k,'Einzeln: '+n,'Hüte und Mützen in Münzen',v,0,9999]),
];
export const STANDARD=Object.fromEntries(FELDER.map(f=>[f[0],f[3]]));
export const C={...STANDARD};
const KC='klitzeklein-admin-config',KS='klitzeklein-server',KK='klitzeklein-codes',KE='klitzeklein-eingeloest',KG='klitzeklein-geschenke',KP='klitzeklein-spieler';
export const lies=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},schreib=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let datei={},vomServer={};
/* Nur bekannte Schlüssel, richtige Art, im erlaubten Bereich */
export function sauber(o){const r={};for(const[k,,,d,a,b]of FELDER){const v=o?.[k];if(v===undefined||v===null)continue;if(typeof d==='boolean'){if(typeof v==='boolean')r[k]=v}else if(Number.isFinite(+v))r[k]=Math.min(b,Math.max(a,+v))}return r}
export const geraet={get config(){return lies(KC,{})},set config(v){schreib(KC,v)}};
export function mischen(){Object.assign(C,STANDARD,sauber(datei.config),sauber(vomServer),sauber(geraet.config));if(C.lohnMax<C.lohnMin)C.lohnMax=C.lohnMin;return C}
export async function laden(){try{const r=await fetch('./config.json',{cache:'no-store'});if(r.ok)datei=await r.json()}catch{}mischen();return C}
export const dateiInhalt=()=>datei;
/* ---- Server (Supabase, siehe supabase-setup.sql) ---- */
export const server=()=>{const s=lies(KS,null)??datei.server;return s?.url&&s?.key&&/^https?:\/\//.test(s.url)?{url:s.url.replace(/\/+$/,''),key:s.key}:null};
export const setzeServer=s=>schreib(KS,s);
export async function ruf(pfad,{method='GET',body,token,prefer}={}){const s=server();if(!s)throw new Error('kein Server');const c=new AbortController,t=setTimeout(()=>c.abort(),12000);try{const r=await fetch(s.url+pfad,{method,signal:c.signal,headers:{apikey:s.key,Authorization:'Bearer '+(token||s.key),'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},body:body===undefined?undefined:JSON.stringify(body)});const x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch{}if(!r.ok)throw new Error(j?.message||j?.msg||j?.error_description||'Fehler '+r.status);return j}finally{clearTimeout(t)}}
const rpc=(n,b)=>ruf('/rest/v1/rpc/'+n,{method:'POST',body:b});
/* ---- Spieler: zufällige Kennung, kein Konto, Name freiwillig ---- */
const zufall=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
const uuid=()=>{const h=zufall(16).split('');h[12]='4';h[16]='89ab'[parseInt(h[16],16)&3];const s=h.join('');return`${s.slice(0,8)}-${s.slice(8,12)}-${s.slice(12,16)}-${s.slice(16,20)}-${s.slice(20)}`};
export const spieler=()=>{let p=lies(KP,null);if(!p?.id){p={id:uuid(),geheim:zufall(24),name:'',online:false,seit:new Date().toISOString()};schreib(KP,p)}return p};
export const setzeSpieler=o=>{const p={...spieler(),...o};schreib(KP,p);return p};
export const online=()=>!!server()&&spieler().online;
/* Meldet Zahlen, holt Einstellungen und Geschenke. Geschenke gelten erst als abgeholt, wenn das Spiel sie bestätigt */
export async function melden(stand){const p=spieler(),erhalten=p.erhalten||[];const r=await rpc('kk_melden',{p_id:p.id,p_geheim:p.geheim,p_name:p.name||'',p_stand:stand,p_erhalten:erhalten});if(erhalten.length)setzeSpieler({erhalten:(spieler().erhalten||[]).filter(i=>!erhalten.includes(i))});vomServer=r?.config||{};mischen();return(r?.geschenke||[]).filter(g=>!erhalten.includes(g.id))}
export const bestaetigen=id=>setzeSpieler({erhalten:[...new Set([...(spieler().erhalten||[]),id])]});
/* ---- Geschenke auf demselben Gerät ---- */
export const schenkeLokal=g=>schreib(KG,[...lies(KG,[]),{...g,id:zufall(6)}]);
export const nimmLokal=()=>{const l=lies(KG,[]);if(l.length)schreib(KG,null);return l};
/* ---- Codes ---- */
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const neuerCode=()=>{const b=crypto.getRandomValues(new Uint8Array(48));let s='';for(const x of b){if(x<248&&s.length<12)s+=ABC[x%31]}return s.replace(/(.{4})(.{4})(.{4})/,'$1-$2-$3')};
export const norm=c=>String(c).toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/(.{4})(?=.)/g,'$1-');
export async function hash(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
export const ARTEN={sterne:'Sterne',muenzen:'Münzen',rabatt:'Rabatt in Prozent',tier:'Tier',ort:'Ort',platz:'Figurenplatz'};
export const codes=()=>lies(KK,[]),setzeCodes=l=>schreib(KK,l);
const vorbei=a=>a&&new Date(a+(a.length===10?'T23:59:59':''))<new Date;
/* Ergebnis: {art,wert} oder {fehler:'gibtsnicht'|'benutzt'|'abgelaufen'|'spaeter'} */
export async function einloesen(roh){const code=norm(roh);if(code.length<6)return{fehler:'gibtsnicht'};const h=await hash('klitzeklein:'+code),schon=lies(KE,[]);if(schon.includes(h))return{fehler:'benutzt'};let r=null;
  if(online()){try{const p=spieler();r=await rpc('kk_einloesen',{p_id:p.id,p_geheim:p.geheim,p_code:code})}catch{return{fehler:'spaeter'}}if(r?.fehler&&r.fehler!=='gibtsnicht')return r;if(r?.fehler)r=null}
  if(!r){const l=codes(),c=l.find(c=>c.code===code);if(c){if(vorbei(c.ablauf))return{fehler:'abgelaufen'};if(c.max&&c.benutzt.length>=c.max)return{fehler:'benutzt'};c.benutzt.push({wann:new Date().toISOString(),wer:spieler().name||'dieses Gerät'});setzeCodes(l);r={art:c.art,wert:c.wert}}
    else{const d=(datei.codes||[]).find(c=>c.h===h);if(!d)return{fehler:'gibtsnicht'};if(vorbei(d.ablauf))return{fehler:'abgelaufen'};r={art:d.art,wert:d.wert}}}
  schreib(KE,[...schon,h]);return r}

/* ---- Eventdays: Name, Zeitraum, Motto und Geschenk. In config.json für alle, dazu die Planung auf diesem Gerät ---- */
export const MOTTO={party:'Party mit Konfetti',winter:'Winter mit Schnee',herbst:'Herbst mit Blättern',liebe:'Herzen',sterne:'Sternennacht',fruehling:'Frühling mit Blüten'};
export const EGABE={sterne:'Sterne',muenzen:'Münzen',ev_torte:'Riesentorte',ev_kuerbis:'Zauberkürbis',ev_herz:'Herzballons',ev_pinata:'Piñata',ev_disco:'Discokugel',ev_thron:'Goldener Thron',regen_bett:'Regenbogenbett',welt_sofa:'Weltraumsofa',prinz_regal:'Schlossregal',suess_lampe:'Bonbonlampe',rakete:'Rakete',roboter:'Roboter',dino:'Dino'};
const KV='klitzeklein-admin-events',TAG=/^\d{4}-\d{2}-\d{2}$/;
export const pruefEvent=e=>e&&typeof e.name==='string'&&e.name.trim()&&TAG.test(e.von)&&TAG.test(e.bis)&&e.von<=e.bis&&MOTTO[e.motto]&&EGABE[e.art]?{id:String(e.id||'').slice(0,24)||zufall(5),name:e.name.trim().slice(0,40),von:e.von,bis:e.bis,motto:e.motto,art:e.art,wert:Math.min(999,Math.max(1,Math.round(+e.wert)||1))}:null;
export const events=()=>{const l=lies(KV,null);return(l??datei.events??[]).map(pruefEvent).filter(Boolean).sort((a,b)=>a.von.localeCompare(b.von))};
export const setzeEvents=l=>schreib(KV,l);
export const heuteISO=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const eventStand=(e,h=heuteISO())=>h<e.von?'geplant':h>e.bis?'vorbei':'läuft';

/* ---- Spiel-ID für Rückfragen: kurz, eindeutig, aus der zufälligen Kennung abgeleitet, verrät nichts über das Geheimnis ---- */
export const kennung=id=>{let n=BigInt('0x'+String(id).replace(/[^0-9a-f]/gi,'').slice(0,12)||'0'),s='';for(let i=0;i<9;i++){s=ABC[Number(n%31n)]+s;n/=31n}return'IBW-'+s.slice(0,3)+'-'+s.slice(3,6)+'-'+s.slice(6)};
/* ---- Umzug: Spielstand für sieben Tage hinterlegen, genau einmal abholen ---- */
export const umzugAblegen=async daten=>{const c=await rpc('kk_umzug_ablegen',{p_daten:daten});if(typeof c!=='string')throw new Error('Umzug');return c};
export const umzugAbholen=async code=>{const c=norm(code);if(c.replace(/-/g,'').length!==8)return{fehler:'gibtsnicht'};return await rpc('kk_umzug_holen',{p_code:c})};
