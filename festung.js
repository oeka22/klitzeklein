/* Schneefestung im Schneetal: Burg aus Schneeblöcken und Eis (bau), Eisgang zum Durchlaufen (gang), Turm mit Eisrutsche (rutsche), Schneeballschlacht (spiel).
   Bauteile kommen aus index.html herein. Maße in Spielgröße, vorn ist +z */
export function festungBau({T,C,mb,klein,H=Math.PI/2}){
const SN=['#f3f8fd','#e6eff8','#dbe7f3','#ecf3fa','#d3e1ef'],EIS='#a9d8ee',TIEF='#6fb3d6',NACHT='#24466b',LICHT='#ffe2a0',TUCH=['#2f5d9b','#b8433a'];
const zuf=(i,j=0)=>{const x=Math.sin(i*12.9898+j*78.233)*43758.5453;return x-Math.floor(x)};
/* Mauer aus einzelnen Blöcken entlang x, frei bleibt, was loch(x,y) sagt */
const mauer=(m,x0,x1,z,h,d,gross,loch)=>{const bh=gross*.55,n=Math.round(h/bh),w=(x1-x0)/Math.max(1,Math.round((x1-x0)/gross));for(let j=0;j<n;j++)for(let a=x0-(j%2?w/2:0),i=0;a<x1-.02;a+=w,i++){const l=Math.max(x0,a),r=Math.min(x1,a+w);if(r-l<.08||loch?.((l+r)/2,(j+.5)*bh))continue;const q=zuf(i+j*31,z);m.box(r-l-.025,bh-.025,d+q*.12,SN[Math.floor(q*5)],(l+r)/2,j*bh,z,{q:klein?0:.035,flat:klein?1:0})}return n*bh};
const zinnen=(m,x0,x1,y,z,d,w=.55)=>{const n=Math.max(1,Math.round((x1-x0)/(w*1.75)));for(let i=0;i<=n;i++)m.box(w,.5,d+.08,SN[i%2],x0+(x1-x0)*i/n,y,z,{q:.05})};
/* runder Turm: Ringe aus Blöcken, Eisfenster mit Licht, Zinnenkranz */
const turm=(m,x,z,r,h,dach,i0=0)=>{const n=klein?10:18,R=Math.round(h/.62),hh=h/R;for(let j=0;j<R;j++)for(let i=0;i<n;i++){const a=(i+(j%2)/2)/n*6.283,q=zuf(i+j*17,x);if(klein&&Math.cos(a)<-.35)continue;m.box(6.283*r/n-.02,hh-.025,.34,SN[Math.floor(q*5)],x+Math.sin(a)*(r-.17+q*.03),j*hh,z+Math.cos(a)*(r-.17+q*.03),{r:[0,a,0],flat:1})}
  m.cyl(r*.9,r*.9,h,SN[2],x,0,z,{n:klein?10:18}).cyl(r*1.16,r*1.02,.34,SN[1],x,h,z,{n:klein?12:24});for(let i=0;i<10;i++){const a=i/10*6.283;m.box(r*.36,.42,.24,SN[i%3],x+Math.sin(a)*r*1.04,h+.34,z+Math.cos(a)*r*1.04,{r:[0,a,0],q:.03})}
  for(let y=1.5,i=i0;y<h-.7;y+=1.7,i++)for(const a of[-.55,.55]){const b=i%2?a:a*.4,X=x+Math.sin(b)*r,Z=z+Math.cos(b)*r;m.box(.36,.66,.1,NACHT,X,y,Z,{r:[0,b,0],q:.03,art:0}).box(.24,.52,.12,LICHT,X,y+.07,Z,{r:[0,b,0],q:.03,art:0})}
  if(dach)m.add(new T.ConeGeometry(r*1.02,r*2.1,klein?10:22),EIS,x,h+.34+r*1.05,z,{art:0}).add(new T.ConeGeometry(r*1.06,r*.7,klein?10:22),SN[0],x,h+.34+r*1.78,z,{s:[.36,1,.36],art:0});return h+.34+(dach?r*2.1:0)};
const fahne=(m,x,y,z,c,b=1)=>{m.cyl(.035,.045,1.5,'#5b4634',x,y,z,{n:7});for(let i=0;i<5;i++)m.box(.2*b,.5-i*.075,.03,c,x+.13+i*.19*b,y+.92+i*.035,z+Math.sin(i*1.3)*.07,{r:[0,Math.cos(i*1.3)*.3,0],flat:1,art:0})};
const banner=(m,x,y,z,c,b=.62,h=1.7)=>m.box(b,h,.05,c,x,y,z,{flat:1,art:0}).add(new T.CylinderGeometry(b*.708,b*.708,.05,4),c,x,y,z,{r:[H,0,0],s:[1,1,.55],art:0}).box(b+.12,.07,.09,'#5b4634',x,y+h,z,{flat:1}).add(new T.OctahedronGeometry(.17),'#dff1fb',x,y+h*.56,z+.03,{s:[1,1.5,.35],art:0});
const laterne=(m,x,y,z)=>m.box(.2,.05,.2,'#3d4757',x,y,z,{q:.01}).box(.15,.24,.15,LICHT,x,y+.05,z,{q:.02,art:0}).box(.22,.05,.22,'#3d4757',x,y+.29,z,{q:.01});
const kristall=(m,x,z,s,i)=>{for(let k=0;k<3;k++)m.add(new T.OctahedronGeometry(.3*s*(1-k*.22)),[EIS,'#c9e8f6',TIEF][(i+k)%3],x+(k-1)*.3*s,.34*s*(1-k*.2),z+(k%2)*.16*s,{s:[.62,2,.62],r:[0,k,(k-1)*.28],art:0})};
/* Bogen aus Keilsteinen um ein Tor */
const bogen=(m,x,z,b,h,d=.5)=>{const n=klein?7:11;for(let i=0;i<=n;i++){const a=Math.PI*i/n;m.box(.42,.44,d,i%2?EIS:'#c3e4f4',x+Math.cos(a)*(b+.16),h+Math.sin(a)*(b+.16)-.22,z,{r:[0,0,a-H],q:.03,art:0})}for(const s of[-1,1])for(let j=0;j<Math.round(h/.45);j++)m.box(.42,.42,d,j%2?EIS:'#c3e4f4',x+s*(b+.16),j*.45,z,{q:.03,art:0})};
const oeffnung=(m,x,z,b,h,c)=>m.box(b*2,h,.08,c,x,0,z,{flat:1,art:0}).cyl(b,b,.08,c,x,h,z,{r:[H,0,0],n:klein?14:26,art:0});
/* Die große Burg im Hintergrund */
function bau(m,cx=0){const z=-9.6,g=klein?1.35:.9,tor=(x,y)=>Math.abs(x-cx)<1.55&&y<2.4||Math.abs(x-cx)<1.2&&y<3.4,gang=x=>(X,y)=>Math.abs(X-x)<1.05&&y<1.7;
  m.box(26,.5,9,SN[1],cx,-.42,z-2.6,{q:.2});
  /* vordere Mauer mit Wehrgang und zwei Gängen, die in die Burg führen */const h=mauer(m,cx-9.4,cx+9.4,z,3.6,.95,g,(x,y)=>tor(x,y)||gang(cx-5.4)(x,y)||gang(cx+5.4)(x,y));m.box(18.8,.16,1.5,SN[0],cx,h-.02,z-.25,{q:.05});zinnen(m,cx-9,cx-2.6,h+.12,z+.3,.4);zinnen(m,cx+2.6,cx+9,h+.12,z+.3,.4);
  for(const s of[-1,1]){const x=cx+s*5.4;m.box(2.2,2.7,.1,'#3a688f',x,0,z-2.6,{flat:1,art:0}).box(2.6,.06,3,'#bcd9ea',x,0,z-1.2,{flat:1,art:0});for(const e of[-1,1])m.box(.2,2.6,2.5,'#8fbdd8',x+e*1.1,0,z-1.4,{flat:1,art:0});oeffnung(m,x,z-1.9,.5,.9,LICHT);bogen(m,x,z+.36,.86,1,.4);laterne(m,x-1.55,1.7,z+.62);laterne(m,x+1.55,1.7,z+.62)}
  /* Torhaus */mauer(m,cx-2.6,cx+2.6,z+.35,5,1.2,g,tor);zinnen(m,cx-2.35,cx+2.35,5,z+.7,.4,.5);m.box(3.2,3.6,.1,'#325f86',cx,0,z-.5,{flat:1,art:0});oeffnung(m,cx,z-.42,.95,1.5,LICHT);bogen(m,cx,z+1,1.22,1.9,.55);for(let i=0;i<5;i++)m.box(.09,.9-Math.abs(i-2)*.14,.09,EIS,cx-.8+i*.4,2.25,z+.75,{q:.02,art:0});m.box(3,.05,3.4,'#cfe3f0',cx,0,z+2.4,{q:.03});for(const s of[-1,1]){banner(m,cx+s*2.02,2.3,z+1.02,TUCH[s>0?1:0]);laterne(m,cx+s*1.95,1.2,z+1.05)}
  /* Ecktürme, innere Mauer, Bergfried */turm(m,cx-9.9,z-.1,1.5,5.2,0);turm(m,cx+9.9,z-.1,1.5,5.2,0,1);mauer(m,cx-6.6,cx+6.6,z-4.2,5.4,.9,g*1.15,(x,y)=>y<2.9);zinnen(m,cx-6.3,cx+6.3,5.3,z-3.9,.5,.6);const y1=turm(m,cx-4.6,z-4.4,1.35,7.2,1,1),y2=turm(m,cx+4.6,z-4.4,1.35,6.4,1),y3=turm(m,cx,z-5.2,2.1,9.4,0);turm(m,cx+1.15,z-5.4,.75,12,1);
  fahne(m,cx-9.9,5.5,z-.1,TUCH[0]);fahne(m,cx+9.9,5.5,z-.1,TUCH[1]);fahne(m,cx-1,y3,z-4.6,TUCH[1],1.3);for(const[x,y]of[[cx-4.6,y1],[cx+4.6,y2]])m.sph(.13,'#ffffff',x,y-.05,z-4.4,{n:8,m:6});banner(m,cx,5.6,z-3,TUCH[0],1.1,2.6);
  /* Treppe zum Wehrgang, Schneewehen, Eiskristalle */for(let i=0;i<8;i++)m.box(.55,.44*(i+1),1.1,SN[i%3],cx+8.4-i*.5,0,z+1.1,{q:.03});for(let i=0;i<16;i++){const x=cx-11+i*1.47;if(Math.abs(x-cx)<2.2)continue;m.sph(.6+zuf(i)*.5,SN[i%3],x,-.15,z+1.3+zuf(i,2)*.7+(i>12?.9:0),{s:[1.6,.6,1],n:klein?8:14,m:klein?6:9})}for(let i=0;i<6;i++)kristall(m,cx+[-7.6,-3.5,3.4,7.6,-11.4,11.4][i],z+[1.8,2.2,2.2,2.5,.9,.9][i],.9+zuf(i)*.5,i);
  /* Schneebälle auf Haufen */for(const s of[-1,1])for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)for(let k=0;k<3-j;k++)m.sph(.17,SN[(i+k)%2],cx+s*3.2+(i-(2-j)/2)*.32,.14+j*.26,z+3.1+(k-(2-j)/2)*.32,{n:klein?8:12,m:klein?6:8})}
