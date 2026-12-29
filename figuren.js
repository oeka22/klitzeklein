/* Figuren im gezeichneten Stil: Material mit zwei harten Farbtönen und Umriss, Kopfform, Gesichter und Frisuren.
   Eigener Stil, keine Nachbauten bekannter Figuren. Das alte Aussehen liegt im Zweig archiv/altes-figurendesign.
   Einheit für Kopf und Haar: Kopfradius 1. Das Spiel gibt T (three.js) hinein */
export function figurenBau({T,klein,quest}){
const PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z),ss=T.MathUtils.smoothstep,mix=(a,b,t)=>a+(b-a)*t,col=c=>c?.isColor?c:new T.Color(c),mc=(a,b,t)=>col(a).clone().lerp(col(b),t);
const interp=(X,Y,x)=>{// monotone weiche Kurve
 let i=0;while(i<X.length-2&&(X[0]<X[1]?x>X[i+1]:x<X[i+1]))i++;const t=(x-X[i])/(X[i+1]-X[i]),h=X[i+1]-X[i],m=j=>j<=0?(Y[1]-Y[0])/(X[1]-X[0]):j>=X.length-1?(Y.at(-1)-Y.at(-2))/(X.at(-1)-X.at(-2)):(Y[j+1]-Y[j-1])/(X[j+1]-X[j-1]),a=m(i)*h,b=m(i+1)*h;return(2*t**3-3*t*t+1)*Y[i]+(t**3-2*t*t+t)*a+(-2*t**3+3*t*t)*Y[i+1]+(t**3-t*t)*b};
/* ---- Material: zwei harte Töne ohne weiche Schatten, eckige Glanzlichter im Haar, Umriss im selben Netz (Art über 5).
   Das Licht der Szene bestimmt nur, wie hell und wie warm alles ist, nie dunkler als etwa die Hälfte */
const LICHT=`
#include <common>
#include <packing>
#include <lights_pars_begin>
vec3 licht(vec3 p){vec3 e=ambientLightColor;
#if NUM_HEMI_LIGHTS>0
 e+=mix(hemisphereLights[0].groundColor,hemisphereLights[0].skyColor,.8)*1.5;
#endif
#if NUM_DIR_LIGHTS>0
 e+=directionalLights[0].color;
#endif
#if NUM_POINT_LIGHTS>0
 IncidentLight il;for(int i=0;i<NUM_POINT_LIGHTS;i++){getPointLightInfo(pointLights[i],p,il);e+=il.color*.6;}
#endif
 e*=.3183;float m=max(e.r,max(e.g,e.b));e=mix(e,vec3(m),.45)/max(m,.01);return e*clamp(m,.55,1.);}
vec3 richt(){
#if NUM_DIR_LIGHTS>0
 return directionalLights[0].direction;
#else
 return normalize(vec3(-.3,.6,.8));
#endif
}`;
const FIGMAT=new T.ShaderMaterial({lights:true,fog:true,side:T.DoubleSide,toneMapped:false,uniforms:T.UniformsUtils.merge([T.UniformsLib.lights,T.UniformsLib.fog,{rk:{value:1}}]),vertexShader:`
attribute vec3 color;attribute vec4 h;uniform float rk;varying vec3 vC;varying vec4 vH;varying vec3 vN,vP;
#include <common>
#include <fog_pars_vertex>
void main(){vC=color;vH=h;vN=normalize(normalMatrix*normal);vec4 mvPosition=modelViewMatrix*vec4(position,1.);
 if(h.w>5.){float k=h.w<9.5?mix(1.15,.5,smoothstep(.55,1.,h.x)):1.;mvPosition.xyz+=vN*min(-mvPosition.z*rk*${quest?'.0021':'.0033'}/projectionMatrix[1][1],.0062*length(modelViewMatrix[0].xyz))*k;}
 vP=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;if(h.w>5.)gl_Position.z+=.00015*gl_Position.w;
#include <fog_vertex>
}`,fragmentShader:`
varying vec3 vC;varying vec4 vH;varying vec3 vN,vP;${LICHT}
#include <fog_pars_fragment>
float hs(float x){return fract(sin(x*127.1)*43758.5);}
void main(){vec3 E=licht(vP),n=normalize(vN),c;
 if(vH.w>5.){if(dot(n,vP)<0.)discard;c=(pow(vC,vec3(1.6))*vec3(.11,.045,.085)+vec3(.0016,.0006,.0016))*E;}
 else{if(!gl_FrontFacing)n=-n;vec3 b=vC;float nl=dot(n,richt()),w=fwidth(nl)*.8+.004,li=smoothstep(.1-w,.1+w,nl);
  vec3 s1=vH.w<-.5?pow(b,vec3(1.35))*vec3(.68,.52,.75):pow(b,vec3(1.22))*vec3(.83,.56,.72),s2=pow(b,vec3(1.45))*vec3(.62,.36,.6);
  c=mix(mix(s2,s1,smoothstep(-.55-w,-.55+w,nl)),b,li);
  if(vH.w<-.5&&vH.w>-1.5){float u=vH.x,s=vH.y,q=floor(vH.z*97.+.5)/97.,su=u+s*.05*(q>.5?1.:-1.),k=floor((s+.62)*3.6),f=fract((s+.62)*3.6),on=step(.12,hs(q*9.+k))*step(0.,k)*step(k,3.5),hh=mix(.016,.04,hs(q*5.+k*3.)),c0=.57+.02*hs(q*3.+k),fw=fwidth(su)+.004;
   float gl=on*smoothstep(.0,.06,f-.12)*smoothstep(.0,.06,.9-f)*(1.-smoothstep(hh,hh+fw,abs(su-c0)))*smoothstep(.09,.03,fw);c=mix(c,mix(b,vec3(1.),.82),gl*step(.0,nl));}
  c*=E;}
 gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
#include <fog_fragment>
}`});
/* Gesicht: liegt auf dem Kopf. Zweiter Teil (h=1) sind nur Wimpern und Brauen, sie scheinen durch den Pony wie in gezeichneten Bildern */
const gesichtMat=map=>{const m=new T.ShaderMaterial({lights:true,fog:true,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:T.UniformsUtils.merge([T.UniformsLib.lights,T.UniformsLib.fog,{bild:{value:null},vorn:{value:1}}]),vertexShader:`
attribute float h;varying vec3 vN,vP;varying vec2 vU;varying float vH;uniform float vorn;
#include <common>
#include <fog_pars_vertex>
void main(){vU=uv;vH=h;vN=normalize(normalMatrix*normal);vec4 mvPosition=modelViewMatrix*vec4(position,1.);vP=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;
 if(h>.5){vec4 q=mvPosition;q.xyz*=1.-min(.4,.095*length(modelViewMatrix[0].xyz)/max(.05,length(q.xyz)));vec4 e=projectionMatrix*q;gl_Position.z=vorn>.5?e.z/e.w*gl_Position.w:2.*gl_Position.w;}
#include <fog_vertex>
}`,fragmentShader:`
varying vec3 vN,vP;varying vec2 vU;varying float vH;uniform sampler2D bild;${LICHT}
#include <fog_pars_fragment>
void main(){vec4 t=texture2D(bild,vU);vec3 n=normalize(vN);if(vH>.5){if(dot(n,normalize(-vP))<.2)discard;t.a*=.85;}if(t.a<.004)discard;
 float nl=dot(n,richt()),w=fwidth(nl)*.8+.004;gl_FragColor=vec4(t.rgb*mix(vec3(.72,.62,.8),vec3(1.),smoothstep(.1-w,.1+w,nl))*licht(vP),t.a);
#include <colorspace_fragment>
#include <fog_fragment>
}`});m.uniforms.bild.value=map;Object.defineProperty(m,'map',{get:()=>m.uniforms.bild.value,set:x=>{m.uniforms.bild.value=x}});return m};
const ohneRand=function(){const g=this.geometry;g.setDrawRange(0,g.index.count/2)},mitRand=function(){this.geometry.setDrawRange(0,Infinity)};
/* Sammler für ein Netz mit Farben. mesh() hängt den Umriss als zweite, umgedrehte Hülle an: ein Zeichenaufruf je Teil */
class G{constructor(){this.p=[];this.n=[];this.c=[];this.h=[];this.i=[]}
 add(g,c,m,art=0){const P=g.attributes.position,N=g.attributes.normal,Q=g.attributes.color,H=g.attributes.h,o=this.p.length/3,v=V(0,0,0),nm=m&&new T.Matrix3().getNormalMatrix(m),f=typeof c==='function'?c:null,k=f||!c?null:col(c);
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const q=f?f(v.x,v.y,v.z,i):k??{r:Q.getX(i),g:Q.getY(i),b:Q.getZ(i)};if(m)v.applyMatrix4(m);this.p.push(v.x,v.y,v.z);this.c.push(q.r,q.g,q.b);v.fromBufferAttribute(N,i);if(nm)v.applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);if(H)this.h.push(H.getX(i),H.getY(i),H.getZ(i),H.getW(i));else this.h.push(0,0,0,art)}
  if(g.index)for(const i of g.index.array)this.i.push(i+o);else for(let i=0;i<P.count;i++)this.i.push(i+o);return this}
 geo(k=1,dy=0,dx=0,rand=false){const n=this.p.length/3,z=rand?2:1,g=new T.BufferGeometry,F=(a,q,b)=>{const A=new Float32Array(q.length*z);A.set(q);if(rand)A.set(q,q.length);g.setAttribute(a,new T.BufferAttribute(A,b));return A},p=F('position',this.p,3);F('normal',this.n,3);F('color',this.c,3);const h=F('h',this.h,4);
  for(let i=0;i<p.length;i+=3){p[i]=(p[i]-dx)*k;p[i+1]=(p[i+1]-dy)*k;p[i+2]*=k}const l=this.i.length,I=new(n*z<65536?Uint16Array:Uint32Array)(l*z);I.set(this.i);if(rand){for(let i=n*4+3;i<n*8;i+=4)h[i]+=10;for(let i=0;i<l;i++)I[l+i]=this.i[i]+n}
  g.setIndex(new T.BufferAttribute(I,1));return g}
 mesh(k=1,dy=0,dx=0){const m=new T.Mesh(this.geo(k,dy,dx,true),FIGMAT);m.castShadow=true;/* Schatten ohne Umriss-Hülle */m.onBeforeShadow=ohneRand;m.onAfterShadow=mitRand;return m}}
