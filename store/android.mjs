/* Legt die Android-Projekte an: node store/android.mjs meta|play  →  store/bau/meta, store/bau/play
   Beide Apps öffnen das Spiel im Netz (Trusted Web Activity). Neue Spielversionen kommen deshalb ohne neues Paket an.
   Meta: startet direkt in der Brille. Regeln: developers.meta.com/horizon/resources/publish-mobile-manifest */
import fs from'fs';import http from'http';import path from'path';import{createRequire}from'module';import{fileURLToPath}from'url';
const ziel=process.argv[2];if(!['meta','play'].includes(ziel)){console.error('meta oder play angeben');process.exit(2)}
const hier=path.dirname(fileURLToPath(import.meta.url)),spiel=path.dirname(hier),lade=createRequire(import.meta.url),meta=ziel==='meta';
const{TwaManifest,TwaGenerator,ConsoleLog}=lade(meta?'@meta-quest/bubblewrap-core':'@bubblewrap/core');
const v=JSON.parse(fs.readFileSync(path.join(hier,'version.json'),'utf8')),host='oeka22.github.io',weg='/klitzeklein/';
/* Käufe gehen nur mit der App-Nummer aus dem Meta-Dashboard (steht dort in der Adresse), ohne sie entsteht ein Paket ohne Kauffunktion */
const kauf=meta&&/^\d{10,}$/.test(v.metaAppId||'');if(meta&&!kauf)console.warn('Achtung: metaAppId fehlt in version.json, Paket ohne Kauffunktion');
/* Symbole kommen aus dem Ordner symbol/, nicht aus dem Netz */
const srv=http.createServer((q,r)=>{const f=path.join(spiel,'symbol',path.basename(q.url));if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type','image/png');r.end(fs.readFileSync(f))});
await new Promise(o=>srv.listen(0,'127.0.0.1',o));const bild=n=>`http://127.0.0.1:${srv.address().port}/${n}.png`;
/* Das Manifest ebenfalls von hier, damit der Bau nicht vom Stand der Webseite abhängt */
const{fetchUtils}=lade((meta?'@meta-quest/bubblewrap-core':'@bubblewrap/core')+'/dist/lib/FetchUtils.js'),holen=fetchUtils.fetch.bind(fetchUtils);fetchUtils.fetch=u=>String(u).endsWith('manifest.webmanifest')?Promise.resolve(new Response(fs.readFileSync(path.join(spiel,'manifest.webmanifest')))):holen(u);
const m=new TwaManifest({packageId:'io.github.oeka22.klitzeklein',host,name:'LiyaVille',launcherName:'LiyaVille',display:meta?'standalone':'fullscreen',
 themeColor:'#8fd8ee',themeColorDark:'#4a1f45',navigationColor:'#8fd8ee',navigationColorDark:'#4a1f45',navigationDividerColor:'#8fd8ee',navigationDividerColorDark:'#4a1f45',backgroundColor:'#8fd8ee',
 startUrl:weg+(meta?'?app=quest':'?app=android'),iconUrl:bild('symbol-512'),maskableIconUrl:bild('symbol-maskierbar-512'),splashScreenFadeOutDuration:300,enableNotifications:false,enableSiteSettingsShortcut:!meta,
 appVersion:v.name,appVersionCode:v.nummer,shortcuts:[],generatorApp:'bubblewrap-cli',webManifestUrl:`https://${host}${weg}manifest.webmanifest`,fullScopeUrl:`https://${host}${weg}`,fallbackType:'customtabs',features:kauf?{horizonBilling:{enabled:true}}:{},alphaDependencies:{enabled:kauf},...(kauf?{applicationId:v.metaAppId}:{}),orientation:'default',signingKey:{path:'',alias:''},
 isMetaQuest:meta,horizonOSAppMode:'immersive',minSdkVersion:meta?32:23});
const fehler=m.validate();if(fehler)throw Error(fehler);
const o=path.join(hier,'bau',ziel);fs.rmSync(o,{recursive:true,force:true});fs.mkdirSync(o,{recursive:true});await new TwaGenerator().createTwaProject(o,m,new ConsoleLog('store'));srv.close();
/* Nacharbeiten: jede Ersetzung muss genau einmal greifen, sonst hat sich die Vorlage geändert */
const tausche=(f,l)=>{const p=path.join(o,f);let s=fs.readFileSync(p,'utf8');for(const[a,b,n=1]of l){const k=s.split(a).length-1;if(k!==n)throw Error(`${f}: „${a}“ ${k}-mal gefunden, erwartet ${n}`);s=s.replaceAll(a,b)}fs.writeFileSync(p,s)};
tausche('build.gradle',[['jcenter()','mavenCentral()',2]]);
if(meta){tausche('app/build.gradle',[['compileSdkVersion 32','compileSdkVersion 34'],['targetSdkVersion 32','targetSdkVersion 34']]);
 tausche('app/src/main/AndroidManifest.xml',[
  ['<manifest xmlns:android="http://schemas.android.com/apk/res/android"','<manifest xmlns:android="http://schemas.android.com/apk/res/android"\n    android:installLocation="auto"'],
  ['android:name="android.hardware.vr.headtracking"\n        android:required="false"','android:name="android.hardware.vr.headtracking"\n        android:required="true"'],
  ['android:alwaysRetainTaskState="true"','android:alwaysRetainTaskState="true"\n            android:excludeFromRecents="true"'],
  ['<meta-data\n            android:name="twa_generator"','<meta-data\n            android:name="com.oculus.supportedDevices"\n            android:value="quest3|quest3s" />\n\n        <meta-data\n            android:name="twa_generator"']])}
fs.writeFileSync(path.join(o,'local.txt'),`${v.name} (${v.nummer})\n`);console.log('fertig',o);process.exit(0);
