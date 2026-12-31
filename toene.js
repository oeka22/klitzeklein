import{LAUTE}from'./tierlaute.js';import{wahl,bereit,entpackt}from'./tonwahl.js';
/* Töne: alles wird hier gerechnet, nur die Tiere sind echte Aufnahmen (tierlaute.js). Jeder Ton ist eine Funktion, die eine kurze Welle füllt.
   Holz klingt wie Holz, weil dieselben Eigenschwingungen angeregt werden wie bei einem echten Brett.
   Regel: weich und warm. Grundtöne unter 1000 Hz, nichts Schrilles, Einschwingen nie hart (tests/toene.mjs prüft das) */
export const RATE=32000;
const PI2=Math.PI*2,Z=(a=1)=>()=>(a=a*16807%2147483647)/2147483647*2-1,leer=d=>new Float32Array(Math.ceil(d*RATE));
const huelle=(t,an,ab)=>t<0?0:t<an?t/an:Math.exp(-(t-an)/ab);
/* angeschlagener Körper: f Grundton, r Verhältnisse, a Stärken, d Ausklingzeiten */
function koerper(b,at,f,r,a,d,v){for(let j=0;j<r.length;j++){const w=PI2*f*r[j]/RATE,n0=Math.floor(at*RATE),n1=Math.min(b.length,n0+Math.ceil(d[j]*7*RATE));for(let i=n0;i<n1;i++){const t=(i-n0)/RATE;b[i]+=Math.sin(w*(i-n0))*huelle(t,.002,d[j])*a[j]*v}}return b}
/* gefiltertes Rauschen: tief lässt alles unter der Grenze durch, hoch alles darüber */
function rausch(b,at,d,v,tief,hoch=0,an=.004,ab=d/4,zu=Z(1+Math.floor(at*9999+tief))){const kt=1-Math.exp(-PI2*tief/RATE),kh=1-Math.exp(-PI2*Math.max(1,hoch)/RATE);let l=0,l2=0,h=0;const n0=Math.floor(at*RATE),n1=Math.min(b.length,n0+Math.ceil(d*RATE));for(let i=n0;i<n1;i++){const t=(i-n0)/RATE;l+=(zu()-l)*kt;l2+=(l-l2)*kt;h+=(l2-h)*kh;const e=typeof ab==='function'?ab(t/d):huelle(t,an,ab)*Math.min(1,(d-t)/.02);b[i]+=(hoch?l2-h:l2)*e*v*2.4}return b}
/* gleitender weicher Ton: f(k) und e(k) über die Dauer, k von 0 bis 1 */
function gleit(b,at,d,f,e,v,ob=0){let p=0;const n0=Math.floor(at*RATE),n=Math.floor(d*RATE);for(let i=0;i<n&&n0+i<b.length;i++){const k=i/n;p+=PI2*f(k)/RATE;b[n0+i]+=(Math.sin(p)+ob*Math.sin(2*p))*e(k)*v}return b}
const bogen=k=>Math.sin(Math.PI*Math.min(1,Math.max(0,k))),punkte=l=>k=>{k*=l.length-1;const i=Math.min(l.length-2,Math.floor(k)),q=k-i;return l[i]+(l[i+1]-l[i])*q*q*(3-2*q)};
/* Stimme: Stimmbänder (obertonreich) durch zwei bis drei Mundresonanzen. f, F1, F2 dürfen sich ändern */
function stimme(b,at,d,o){const f=punkte(o.f),F=o.F.map(punkte),B=o.B??[90,140,220],A=o.A??[1,.55,.2],e=o.e??bogen,zu=Z(o.saat??7),y=F.map(()=>[0,0]),n0=Math.floor(at*RATE),n=Math.floor(d*RATE);let p=0,lp=0;for(let i=0;i<n&&n0+i<b.length;i++){const k=i/n,t=i/RATE;p+=f(k)*(1+(o.vib??0)*Math.sin(PI2*(o.vf??6)*t)+(o.rau??0)*zu())/RATE;p-=Math.floor(p);let q=(p<.4?.5-.5*Math.cos(PI2*p/.8):p<.55?.5+.5*Math.cos(PI2*(p-.4)/.3):0)-.35;q+=(o.hauch??.05)*zu();lp+=(q-lp)*.55;let s=0;for(let j=0;j<F.length;j++){const r=Math.exp(-Math.PI*B[j]/RATE),w=PI2*F[j](k)/RATE,g=(1-r)*Math.sqrt(1-2*r*Math.cos(2*w)+r*r),x=lp*g+2*r*Math.cos(w)*y[j][0]-r*r*y[j][1];y[j][1]=y[j][0];y[j][0]=x;s+=x*A[j]}b[n0+i]+=s*e(k)*(o.v??1)*3}return b}
/* gezupfte Saite */
function saite(b,at,f,v,d=1.2,saat=3){const N=Math.round(RATE/f),r=new Float32Array(N),zu=Z(saat+N);let l=0;for(let i=0;i<N;i++){l+=(zu()-l)*.35;r[i]=l}const n0=Math.floor(at*RATE),n=Math.floor(d*RATE);let j=0;for(let i=0;i<n&&n0+i<b.length;i++){const q=(j+1)%N,x=r[j];r[j]=(r[j]+r[q])*.4985;b[n0+i]+=x*v*2.2*Math.min(1,(n-i)/2000);j=q}return b}
/* Wassertropfen und Blase: kurzer Ton, der nach oben rutscht */
const blase=(b,at,f,v,d=.06)=>gleit(b,at,d,k=>f*(1+k*.7),k=>Math.sin(Math.PI*Math.min(1,k*6)/2)*(1-k)**2,v);
const HOLZ=[[1,2.57,4.6],[1,.42,.16]],hz=(b,at,f,v,l=1)=>rausch(koerper(b,at,f,HOLZ[0],HOLZ[1],[.055*l,.03*l,.014*l],v),at,.03*l,v*.6,900);
const flammen=(b,at,d,v,saat)=>{const zu=Z(saat);rausch(b,at,d,v*.5,420,60,.1,k=>bogen(k)**.5);for(let i=0;i<d*16;i++)rausch(b,at+(zu()+1)/2*(d-.05),.02,v*(.3+.5*Math.abs(zu())),2300,500,.001,.004)};
const lauf=(b,at,d,v,saat,e=k=>Math.min(1,k*8)*Math.min(1,(1-k)*5))=>{const zu=Z(saat);rausch(b,at,d,v*.55,1200,250,.05,e);for(let i=0;i<d*42;i++){const k=(zu()+1)/2;blase(b,at+k*(d-.07),380+(zu()+1)*330,v*.16*e(k),.05)}};
/* Pups: die Luft drückt eine weiche Öffnung auf und zu. Unregelmäßige Stöße, dumpfer Hohlraum, am Ende stottert es */
function pups(d,f0,saat,feucht=.3){const b=leer(d+.1),zu=Z(saat),f=punkte([f0*.8,f0*1.15,f0,f0*.9,f0*1.1,f0*.62]);const h=(w,B)=>[2*Math.exp(-Math.PI*B/RATE)*Math.cos(PI2*w/RATE),-Math.exp(-2*Math.PI*B/RATE)],R1=h(360,130),R2=h(820,230);let tief=0,p=0,j=1,x1=0,x2=0,y1=0,y2=0,lp=0,st=1;for(let i=0;i<d*RATE;i++){const k=i/(d*RATE);p+=f(k)*j/RATE;if(p>=1){p-=1;j=1+zu()*(.1+k*.22);st=k>.72&&zu()>.15?.18:1-.35*Math.abs(zu())}const auf=p<.38?Math.sin(Math.PI*p/.38):0,q=auf*auf*st+auf*zu()*feucht;const u=q*.05+R1[0]*x1+R1[1]*x2;x2=x1;x1=u;const w=q*.06+R2[0]*y1+R2[1]*y2;y2=y1;y1=w;lp+=(u+w-lp)*.5;tief+=(lp-tief)*.03;b[i]=(lp-tief)*Math.min(1,k*25)*Math.min(1,(1-k)*9)}return b}

