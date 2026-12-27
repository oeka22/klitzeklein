// node werkzeug/test.mjs            alle Tests nacheinander (dauert lange, nur Fehler werden gezeigt)
// node werkzeug/test.mjs hand karte nur diese
// Nie zwei gleichzeitig starten: alle benutzen Port 8099
import fs from'fs';import{spawnSync}from'child_process';
const ALLE=fs.readdirSync('tests').filter(f=>f.endsWith('.mjs')&&f!=='browser.mjs').map(f=>f.slice(0,-4)),l=process.argv.slice(2).length?process.argv.slice(2):ALLE;
const LANG={neu:900,spiel:300,brillenspiele:300,aufgaben:300,hand:300},rot=[];
for(const t of l){if(!ALLE.includes(t)){console.log('gibt es nicht:',t,'\nvorhanden:',ALLE.join(' '));process.exit(2)}
  const a=Date.now(),r=spawnSync(process.execPath,[`tests/${t}.mjs`],{encoding:'utf8',timeout:(LANG[t]??200)*1000,maxBuffer:1e8}),zeit=((Date.now()-a)/1000).toFixed(0)+' s';
  if(r.status===0){console.log('ok    ',t,zeit);continue}rot.push(t);console.log('FEHLER',t,zeit,r.error?.code==='ETIMEDOUT'?'(Zeit abgelaufen)':'');console.log((r.stdout+r.stderr).split('\n').filter(z=>z.trim()&&!z.startsWith('ok')).slice(0,20).map(z=>'   '+z.slice(0,400)).join('\n'))}
console.log(rot.length?'\nNicht bestanden: '+rot.join(' '):'\nAlles bestanden');process.exit(rot.length?1:0);
