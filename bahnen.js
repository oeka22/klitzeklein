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
/* Fahrstrecken: So sieht dieselbe Bahn aus, wenn man fährt. Viel länger und breiter als im Ort, eigene Landschaft (bahnWelt in index.html).
   Gebaut wie mit einer Schildkröte: g Länge Gefälle, k Winkel (plus rechts) Halbmesser Gefälle, s Anlauf Anstieg Flug Gefälle (Sprung über eine Lücke) */
function laeufer(ende,cmds){const l=[];let x=0,z=0,y=0,h=0;const add=m=>l.push([x,y,z,m]);add();for(const[c,a,b,d,e]of cmds){if(c==='g'){const n=Math.max(1,Math.round(a/1.2));for(let i=0;i<n;i++){x+=Math.sin(h)*a/n;z-=Math.cos(h)*a/n;y-=b/n;add()}}
    else if(c==='k'){const w=a*Math.PI/180,L=Math.abs(w)*b,n=Math.max(2,Math.round(L/1.1));for(let i=0;i<n;i++){h+=w/n/2;x+=Math.sin(h)*L/n;z-=Math.cos(h)*L/n;h+=w/n/2;y-=d/n;add()}}
    else{const n=Math.max(3,Math.round(a/.7)),y0=y;for(let i=1;i<=n;i++){x+=Math.sin(h)*a/n;z-=Math.cos(h)*a/n;y=y0+b*(i/n)**2;add(i===n?'L':0)}const m=Math.max(5,Math.round(d/.8)),y1=y;for(let i=1;i<=m;i++){const u=i/m;x+=Math.sin(h)*d/m;z-=Math.cos(h)*d/m;y=y1-e*(1-(1-u)**2);add(i===m?'R':0)}}}
  const dy=ende-y;for(const p of l)p[1]+=dy;/* Knicke glätten, Absprung bleibt scharf */const g=l.map(p=>p[1]);for(let i=2;i<l.length-2;i++){if([-2,-1,0,1,2].some(j=>l[i+j][3]))continue;l[i][1]=(g[i-2]+2*g[i-1]+3*g[i]+2*g[i+1]+g[i+2])/9}return l}
const KURSE={
 blau:{art:'nass',c:'#2f9be6',r:1.29,mu:.03,luft:.017,p:[['g',5,.7],['k',1080,4.1,10.2],['g',8,2.2],['k',-150,6,1.8],['g',7,1.6],['g',9,.5]]},
 pink:{art:'nass',c:'#f06aa6',r:.86,mu:.03,luft:.015,p:[['g',4,.6],['k',-540,3.5,4.9],['g',7,1.6],['k',540,3.5,4.9],['g',6,1.4],['k',-60,8,.9],['g',9,.6]]},
 gelb:{art:'nass',c:'#ffc42e',r:.4,mu:.03,luft:.014,p:[['g',4,.7],['k',380,3,3.6],['g',5,1.6],['s',3.4,.45,6,2.6],['g',5,.7],['k',-380,3,3.6],['g',5,1.4],['k',400,2.8,3.4],['s',3.4,.45,6,2.4],['g',11,.8]]},
 steil:{art:'nass',c:'#f2553f',r:.4,mu:.03,luft:.03,p:[['g',4,.3],['g',7,10],['g',11,.8],['s',4,.8,8,3],['g',8,.8],['g',7,10],['g',10,.7],['k',40,14,.8],['s',4,.8,9,3.4],['g',8,.8],['g',5,6.5],['g',16,.6]]},
 bob:{art:'eis',c:'#dff1fb',r:1.32,mu:.014,luft:.0085,p:[['g',5,.8],['g',7,4.5],['k',75,11,2],['k',-120,9,3],['g',6,1.6],['k',400,6.5,5.6],['g',10,4.6],['k',-90,9,1.6],['k',-400,6.5,5.6],['k',70,10,1.4],['g',9,1.5],['g',16,.6]]},
 rodel:{art:'schnee',c:'#f4f9ff',breit:4.8,mu:.03,luft:.0095,p:[['g',6,1],['g',20,5],['k',26,40,4],['s',5,1,11,4.6],['g',14,2.6],['k',-48,34,6.2],['g',6,1.4],['s',5,1.1,13,5.2],['g',10,1.8],['k',34,36,4],['g',10,1.8],['g',16,.8]]}};