/* Eisgang: Bögen und Rückwand, vorn offen, damit man die Figuren darin sieht */
function gang(m){for(let j=0;j<4;j++)for(let i=0;i<8;i++){const q=zuf(i+j*9,3);m.box(.8,.44,.34+q*.1,SN[Math.floor(q*5)],-2.95+i*.84+(j%2?.12:0),j*.46,-3.1,{q:.035})}
  for(let i=0;i<4;i++){const x=-2.9+i*1.95;for(const z of[-2.95,-1.55])for(let j=0;j<3;j++)m.box(.34,.44,.34,j%2?EIS:'#c3e4f4',x,j*.46,z,{q:.03,art:0});const n=klein?6:9;for(let k=0;k<=n;k++){const a=Math.PI*k/n;m.box(.34,.36,.3,k%2?EIS:'#c3e4f4',x,1.38+Math.sin(a)*.6-.12,-2.25+Math.cos(a)*.7,{r:[a-H,0,0],q:.025,art:0})}}
  m.box(6.3,.02,1.5,'#cfe6f3',0,-.004,-2.25,{flat:1,art:0}).box(6.2,.12,.62,SN[0],0,1.98,-2.62,{r:[-.5,0,0],q:.05});for(const x of[-1.93,.02,1.97]){m.box(.03,.3,.03,'#3d4757',x,1.72,-2.4,{flat:1});laterne(m,x,1.44,-2.4)}for(const x of[-1.93,1.97])m.box(.5,.7,.06,NACHT,x,.55,-2.9,{q:.04,art:0}).box(.38,.58,.08,'#bfe6f5',x,.61,-2.9,{q:.03,art:0});kristall(m,2.75,.4,.8,1)}