const M4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz));
const KU=new T.SphereGeometry(1,...(klein?[12,9]:[20,14])),KS=new T.SphereGeometry(1,...(klein?[8,6]:[9,7])),kug=(g,x,y,z,r,c,s=[1,1,1],e=[0,0,0],sm)=>g.add(sm?KS:KU,c,M4(x,y,z,...e,r*s[0],r*s[1],r*s[2]));
const netz=(g,f,nu,nv,c,o={})=>{const pos=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)pos.push(...f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(...(o.um?[a,a+1,b,a+1,b+1,b]:[a,b,a+1,a+1,b,b+1]))}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setIndex(ix);q.computeVertexNormals();
 if(o.zu){const N=q.attributes.normal;for(let i=0;i<=nu;i++){const a=i*(nv+1),b=a+nv,v=V(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();N.setXYZ(a,...v);N.setXYZ(b,...v)}}
 return g.add(q,typeof c==='function'?(x,y,z,i)=>c(Math.floor(i/(nv+1))/nu,(i%(nv+1))/nv):c)};
const kurve=p=>new T.CatmullRomCurve3(p.map(q=>Array.isArray(q)?V(...q):q),false,'centripetal');
/* Schlauch, rund oder oval, w(u) Breite, d(u) Tiefe */
const rohr=(g,pts,w,d,c,o={})=>{const cu=kurve(pts),N=o.n??24,M=o.m??16,R=V(...(o.ref??[0,0,1])),W=typeof w==='function'?w:()=>w,D=typeof d==='function'?d:()=>d;const fr=[];for(let i=0;i<=N;i++){const t=cu.getTangent(i/N),b=t.clone().cross(R).normalize(),n=b.clone().cross(t).normalize();fr.push([cu.getPoint(i/N),b,n])}
 return netz(g,(u,v)=>{const[p,b,n]=fr[Math.round(u*N)],a=v*PI*2;return[p.x+b.x*Math.cos(a)*W(u)+n.x*Math.sin(a)*D(u),p.y+b.y*Math.cos(a)*W(u)+n.y*Math.sin(a)*D(u),p.z+b.z*Math.cos(a)*W(u)+n.z*Math.sin(a)*D(u)]},N,M,c,{zu:1})};
/* Haarsträhne: spitz, nach außen gewölbt, liegt am Kopf an. h trägt [Länge, Seite, Zufall, Art] für die Glanzlichter */
let saat=1;const zuf=()=>{saat=(saat*16807)%2147483647;return saat/2147483647};
const blatt=(g,pts,w,o={})=>{const cu=kurve(pts),N=Math.max(7,Math.round((o.n??26)*(klein?.34:.42))),M=klein?6:8,d=(o.d??.3)*w,c0=V(...(o.c0??[0,-.05,-.1])),krm=o.kr??.42,pos=[],hh=[],ix=[],f0=o.f0??.45,pw=o.pw??2.2,seed=Math.floor(zuf()*97)/97;let pn=null;for(let i=0;i<=N;i++){const u=i/N,p=cu.getPoint(u),t=cu.getTangent(u),n=o.nn?V(...o.nn):p.clone().sub(c0);n.addScaledVector(t,-n.dot(t));if(n.lengthSq()<1e-6&&pn)n.copy(pn);n.normalize();if(pn&&n.dot(pn)<0)n.negate();pn=n;const b=t.clone().cross(n),W=w*Math.min(1,f0+u*(o.auf??1.5))*Math.pow(Math.max(0,1-Math.pow(u,pw)),o.sp??.85)+.0012;
  for(let j=0;j<M;j++){const k=j/M*PI*2,s=Math.cos(k),q=Math.sin(k),x=s*W,h=q*(q>0?d:.35*d)*Math.min(1,W/w*1.3)-krm*x*x;const P=p.clone().addScaledVector(b,x).addScaledVector(n,h);pos.push(P.x,P.y,P.z);hh.push(u,s,seed,q>-.1&&o.gl!==0?-1:-2);if(i<N){const A=i*M+j,B=i*M+(j+1)%M;ix.push(A,A+M,B,B,A+M,B+M)}}}
 const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setAttribute('h',new T.Float32BufferAttribute(hh,4));q.setIndex(ix);q.computeVertexNormals();const A=col(o.c),B=col(o.c2??o.c),D=col(o.c3??o.c);const R=[];for(let i=0;i<=N;i++)R.push(A.clone().lerp(D,(1-ss(i/N,.0,.3))*(o.wz??.5)).lerp(B,ss(i/N,o.ab??.55,1)*(o.st??.8)));return g.add(q,(x,y,z,i)=>R[Math.floor(i/M)])};
/* ---- Kopf: runder Schädel, breiter weicher Kiefer */
const KY=[1.03,.95,.75,.45,.12,-.15,-.4,-.58,-.71,-.8,-.86,-.895,-.91],KW=[.001,.36,.68,.88,.93,.92,.865,.775,.655,.52,.37,.2,.001],KF=[.0,.36,.66,.85,.88,.865,.84,.815,.785,.755,.715,.67,.6],KB=[.0,.45,.8,.98,1,.93,.74,.5,.22,-.02,-.22,-.36,-.45];
/* Punkt auf der Einheitskugel -> Punkt am Kopf mit Radius R */
const kopfForm=(x,y,z,R)=>{const l=Math.hypot(x,y,z)||1;y=y/l*(y>0?1.03:.91);const w=Math.max(.001,interp(KY,KW,y)),f=interp(KY,KF,y),b=interp(KY,KB,y),zc=(f-b)/2,q=Math.hypot(x,z)||1,s=x/q,c=z/q;let Z=zc+(f-zc)*Math.sign(c)*Math.pow(Math.abs(c),.82);if(c>0)Z+=.04*Math.exp(-((s*w)**2)/.0035-((y+.44)**2)/.004);return[s*w*R,y*R,Z*R]};
/* ---- Gesichter. sx, sy: Augenform, d: Drehung (plus = außen tiefer), rund: runde Lichter statt Stern, halb: halb geschlossen, punkt: Knopfaugen,
   b: Brauen [innen, Mitte, außen, Dicke] */
