// Figuren halten Abstand: nie ineinander, nie durch eine andere hindurch, beim Laufen, Absetzen und Selberlaufen
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(500,380);const E=(f,a)=>p.evaluate(f,a);let z;
await E(()=>{const K=KK;window.w=ms=>new Promise(r=>setTimeout(r,ms));K.wahl?.(false);K.W.neu=0;K.pause&&0;
 /* engster Abstand im Verhältnis zum erlaubten, bei jedem Bild gemessen. Auch auf Treppen */
 window.miss=()=>{const l=K.leute().filter(K.steht).map(i=>({i,p:K.ortVon(i).clone()}));let m=9,wer='';for(let a=0;a<l.length;a++)for(let b=a+1;b<l.length;b++){if(Math.abs(l[a].p.y-l[b].p.y)>.6)continue;const q=Math.hypot(l[a].p.x-l[b].p.x,l[a].p.z-l[b].p.z)/K.abstandVon(l[a].i,l[b].i);if(q<m){m=q;wer=l[a].i.name+'/'+l[b].i.name+[l[a],l[b]].map(e=>K.walkers.has(e.i.id)?(K.walkers.get(e.i.id).tz?' Treppe':' läuft'):' steht').join()}}return[m,wer]}});
for(const ort of['home','restaurant','strand','wache']){
 z=await E(async ort=>{const K=KK;K.goPlace(ort);K.setMode('doll');await w(1500);const B=K.grenzen(ort),hs=K.P[ort].kind==='haus',mf=hs?K.maxF(ort):0;K.entzerren(0,true);
  /* eigene Figuren und ein paar Gäste dazu, alle laufen ständig kreuz und quer */const l0=K.leute().length;for(let i=l0;i<7;i++){const id='ab'+ort+i;K.dispatch({t:'add',item:{id,type:'figur',name:'Gast'+i,look:{...K.leute().find(i=>i.look).look},place:ort,parent:null,slot:null,p:[(i-5)*1.1,hs?K.F0:0,1.4],r:0,s:{statist:1}}},'still')}K.laufen(.3);for(let i=0;i<12&&miss()[0]<.9;i++){K.entzerren(0,true);await w(60)}
  /* selbst weiterrechnen, gleich lange Schritte wie in der Brille, unabhängig vom Rechner */let eng=[9,''],an=0,los=0,n=0;const ti={};
  for(let s=0;s<2400;s++){const dt=1/36;if(s<1900&&s%6===0)for(const i of K.leute()){if(K.D[i.type].pet||K.walkers.has(i.id)||!K.V[i.id])continue;const x=B.x0+Math.random()*(B.x1-B.x0),q=-1.5+Math.random()*3.6,f=Math.random()<.7?0:Math.floor(Math.random()*(mf+1));if(K.gehe(i.id,x,q,f,{still:'still',sp:2.4,then:()=>{an++;K.dispatch({t:'put',id:i.id,place:ort,parent:null,slot:null,p:K.wp(K.V[i.id]).toArray(),r:0,d:0},'still')}}))los++}
   K.laufen(dt);K.entzerren(dt);n++;const m=miss();if(m[0]<eng[0])eng=[m[0],m[1]];if(s%300===0)await w(1)}const rest=[...K.walkers.keys()].filter(id=>!K.D[K.W.items[id].type].pet).length;return[+eng[0].toFixed(2),eng[1],los,an,rest]},ort);
 pruefe(ort+': beim Durcheinanderlaufen kommt niemand einem anderen zu nahe, und alle kommen an',z[0]>.9&&z[3]+z[4]>=z[2]*.75&&z[2]>12,z)}
z=await E(async()=>{const K=KK;K.goPlace('restaurant');K.walkers.clear();await w(800);const l=K.leute().filter(i=>i.look&&K.steht(i)).slice(0,3),q=K.ortVon(l[0]).clone();for(const i of l.slice(1)){K.putWorld(i.id,q.clone(),0,'still')}for(let i=0;i<40&&K.tweens.size;i++)await w(150);const a=miss()[0];K.dispatch({t:'put',id:l[1].id,place:'restaurant',parent:null,slot:null,p:K.ortVon(l[0]).toArray(),r:0,d:0},'still');const c=miss()[0];for(let i=0;i<120;i++){K.entzerren(.1);K.laufen(.03)}return[+a.toFixed(2),+c.toFixed(2),+miss()[0].toFixed(2)]});
pruefe('Auf eine andere Figur gesetzt: landet daneben, Ineinanderstehende rücken auseinander',z[0]>.9&&z[1]<.2&&z[2]>.9,z);
z=await E(()=>{const K=KK,o=K.leute().filter(i=>i.look&&K.steht(i)&&K.D[i.type].char)[0],a=K.ortVon(o).clone();let x=a.x-1.3,z=a.z,m=9;for(let i=0;i<60;i++){const q=K.tryMove(x,z,.05,0,a.y);x=q.x;z=q.z;m=Math.min(m,Math.hypot(x-a.x,z-a.z))}return[+m.toFixed(2)]});
pruefe('Selbst laufen: nicht durch andere hindurch',z[0]>=.53,z);
z=await E(()=>{const o=[];for(const[k,d]of Object.entries(KK.D)){/* Kletterplätze hängen an eigenen Seilen */const s=(d.seats??[]).filter(q=>!q.n);for(let a=0;a<s.length;a++)for(let b=a+1;b<s.length;b++)if(Math.hypot(s[a].p[0]-s[b].p[0],s[a].p[2]-s[b].p[2])<.69&&Math.abs(s[a].p[1]-s[b].p[1])<.8)o.push(k)}return[...new Set(o)]});
pruefe('Sitzplätze nebeneinander sind breit genug für zwei',!z.length,z);
await ende(b);
