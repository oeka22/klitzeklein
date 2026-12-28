/* Rutschen, Bobbahn und Rodelbahn: Verlauf, Form und Fahrgefühl.
   Alle Maße in Spielgröße, Nullpunkt ist die Mitte des Ortes. Die Bahnen stehen hinter dem Ort (z < -4), das Ziel liegt vorn. */
const P2=Math.PI*2;
/* Kreis: Mitte, Halbmesser, Höhe von/bis, Winkel von/bis. r0: Halbmesser am Anfang (Einlauf vom Turm) */
const kreis=(cx,cz,R,y0,y1,a0,a1,r0)=>{const l=[],n=Math.max(4,Math.round(Math.abs(a1-a0)/(Math.PI/6)));for(let i=0;i<=n;i++){const u=i/n,a=a0+(a1-a0)*u,r=r0===undefined?R:R+(r0-R)*Math.max(0,1-u*n/3)**2;l.push([cx+Math.cos(a)*r,y0+(y1-y0)*u,cz+Math.sin(a)*r])}return l};
const TX=-3.6,TZ=-10.8,Q=Math.PI/2;
export const BAHN={
 blau:{ort:'schwimmbad',art:'nass',n:'Blaue Rutsche',c:'#2f9be6',r:.43,p:()=>[...kreis(TX,TZ,2,10,2.75,0,P2*3,.9),[TX+2,2.5,-9.6],[TX+2,1.85,-8.7],[TX+2,.6,-7.2],[TX+2,.2,-6.1],[TX+2,.17,-5]]},
 pink:{ort:'schwimmbad',art:'nass',n:'Rosa Rutsche',c:'#f06aa6',r:.43,p:()=>[...kreis(TX,TZ,2,9.9,.95,Math.PI,Math.PI+P2*3.75,.9),[TX-1.1,.66,TZ+2.45],[TX-1.55,.42,-7.3],[TX-1.6,.2,-6.1],[TX-1.6,.17,-5]]},
 gelb:{ort:'schwimmbad',art:'nass',n:'Gelbe Rutsche',c:'#ffc42e',r:.43,p:()=>[...kreis(TX,TZ,3.35,11.3,1.75,Q,Q+P2*3.75,.9),[TX+3.35,1.35,-9.6],[TX+3.4,.75,-8.3],[TX+3.5,.36,-7.1],[TX+3.55,.2,-6.1],[TX+3.55,.17,-5]]},
 steil:{ort:'schwimmbad',art:'nass',n:'Steilrutsche',c:'#f2553f',r:.46,p:()=>[[5,9.35,-15.2],[5,9.3,-14.5],[5,8.9,-13.9],[5,7.2,-13.2],[5,4.6,-12.3],[5,2.2,-11.3],[5,.8,-10.1],[5,.42,-8.9],[5,.55,-7.9],[5,.3,-6.8],[5,.18,-5.9],[5,.17,-5]]},
 bob:{ort:'bobbahn',art:'eis',n:'Bobbahn',c:'#dff1fb',r:.62,p:()=>[[-9.6,11.4,-15],[-8.6,11.35,-15],[-7.4,11,-15],[-5.4,9.4,-15],[-3.6,7.9,-14.8],[-1.4,7.5,-14.1],[.8,7.3,-13.5],[2.9,7.15,-13.65],...kreis(5,-10.9,2.8,7,4.4,-Q,Q+P2,2.8),[3,4.15,-8.2],[1.2,3.9,-8.7],[-.6,3.2,-8.9],[-2.4,2.95,-8.4],[-4.4,2.85,-7.9],...kreis(-6.2,-9.9,2,2.8,1.35,Q,Q+P2),[-7.9,1.15,-7.75],[-9.2,.95,-7.1],[-9.5,.8,-6.1],[-8.4,.65,-5.25],[-6.2,.5,-5.05],[-3,.36,-5.3],[0,.3,-5.35],[3,.26,-5.1],[6,.24,-5.1],[8.8,.24,-5.1]]},
 rodel:{ort:'winter',art:'schnee',n:'Rodelbahn',c:'#f4f9ff',r:.95,p:()=>[[-8.8,6.7,-14.6],[-7.9,6.6,-14.6],[-5.8,6,-14.6],[-2.6,5.2,-14.2],[1.2,4.6,-14.5],[4.8,4,-14],[7.1,3.5,-12.6],[6.6,3,-11],[4,2.55,-10.5],[.6,2.15,-10.9],[-2.8,1.75,-10.6],[-5.8,1.45,-9.6],[-6.9,1.1,-8],[-5.4,.8,-6.7],[-2.4,.55,-6.5],[.6,.4,-6.1],[3.4,.22,-5.4],[6.2,.12,-5.3],[8.6,.1,-5.3]]}};