const GES={klar:{},kuller:{sx:1.05,sy:1.05,rund:1,b:[-410,-480,-440,14]},mandel:{sx:1.1,sy:.74,d:-.13,wi:1,b:[-300,-370,-370,16]},traum:{halb:1,b:[-300,-352,-300,14]},sanft:{sx:1.04,sy:.84,d:.17,fleck:1,rund:1,b:[-400,-400,-300,14]},knopf:{punkt:1,backe:1,b:[-270,-320,-280,20]},frech:{sx:1.04,sy:.76,d:-.17,b:[-215,-330,-400,34],pflaster:1},sprossen:{sx:.9,sy:.9,rund:1,spr:1,b:[-320,-385,-340,26]}};
const bilder={},FB=2040,FH=1800,FS=1140,HEX=c=>'#'+c.getHexString(),dk=(c,f)=>HEX(col(c).clone().multiplyScalar(Math.pow(f,1.6))),hl=(c,f)=>{const a=col(c),b=a.clone().convertLinearToSRGB().lerp(new T.Color(1,1,1),f);return HEX(b.convertSRGBToLinear())};
function gesicht(eye,brow,eyes,mou,skin,typ,man){const key=[eye,brow,eyes,mou,skin,typ,man].join();if(bilder[key])return bilder[key];const G0=GES[typ]??GES.klar,fk=quest?.3:klein?.35:.44,c=document.createElement('canvas');c.width=Math.round(FB*fk);c.height=Math.round((FH+FS/2)*fk);const g=c.getContext('2d');
 const ink='#1d1420',linie=dk(skin,.62),haar=dk(brow,.72),K=1200,X=x=>(x+.85)*K,Y=y=>(.5-y)*K,i0=dk(eye,.38),i1=eye,i2=(()=>{const z={};col(eye).getHSL(z,T.SRGBColorSpace);return HEX(new T.Color().setHSL(z.h,Math.min(1,z.s*1.25+.08),Math.min(.86,z.l*.45+.56),T.SRGBColorSpace))})();let nur=0;
 const P=(f,fill,st,w)=>{if(nur&&fill!==ink&&fill!==haar&&st!==ink)return;g.beginPath();f();if(fill&&(!nur||fill===ink||fill===haar)){g.fillStyle=fill;g.fill()}if(st&&(!nur||st===ink)){g.strokeStyle=st;g.lineWidth=w;g.stroke()}};
 const augen=()=>{for(const s of[-1,1]){g.save();g.translate(X(s*.4275),Y(-.225));g.scale(s*1.1,1.1);
  if(!nur){g.save();g.translate(-10,318);g.scale(.9,.42);const bl=g.createRadialGradient(0,0,10,0,0,210),q=G0.backe?1.5:man?.75:1;bl.addColorStop(0,`rgba(255,100,115,${.44*q})`);bl.addColorStop(.6,`rgba(255,115,125,${.2*q})`);bl.addColorStop(1,'rgba(255,120,130,0)');g.fillStyle=bl;g.fillRect(-220,-220,440,440);g.restore();
   if(!man&&!G0.spr)for(const x of[-40,-4,32])P(()=>{g.moveTo(x+10,300);g.lineTo(x-8,340)},null,'rgba(214,84,96,.7)',8);
   if(G0.spr)for(const[x,y,q]of[[-150,300,13],[-96,346,15],[-40,300,13],[14,350,15],[70,304,14],[124,344,13]])P(()=>g.arc(x,y,q,0,7),dk(skin,.68));if(G0.fleck&&s>0)P(()=>g.arc(120,316,17,0,7),ink);
   if(G0.pflaster&&s<0){g.save();g.translate(60,350);g.rotate(.4);P(()=>g.roundRect(-92,-34,184,68,34),'#ffe2ae','#c98f58',9);P(()=>g.rect(-34,-28,68,56),'#f0b878');g.restore()}}
  const au2=['traurig','wut','gross','schiel'].includes(eyes);
  if(eyes==='herz'){P(()=>{g.moveTo(4,235);g.bezierCurveTo(-310,20,-150,-250,4,-95);g.bezierCurveTo(180,-250,320,20,4,235)},'#f2446a',ink,14);P(()=>g.ellipse(-90,-60,38,54,.5,0,7),'#ffffffd0')}
  else if(eyes==='cool'){P(()=>g.roundRect(-270,-150,560,330,120),ink);P(()=>{g.moveTo(-150,-112);g.lineTo(-40,-112);g.lineTo(-140,120);g.lineTo(-206,120)},'#ffffff55');P(()=>{g.moveTo(-250,-70);g.lineTo(-390,-70)},null,ink,44)}
  else if(eyes==='schlapp'){P(()=>{g.moveTo(-210,40);g.quadraticCurveTo(10,110,250,20)},null,ink,40);P(()=>{g.moveTo(-120,170);g.quadraticCurveTo(20,220,170,150)},null,linie,14)}
  else if(eyes==='froh')P(()=>{g.moveTo(-205,110);g.quadraticCurveTo(10,-230,240,95);if(!man){g.lineTo(300,56)}},null,ink,44);
  else if(eyes==='bah')P(()=>{g.moveTo(200,-110);g.lineTo(-130,30);g.lineTo(200,160)},null,ink,42);
  else if(eyes==='zu'){P(()=>{g.moveTo(-215,60);g.quadraticCurveTo(15,230,250,46)},null,ink,40);if(!man)for(const[x,y]of[[130,146],[205,96]])P(()=>{g.moveTo(x,y);g.lineTo(x+44,y+58)},null,ink,24)}
  else if(G0.punkt){const q=eyes==='gross'?1.25:1,x=eyes==='schiel'?-70:0;P(()=>g.ellipse(x,20,112*q,152*q,0,0,7),ink);P(()=>g.ellipse(x,92*q,72*q,56*q,0,0,7),i1);P(()=>g.ellipse(x-s*38,-46,40,52,0,0,7),'#fff');P(()=>g.ellipse(x+s*40,64,16,20,0,0,7),'#ffffffdd')}
  else if(G0.halb&&eyes==='auf'){const auf=()=>{g.moveTo(-228,28);g.bezierCurveTo(-150,-74,-40,-104,70,-98);g.bezierCurveTo(170,-92,236,-40,244,44);g.bezierCurveTo(230,130,130,176,0,174);g.bezierCurveTo(-120,166,-190,110,-228,28)};
   if(!nur){g.save();g.beginPath();auf();g.clip();g.fillStyle='#fffdfd';g.fillRect(-400,-300,800,600);const ix=-4,gr=g.createLinearGradient(0,-120,0,180);gr.addColorStop(0,'#1c1220');gr.addColorStop(.36,i0);gr.addColorStop(.42,i1);gr.addColorStop(1,i2);P(()=>g.ellipse(ix,14,158,184,0,0,7),gr,'#20121c',15);P(()=>g.ellipse(ix,30,54,62,0,0,7),dk(eye,.2),i2,9);P(()=>g.ellipse(ix-s*52,-46,30,32,0,0,7),'#fff');P(()=>g.ellipse(ix+s*62,104,14,16,0,0,7),'#ffffffdd');g.fillStyle='rgba(70,40,90,.25)';g.fillRect(-400,-300,800,238);g.restore()}
   P(()=>{g.moveTo(-256,54);g.bezierCurveTo(-170,-110,-50,-168,80,-160);g.bezierCurveTo(180,-154,238,-118,266,-76);g.lineTo(334,-96);g.lineTo(306,-40);g.lineTo(340,-20);g.quadraticCurveTo(318,40,272,92);g.bezierCurveTo(262,4,190,-64,70,-74);g.bezierCurveTo(-60,-80,-160,-34,-256,54)},ink);
   P(()=>{g.moveTo(-30,190);g.quadraticCurveTo(90,196,180,146)},null,linie,10);P(()=>{g.moveTo(-170,-176);g.quadraticCurveTo(-30,-240,130,-222)},null,linie,9)}
  else{g.save();g.rotate(G0.d??0);g.scale(G0.sx??1,G0.sy??1);const w=man?232:250,h=man?258:286,q=eyes==='gross'?.7:1,ix=eyes==='schiel'?-105:-18,iw=w*.7875*q,ih=h*.915*q;
   const weiss=()=>{g.moveTo(-w-6,-40);g.bezierCurveTo(-w*.8,-h*.86,-40,-h*.98,70,-h*.93);g.bezierCurveTo(w*.85,-h*.8,w*1.08,-h*.3,w*1.02,60);g.bezierCurveTo(w*.9,h*.72,w*.4,h*.92,-10,h*.93);g.bezierCurveTo(-w*.62,h*.9,-w*.95,h*.4,-w-6,-40)};
   if(!nur){g.save();g.beginPath();weiss();g.clip();g.fillStyle='#fffdfd';g.fillRect(-400,-400,800,800);const sg=g.createLinearGradient(0,-h,0,-h*.35);sg.addColorStop(0,'#b7a9c9');sg.addColorStop(1,'#fffdfd');g.fillStyle=sg;g.fillRect(-400,-400,800,400);
    const iris=()=>g.ellipse(ix,0,iw,ih,0,0,7);g.save();g.beginPath();iris();g.clip();const gr=g.createLinearGradient(0,-ih,0,ih);gr.addColorStop(0,'#140c16');gr.addColorStop(.3,'#1c1018');gr.addColorStop(.52,i0);gr.addColorStop(.74,i1);gr.addColorStop(1,i2);g.fillStyle=gr;g.fillRect(-400,-400,800,800);
    for(let k=-6;k<=6;k++){const a=k*.2,l=.62+.14*((k*7)%3);P(()=>{g.moveTo(ix+Math.sin(a-.05)*iw,Math.cos(a-.05)*ih);g.lineTo(ix+Math.sin(a)*iw*l,Math.cos(a)*ih*l);g.lineTo(ix+Math.sin(a+.05)*iw,Math.cos(a+.05)*ih)},i0+'99')}
    P(()=>g.ellipse(ix,40*q,iw*.36,ih*.4,0,0,7),'#120a14');P(()=>g.ellipse(ix,ih*.74,iw*.62,ih*.27,0,0,7),i2);P(()=>g.ellipse(ix,ih*.8,iw*.4,ih*.14,0,0,7),hl(i2,.55));g.restore();P(iris,null,'#160c14',15);
    if(!G0.rund&&!au2){const st=(R,q,dx,dy)=>{for(let i=0;i<=8;i++){const a=i*PI/4,k=i%2?R*q:R*(i%4===0?1.12:.8);g[i?'lineTo':'moveTo'](dx+Math.sin(a)*k,dy-Math.cos(a)*k)}g.closePath()},rand=hl(eye,.45);g.shadowColor=rand;g.shadowBlur=46*fk;P(()=>st(142,.2,ix+4,8),'#fff',rand,17);g.shadowBlur=0;P(()=>st(136,.2,ix+4,8),'#fff')}
    const gz=G0.rund?1.35:1;P(()=>g.ellipse(ix-s*78*q,-h*.46*q,44*gz,50*gz,s*.3,0,7),'#fff');P(()=>g.ellipse(ix-s*122*q,-h*.22*q,17,19,0,0,7),'#fff');P(()=>g.ellipse(ix+s*92*q,h*.42*q,19*gz,25*gz,0,0,7),'#ffffffee');g.restore()}
   P(()=>{g.moveTo(-w-26,-6);g.bezierCurveTo(-w*.9,-h*.82,-70,-h*1.17,70,-h*1.13);g.bezierCurveTo(w*.72,-h*1.08,w*1.08,-h*.66,w*1.16,-h*.24);if(!man){g.lineTo(w*(G0.wi?1.72:1.5),-h*(G0.wi?.62:.36));g.quadraticCurveTo(w*1.36,h*.04,w*1.02,h*.3)}else{g.lineTo(w*1.34,-h*.2);g.quadraticCurveTo(w*1.2,h*.04,w*1.02,h*.2)}g.bezierCurveTo(w*1.04,-h*.3,w*.72,-h*.76,60,-h*.86);g.bezierCurveTo(-60,-h*.9,-w*.78,-h*.6,-w-26,-6)},ink);
   if(!man){P(()=>{g.moveTo(80,-h*1.06);g.lineTo(150,-h*1.36);g.lineTo(158,-h*1.0)},ink);P(()=>{g.moveTo(160,-h*.98);g.lineTo(262,-h*1.13);g.lineTo(232,-h*.8)},ink);P(()=>{g.moveTo(-40,-h*1.06);g.lineTo(-52,-h*1.24);g.lineTo(14,-h*1.08)},ink)}else P(()=>{g.moveTo(130,-h*1.02);g.lineTo(208,-h*1.18);g.lineTo(208,-h*.9)},ink);
   if(!nur){P(()=>{g.moveTo(-60,h*.98);g.quadraticCurveTo(70,h*1.05,w*.72,h*.72)},null,ink,11);if(!man)for(const[x,y]of[[96,.95],[140,.86],[180,.74]])P(()=>{g.moveTo(x,h*y);g.lineTo(x+16,h*y+34)},null,ink,11);P(()=>{g.moveTo(-w*.72,-h*1.06);g.quadraticCurveTo(20,-h*1.48,w*.92,-h*1.02)},null,linie,8)}g.restore()}
  if(eyes==='traurig')P(()=>{g.moveTo(130,250);g.bezierCurveTo(240,420,170,480,122,480);g.bezierCurveTo(60,480,30,410,130,250)},'#8fd8fa','#4aa6dc',8);
  if(eyes!=='cool'){const b0=G0.b??[-380,-450,-425,14],b=eyes==='wut'?[-215,-330,-420,32]:eyes==='traurig'?[-440,-430,-300,20]:eyes==='bah'?[-250,-330,-350,20]:eyes==='gross'?[-450,-520,-470,b0[3]]:b0,d=man?Math.max(b[3]+8,24):b[3],o=man&&!['wut','traurig'].includes(eyes)?35:0;P(()=>{g.moveTo(-190,b[0]+o+8);g.quadraticCurveTo(20,b[1]+o-10,260,b[2]+o);g.quadraticCurveTo(20,b[1]+o+d,-190,b[0]+o+12+d*.6)},haar)}
  g.restore()}};
 g.scale(fk,fk);g.lineCap=g.lineJoin='round';augen();
 g.save();g.translate(X(0),0);const yn=Y(-.52);P(()=>g.ellipse(-4,yn-8,14,17,.3,0,7),'#ffffffb8');P(()=>{g.moveTo(-8,yn+34);g.lineTo(8,yn+40)},null,linie,11);g.translate(0,Y(-.7));
 const rot='#9c2b32',zu='#f0857c',rand='#4a1620';
 if(mou==='lachen'||mou==='luecke'){const f=()=>{g.moveTo(-172,-62);g.bezierCurveTo(-60,-12,70,-16,170,-72);g.bezierCurveTo(196,60,110,176,6,180);g.bezierCurveTo(-104,178,-190,64,-172,-62);g.closePath()};g.save();g.beginPath();f();g.clip();g.fillStyle=rot;g.fillRect(-220,-120,440,330);P(()=>{g.moveTo(-170,200);g.bezierCurveTo(-150,60,-50,40,0,86);g.bezierCurveTo(50,40,150,56,170,200)},zu);if(mou==='luecke'){P(()=>{g.moveTo(-190,-80);g.lineTo(-150,14);g.lineTo(-34,30);g.lineTo(-30,-60)},'#fff');P(()=>{g.moveTo(190,-90);g.lineTo(150,6);g.lineTo(34,28);g.lineTo(30,-60)},'#fff')}g.restore();P(f,null,rand,14)}
 else if(mou==='staunen'){P(()=>g.ellipse(0,20,52,74,.08,0,7),'#a83a3e',rand,13);P(()=>g.ellipse(4,58,34,26,.1,0,7),zu)}
 else if(mou==='grinsen'){const f=()=>{g.moveTo(-160,-40);g.quadraticCurveTo(0,10,168,-66);g.bezierCurveTo(160,96,-90,120,-160,-40);g.closePath()};P(f,'#fff',rand,14);for(const x of[-72,0,72])P(()=>{g.moveTo(x,-14);g.lineTo(x,x?48:66)},null,'#4a162066',8);P(()=>{g.moveTo(160,-92);g.lineTo(186,-44)},null,rand,14)}
 else if(mou==='katze'){P(()=>{g.moveTo(-136,-20);g.quadraticCurveTo(-70,92,0,-6);g.quadraticCurveTo(70,92,136,-20)},null,rand,18);P(()=>{g.moveTo(44,38);g.lineTo(68,92);g.lineTo(94,30)},'#fff',rand,9)}
 else if(mou==='schmoll'){P(()=>{g.moveTo(-84,42);g.quadraticCurveTo(0,-44,84,42)},null,rand,18);P(()=>{g.moveTo(-40,86);g.quadraticCurveTo(0,102,40,86)},null,linie,10)}
 else if(mou==='traurig')P(()=>{g.moveTo(-104,50);g.quadraticCurveTo(0,-50,104,50)},null,rand,17);
 else if(mou==='wut'){P(()=>g.roundRect(-124,-36,248,110,44),'#fff',rand,16);P(()=>{g.moveTo(-116,19);g.lineTo(116,19);for(const x of[-56,0,56]){g.moveTo(x,-30);g.lineTo(x,68)}},null,rand,9)}
 else if(mou==='gaehnen'){P(()=>g.ellipse(0,26,84,100,0,0,7),rot,rand,14);P(()=>g.ellipse(0,82,52,34,0,0,7),zu)}
 else if(mou==='zunge'){P(()=>{g.moveTo(-26,24);g.lineTo(98,12);g.bezierCurveTo(126,180,-6,190,-26,24)},'#ff7a8c',rand,9);P(()=>{g.moveTo(-136,-24);g.quadraticCurveTo(0,66,138,-30)},null,rand,17);P(()=>{g.moveTo(38,44);g.lineTo(44,108)},null,'#d84a68',10)}
 else if(mou==='bah')P(()=>{g.moveTo(-120,24);g.quadraticCurveTo(-80,-40,-40,16);g.quadraticCurveTo(0,72,40,16);g.quadraticCurveTo(80,-40,120,24)},null,rand,16);
 else P(()=>{g.moveTo(-122,-22);g.quadraticCurveTo(4,76,126,-30)},null,rand,16);
 g.restore();
 /* Nur Tusche: Wimpern und Brauen, halb so groß unter dem Gesicht */
 nur=1;g.save();g.translate(0,FH);g.scale(.5,.5);g.beginPath();g.rect(0,0,FB,FS);g.clip();g.translate(0,-Y(.35));augen();g.restore();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return bilder[key]=t}