export const KURS=Object.fromEntries(Object.entries(KURSE).map(([k,v])=>['S_'+k,{...v,p:()=>laeufer(.2,v.p)}]));
const bahnDef=k=>BAHN[k]??KURS[k];
const FERTIG={};
/* Fahrweg: alle 12 cm ein Punkt mit Richtung, Seite und Krümmung */
export function weg(T,k){if(FERTIG[k])return FERTIG[k];const roh0=bahnDef(k).p(),c=new T.CatmullRomCurve3(roh0.map(p=>new T.Vector3(p[0],p[1],p[2])),false,'centripetal');c.arcLengthDivisions=1200;const L=c.getLength(),n=Math.round(L/.12),P=c.getSpacedPoints(n),t=[],s=[],h=[],kr=[];const o=new T.Vector3(0,1,0);
  for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],d=b.clone().sub(a).normalize();t.push(d);const q=new T.Vector3().crossVectors(d,o);q.lengthSq()<1e-4?q.copy(s.at(-1)??new T.Vector3(1,0,0)):q.normalize();s.push(q);h.push(new T.Vector3().crossVectors(q,d).normalize())}
  /* Krümmung in der Waagerechten, geglättet: plus heißt Rechtskurve */
  const w=t.map(d=>Math.atan2(d.x,-d.z)),roh=t.map((_,i)=>{const a=Math.max(0,i-3),b=Math.min(n,i+3);let d=w[b]-w[a];d=Math.atan2(Math.sin(d),Math.cos(d));return d/((b-a)*L/n)});for(let i=0;i<=n;i++){let u=0,m=0;for(let j=-8;j<=8;j++){const v=roh[i+j];if(v!==undefined){u+=v;m++}}kr.push(T.MathUtils.clamp(u/m,-1.2,1.2))}
  /* Sprünge: Meter von Absprung und Landung */
  const spr=[];let j=0;for(const p of roh0)if(p[3]){let e=1e9,b=j;for(let i=j;i<=n;i++){const d=(P[i].x-p[0])**2+(P[i].y-p[1])**2+(P[i].z-p[2])**2;if(d<e){e=d;b=i}else if(d>e+400)break}j=b;p[3]==='L'?spr.push([b*L/n]):spr.at(-1).push(b*L/n)}
  return FERTIG[k]={L,n,P,t,s,h,kr,spr,dl:L/n}}
/* Lücke unter einem Sprung: dort ist keine Rinne */
const luecke=(g,i)=>g.spr.some(([a,b])=>i*g.dl>a+.05&&i*g.dl<b-(b-a)*.28);
/* Ort des Fahrers: x Meter gefahren, w Winkel in der Rinne (0 unten, plus rechts hoch), a Abstand vom Boden der Rinne */
export function stelle(T,k,x,w=0,a=0){const g=weg(T,k),f=Math.min(g.n-1e-4,Math.max(0,x/g.dl)),i=Math.floor(f),u=f-i,v=(l)=>l[i].clone().lerp(l[i+1],u),p=v(g.P),t=v(g.t).normalize(),s=v(g.s).normalize(),h=v(g.h).normalize(),r=bahnDef(k).r;if(bahnDef(k).breit){p.addScaledVector(s,w).addScaledVector(h,a);return{p,t,auf:h,seite:s,kr:g.kr[i]}}const auf=h.clone().multiplyScalar(Math.cos(w)).addScaledVector(s,-Math.sin(w));
  p.addScaledVector(h,r).addScaledVector(auf,-(r-a));return{p,t,auf,seite:s,kr:g.kr[i]+(g.kr[i+1]-g.kr[i])*u}}