export const TON={
  /* ---- Bedienung ---- */
  tipp:()=>hz(leer(.12),0,310,.34,.7),
  nehmen:()=>gleit(rausch(leer(.12),0,.05,.12,900),0,.1,k=>250+k*130,k=>Math.min(1,k*9)*(1-k)**1.6,.42),
  legen:()=>rausch(koerper(leer(.18),0,165,[1,2.1],[1,.25],[.045,.02],.5),0,.07,.4,600),
  nein:()=>{const b=leer(.6);for(const[t,f]of[[0,196],[.16,165]])koerper(b,t,f,[1,3.9],[1,.12],[.11,.03],.45);return b},
  schwung:()=>rausch(gleit(leer(.6),0,.55,k=>240+bogen(k)*110,k=>bogen(k)**2,.16),0,.55,.3,900,150,.1,k=>bogen(k)**2),
  rutschen:()=>rausch(leer(.9),0,.85,.55,1100,180,.1,k=>bogen(k**.7)),
  tasche:()=>{const b=leer(.3);rausch(b,0,.13,.45,1500,250,.02,.04);return rausch(b,.12,.12,.4,700,0,.01,.03)},
  foto:()=>{const b=leer(.22);hz(b,0,420,.3,.5);rausch(b,.02,.05,.25,1800,300);return hz(b,.09,300,.32,.6)},
  tuerling:()=>{const b=leer(1.1);koerper(b,0,523,[1,2.01],[1,.14],[.28,.1],.24);return koerper(b,.2,659,[1,2.01],[1,.12],[.35,.1],.22)},
  /* ---- Was etwas ist: beim Antippen, Hinstellen, Fallenlassen ---- */
  holz:()=>hz(leer(.3),0,265,.6),holzgross:()=>rausch(hz(leer(.4),0,150,.7,1.6),0,.1,.35,420),
  glas:()=>koerper(rausch(leer(.8),0,.012,.12,2500,700),0,880,[1,2.32,4.1],[1,.24,.06],[.16,.07,.03],.3),
  keramik:()=>koerper(rausch(leer(.45),0,.02,.22,1900,300),0,610,[1,2.71,4.9],[1,.34,.1],[.06,.032,.014],.42),
  metall:()=>koerper(rausch(leer(1),0,.02,.16,2000,300),0,430,[1,2.76,5.4],[1,.36,.09],[.2,.12,.05],.34),
  metallgross:()=>koerper(rausch(leer(.9),0,.06,.4,900),0,190,[1,1.62,2.76,4.1],[1,.5,.3,.12],[.16,.12,.08,.04],.36),
  plastik:()=>rausch(koerper(leer(.2),0,340,[1,1.93,3.1],[1,.4,.15],[.028,.02,.01],.5),0,.025,.35,1600,200),
  stoff:()=>rausch(leer(.22),0,.18,.95,520,40,.012,.045),
  papier:()=>{const b=leer(.3),zu=Z(5);for(let i=0;i<9;i++)rausch(b,i*.022+Math.abs(zu())*.012,.03,.2+.14*Math.abs(zu()),1500,350,.002,.008);return b},
  gummi:()=>rausch(gleit(leer(.24),0,.2,k=>175-k*70,k=>Math.min(1,k*12)*(1-k)**2,.75,.15),0,.04,.25,700),
  essen:()=>rausch(gleit(leer(.18),0,.12,k=>150-k*40,k=>Math.min(1,k*10)*(1-k)**2,.5),0,.08,.5,560),
  knusper:()=>{const b=leer(.28),zu=Z(11);for(let i=0;i<11;i++)rausch(b,i*.018+Math.abs(zu())*.01,.022,.32+.2*Math.abs(zu()),1350,220,.001,.005);return b},
  karton:()=>rausch(koerper(leer(.26),0,185,[1,1.7],[1,.4],[.04,.025],.5),0,.09,.5,900,80),
  schnee:()=>{const b=leer(.4),zu=Z(21);for(let i=0;i<15;i++)rausch(b,i*.02+Math.abs(zu())*.008,.035,.3*bogen((i+1)/16)+.1,1500,250,.004,.01);return b},
  stein:()=>rausch(koerper(leer(.24),0,205,[1,2.2,3.9],[1,.45,.2],[.034,.02,.01],.62),0,.03,.5,1200),
  pflanze:()=>{const b=leer(.45),zu=Z(31);for(let i=0;i<7;i++)rausch(b,i*.05+Math.abs(zu())*.02,.08,.22+.12*Math.abs(zu()),1350,250,.02,.018);return b},
  wasser:()=>{const b=leer(.4);blase(b,0,420,.4,.08);blase(b,.09,560,.26,.06);return blase(b,.2,480,.18,.06)},
  /* ---- Was etwas tut ---- */
  tuer:()=>{const b=leer(.75);hz(b,0,330,.3,.6);stimme(b,.05,.42,{f:[62,85,74,96],F:[[420,520,480],[900,1050,980]],B:[120,200],rau:.25,hauch:.2,v:.16});return rausch(hz(b,.5,130,.55,1.6),.5,.12,.35,420)},
  schublade:()=>{const b=leer(.55);rausch(b,0,.34,.5,900,120,.05,k=>bogen(k)*.9);return hz(b,.32,185,.55,1.2)},
  kuehlschrank:()=>{const b=leer(1.1);rausch(b,0,.11,.55,700,100,.02,.03);koerper(b,.08,95,[1,2],[1,.3],[.09,.04],.6);gleit(b,.15,.9,()=>100,k=>bogen(k)*.5,.14,.4);koerper(b,.2,880,[1,2.3],[1,.2],[.05,.02],.07);return koerper(b,.29,740,[1,2.3],[1,.2],[.05,.02],.06)},
  deckel:()=>{const b=leer(.6);stimme(b,0,.3,{f:[90,120,140],F:[[500,640],[1100,1300]],B:[140,220],rau:.2,hauch:.2,v:.13});return hz(b,.3,170,.6,1.5)},
  schalter:()=>{const b=leer(.14);koerper(b,0,520,[1,2.2],[1,.3],[.012,.006],.4);return koerper(b,.03,390,[1,2.2],[1,.3],[.018,.008],.42)},
  herd:()=>{const b=leer(1);for(const t of[0,.12])koerper(b,t,560,[1,2.4],[1,.3],[.01,.006],.35);flammen(b,.22,.75,.6,41);return b},
  feuer:()=>{const b=leer(1.4);flammen(b,0,1.35,.75,43);return b},
  hahn:()=>{const b=leer(1.3);lauf(b,0,1.25,.62,51);return b},
  spuelung:()=>{const b=leer(2.6);koerper(b,0,300,[1,2.2],[1,.3],[.03,.014],.4);lauf(b,.08,1.9,.85,53,k=>Math.min(1,k*6)*(1-k)**.8);const zu=Z(9);for(let i=0;i<11;i++)gleit(b,1.6+i*.08,.07,k=>170+60*Math.abs(zu())+k*60,k=>bogen(k)*(1-i/12),.34);return b},
  kreide:()=>{const b=leer(.75),zu=Z(61);for(const[t,d]of[[0,.15],[.2,.11],[.36,.24]]){rausch(b,t,d,.42,1450,350,.02,k=>bogen(k)**.6*(.75+.25*zu()));koerper(b,t,420,[1,2.3],[1,.3],[.012,.006],.18)}return b},
  kasse:()=>{const b=leer(1.1);hz(b,0,300,.35,.6);rausch(b,.06,.22,.35,1300,200,.03,k=>bogen(k));koerper(b,.26,784,[1,2.4,3.9],[1,.22,.08],[.24,.09,.04],.24);return koerper(b,.27,190,[1,2],[1,.3],[.05,.02],.4)},
  fernseher:()=>{const b=leer(.7);koerper(b,0,390,[1,2.2],[1,.3],[.018,.008],.4);return gleit(b,.05,.6,k=>140+k*60,k=>bogen(k)**1.5,.16,.3)},
  leuchten:()=>{const b=leer(.8);koerper(b,0,390,[1,2.2],[1,.3],[.016,.008],.35);koerper(b,.05,440,[1,2.01],[1,.1],[.2,.08],.16);return koerper(b,.13,587,[1,2.01],[1,.1],[.24,.08],.13)},
  foen:()=>rausch(gleit(leer(1),0,.95,k=>150+Math.min(1,k*4)*90,k=>Math.min(1,k*7)*Math.min(1,(1-k)*6),.12,.5),0,.95,.42,1300,180,.1,k=>Math.min(1,k*7)*Math.min(1,(1-k)*6)),
  quietsch:()=>stimme(leer(.75),0,.7,{f:[150,210,170,230],F:[[600,760,640],[1300,1500,1350]],B:[80,140],rau:.05,hauch:.1,v:.24}),
  blub:()=>{const b=leer(.6);[[0,300],[.11,390],[.2,340],[.33,470]].forEach(([t,f],i)=>blase(b,t,f,.42-i*.06,.09));return b},
  /* ---- Essen und Trinken ---- */
  kauen:()=>{const b=leer(1),zu=Z(71);for(let i=0;i<4;i++){for(let j=0;j<5;j++)rausch(b,i*.22+j*.017+Math.abs(zu())*.01,.03,(.42-i*.06)*(1-j*.13),1500-i*180,220,.002,.008);rausch(b,i*.22,.09,.4,380,0,.01,.025)}return b},
  trinken:()=>{const b=leer(.95);rausch(b,0,.28,.3,1500,400,.06,k=>bogen(k)*(.7+.3*Math.sin(k*60)));[.34,.55,.76].forEach((t,i)=>{gleit(b,t,.09,k=>190+k*130,bogen,.5-.07*i);rausch(b,t,.07,.25,500)});return b},
  /* ---- Alberne Sachen ---- */
  pups1:()=>pups(.95,92,5),pups2:()=>pups(.55,128,17,.2),pups3:()=>pups(1.35,74,29,.42),
  boing:()=>{const b=leer(.6);gleit(b,0,.5,k=>120+90*Math.exp(-k*3)*Math.cos(k*34),k=>Math.min(1,k*14)*(1-k)**1.5,.55,.3);return rausch(b,0,.06,.4,420)},
  trampolin:()=>{const b=leer(1.5);[0,.42,.84].forEach((t,i)=>{gleit(b,t,.36,k=>95+80*Math.sin(Math.PI*k),k=>Math.min(1,k*14)*(1-k)**1.3,.6-i*.1,.3);rausch(b,t,.09,.4,380)});return b},
  kuckuck:()=>{const b=leer(1.75);for(const t of[0,.85])for(const[q,f]of[[0,587],[.3,466]]){gleit(b,t+q,.26,k=>f*(1-.02*k),k=>Math.min(1,k*9)*(1-k)**.7,.24,.08);rausch(b,t+q,.22,.05,1200,400,.03,bogen)}return b},
  pinata:()=>{const b=leer(.8),zu=Z(91);rausch(koerper(b,0,150,[1,1.7],[1,.4],[.06,.03],.6),0,.12,.6,900);for(let i=0;i<14;i++)koerper(b,.1+i*.04+Math.abs(zu())*.02,330+Math.abs(zu())*260,[1,2.1],[1,.3],[.012,.006],.18);return b},
  zwerg:()=>{const b=leer(.5);hz(b,0,300,.4,.8);return koerper(b,.14,523,[1,2.4],[1,.2],[.1,.04],.25)},
  rakete:()=>{const b=leer(1.4);rausch(b,0,1.35,.85,1300,60,.1,k=>Math.min(1,k*5)*(1-k)**.8);return gleit(b,.05,1.2,k=>80+k*k*260,k=>bogen(k)**1.2,.2,.4)},
  robo:()=>{const b=leer(.75);[[0,262],[.15,330],[.3,294],[.45,392]].forEach(([t,f])=>gleit(b,t,.11,()=>f,k=>Math.min(1,k*8)*Math.min(1,(1-k)*5),.22,.35));return b},
  dino:()=>rausch(gleit(leer(.5),0,.4,k=>130-k*45,k=>Math.min(1,k*9)*(1-k)**1.4,.6,.2),0,.06,.3,500),
  glitzer:()=>{const b=leer(1.2);[587,740,880,740].forEach((f,i)=>koerper(b,i*.09,f,[1,2.01],[1,.08],[.22,.07],.15));return b},
  herzton:()=>{const b=leer(.6);koerper(b,0,392,[1,2.01],[1,.1],[.14,.05],.26);return koerper(b,.13,494,[1,2.01],[1,.1],[.18,.05],.24)},
  kuss:()=>{const b=leer(.25);rausch(b,0,.05,.3,1400,300,.02,.012);return gleit(b,.04,.1,k=>380+k*300,k=>bogen(k)*(1-k),.35)},
  bitty:()=>{const b=leer(.8);[[0,392],[.12,494],[.24,587]].forEach(([t,f],i)=>koerper(b,t,f,[1,2.01],[1,.08],[.13,.05],.24-i*.03));return b},
  /* ---- Musik zum Anfassen ---- */
  gitarre:()=>{const b=leer(1.9);[147,196,247,294,392].forEach((f,i)=>saite(b,i*.045,f,.42,1.7));return b},
  trommel:()=>{const b=leer(1);[[0,95],[.2,140],[.32,140],[.5,95]].forEach(([t,f],i)=>{gleit(b,t,.24,k=>f*(1+.7*Math.exp(-k*14)),k=>Math.min(1,k*40)*(1-k)**3,.85);rausch(b,t,.05,i%3?.4:.25,1500,150)});return b},
  /* ---- Dauerklang ---- */
  /* Rieselregen: viele winzige weiche Tropfen auf Blättern, dazu nur ein Hauch von Rauschen. Läuft nahtlos im Kreis */
  regen:()=>{const d=7,b=leer(d),zu=Z(101),R=b.length;rausch(b,0,d,.045,1700,350,.1,()=>1,Z(103));for(let i=0;i<d*62;i++){const n0=Math.floor((zu()+1)/2*(R-1)),st=Math.abs(zu())**2.2,f=500+Math.abs(zu())*1100,v=.02+st*.1,l=Math.floor((.006+.012*Math.abs(zu()))*RATE*4);for(let j=0;j<l;j++){const t=j/RATE;b[(n0+j)%R]+=Math.sin(PI2*f*(1+t*9)*t)*huelle(t,.0015,.006+st*.008)*v}}const n=Math.floor(.25*RATE);for(let i=0;i<n;i++){const k=i/n;b[i]=b[i]*k+b[R-n+i]*(1-k)}return b.slice(0,R-n)}
};
/* Reden: keine gerechneten Stimmen (31.12.: das Gemurmel klang beängstigend). Zwei warme, leise Holztöne, tiefer für Erwachsene */
for(const[n,f]of[['kind',330],['frau',262],['mann',196]])TON[`reden_${n}`]=()=>{const b=leer(.5);hz(b,0,f,.3,.8);return hz(b,.13,f*1.125,.24,.9)};

