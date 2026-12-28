// Packt die Aufnahmen aus tierlaute/ in tierlaute.js, damit sie ohne Nachladen da sind:  node werkzeug/tierlaute.mjs
import fs from'fs';const l=fs.readdirSync('tierlaute').filter(f=>f.endsWith('.mp3')).sort();
fs.writeFileSync('tierlaute.js','/* Echte Tierstimmen, gemacht von werkzeug/tierlaute.mjs. Herkunft: tierlaute/LIES_MICH.md */\nexport const LAUTE={\n'+l.map(f=>`${f.slice(0,-4)}:'${fs.readFileSync('tierlaute/'+f,'base64')}'`).join(',\n')+'\n};\n');console.log(l.length,'Aufnahmen');