/* Burghof: niedrige Schneewälle zum Dahinterstellen */
function hof(m){for(const[x,z,r]of[[-1.5,3.95,.18],[2.5,3.95,-.15]])for(let j=0;j<2;j++)for(let i=0;i<3-j;i++)m.box(.56,.3,.34,SN[(i+j)%4],x+Math.cos(r)*(i-(2-j)/2)*.6,j*.31,z-Math.sin(r)*(i-(2-j)/2)*.6,{r:[0,r,0],q:.05})}
/* Turm mit Eisrutsche: oben sitzen, vorn herunter */
function rutsche(m){const g=.42;for(let j=0;j<5;j++)for(let i=0;i<12;i++){const s=Math.floor(i/3),k=i%3-1,a=s*H,q=zuf(i+j*7,5);if(s===2&&k===0&&j<4)continue;m.box(.44,g-.02,.26,SN[Math.floor(q*5)],Math.sin(a)*.56+Math.cos(a)*k*.45,j*g,-1.15+Math.cos(a)*.56-Math.sin(a)*k*.45,{r:[0,a,0],q:.03})}
  m.box(1.36,.1,1.36,SN[1],0,2.04,-1.15,{q:.03});for(const[x,z]of[[-.6,-1.75],[.6,-1.75],[-.6,-.55],[.6,-.55],[0,-1.78]])m.box(.26,.36,.26,SN[0],x,2.12,z,{q:.04});
  const n=klein?10:18,P=u=>[-.55+u*2.75,2.1*(1-u)**1.35+.07+(u>.9?(u-.9)*.4:0)];for(let i=0;i<n;i++){const[a,p]=P(i/n),[e,q]=P((i+1)/n),l=Math.hypot(e-a,p-q)+.04,r=[Math.atan2(p-q,e-a),0,0];m.box(.64,.09,l,'#9fd4ec',0,(p+q)/2-.07,(a+e)/2,{r,flat:1,art:0});for(const s of[-1,1])m.box(.13,.28,l,i%2?'#e9f3fa':'#d9e8f3',s*.38,(p+q)/2-.07,(a+e)/2,{r,q:.02});if(i%4===2&&(p+q)/2>.45)m.box(.5,(p+q)/2-.1,.3,SN[2],0,0,(a+e)/2,{q:.03})}
  for(let i=0;i<6;i++)m.box(.46,.05,.1,'#8a6242',0,.22+i*.33,-1.9+i*.015,{q:.01});for(const s of[-1,1])m.box(.06,2.2,.06,'#7a5436',s*.24,0,-1.9,{q:.01});fahne(m,.6,2.4,-1.75,TUCH[0],.8);return m}