/* Fertigmachen: tiefe Töne bekommen Obertöne, damit man sie auch auf kleinen Handylautsprechern hört, danach sind alle ähnlich laut */
const LEISE={tipp:.24,nehmen:.26,legen:.34,nein:.3,schwung:.3,tasche:.3,schalter:.34,papier:.3,pflanze:.3,glas:.3,metall:.34,glitzer:.24,leuchten:.24,tuerling:.24,herzton:.28,bitty:.26,reden_kind:.24,reden_frau:.24,reden_mann:.26,kuss:.26,hahn:.34,spuelung:.42,foen:.3,kuckuck:.3,quietsch:.2},TIEF='legen holzgross metallgross gummi essen karton stein tuer deckel boing trampolin dino trommel kuehlschrank schildkroete'.split(' ');
export function mach(n){const b=TON[n]();if(n==='regen')return b;let m=0;for(const x of b)m=Math.max(m,Math.abs(x));if(TIEF.includes(n)&&m){let h=0;for(let i=0;i<b.length;i++){const x=b[i]/m,y=Math.tanh(x*2.4+x*x*.8);h+=(y-h)*.012;b[i]=y-h}m=0;for(const x of b)m=Math.max(m,Math.abs(x))}const N=Math.floor(.08*RATE);let e=0,g=0;for(let i=0;i<b.length;i++){e+=b[i]*b[i]-(i>=N?b[i-N]**2:0);g=Math.max(g,e)}const z=LEISE[n]??.5,k=Math.min(z/(m||1),z*.42/(Math.sqrt(g/N)||1)),l=b.length;for(let i=0;i<l;i++)b[i]*=k*Math.min(1,i/24)*Math.min(1,(l-i)/200);return b}

