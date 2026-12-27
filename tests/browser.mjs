import {chromium} from 'playwright';import fs from 'fs';import http from 'http';
const typ={html:'text/html',js:'text/javascript',json:'application/json'};export let zusatz={};
http.createServer((q,r)=>{const f=q.url.split('?')[0].slice(1)||'index.html';if(zusatz[f])return r.end(zusatz[f]);if(!/^(texturen\/)?[\w.-]+$/.test(f)||!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',typ[f.split('.').pop()]??'text/plain');r.end(fs.readFileSync(f))}).listen(8099);
export async function open(w,h,xr,opt={}){const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:w,height:h},...opt,karte:undefined,leben:undefined,sprache:undefined,echt:undefined});p.on('pageerror',e=>console.log('ERR',e.message,e.stack?.split('\n').slice(1,4).join('|')));p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/GPU stall|ERR_/.test(m.text()))console.log('CON',m.text().slice(0,300))});
await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url().split('three@0.170.0/')[1];r.fulfill({path:'node_modules/three/'+u,contentType:'text/javascript'})});
await p.route('https://fonts.g*/**',r=>r.abort());
if(xr){await p.addInitScript(fs.readFileSync('node_modules/iwer/build/iwer.min.js','utf8')+';window.__I=IWER');await p.addInitScript(()=>{const d=new __I.XRDevice(__I.metaQuest3);d.installRuntime({forceInstall:true});window.dev=d})}
/* Käufe fragen im Test nicht nach, außer mit opt.kauf */if(!opt.kauf)await p.addInitScript(()=>{window.KKKAUF=1});/* Echte Oberflächen rechnen ohne Grafikkarte sehr langsam: Tests laufen im Comic-Aussehen, außer mit ECHT=1 oder opt.echt */if(!process.env.ECHT&&!opt.echt)await p.addInitScript(()=>{try{if(!localStorage.getItem('klitzeklein-aussehen'))localStorage.setItem('klitzeklein-aussehen','comic')}catch{}});await p.addInitScript(l=>{try{if(l&&!localStorage.getItem('klitzeklein-2-sprache'))localStorage.setItem('klitzeklein-2-sprache',l)}catch{}},opt.sprache===undefined?'de':opt.sprache);if(!opt.leben)await p.addInitScript(()=>{window.KKRUHE=1});await p.goto('http://localhost:8099');await p.waitForFunction(()=>window.KK?.V&&Object.keys(KK.V).length>50,null,{timeout:90000});if(!opt.karte)await p.evaluate(()=>KK.goPlace('home'));return{b,p}}

let fehler=0;
export const pruefe=(name,ok,info)=>{if(!ok)fehler++;console.log(ok?'ok    ':'FEHLER',name,ok?'':JSON.stringify(info))};
export const ende=async b=>{await b.close();process.exit(fehler?1:0)};