/* Flächen für das Gesicht, r: Kopfradius */
const flaeche=(()=>{let q;return r=>{if(q)return q;const A=new T.SphereGeometry(1,klein?22:32,klein?20:28,PI/2-1.3,2.6,.9,1.98),P=A.attributes.position,n=P.count,p=[],u=[],h=[],N=[],I=[];const H1=FH+FS/2;for(const z of[0,1])for(let i=0;i<n;i++){const[x,y,Z]=kopfForm(P.getX(i),P.getY(i),P.getZ(i),1);p.push(x*r*1.004,y*r*1.004,Z*r*1.004);const X=(x+.85)/1.7,Y=(.5-y)*1200;u.push(X*(z?.5:1),1-(z?FH+Math.max(2,Math.min(FS-2,Y-180))/2:Math.min(FH-2,Math.max(2,Y)))/H1);h.push(z)}
 for(const z of[0,1])for(const i of A.index.array)I.push(i+z*n);q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('uv',new T.Float32BufferAttribute(u,2));q.setAttribute('h',new T.Float32BufferAttribute(h,1));q.setIndex(I);q.computeVertexNormals();return q}})();
/* ---- Haar. HP: Winkel, Höhe, Abstand -> Punkt am Kopf */
const HP=(a,e,k)=>{const A=a*PI/180,E=e*PI/180;return[Math.sin(A)*Math.cos(E)*1.01*k,.06+Math.sin(E)*1.05*k,Math.cos(A)*Math.cos(E)*1.0*k-.03]};
const P3=p=>p.length===4?p.slice(0,3):HP(...p),DUNKEL={c:'#000'};
// Seitenhaar, das die Wangen rahmt
const WANGE=(mond,s,t,lang=1)=>{mond([[s*58,62,1.1],[s*74,30,1.2],[s*80,4,1.22],[s*1.08,-.3,.6,1],[s*1.03,-.66,.66,1],[s*(lang?.92:1.0),lang?-1.0:-.82,.6,1]],.18,{pw:1.8,f0:.7,auf:.9,sp:1});mond([[s*48,72,1.08],[s*58,44,1.18],[s*59,16,1.235],[s*.87,-.18,.84,1],[s*.83,-.5,.88,1],[s*(lang?.6:.7),lang?-.86:-.68,.86,1]],.2,{pw:1.7,f0:.75,auf:.8,sp:1});mond([[s*62,54,1.12],[s*78,24,1.24],[s*1.17,-.16,.44,1],[s*1.26,-.42,.42,1],[s*1.44,-.6,.46,1]],.11,{pw:2.1});mond([[s*48,50,1.15],[s*54,18,1.24],[s*.74,-.08,.92,1],[s*.7,-.3,.95,1],[s*.6,-.46,.95,1]],.08,{pw:2,gl:0})};
const RAHMEN=(S,mond,tief=-.92,w=.17)=>{for(const s of[-1,1]){S([[s*62,66,1.08],[s*76,34,1.16],[s*86,4,1.17],[s*1.02,-.5,.36,1],[s*.9,tief,.42,1]],w,{f0:.6,pw:2.4});WANGE(mond,s,tief);S([[s*74,60,1.08],[s*96,28,1.16],[s*104,-6,1.17],[s*1.02,-.62,.02,1],[s*1.12,tief-.05,.08,1]],w,{f0:.6})}};
const PONY=(mond,L,S)=>{L.forEach(([a0,a,e,w,b=0,k=1.17],i)=>{k+=(i%4)*.014;mond([[a0,82,1.06],[a0*.6+a*.4,64,1.13+(i%4)*.012],[a*.96,44,k+.012],[a-b*.12,mix(44,e,.5),k+.01],[a+b*.3,mix(44,e,.82),k],[a+b,e-8,k-.015]],w*1.06,{f0:.55,auf:1.1,pw:2.4,sp:1.1});
  if(w>.2){const s=b<0?1:-1;mond([[a0*.8+a*.2,74,1.12+(i%4)*.012],[a*.96+s*3,46,k+.004],[a+s*6,mix(44,e,.55),k-.004],[a+b*.2+s*9,e+5,k-.02]],w*.5,{pw:2.2,sp:1.1});mond([[a0*.8+a*.2,72,1.13+(i%4)*.012],[a*.96-s*2,44,k+.014],[a-s*4,mix(44,e,.5),k+.012],[a+b*.4-s*7,e+1,k-.005]],w*.26,{pw:2,sp:1.1,gl:0})}});
 // dunkle Keile am Scheitel
 for(const[a,e,l]of[[-34,56,20],[-15,60,22],[13,58,24],[31,60,20]])S([[a*.8,e+4,1.17],[a*.9,e-l*.4,1.215],[a,e-l,1.2]],.04,{c:DUNKEL.c,gl:0,n:12,d:.15,pw:1.6,f0:.7})};