/* Tierstimmen: Name -> Varianten, die sich abwechseln. quak heißt der Frosch */
export const TIERE={};for(const k in LAUTE)(TIERE[k.replace(/\d+$/,'')]??=[]).push(k);TIERE.quak=TIERE.frosch;TIERE.corgi=TIERE.husky=TIERE.hund;TIERE.schwarzkatze=TIERE.katze;TIERE.meerschwein=TIERE.hase;TIERE.wellensittich=['papagei1'];
export const gibt=n=>!!(TON[n]||TIERE[n]);
/* Woraus etwas ist. Alles ohne Eintrag klingt nach seiner Gruppe */
const L=(s,m)=>s.split(' ').map(t=>[t,m]),STOFFE=Object.fromEntries([
  ...L('tisch schultisch nachttisch lowboard regal bord wtresen fundregal werkzeugwand labortisch leuchttisch fallwand steckbriefe stadtplan fotowand schluesselbrett helmregal spurenplakat hundehuerde wappen theke esstisch empfang obstregal regal1 regal2 regal3 regal4 regal5 regal6 regal7 regal8 regal9 regal10 regal11 regal12 regal13 regal14 regal15 regal16 regal17 palette2 brotregal blumenstand heftregal palette marktschild klavier staffelei truhe eisstand gbaumhaus katzenbaum huette pizzaofen gzaun kkiste babybett','holzgross'),...L('stuhl hocker bank klotz gitarre ski snowboard besen2 schlitten stumpf stumpfhocker trommel kuckuck band','holz'),
  ...L('sofa bett teppich teddy tasche hut muetze hasenohren pmuetze kochmuetze kostuem koerbchen picknick zelt liege schirm verband krankenbett ev_thron gschaukel leinwand','stoff'),
  ...L('wasserglas saft milch smoothie schneekugel lupe brille lavalampe spiegel frisierspiegel eisbecher ev_disco','glas'),...L('teller tasse kakao suppe zaubersuppe klo waschbecken badewanne muschel zwerg waschsessel','keramik'),
  ...L('maisdose tomatendose tierdose krone pokal dienstmarke schluessel uhr pfeife stethoskop skistock schlittschuh napf','metall'),...L('topf pfanne herd spuele kuehlschrank spind muell laterne wagen rollstuhl tropf roentgen kuehlwand eistruhe kartenstand wuehlkorb streifenwagen pmotorrad garagentor aktenschrank zelle tresor asservaten handschellen futterregal gehege kaefig voliere aquawand ballkorb rutsche schaukel karussell sprungturm tor friseurstuhl haube','metallgross'),
  ...L('limo wasserfl kistenstapel suessstand lolli honig kassentisch handy roboter taschenlampe foen kamm shampoo radio tv kasse deckenlampe stehlampe nachtlampe tafel joghurt funkgeraet polizeikelle beweistuete pylon rechner funkpult lagebild wanduhr fingerscanner polizeikamera getraenkeautomat hundeplatz hundetunnel wartebank menuetafel rakete dino spuelmittel schwaemme','plastik'),...L('ball reifenstapel ente pupskissen frosch gummihuhn squishy ballon ev_herz flamingo ring krake stiefel pudding trampolin','gummi'),
  ...L('buch brief papier postkarte zeitschrift','papier'),...L('riegel kaugummi muesli reis mehl teebox waschmittel klopapier seife zahnpasta taschentuch pflasterbox buntstifte malblock kerzen batterien kekspack waffeln kakaodose erbsen beeren fischstab tkpizza eisbox geschenk karton donutbox ev_pinata','karton'),...L('pflanze baum busch schilf laub blatt blume strauss pilz palme tanne tannenbaum beet gemuese nest tanzkaktus ev_kuerbis','pflanze'),
  ...L('stein sandkasten sandburg feuer kamin','stein'),...L('schneemann iglu schneeball','schnee'),...L('chips popcorn nuesse bonbons gummitiere kekse nudeln futter_koerner futter_fleisch futter_gruen futter_zauber trockenhund trockenkatz heu leckerli toast pizza moehre schokolade','knusper'),...L('goldfisch blaufisch clownfisch kugelfisch gteich pool','wasser')]);