return{bogen,bau,gang,hof,rutsche,mauer,zinnen,turm,fahne,banner,laterne,kristall,SN,EIS,TUCH}}

/* Schneeballschlacht: Die Kinder der Burg tauchen hinter den Zinnen auf und werfen. Reine Rechnung, gezeichnet wird in index.html.
   s.k = Verteidiger {x,y,z,h 0 bis 1 (aufgetaucht),ph,t}, s.b = Schneebälle {p,v,von} */
export const SCHLACHT={z:-7.4,oben:2.05,plaetze:[[-3.6,1.95],[-1.8,1.95],[0,2.75],[1.8,1.95],[3.6,1.95]],g:5.2};
export function schlacht(zufall=Math.random){const k=SCHLACHT.plaetze.map(([x,y],i)=>({i,x,y,z:SCHLACHT.z,h:0,ph:'weg',t:.4+i*.5+zufall()}));return{k,b:[],t:0,punkte:0,getroffen:0,reihe:0,beste:0,stern:null,naechster:9}}
/* Anfangstempo, mit dem ein Ball in der Zeit T von a nach b fliegt */
export const wurfZu=(a,b,Z)=>({x:(b.x-a.x)/Z,y:(b.y-a.y)/Z+.5*SCHLACHT.g*Z,z:(b.z-a.z)/Z});
/* Ein Schritt. ich = Kopf des Spielers. Zurück kommen Ereignisse: wurf, treffer, stern, platsch, matsch */
export function schlachtSchritt(s,dt,ich,zufall=Math.random){const e=[];s.t+=dt;const viele=Math.min(3,1+Math.floor(s.t/14));
  for(const k of s.k){k.t-=dt;if(k.ph==='weg'){k.h=Math.max(0,k.h-dt*5);if(k.t<=0){if(s.k.filter(q=>q.ph==='da').length<viele){k.ph='da';k.t=2.3-Math.min(.7,s.t*.012);k.geworfen=0}else k.t=.3+zufall()*.8}}
    else if(k.ph==='da'){k.h=Math.min(1,k.h+dt*4.5);if(!k.geworfen&&k.t<1.15){k.geworfen=1;if(zufall()<.45)continue;const p={x:k.x+.25,y:k.y+.95,z:k.z+.2},w=1.5,v=wurfZu(p,{x:ich.x+(zufall()<.62?(zufall()-.5)*.3:(zufall()<.5?-1:1)*(.7+zufall()*.6)),y:ich.y-.04,z:ich.z},w);s.b.push({p,v,von:k.i,t:0});e.push({a:'wurf',p,k})}if(k.t<=0){k.ph='weg';k.t=.7+zufall()*1.5}}
    else{k.h=Math.max(0,k.h-dt*(k.t<.45?4:0));if(k.t<=0){k.ph='weg';k.t=.9+zufall()*1.4}}}
  if(s.stern){if((s.stern.t-=dt)<0)s.stern=null}else if((s.naechster-=dt)<0){s.stern={x:zufall()<.5?-5.2:5.2,y:3.4,z:SCHLACHT.z,t:4};s.naechster=11+zufall()*5}
  for(const b of s.b){b.t+=dt;const n=Math.max(1,Math.ceil(dt/.02)),d=dt/n;for(let i=0;i<n&&!b.weg;i++){b.v.y-=SCHLACHT.g*d;b.p.x+=b.v.x*d;b.p.y+=b.v.y*d;b.p.z+=b.v.z*d;
    if(b.von===undefined){for(const k of s.k)if(k.h>.45&&k.ph!=='getroffen'&&Math.abs(b.p.z-k.z)<.4&&Math.hypot(b.p.x-k.x,b.p.y-(k.y+.62*k.h))<.62){b.weg=1;k.ph='getroffen';k.t=1.15;s.getroffen++;s.reihe++;s.beste=Math.max(s.beste,s.reihe);const p=s.reihe%5===0?2:1;s.punkte+=p;e.push({a:'treffer',p:{...b.p},k,punkte:p});break}
      const S=s.stern;if(!b.weg&&S&&Math.abs(b.p.z-S.z)<.4&&Math.hypot(b.p.x-S.x,b.p.y-S.y)<.75){b.weg=1;s.stern=null;s.punkte+=3;e.push({a:'stern',p:{...b.p},punkte:3})}
      if(!b.weg&&(b.p.y<.03||b.p.z<SCHLACHT.z-.35&&b.p.y<SCHLACHT.oben||b.p.z<-16)){b.weg=1;s.reihe=0;e.push({a:'platsch',p:{...b.p}})}}
    else{const D=Math.hypot(b.p.x-ich.x,b.p.y-ich.y,b.p.z-ich.z);if(D<.34){b.weg=1;s.reihe=0;e.push({a:'matsch',p:{...b.p}})}else if(b.p.z>ich.z+.6||b.p.y<.02){b.weg=1;e.push({a:'platsch',p:{...b.p}})}}}}
  s.b=s.b.filter(b=>!b.weg);return e}
