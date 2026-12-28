/* Winterspiele: Skispringen, Eislauf, Curling. Nur Rechnen, gezeichnet wird in index.html. Maße in Spielgröße, vorn ist -z */
const K=(x,a,b)=>Math.min(b,Math.max(a,x)),W=(a,b,x)=>{x=K((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* Schanze: u ist die Strecke ab Schanzentisch, davor negativ. Höhen aus dem Gefälle aufsummiert */
export const SCH0=-46,SCH1=410;
const ST=.25,gef=u=>u<0?.13+.62*W(5,20,-u)*(1-W(41,46,-u)*.9):.18+.27*W(4,26,u)-.45*W(200,300,u),hang=(()=>{const h=[];let y=0;for(let u=0;u<=SCH1;u+=ST){h.push(y);y-=Math.max(0,gef(u+ST/2))*ST}const e=h.at(-1);return h.map(v=>v-e)})();
export const TISCH=hang[0]+12;
const tab=(()=>{const h=[];let y=TISCH;for(let u=0;u>=SCH0-8;u-=ST){h[Math.round((u-SCH0+8)/ST)]=y;y+=gef(u-ST/2)*ST}return h})();
const lies=(t,f)=>{f=K(f,0,t.length-1.001);const i=Math.floor(f);return t[i]+(t[i+1]-t[i])*(f-i)};
export const anlaufY=u=>lies(tab,(u-SCH0+8)/ST),hangY=u=>lies(hang,Math.max(0,u)/ST);
/* s: ph anlauf|flug|auslauf|aus, u, x seitlich, y, v, vy, schwung 0..1, gleit 0..1, lenk -1..1 */
export const springer=()=>({ph:'anlauf',u:SCH0+1,x:0,y:anlaufY(SCH0+1),v:0,vy:0,vx:0,schwung:0,gleit:0,lenk:0,zeit:0,weite:0});
export function springe(s,dt){if(s.ph==='anlauf'){const h=(anlaufY(s.u-.3)-anlaufY(s.u+.3))/.6,c=1/Math.hypot(1,h);s.v+=(9.8*h*c-.25-.026*s.v*s.v)*dt;s.v=Math.max(1.2,s.v);s.u+=s.v*c*dt;s.y=anlaufY(s.u);s.x*=1-dt;s.schwung=Math.max(0,s.schwung-dt*.32);if(s.u>=0){s.u=0;s.ph='flug';s.kraft=s.schwung;s.vy=3+s.kraft*2.6;s.v=12.2+s.kraft*2.6;s.y=TISCH;s.ab=1}}
  else if(s.ph==='flug'){s.zeit+=dt;const sink=7.7-1.0*s.gleit-.5*s.kraft;s.vy+=(-sink-s.vy)*Math.min(1,dt*.6);if(s.auf>0){s.auf-=dt;s.vy+=1.7*dt}s.vx+=(s.lenk*6-s.vx)*Math.min(1,dt*2.2);s.x=K(s.x+s.vx*dt,-13,13);s.u+=s.v*dt;s.y+=s.vy*dt;const b=hangY(s.u);if(s.y<=b||s.u>SCH1-40){s.y=b;s.ph='auslauf';s.weite=Math.round(s.u*10)/10;s.land=1;s.vy=0}}
  else if(s.ph==='auslauf'){const h=(hangY(s.u-.3)-hangY(s.u+.3))/.6;s.v+=(9.8*h*.7-.4-.012*s.v*s.v)*dt;if(s.u>250||h<.05)s.v*=Math.exp(-dt*.9);s.v=Math.max(0,s.v);s.x*=1-dt*.4;s.u=Math.min(SCH1-6,s.u+s.v*dt);s.y=hangY(s.u);if(s.v<1.2||s.u>=SCH1-6.1){s.ph='aus';s.v=0}}
  return s.ph}
/* Eisring: zwei Geraden und zwei Kurven, l Meter gefahren, b Abstand von der Innenbahn */
export const RING={g:26,r:8.5};RING.L=2*RING.g+2*Math.PI*RING.r;
export function ringOrt(l,b=0){const{g,r,L}=RING,R=r+b;l=((l%L)+L)%L;const bog=Math.PI*r;if(l<g)return{x:R,z:g/2-l,w:0};l-=g;if(l<bog){const a=l/r;return{x:Math.cos(a)*R,z:-g/2-Math.sin(a)*R,w:a}}l-=bog;if(l<g)return{x:-R,z:-g/2+l,w:Math.PI};l-=g;const a=l/r;return{x:-Math.cos(a)*R,z:g/2+Math.sin(a)*R,w:Math.PI+a}}
/* Schritt nach links oder rechts. Im Wechsel und im Takt gibt es Tempo, zweimal dieselbe Seite bremst */
export function abstoss(s,seite,kraft=1){const d=s.t-s.letzt;if(d<.13)return 0;if(seite===s.seite){s.v*=.93;s.letzt=s.t;s.guete=0;return-1}const g=Math.exp(-(((d-.52)/(d<.52?.2:.34))**2));s.guete=g;s.v+=(.6*Math.min(1,(d/.5)**2)+2.1*g)*kraft*Math.max(.25,1-s.v/15);s.seite=seite;s.letzt=s.t;return g}
export function gleite(s,dt){s.t+=dt;s.v=Math.max(0,s.v-(.35+.017*s.v*s.v)*dt);s.l+=s.v*dt}
/* Curling: Steine sind Scheiben. Ziel (0, ZZ). Dreh lässt den Stein am Ende einen Bogen fahren, Wischen lässt ihn weiter gleiten */
export const EIS={r:.21,breit:2.3,ziel:-25,start:0,hinten:-28.4},RINGE=[[.35,10],[.8,6],[1.3,4],[1.8,2]];
export function steine(l,dt,wisch=0){const n=Math.max(1,Math.ceil(dt/.008)),d=dt/n;let lauf=false;const knall=[];for(let q=0;q<n;q++){for(const s of l){if(s.weg)continue;const v=Math.hypot(s.vx,s.vz);if(v<.02){s.vx=s.vz=0;continue}lauf=true;const br=.52*(1-.24*(s.dran?wisch:0)),k=Math.max(0,v-br*d)/v,c=s.dreh*.085*(1-.6*(s.dran?wisch:0))*Math.min(1,1.6/v)*d;const ax=-s.vz/v*c,az=s.vx/v*c;s.vx=s.vx*k+ax;s.vz=s.vz*k+az;s.x+=s.vx*d;s.z+=s.vz*d;s.w=(s.w||0)-s.dreh*d*1.1;if(Math.abs(s.x)>EIS.breit||s.z<EIS.hinten)s.weg=1}
    for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i],b=l[j];if(a.weg||b.weg)continue;const x=b.x-a.x,z=b.z-a.z,e=Math.hypot(x,z);if(e<EIS.r*2&&e>1e-6){const nx=x/e,nz=z/e,p=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz,t=(EIS.r*2-e)/2;a.x-=nx*t;a.z-=nz*t;b.x+=nx*t;b.z+=nz*t;if(p>0){const m=p*.96;a.vx-=nx*m;a.vz-=nz*m;b.vx+=nx*m;b.vz+=nz*m;knall.push(p)}}}}return{lauf,knall}}
export const punkte=s=>{if(s.weg)return 0;const d=Math.hypot(s.x,s.z-EIS.ziel);return RINGE.find(([r])=>d<=r+EIS.r*.5)?.[1]??0};
/* Punkte für die Gesamtwertung, je Disziplin höchstens 100 */
export const WERTUNG={schanze:w=>K(Math.round(w/3.1),0,100),eis:t=>K(Math.round(100-(t-19)*4),5,100),curling:p=>K(p*2,0,100),bob:p=>p,rodel:p=>p};
