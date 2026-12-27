/* Neue Texte in sprachen.js eintragen, eine Zeile je Text: deutsch|englisch|türkisch|spanisch|arabisch ({} steht für eingesetzte Wörter)
   node werkzeug/texte.mjs neu.txt     oder über die Standardeingabe */
import fs from'fs';const z=fs.readFileSync(process.argv[2]??0,'utf8').split(/\r?\n/).filter(x=>x.trim());let s=fs.readFileSync('sprachen.js','utf8'),n=0;const anker='\nOma {}|';if(s.split(anker).length!==2)throw new Error('Einfügestelle „Oma {}|“ nicht eindeutig gefunden');
for(const x of z){if(x.split('|').length!==5)throw new Error('Braucht genau fünf Sprachen: '+x);if(s.includes('\n'+x.split('|')[0]+'|')){console.log('schon da:',x.split('|')[0]);continue}s=s.replace(anker,()=>'\n'+x+anker);n++}
fs.writeFileSync('sprachen.js',s);console.log(n,'neu eingetragen. Danach: npm run test:eins sprachen');