export function woraus(t,d={}){if(STOFFE[t])return STOFFE[t];if(d.wie&&STOFFE[d.wie])return STOFFE[d.wie];if(/_(bett|sofa|teppich)$/.test(t)||t.startsWith('k_')||d.wear)return'stoff';if(/_(tisch|regal)$/.test(t))return'holzgross';if(/_stuhl$/.test(t))return'holz';if(/_lampe$/.test(t))return'plastik';if(d.food)return'essen';if(d.drink)return'glas';return'holz'}
/* Was man hört, wenn man etwas benutzt: [an, aus] */
export const BENUTZT={lagebild:['schalter','schalter'],aktenschrank:['schublade','schublade'],zelle:['metallgross','metallgross'],tresor:['metallgross','metallgross'],streifenwagen:['schalter','schalter'],pmotorrad:['schalter','schalter'],rechner:['schalter','schalter'],funkpult:['schalter','schalter'],fingerscanner:['glitzer','schalter'],labortisch:['glitzer','schalter'],leuchttisch:['schalter','schalter'],stadtplan:['schalter','schalter'],getraenkeautomat:['schalter','schalter'],polizeikamera:['schalter'],kuehlschrank:['kuehlschrank','legen'],kleiderschrank:['tuer','holzgross'],kkiste:['deckel','holzgross'],truhe:['deckel','holzgross'],spind:['metallgross','metallgross'],muell:['metallgross','metallgross'],schultisch:['schublade','schublade'],nachttisch:['schublade','schublade'],lowboard:['schublade','schublade'],theke:['schublade','schublade'],empfang:['schublade','schublade'],
  herd:['herd','schalter'],pizzaofen:['feuer','schalter'],feuer:['feuer','stein'],kamin:['feuer','stein'],spuele:['hahn','schalter'],waschbecken:['hahn','schalter'],badewanne:['hahn','schalter'],pool:['hahn','wasser'],waschsessel:['hahn','schalter'],tafel:['kreide','stoff'],staffelei:['kreide','stoff'],kasse:['kasse','schublade'],tv:['fernseher','schalter'],leinwand:['fernseher','schalter'],roentgen:['fernseher','schalter'],radio:['schalter','schalter'],
  schaukel:['quietsch','metallgross'],karussell:['quietsch','metallgross'],napf:['knusper','metall'],haube:['foen','schalter'],babybett:['glitzer','stoff'],dino:['dino'],rakete:['rakete'],roboter:['robo'],schneekugel:['glas'],pokal:['metall'],goldfisch:['blub'],blaufisch:['blub'],clownfisch:['blub'],kugelfisch:['blub'],krake:['blub'],foen:['foen'],handy:['glitzer']};