/* Stachel: vom Kopf weg, mit Schwung. q: Knick zur Seite */
const ZACKE=(S,a,e,l,w,q=8,h=0)=>{const A=HP(a,e,.98),B=HP(a+q*.2,e,1.12),C=HP(a+q*.6,e-h*.4,1.12+l*.5),D=HP(a+q*1.15,e-h*.8,1.15+l*1.15);S([A,B,C,D].map(p=>[...p,1]),w,{gl:0,n:24,f0:.9,auf:.4,pw:1.5,sp:1.15,nn:[0,.12,1],kr:.25})};
const HINTEN=(S,e=-46,n=9,aus=1.14)=>{for(let i=0;i<n;i++){const a=104+152*i/(n-1);S([[a,64,1.06],[a,26,1.13],[a,-10,1.15],[a+(i%2?5:-5),e,aus]],.27,{f0:.7,gl:0})}};
const pony=(S,mond,h,L)=>{DUNKEL.c=h[2];PONY(mond,L,S)},band=(g,a,b,r,c)=>rohr(g,[a,b],r,r,c,{n:3,m:klein?12:20,ref:[0,0,1]});
const GERADE=[[-16,-60,-2,.27,-4],[16,60,-2,.27,4],[-12,-41,4,.27,-3],[12,41,4,.27,3],[-7,-21,1,.27,3],[7,21,1,.27,-3],[0,0,3,.27,2],[-3,-11,-3,.13,2],[3,30,-2,.13,-2]],
MITTE=[[-3,-62,-10,.29,-8],[3,62,-10,.29,8],[-3,-44,-2,.28,-14],[3,44,-2,.28,14],[-2,-24,14,.25,-20],[2,24,14,.25,20],[-1,-9,24,.17,-14],[1,9,24,.17,14]],
SCHRAEG=[[30,-62,-8,.29,-8],[30,-46,0,.29,-12],[28,-28,6,.28,-14],[27,-8,12,.27,-16],[30,14,18,.23,-14],[34,60,-6,.28,10],[33,44,6,.24,14],[26,-18,-4,.12,-10]];
// Jungen: kurzes Seitenhaar
let ERW=0;/* Erwachsene Männer: Ohren frei */
const KOT=(S,mond,aus=1)=>{if(ERW){for(const s of[-1,1]){S([[s*62,58,1.08],[s*80,32,1.13],[s*88,4,1.12],[s*.95,-.32,.3,1]],.18,{f0:.7});S([[s*84,54,1.08],[s*100,24,1.14],[s*106,-8,1.12],[s*1.0,-.4,-.1,1]],.18,{f0:.7})}return}for(const s of[-1,1]){S([[s*66,60,1.08],[s*82,30,1.15],[s*88,2,1.15],[s*.95,-.38,.34,1]],.17,{f0:.6});S([[s*84,54,1.08],[s*102,24,1.17],[s*108,-6,1.17+.05*aus],[s*(1.02+.16*aus),-.42,-.1,1]],.18,{f0:.6});WANGE(mond,s,0,0)}};
// Korkenzieherlocke nach unten
const LOCKE=(S,x,y,z,l,r,w,n=2.2,ph=0,aus=0)=>{const p=[];for(let i=0;i<=(klein?10:16);i++){const u=i/(klein?10:16),a=ph+u*n*PI*2,k=r*Math.min(1,u*3+.3)*(1-.35*u);p.push([x+Math.sin(a)*k+aus*u,y-l*u,z+Math.cos(a)*k*.8,1])}S(p,w,{n:60,f0:.8,pw:3,sp:1,c0:[x+aus*.5,y-l/2,z],gl:1})};
// Kringel: liegt auf dem Kopf, dreht sich ein, Spitze steht ab
const KRINGEL=(S,a,e,r,w,q=1,k=1.17,e2={})=>{const p=[];for(let i=0;i<=12;i++){const u=i/12,b=-.9+u*4.6,R=r*(1.15-.62*u);p.push([...HP(a+q*Math.sin(b)*R/Math.max(.45,Math.cos(e*PI/180)),e+Math.cos(b)*R-r*.35*u,k+.1*Math.sin(u*PI)),1])}S(p,w,{n:40,f0:.55,pw:2.4,sp:1.1,...e2})};
// Krause Wolke aus vielen kleinen Kugeln
const WOLKE=(S,g,h,c,R,r,n,ok=()=>1)=>{kug(g,...c,R*.96,mc(h[0],h[2],.3));if(klein){n=Math.round(n*.5);r*=1.3}else{n=Math.round(n*.62);r*=1.2}for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,q=Math.sqrt(1-y*y),a=i*2.39996,d=[Math.cos(a)*q,y,Math.sin(a)*q];if(!ok(d))continue;const k=R+.04*Math.sin(i*5.3);kug(g,c[0]+d[0]*k,c[1]+d[1]*k,c[2]+d[2]*k,r*(1+.18*Math.sin(i*3.1)),i%5?h[0]:mc(h[0],h[1],.35),undefined,undefined,1)}};
const FRISUR={
 lang:(S,mond,g,h,bc)=>{for(let i=0;i<13;i++){const d=88+184*i/12,a=d*PI/180,x=Math.sin(a),z=Math.cos(a);S([[d,56,1.06],[d,12,1.17],[x*1.18,-.7,z*.8-.2,1],[x*1.2,-1.5,z*.6-.45,1],[x*(1.16+(i%2)*.14),-2.25-(i%3)*.12,z*.55-.45,1]],.3,{n:34,f0:.7,gl:i%2})}
   RAHMEN(S,mond,-.95,.19);for(const s of[-1,1])S([[s*78,40,1.16],[s*1.12,-.3,.3,1],[s*1.02,-1.0,.46,1],[s*.72,-1.6,.5,1],[s*.66,-2.2,.5,1]],.19,{n:34,f0:.6});pony(S,mond,h,GERADE)},
 zoepfe:(S,mond,g,h,bc)=>{const FARBE=h[2];HINTEN(S,-52);RAHMEN(S,mond,-.86);(DUNKEL.c=FARBE,PONY(mond,[[-14,-58,-4,.29,-10],[14,58,-2,.29,14],[-10,-38,6,.25,-16],[14,36,10,.29,22],[10,20,14,.17,20],[-6,-20,-1,.23,-16],[-2,-9,10,.12,-12],[4,5,-15,.27,-9,1.2]],S));
   S([[-.04,1.08,.2,1],[-.16,1.3,.24,1],[-.02,1.5,.3,1],[.22,1.5,.36,1]],.09,{gl:0,nn:[0,.2,1]});S([[.02,1.08,.18,1],[.16,1.2,.24,1],[.36,1.2,.32,1]],.07,{gl:0,nn:[0,.2,1]});
   // tiefe Zöpfe über den Schultern
   for(const s of[-1,1]){for(const[dx,dz,w,e,k]of[[.0,.02,.24,-2.5,.05],[.14,.0,.2,-2.2,.3],[-.12,.08,.18,-2.3,-.1],[.05,-.14,.2,-2.05,.2]])S([[s*.95,-.62,-.12+dz,1],[s*(1.14+dx*.7),-.74,.02+dz,1],[s*(1.24+dx),-1.2,.18+dz,1],[s*(1.1+dx*1.1),e*.72,.32+dz,1],[s*(1.08+dx+k),e,.36+dz,1]],w,{f0:.5,c0:[s*1.05,-1.2,-1.2],n:32,d:.72,kr:.15});rohr(g,[[s*.98,-.56,-.08],[s*1.07,-.72,-.02]],.17,.17,bc,{n:3,m:klein?12:20,ref:[0,0,1]})}},
 hoch:(S,mond,g,h,bc)=>{HINTEN(S,-34);RAHMEN(S,mond,-.8,.15);pony(S,mond,h,MITTE.map(q=>[...q]));for(const s of[-1,1])for(const[dx,dz,w,e]of[[0,0,.3,-1.15],[.2,.05,.23,-.8],[-.14,.12,.22,-.95],[.06,-.18,.26,-1.0],[.3,-.08,.17,-.45]])S([[s*.84,.72,-.2,1],[s*(1.12+dx*.4),.98,-.18+dz,1],[s*(1.46+dx*.8),.55,-.14+dz,1],[s*(1.5+dx),e*.45,-.08+dz,1],[s*(1.3+dx*1.5),e,.04+dz,1]],w,{n:32,f0:.45,c0:[s*1.3,.1,-.9],d:.72,kr:.15});for(const s of[-1,1])band(g,[s*.86,.75,-.2],[s*.98,.86,-.2],.2,bc)},
 schwanz:(S,mond,g,h,bc)=>{HINTEN(S,-20,9,1.08);for(const[dx,dz,w,e]of[[0,0,.36,-1.35],[.2,.06,.27,-1.0],[-.2,.08,.27,-1.15],[.08,-.14,.3,-.9],[.34,0,.18,-.5]])S([[.3,.9,-.6,1],[.62+dx*.4,1.42,-.7+dz,1],[1.2+dx,1.1,-.7+dz,1],[1.46+dx,.0+e*.2,-.62+dz,1],[1.22+dx*1.5,e,-.5+dz,1]],w,{n:36,f0:.45,c0:[1,.1,-1.6],d:.72,kr:.15});for(const s of[-1,1])WANGE(mond,s,0,1);pony(S,mond,h,SCHRAEG);band(g,[.36,.98,-.62],[.48,1.14,-.66],.25,bc)},
 dutt:(S,mond,g,h,bc)=>{const FARBE=h[2];HINTEN(S,-62,10,1.12);RAHMEN(S,mond,-.98,.2);(DUNKEL.c=FARBE,PONY(mond,[[-12,-58,-4,.29,-8],[14,58,-4,.29,8],[-8,-37,7,.27,-10],[8,37,3,.27,12],[-4,-16,-3,.25,-9],[6,18,6,.24,12],[0,3,-8,.23,8],[-2,-3,8,.11,-10]],S));
   for(const s of[-1,1]){const c=[s*.78,1.09,-.12];kug(g,...c,.33,h[0]);for(let i=0;i<6;i++){const a=i*PI/3;S([0,1,2,3,4].map(k=>{const q=k/4,b=a+q*1.9,e=-.7+q*2.1;return[c[0]+Math.sin(b)*Math.cos(e)*.37,c[1]+Math.sin(e)*.37,c[2]+Math.cos(b)*Math.cos(e)*.37,1]}),.17,{c0:c,gl:i%2?0:1,n:18,kr:1.2})}
    S([[s*.8,.78,-.1,1],[s*1.12,.7,-.02,1],[s*1.3,.3,.06,1],[s*1.24,-.1,.1,1]],.09)};for(const s of[-1,1])band(g,[s*.64,.89,-.09],[s*.7,.95,-.1],.24,bc)},
 lockenF:(S,mond,g,h,bc)=>{HINTEN(S,-40);for(let i=0;i<15;i++){const d=(74+212*i/14)*PI/180,x=Math.sin(d),z=Math.cos(d);LOCKE(S,x*1.13,.42,z*1.05-.05,1.75+(i%3)*.14,.15,.17,2.6,i*1.7,x*.22)}for(let i=0;i<11;i++){const d=(70+220*i/10)*PI/180,x=Math.sin(d),z=Math.cos(d);LOCKE(S,x*.98,.85,z*.9,1.1,.17,.17,1.7,i*2.3,x*.42)}
   for(const s of[-1,1])LOCKE(S,s*.96,.3,.62,1.25,.09,.12,2.3,s,s*.08);pony(S,mond,h,[[-10,-54,2,.26,14],[12,56,2,.26,-14],[-10,-34,10,.26,-16],[10,34,10,.26,16],[-4,-13,8,.25,14],[6,14,12,.23,-15],[0,2,0,.12,14]]);
   for(let i=0;i<7;i++){const a=(-78+26*i)*PI/180;LOCKE(S,Math.sin(a)*.86,1.0-.1*Math.abs(i-3),Math.cos(a)*.62+.16,.42,.13,.14,1.1,i*1.9,Math.sin(a)*.2)}},
 kurzF:(S,mond,g,h,bc)=>{for(let i=0;i<13;i++){const d=86+188*i/12,a=d*PI/180,x=Math.sin(a),z=Math.cos(a);S([[d,64,1.07],[d,26,1.17],[d,-8,1.22],[x*1.2,-.55,z*1.05,1],[x*.94,-.98,z*.86,1]],.29,{f0:.75,pw:3,gl:i%2})}for(const s of[-1,1]){S([[s*66,60,1.1],[s*78,28,1.2],[s*84,-4,1.24],[s*1.16,-.6,.36,1],[s*.8,-1.0,.52,1]],.24,{f0:.7,pw:3});mond([[s*56,60,1.12],[s*62,28,1.22],[s*66,0,1.24],[s*.98,-.52,.74,1],[s*.72,-.9,.76,1]],.17,{f0:.7,pw:2.6})}pony(S,mond,h,GERADE)},
 puschel:(S,mond,g,h,bc)=>{HINTEN(S,-22,9,1.03);for(const s of[-1,1]){WOLKE(S,g,h,[s*.92,.98,-.2],.46,.16,70);for(let i=0;i<4;i++)S([[s*(4+i*3),70-i*4,1.08],[s*(22+i*14),62-i*8,1.13],[s*(40+i*16),50-i*7,1.12],[s*.72,.76,-.1,1]],.17,{f0:.7});S([[s*60,50,1.09],[s*76,28,1.12],[s*86,6,1.1],[s*.96,-.2,.2,1]],.14)}
   for(let i=0;i<7;i++)S([[(-60+20*i)*.3,78,1.07],[(-60+20*i)*.8,58,1.13],[-60+20*i,40,1.14],[-56+19*i,27,1.08]],.24,{f0:.8,pw:3,gl:i%2});for(const[a,e,q]of[[-44,27,1],[-24,31,-1],[30,30,1],[48,25,-1]])KRINGEL(mond,a,e,9,.085,q,1.15);for(const s of[-1,1])band(g,[s*.66,.76,-.14],[s*.74,.84,-.16],.26,bc)},
 wuschel:(S,mond,g,h,bc)=>{const FARBE=h[2];HINTEN(S,-34,9,1.24);
   for(const s of[-1,1]){S([[s*66,60,1.08],[s*82,30,1.16],[s*88,2,1.16],[s*.96,-.4,.34,1]],.17,{f0:.6});S([[s*60,58,1.1],[s*74,30,1.22],[s*82,8,1.26],[s*1.2,-.22,.4,1]],.13);S([[s*84,54,1.08],[s*102,24,1.18],[s*108,-6,1.24],[s*1.26,-.42,-.1,1]],.18,{f0:.6})}
   for(const s of[-1,1])WANGE(mond,s,0,0);(DUNKEL.c=FARBE,PONY(mond,[[16,60,-2,.28,12],[-12,-60,-6,.28,-12],[14,40,6,.26,18],[-14,-42,0,.27,8],[8,22,-3,.26,16],[-10,-24,-9,.27,12],[-4,-10,8,.12,10],[0,0,-17,.24,14,1.2]],S));
   for(const[a,e,l,w,q,h]of[[180,62,.3,.3,10,0],[-150,46,.3,.28,-14,0],[150,46,.3,.28,14,0],[-104,56,.36,.27,-16,14],[104,58,.36,.27,16,14],[-88,34,.36,.25,-10,22],[88,34,.36,.25,10,22],[-60,66,.34,.26,-22,10],[70,66,.34,.26,20,8],[-10,80,.3,.25,-40,4],[30,78,.36,.24,30,2]])ZACKE(S,a,e,l,w,q,h)},
 stachel:(S,mond,g,h,bc)=>{const FARBE=h[2];HINTEN(S,-30,9,1.2);for(const s of[-1,1]){S([[s*66,60,1.08],[s*82,30,1.16],[s*88,2,1.16],[s*.95,-.42,.36,1]],.17,{f0:.6});S([[s*84,54,1.08],[s*102,24,1.18],[s*108,-6,1.22],[s*1.2,-.4,-.1,1]],.18,{f0:.6});S([[s*60,58,1.1],[s*76,30,1.24],[s*84,14,1.3],[s*1.3,.02,.36,1]],.13)}
   // Haare über dem Band nach oben, einzelne Strähnen nach vorn
   for(const[a,b,e]of[[-54,-70,26],[-34,-50,34],[-14,-22,40],[8,18,40],[28,44,34],[50,66,26]])S([[a*.4,86,1.06],[a*.7,72,1.15],[a,58,1.22],[b,e+10,1.27],[b*1.12,e,1.33]],.25,{n:24,f0:.6});
   for(const[a,e,l,w,q,h]of[[180,60,.34,.3,8,0],[-150,46,.3,.28,-14,0],[150,46,.3,.28,14,0],[-108,52,.36,.27,-14,8],[108,54,.36,.27,14,8],[-94,32,.32,.24,-8,16],[94,32,.32,.24,8,16],[-50,72,.36,.26,-30,2],[60,72,.36,.26,26,2],[0,84,.34,.26,40,0]])ZACKE(S,a,e,l,w,q,h);
   for(const s of[-1,1])WANGE(mond,s,0,0);mond([[-4,58,1.16],[-7,34,1.21],[-14,8,1.22],[-24,-10,1.19]],.21);mond([[10,58,1.17],[12,34,1.225],[17,10,1.23],[8,-14,1.2]],.2);mond([[-26,56,1.15],[-32,32,1.2],[-40,8,1.21],[-34,-8,1.18]],.2);mond([[30,56,1.16],[34,32,1.21],[38,12,1.22],[32,-6,1.19]],.2);mond([[46,52,1.15],[52,28,1.2],[56,6,1.2],[64,-10,1.18]],.18);mond([[2,50,1.18],[1,28,1.235],[-4,8,1.24],[-6,-3,1.22]],.09);mond([[-44,50,1.15],[-52,24,1.2],[-58,2,1.2]],.15)},
 seite:(S,mond,g,h,bc)=>{HINTEN(S,-26,9,1.12);KOT(S,mond,.3);for(let i=0;i<5;i++)S([[34,80,1.08],[-10-i*26,72,1.16],[-60-i*24,48,1.18],[-80-i*22,20,1.15]],.26,{f0:.6});for(let i=0;i<3;i++)S([[36,78,1.08],[66+i*26,56,1.15],[80+i*24,24,1.15]],.25,{f0:.6});pony(S,mond,h,SCHRAEG)},
 igel:(S,mond,g,h,bc)=>{HINTEN(S,-20,9,1.05);for(const s of[-1,1]){S([[s*62,56,1.08],[s*78,30,1.11],[s*86,4,1.09],[s*.94,-.2,.24,1]],.15,{f0:.7});S([[s*84,54,1.08],[s*98,24,1.12],[s*102,-8,1.08]],.18,{f0:.7})}
   for(let r=0;r<4;r++)for(let i=0,n=[9,9,7,4][r];i<n;i++){const a=(r<3?-66+132*i/(n-1):-45+90*i/(n-1))+(r%2)*4,e=[33,48,62,76][r];ZACKE(S,a,e,.1+.03*r,.17,i%2?7:-7,-6)}for(let i=0;i<9;i++)S([[(-62+15.5*i)*.8,52,1.1],[-62+15.5*i,38,1.13],[-60+15*i,27+(i%2)*4,1.1]],.14,{f0:.8,gl:i%2})},
 tolle:(S,mond,g,h,bc)=>{HINTEN(S,-24,9,1.1);for(const s of[-1,1]){S([[s*62,58,1.08],[s*80,32,1.13],[s*88,4,1.12],[s*.95,-.32,.3,1]],.17,{f0:.7});S([[s*84,54,1.08],[s*100,24,1.14],[s*106,-8,1.12],[s*1.0,-.4,-.1,1]],.18,{f0:.7});S([[s*50,58,1.1],[s*68,40,1.17],[s*84,26,1.19],[s*100,22,1.24]],.17,{f0:.7})}
   for(const[x,t,hh,w,gl]of[[-.66,-1.02,1.12,.25,0],[-.5,-.72,1.5,.27,1],[-.28,-.34,1.72,.3,0],[-.04,.1,1.86,.32,1],[.2,.56,1.84,.32,0],[.42,.96,1.62,.29,1],[.62,1.2,1.24,.25,0]])S([[x*.95,.56-x*x*.3,.9-x*x*.55,1],[x*1.08-.03,.92-x*x*.3,1.12-x*x*.6,1],[mix(x*1.1,t,.45),mix(.9,hh,.7),1.02-x*x*.5,1],[t,hh,.5,1]],w,{n:34,f0:.62,pw:2,gl,nn:[x*.5,.1,1],kr:.6,c2:h[1]});
   for(const[x,t,hh]of[[-.4,-.62,1.36],[-.1,-.1,1.6],[.2,.4,1.62],[.5,.86,1.36]])S([[x,.9,.4,1],[x*1.1,1.25,.35,1],[t,hh,-.2,1]],.3,{gl:0,nn:[0,.3,1]});for(let i=0;i<6;i++){const x=-.6+i*.24;S([[x,1.12,.1,1],[x*1.1,1.2-x*x*.3,-.45,1],[x*1.15,.8,-1.0,1],[x,.3,-1.14,1]],.27,{gl:0})}
   mond([[-20,48,1.12],[-28,34,1.22],[-30,20,1.22],[-22,8,1.19]],.1)},
 iro:(S,mond,g,h,bc)=>{HINTEN(S,-20,9,1.03);for(const s of[-1,1])for(let i=0;i<4;i++)S([[s*(24+i*18),64-i*6,1.08],[s*(46+i*16),44-i*7,1.12],[s*(66+i*14),20-i*6,1.09],[s*(80+i*12),-4,1.04]],.17,{f0:.7,gl:i%2});
   for(const[z,hh,n,o]of[[-.75,1.5,3,.5],[-.3,1.85,3,.46],[.1,2.0,3,.44],[.45,1.78,3,.4]])for(let i=0;i<n;i++){const q=i-(n-1)/2;S([[q*.16,.95-.25*Math.max(0,z),z,1],[q*.26,1.22,z+.06,1],[q*.36+.04,mix(1.2,hh,.6)-Math.abs(q)*.1,z+.04,1],[q*o+.14,hh-Math.abs(q)*.26,z-.06,1]],.23,{n:26,f0:.85,pw:1.6,gl:(i+1)%2,nn:[q*.5,.1,1],kr:.4})}
   mond([[-4,58,1.12],[-8,40,1.24],[-16,20,1.24],[-26,6,1.2]],.17);mond([[4,58,1.12],[8,42,1.25],[6,24,1.26],[-4,8,1.22]],.17);mond([[8,56,1.12],[18,42,1.22],[24,28,1.22],[22,16,1.2]],.13)},
 lockenM:(S,mond,g,h,bc)=>{kug(g,0,.36,-.26,.98,mc(h[0],h[2],.35),[1.12,1,1]);HINTEN(S,-24,9,1.1);for(const s of[-1,1]){S([[s*62,58,1.08],[s*80,32,1.13],[s*88,4,1.12],[s*.95,-.3,.3,1]],.18,{f0:.7});KRINGEL(S,s*76,12,14,.13,s,1.18);KRINGEL(S,s*98,-4,15,.14,s,1.18);KRINGEL(S,s*84,34,16,.15,-s,1.2)}
   for(const[a,e,q]of[[0,84,1],[-50,68,-1],[50,68,1],[150,66,1],[-150,66,-1],[-62,46,1],[62,46,-1],[-22,60,1],[22,62,-1],[-110,46,1],[110,46,-1],[160,36,1],[-160,36,-1],[130,10,1],[-130,10,-1]])KRINGEL(S,a,e,17,.17,q,1.2);
   for(const[a,e,q,r]of[[-42,38,1,15],[-16,40,-1,16],[12,42,1,16],[40,38,-1,15],[-56,24,-1,12],[56,24,1,12],[-28,24,-1,12],[2,25,1,13],[28,25,-1,12]])KRINGEL(mond,a,e,r,.14,q,1.21)},
 afro:(S,mond,g,h,bc)=>{WOLKE(S,g,h,[0,.42,-.3],1.2,.2,230,d=>!(d[2]>.35&&d[1]<.12)&&!(d[1]<-.55))},
 /* Kurz für Jungen: glatter Pony, kurze Seiten */
 kurzM:(S,mond,g,h)=>{HINTEN(S,-28,9,1.12);KOT(S,mond,.35);pony(S,mond,h,[[-14,-58,-2,.28,-8],[14,58,-4,.28,10],[-12,-38,8,.27,-10],[12,38,6,.27,14],[-6,-18,3,.26,-10],[8,18,10,.25,14],[0,0,0,.24,8]])},
 /* Dutt oben auf dem Kopf für Erwachsene */
 duttA:(S,mond,g,h,bc)=>{HINTEN(S,-34,9,1.06);for(const s of[-1,1])WANGE(mond,s,0,0);pony(S,mond,h,SCHRAEG);const c=[0,1.24,-.3];kug(g,...c,.42,h[0]);for(let i=0;i<7;i++){const a=i*PI*2/7;S([0,1,2,3,4].map(k=>{const q=k/4,b=a+q*1.9,e=-.7+q*2.1;return[c[0]+Math.sin(b)*Math.cos(e)*.46,c[1]+Math.sin(e)*.46,c[2]+Math.cos(b)*Math.cos(e)*.46,1]}),.2,{c0:c,gl:i%2,n:18,kr:1})}rohr(g,[[0,.94,-.24],[0,1.0,-.25]],.32,.32,bc,{n:3,m:klein?12:20,ref:[0,0,1]})},
};
const TIEF={wuschel:1,stachel:1,seite:1,igel:1,tolle:1,iro:1,lockenM:1,afro:1,kurzM:1,duttA:1};
/* l: Aussehen, r: Kopfradius, alt: erwachsen (Dutt oben), bc: Farbe der Haargummis. Fügt die Haare an G an */
function haare(q,l,r,alt,bc){let n=l.hair;if(n==='ohne')return;if(n==='kurz'||n==='locken')n+=l.m?'M':'F';if(n==='dutt'&&alt)n='duttA';const f=FRISUR[n]??FRISUR.kurzF,c=col(l.hairC),z={};c.getHSL(z,T.SRGBColorSpace);const f2=(dh,ds,dl)=>new T.Color().setHSL((z.h+dh+1)%1,Math.max(0,Math.min(1,z.s*ds)),Math.max(0,Math.min(.93,dl)),T.SRGBColorSpace),
  h=[c,f2(z.h>.7&&z.h<.95?.06:.02,z.l<.3?.68:1.05,z.l<.3?z.l+.2:z.l+(1-z.l)*.42),f2(-.01,1.05,z.l*.56)],skin=col(l.skin),g=new G,S=(p,w,e={})=>blatt(g,p.map(P3),w,{c:h[0],c2:h[1],c3:h[2],...e}),T1=mc(h[1],skin,.42),mond=(p,w,e)=>S(p,w,{c2:T1,ab:.62,st:1,...e});saat=11;ERW=alt;
 const cap=new T.SphereGeometry(1,klein?22:40,klein?14:26,0,PI*2,0,PI*(TIEF[n]?.56:.6));cap.rotateX(TIEF[n]?-.84:-1.02);const P=cap.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=[x*1.08,.06+y*1.12,z*1.08-.04],k=ss(-y,-.1,.45),b=kopfForm(x,y,z,1.045);P.setXYZ(i,mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k))}cap.computeVertexNormals();g.add(cap,mc(h[0],h[2],.35),null,-2);
 f(S,mond,g,h,bc);const n0=q.p.length/3;q.add(g.geo(r));q.haar=[n0,q.p.length/3]}
/* Unter einem Hut liegt das Haar flach an. m: Netz des Kopfes, von/bis: Punkte der Haare, r: Kopfradius */
function flach(m,[a,b],r,an){const P=m.geometry.attributes.position,A=m.userData.haar0??=P.array.slice(),n=P.count/2;if(!an===!m.userData.flach)return;m.userData.flach=an;for(const o of[0,n])for(let i=a+o;i<b+o;i++){let x=A[i*3],y=A[i*3+1],z=A[i*3+2];if(an&&y>.2*r){const l=Math.hypot(x,y,z)/r,k=mix(1,Math.min(1,1.12/l),ss(y/r,.2,.5));x*=k;y*=k;z*=k}P.setXYZ(i,x,y,z)}P.needsUpdate=true;m.geometry.computeBoundingSphere()}
return{G,FIGMAT,kopfForm,gesicht,haare,rohr,blatt,kug,M4,gesichtMat,flaeche,flach}}
