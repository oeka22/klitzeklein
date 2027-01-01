// Prüft den Programmteil von index.html und admin.html sowie die einzelnen .js-Dateien auf Syntaxfehler und doppelte Namen
import fs from'fs';import os from'os';import path from'path';import{spawnSync}from'child_process';
import{stempeln}from'./version.mjs';if(stempeln())console.log('ok     Stempel der Dateien erneuert');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ibw-'));let schlecht=0;
const pruefe=(name,code)=>{const f=path.join(tmp,name.replace(/\W/g,'_')+'.mjs');fs.writeFileSync(f,code);const r=spawnSync(process.execPath,['--check',f],{encoding:'utf8'});if(r.status){schlecht++;console.log('FEHLER',name);console.log(r.stderr.slice(0,900))}else console.log('ok    ',name)};
for(const f of['index.html','admin.html']){const s=fs.readFileSync(f,'utf8'),a='<script type="module">',i=s.indexOf(a);if(i<0){console.log('-     ',f,'(kein Modulteil)');continue}const z=s.slice(0,i+a.length).split('\n').length-1;pruefe(f,'\n'.repeat(z)+s.slice(i+a.length,s.lastIndexOf('</script>')))}// Zeilennummern wie in der Datei
for(const f of['sprachen.js','aufgaben.js','bahnen.js','winter.js','figuren.js','tiere.js','tiere-fein.js','tiere-klein.js','markt.js','tierhandel.js','polizei.js','moebel.js','textur.js','kauf.js','gastro.js','festung.js','haeuser.js','umfeld.js','ziel.js','bucht.js','toene.js','tonwahl.js','umgebung.js','tierlaute.js','online.js'])pruefe(f,fs.readFileSync(f,'utf8'));
JSON.parse(fs.readFileSync('config.json','utf8'));console.log('ok     config.json');fs.rmSync(tmp,{recursive:true,force:true});process.exit(schlecht?1:0);