export const licht=t=>/lampe$|laterne|tannenbaum|ev_kuerbis|ev_disco/.test(t);

/* Ausgabe: ein gemeinsamer Weg mit weicher Höhengrenze, wenig Raumklang und Schutz vor Übersteuern */
let A=null,ein=null,hall=null,dran=0;const fertig={},spaeter={},eigen={};let stumm=null;
const roh=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
export function start(AC){if(A===AC)return;A=AC;const tp=AC.createBiquadFilter(),k=AC.createDynamicsCompressor();ein=AC.createGain();tp.type='lowpass';tp.frequency.value=6200;tp.Q.value=.4;k.threshold.value=-16;k.ratio.value=4;k.attack.value=.004;k.release.value=.18;ein.connect(tp).connect(k).connect(AC.destination);
  const n=Math.floor(.32*AC.sampleRate),ir=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c),zu=Z(7+c*31);let l=0;for(let i=0;i<n;i++){l+=(zu()-l)*.3;d[i]=l*Math.exp(-i/n*6)}}hall=AC.createConvolver();hall.buffer=ir;const hg=AC.createGain();hg.gain.value=.16;ein.connect(hall).connect(hg).connect(tp);
  /* Eigene Dateien aus der Verwaltung (tonwahl.js) */for(const k in eigen)delete eigen[k];bereit().then(async()=>{for(const k in wahl)if(wahl[k].daten&&!k.startsWith('um_'))try{eigen[k]=await entpackt(AC,k)}catch{}});
  for(const k in LAUTE)spaeter[k]??=AC.decodeAudioData(roh(LAUTE[k])).then(b=>{fertig[k]=b}).catch(()=>{delete spaeter[k]});
  /* In ruhigen Momenten vorrechnen, damit beim ersten Antippen nichts stockt */const l=Object.keys(TON);let i=0;const vor=()=>{if(A!==AC||i>=l.length)return;try{welle(l[i++])}catch{}setTimeout(vor,60)};setTimeout(vor,700)}