/* Fahrstühle: Schacht (x, z), Weg der Figur unten (von), Höhe je Bahn (oben) und Weg oben bis zum Start (steg) */
export const LIFT={haupt:{ort:'schwimmbad',x:TX,z:TZ,von:[TX-3.9,TZ+.5],h:11.15},steil:{ort:'schwimmbad',x:6.4,z:-15.3,von:[6.4,-12.4],h:9.2},bob:{ort:'bobbahn',x:-11.15,z:-15.2,von:[-11.15,-12.2],h:11.2},rodel:{ort:'winter',x:-11.1,z:-11.7,von:[-11.1,-8.8],h:6.65}};
for(const[k,l,oben,steg]of[['blau','haupt',9.75,[]],['pink','haupt',9.75,[]],['gelb','haupt',11.15,[]],['steil','steil',9.2,[]],['bob','bob',11.2,[]],['rodel','rodel',6.65,[[-9.5,-13.95]]]])Object.assign(BAHN[k],{lift:l,oben,steg});
export const liftsIn=k=>Object.keys(LIFT).filter(l=>LIFT[l].ort===k);
export const bahnenIn=k=>Object.keys(BAHN).filter(b=>BAHN[b].ort===k);
const FERTIG={};
/* Fahrweg: alle 12 cm ein Punkt mit Richtung, Seite und Krümmung */
export function weg(T,k){if(FERTIG[k])return FERTIG[k];const c=new T.CatmullRomCurve3(BAHN[k].p().map(p=>new T.Vector3(...p)),false,'centripetal');c.arcLengthDivisions=1200;const L=c.getLength(),n=Math.round(L/.12),P=c.getSpacedPoints(n),t=[],s=[],h=[],kr=[];const o=new T.Vector3(0,1,0);
  for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],d=b.clone().sub(a).normalize();t.push(d);const q=new T.Vector3().crossVectors(d,o);q.lengthSq()<1e-4?q.copy(s.at(-1)??new T.Vector3(1,0,0)):q.normalize();s.push(q);h.push(new T.Vector3().crossVectors(q,d).normalize())}
  /* Krümmung in der Waagerechten, geglättet: plus heißt Rechtskurve */
  const w=t.map(d=>Math.atan2(d.x,-d.z)),roh=t.map((_,i)=>{const a=Math.max(0,i-3),b=Math.min(n,i+3);let d=w[b]-w[a];d=Math.atan2(Math.sin(d),Math.cos(d));return d/((b-a)*L/n)});for(let i=0;i<=n;i++){let u=0,m=0;for(let j=-8;j<=8;j++){const v=roh[i+j];if(v!==undefined){u+=v;m++}}kr.push(T.MathUtils.clamp(u/m,-1.2,1.2))}
  return FERTIG[k]={L,n,P,t,s,h,kr,dl:L/n}}
/* Ort des Fahrers: x Meter gefahren, w Winkel in der Rinne (0 unten, plus rechts hoch), a Abstand vom Boden der Rinne */
export function stelle(T,k,x,w=0,a=0){const g=weg(T,k),f=Math.min(g.n-1e-4,Math.max(0,x/g.dl)),i=Math.floor(f),u=f-i,v=(l)=>l[i].clone().lerp(l[i+1],u),p=v(g.P),t=v(g.t).normalize(),s=v(g.s).normalize(),h=v(g.h).normalize(),r=BAHN[k].r;const auf=h.clone().multiplyScalar(Math.cos(w)).addScaledVector(s,-Math.sin(w));
  p.addScaledVector(h,r).addScaledVector(auf,-(r-a));return{p,t,auf,seite:s,kr:g.kr[i]+(g.kr[i+1]-g.kr[i])*u}}