/* Querschnitt als Schlauch: innen und außen, damit die Bahn von allen Seiten dick aussieht */
export function rinne(T,k,grob=1){const B=bahnDef(k),g=weg(T,k),schritt=Math.max(1,Math.round((B.art==='nass'?2:3)*grob)),bog=B.art==='schnee'?.85:B.art==='eis'?1.75:1.65,m=B.p&&KURS[k]?grob>1.8?8:12:grob>1.5?5:9,d=B.art==='schnee'?.16:.05,Pr=[];
  for(let i=0;i<=m;i++){const a=-bog+2*bog*i/m;Pr.push([Math.sin(a)*B.r,B.r-Math.cos(a)*B.r,0])}for(let i=m;i>=0;i--){const a=-bog+2*bog*i/m;Pr.push([Math.sin(a)*(B.r+d),B.r-Math.cos(a)*(B.r+d),1])}
  const pos=[],idx=[],K=Pr.length;let z=0;for(let i=0;i<=g.n;i+=schritt){const j=Math.min(g.n,i+schritt>g.n?g.n:i),p=g.P[j],s=g.s[j],h=g.h[j];for(const[x,y]of Pr)pos.push(p.x+s.x*x+h.x*y,p.y+s.y*x+h.y*y,p.z+s.z*x+h.z*y);z++}
  for(let i=0;i<z-1;i++)if(!luecke(g,i*schritt)&&!luecke(g,(i+1)*schritt))for(let j=0;j<K;j++){const a=i*K+j,b=i*K+(j+1)%K,c=a+K,e=b+K;idx.push(a,b,c,b,e,c)}
  const f=new T.BufferGeometry;f.setAttribute('position',new T.Float32BufferAttribute(pos,3));f.setIndex(idx);f.computeVertexNormals();return f}
/* Streifen am Boden der Rinne: Wasser oder Eisspur */
export function streifen(T,k,b,y,grob=1){const g=weg(T,k),st=Math.max(1,Math.round(3*grob)),pos=[],idx=[];let z=0;for(let i=0;i<=g.n;i+=st){const p=g.P[i],s=g.s[i],h=g.h[i];for(const x of[-b,0,b]){const q=y+(x?.012+x*x/(2*bahnDef(k).r):0);pos.push(p.x+s.x*x+h.x*q,p.y+s.y*x+h.y*q,p.z+s.z*x+h.z*q)}z++}for(let i=0;i<z-1;i++)if(!luecke(g,i*st)&&!luecke(g,(i+1)*st))for(const j of[0,1]){const a=i*3+j;idx.push(a,a+1,a+3,a+1,a+4,a+3)}const f=new T.BufferGeometry;f.setAttribute('position',new T.Float32BufferAttribute(pos,3));f.setIndex(idx);f.computeVertexNormals();return f}
/* Bunte Kante links und rechts oben an der Rinne */
export function kante(T,k,d,grob=1,von=0,bis=1e9){const g=weg(T,k),B=bahnDef(k),bog=B.art==='eis'?1.75:1.65,st=Math.round(5*grob),l=[];for(let i=0;i<=g.n;i+=st)if(i*g.dl>=von&&i*g.dl<=bis)l.push(g.P[i].clone().addScaledVector(g.s[i],d*Math.sin(bog)*(B.r+.025)).addScaledVector(g.h[i],B.r-Math.cos(bog)*(B.r+.025)));return new T.TubeGeometry(new T.CatmullRomCurve3(l),l.length*2,.04,5)}
/* Sterne auf der Strecke, für den Schneeberg dazu Tore und Hütchen. w ist der Winkel in der Rinne, auf der Piste Meter zur Seite */
export function aufbau(T,k){const g=weg(T,k),B=bahnDef(k),im=x=>g.spr.find(([a,b])=>x>a-1.5&&x<b+2.5),sterne=[],tore=[],huete=[];
  if(B.breit){const N=Math.floor((g.L-26)/12.5);let d=1;for(let i=0;i<N;i++){const x=14+i*12.5;if(im(x)||im(x+3))continue;const u=d*(1.3+(i%3)*.45);d=-d;tore.push({x,w:u});sterne.push({x:x+.1,w:u});if(!im(x+6)){huete.push({x:x+6.2,w:u*.2-d*.2},{x:x+5.4,w:-u*1.25});if(i%2)huete.push({x:x+1,w:-u})}}for(const[a,b]of g.spr)sterne.push({x:(a+b)/2,w:0,hoch:1})}
  else{const N=10,von=g.L*.08,bis=g.L*.93,A=Math.min(.75,.5/B.r+.25);for(let i=0;i<N;i++){let x=von+(bis-von)*i/(N-1);const q=im(x);if(q)x=(q[0]+q[1])/2;sterne.push({x,w:q?0:T.MathUtils.clamp(Math.atan(-49*g.kr[Math.min(g.n,Math.round(x/g.dl))]*.62/9.8)+(i%2?-1:1)*A*(i%3===2?.4:.8),-1,1),hoch:q?1:0})}}
  return{sterne:sterne.sort((a,b)=>a.x-b.x),tore,huete}}
