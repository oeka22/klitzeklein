/* Legt das iPhone-Projekt an (nur auf einem Mac baubar): node store/ios.mjs  →  store/ios
   Hier steckt das ganze Spiel im Paket, es läuft ohne Internet. Neue Spielversionen brauchen ein neues Paket */
import fs from'fs';import path from'path';import{execFileSync}from'child_process';import{fileURLToPath}from'url';
const hier=path.dirname(fileURLToPath(import.meta.url)),spiel=path.dirname(hier),www=path.join(hier,'www'),v=JSON.parse(fs.readFileSync(path.join(hier,'version.json'),'utf8'));
fs.rmSync(www,{recursive:true,force:true});fs.mkdirSync(www);
for(const f of fs.readdirSync(spiel))if(/\.(js|html|json|webmanifest)$/.test(f)&&!/^package/.test(f))fs.copyFileSync(path.join(spiel,f),path.join(www,f));
for(const d of['lib','symbol','texturen','tierlaute','umgebung'])fs.cpSync(path.join(spiel,d),path.join(www,d),{recursive:true});
fs.writeFileSync(path.join(hier,'capacitor.config.json'),JSON.stringify({appId:'io.github.oeka22.klitzeklein',appName:'Itty Bitty World',webDir:'www',ios:{contentInset:'never',backgroundColor:'#8fd8ee',scrollEnabled:false}},null,1));
fs.rmSync(path.join(hier,'ios'),{recursive:true,force:true});execFileSync('npx',['cap','add','ios'],{cwd:hier,stdio:'inherit'});
const app=path.join(hier,'ios/App/App'),plist=path.join(app,'Info.plist');let s=fs.readFileSync(plist,'utf8');
s=s.replace(/<\/dict>\s*<\/plist>\s*$/,`	<key>ITSAppUsesNonExemptEncryption</key>\n	<false/>\n	<key>CFBundleLocalizations</key>\n	<array><string>en</string><string>de</string><string>tr</string><string>es</string><string>ar</string></array>\n	<key>NSPhotoLibraryAddUsageDescription</key>\n	<string>Save the photos and films you take in the game.</string>\n</dict>\n</plist>\n`);fs.writeFileSync(plist,s);
const sym=path.join(app,'Assets.xcassets/AppIcon.appiconset');fs.copyFileSync(path.join(hier,'symbol-1024.png'),path.join(sym,fs.readdirSync(sym).find(f=>f.endsWith('.png'))));
const pj=path.join(hier,'ios/App/App.xcodeproj/project.pbxproj');let p=fs.readFileSync(pj,'utf8');p=p.replace(/MARKETING_VERSION = [^;]+;/g,`MARKETING_VERSION = ${v.name};`).replace(/CURRENT_PROJECT_VERSION = [^;]+;/g,`CURRENT_PROJECT_VERSION = ${v.nummer};`);fs.writeFileSync(pj,p);console.log('fertig');