/* Querschnitt als Schlauch: innen und außen, damit die Bahn von allen Seiten dick aussieht */
export function rinne(T,k,grob=1){const B=BAHN[k],g=weg(T,k),schritt=Math.max(1,Math.round((B.art==='nass'?2:3)*grob)),bog=B.art==='schnee'?.85:B.art==='eis'?1.75:1.65,m=grob>1.5?5:9,d=B.art==='schnee'?.16:.05,Pr=[];
  for(let i=0;i<=m;i++){const a=-bog+2*bog*i/m;Pr.push([Math.sin(a)*B.r,B.r-Math.cos(a)*B.r,0])}for(let i=m;i>=0;i--){const a=-bog+2*bog*i/m;Pr.push([Math.sin(a)*(B.r+d),B.r-Math.cos(a)*(B.r+d),1])}
  const pos=[],idx=[],K=Pr.length;let z=0;for(let i=0;i<=g.n;i+=schritt){const j=Math.min(g.n,i+schritt>g.n?g.n:i),p=g.P[j],s=g.s[j],h=g.h[j];for(const[x,y]of Pr)pos.push(p.x+s.x*x+h.x*y,p.y+s.y*x+h.y*y,p.z+s.z*x+h.z*y);z++}
  for(let i=0;i<z-1;i++)for(let j=0;j<K;j++){const a=i*K+j,b=i*K+(j+1)%K,c=a+K,e=b+K;idx.push(a,b,c,b,e,c)}
  const f=new T.BufferGeometry;f.setAttribute('position',new T.Float32BufferAttribute(pos,3));f.setIndex(idx);f.computeVertexNormals();return f}
/* Streifen am Boden der Rinne: Wasser oder Eisspur */
export function streifen(T,k,b,y,grob=1){const g=weg(T,k),st=Math.max(1,Math.round(3*grob)),pos=[],idx=[];let z=0;for(let i=0;i<=g.n;i+=st){const p=g.P[i],s=g.s[i],h=g.h[i];for(const x of[-b,0,b]){const q=y+(x?.012+x*x/(2*BAHN[k].r):0);pos.push(p.x+s.x*x+h.x*q,p.y+s.y*x+h.y*q,p.z+s.z*x+h.z*q)}z++}for(let i=0;i<z-1;i++)for(const j of[0,1]){const a=i*3+j;idx.push(a,a+1,a+3,a+1,a+4,a+3)}const f=new T.BufferGeometry;f.setAttribute('position',new T.Float32BufferAttribute(pos,3));f.setIndex(idx);f.computeVertexNormals();return f}
/* Bunte Kante links und rechts oben an der Rinne */
export function kante(T,k,d,grob=1){const g=weg(T,k),B=BAHN[k],bog=B.art==='eis'?1.75:1.65,st=Math.round(5*grob),l=[];for(let i=0;i<=g.n;i+=st)l.push(g.P[i].clone().addScaledVector(g.s[i],d*Math.sin(bog)*(B.r+.025)).addScaledVector(g.h[i],B.r-Math.cos(bog)*(B.r+.025)));return new T.TubeGeometry(new T.CatmullRomCurve3(l),l.length*2,.04,5)}
/* Perlen zum Einsammeln: fünf je Fahrt, abwechselnd links und rechts */
export const perlen=(T,k)=>{const L=weg(T,k).L;return[0,1,2,3,4].map(i=>({x:L*(.16+i*.155),w:(i%2?-1:1)*(k==='steil'?.4:.62)}))};
/* Fahrgefühl: Gefälle treibt, Reibung und Luft bremsen, im Auslauf Wasser oder Schnee */
export const TEMPO={nass:{mu:.045,luft:.026,min:1.6},eis:{mu:.014,luft:.012,min:2},schnee:{mu:.03,luft:.022,min:1.6}};
export function schritt(T,k,s,dt,kraft=1){const B=BAHN[k],q=TEMPO[B.art],g=weg(T,k),o=stelle(T,k,s.x),rest=g.L-s.x;let a=9.8*(-o.t.y-q.mu*Math.hypot(o.t.x,o.t.z))*kraft-q.luft*s.v*s.v;s.v=Math.max(q.min,s.v+a*dt);const aus=B.art==='nass'?1.6:3.2;if(rest<aus)s.v=Math.max(.55,s.v*Math.exp(-dt*(B.art==='nass'?4.5:2.2)));s.x=Math.min(g.L,s.x+s.v*dt);
  /* Fliehkraft drückt nach außen, Lenken verschiebt dazu */const soll=T.MathUtils.clamp(Math.atan(-s.v*s.v*o.kr/9.8*.55)+(s.lenk||0)*.8,B.art==='schnee'?-.62:-1.15,B.art==='schnee'?.62:1.15);s.w+=(soll-s.w)*Math.min(1,dt*4.5);return s.x>=g.L-.05}