/* Fahrgefühl: Gefälle treibt, Reibung und Luft bremsen, im Auslauf Wasser oder Schnee */
export const TEMPO={nass:{mu:.045,luft:.026,min:1.6},eis:{mu:.014,luft:.012,min:2},schnee:{mu:.03,luft:.022,min:1.6}};
/* Ein Zeitschritt. s: x Meter, v Tempo, w Lage quer, wv Tempo quer, lenk -1..1, luft Flug, a Höhe über der Bahn */
export function schritt(T,k,s,dt){const B=bahnDef(k),g=weg(T,k),q=TEMPO[B.art],breit=B.breit;if(s.luft){const f=s.luft;f.t+=dt;const u=Math.min(1,f.t/f.T);s.x=f.x0+(f.x1-f.x0)*u;const y=f.y0+f.vy*f.t-3.75*f.t*f.t;s.a=Math.max(0,y-stelle(T,k,s.x).p.y);if(breit){s.wv+=((s.lenk||0)*3-s.wv)*Math.min(1,dt*2);s.w=T.MathUtils.clamp(s.w+s.wv*dt,-breit+.5,breit-.5)}else s.w+=(0-s.w)*Math.min(1,dt*2);if(u>=1){s.luft=null;s.a=0;s.wv*=.4;s.gelandet=1}return false}
  const o=stelle(T,k,s.x),rest=g.L-s.x,x0=s.x;let a=9.8*(-o.t.y-B.mu*Math.hypot(o.t.x,o.t.z))-B.luft*s.v*s.v;s.v=Math.max(q.min+.9,s.v+a*dt);const aus=B.art==='nass'?4:9;if(rest<aus)s.v=Math.max(.9,s.v*Math.exp(-dt*(B.art==='nass'?2.6:1.5)));s.x=Math.min(g.L,s.x+s.v*dt);
  if(breit){/* Schlitten: lenkt träge, kantet und rutscht nach */const soll=(s.lenk||0)*Math.min(5.2,1.6+s.v*.45)-s.v*s.v*o.kr*.12;s.wv+=(soll-s.wv)*Math.min(1,dt*3.4);s.w+=s.wv*dt;if(Math.abs(s.w)>breit-.5){s.w=Math.sign(s.w)*(breit-.5);s.wv*=-.25;s.v*=1-dt*1.2}}
  else{/* Rinne: schwingt wie ein Pendel, Fliehkraft drückt nach außen */const n=Math.max(1,Math.ceil(dt/.016)),d=dt/n;for(let i=0;i<n;i++){const F=-s.v*s.v*o.kr*.62+(s.lenk||0)*(6.6+s.v*.35);s.wv+=((F*Math.cos(s.w)-9.8*Math.sin(s.w))/Math.max(.55,B.r)-s.wv*1.5)*d;s.w+=s.wv*d;if(Math.abs(s.w)>1.25){s.w=Math.sign(s.w)*1.25;s.wv*=-.15}}}
  const sp=g.spr.find(([a])=>x0<a&&s.x>=a);if(sp){const p0=stelle(T,k,sp[0]).p,p1=stelle(T,k,sp[1]).p,D=Math.hypot(p1.x-p0.x,p1.z-p0.z),T1=T.MathUtils.clamp(D/s.v,.85,1.55);s.luft={x0:sp[0],x1:sp[1],t:0,T:T1,y0:p0.y,vy:(p1.y-p0.y+3.75*T1*T1)/T1};s.x=sp[0];s.abflug=1}
  return s.x>=g.L-.05}