export const weg=()=>ein;
export function welle(n){if(wahl[n]?.aus)return stumm??=A.createBuffer(1,RATE,RATE);if(eigen[n])return eigen[n];if(!fertig[n]&&TON[n]){const d=mach(n),b=A.createBuffer(1,d.length,RATE);b.getChannelData(0).set(d);fertig[n]=b}return fertig[n]}
export function spiele(n,v=1,w=0,r=1){const V=TIERE[n],m=V?V[dran++%V.length]:n,e=wahl[m],b=e?.aus?null:welle(m);if(!b)return null;v*=e?.laut??1;const q=A.createBufferSource(),g=A.createGain();q.buffer=b;q.playbackRate.value=r;g.gain.value=v;q.connect(g).connect(ein);q.start(A.currentTime+w);return q}
/* Für die Verwaltung: den Klang, wie er gerade im Spiel ist, auch wenn er stumm geschaltet ist */
export async function probe(AC,n){start(AC);await bereit();if(wahl[n]?.daten)return entpackt(AC,n);if(TON[n]){const d=mach(n),b=AC.createBuffer(1,d.length,RATE);b.getChannelData(0).set(d);return b}await spaeter[n];return fertig[n]}
/* Weicher Einzelton für Melodien und kleine Zeichen: klingt wie ein Daumenklavier. Hohe Töne rutschen eine Oktave tiefer */
export function ton(f,d,ty,v,w,to){while(Math.max(f,to)>1000){f/=2;to/=2}const t=A.currentTime+w,scharf=ty==='square'||ty==='sawtooth',zupf=!scharf&&Math.abs(to-f)<f*.03&&d>.06,g=A.createGain(),o=A.createOscillator(),dd=zupf?Math.max(.32,d*1.5):Math.max(.09,d);o.type=scharf?'triangle':'sine';o.frequency.setValueAtTime(f,t);if(!zupf)o.frequency.exponentialRampToValueAtTime(to,t+dd);const vv=v*(scharf?1.5:1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vv,t+(zupf?.005:Math.min(.03,dd*.25)));g.gain.exponentialRampToValueAtTime(.0006,t+dd);o.connect(g).connect(ein);o.start(t);o.stop(t+dd+.03);if(zupf){const o2=A.createOscillator(),g2=A.createGain();o2.frequency.value=f*3.01;g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(vv*.13,t+.003);g2.gain.exponentialRampToValueAtTime(.0004,t+.09);o2.connect(g2).connect(ein);o2.start(t);o2.stop(t+.12)}}
let nb=null;export function geraeusch(d,v,f,w){if(!nb){nb=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const a=nb.getChannelData(0),zu=Z(77);for(let i=0;i<a.length;i++)a[i]=zu()}const t=A.currentTime+w,s=A.createBufferSource(),q=A.createBiquadFilter(),l=A.createBiquadFilter(),g=A.createGain();f=Math.min(2800,f);s.buffer=nb;q.type='bandpass';q.frequency.value=f;q.Q.value=.6;l.type='lowpass';l.frequency.value=Math.min(4200,f*1.8);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d*.2));g.gain.exponentialRampToValueAtTime(.0006,t+d);s.connect(q).connect(l).connect(g).connect(ein);s.start(t,Math.random()*1.2,d+.02)}
