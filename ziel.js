/* Was der Strahl trifft (Brille, 31.12. gewünscht): Punkt an der Spitze, Leuchten und Rand um das Getroffene.
   Kein Netz wird kopiert: Die Hüllen zeichnen dieselben Formen noch einmal, bei der Landkarte nur den Abschnitt des Gebäudes. */
import * as T from 'three';
const FARBE='#ffb400',HOECHST=28;
/* h.w>5 ist der gezeichnete Umriss von Figuren und Tieren (figuren.js), der leuchtet nicht mit */
const ECKE=`attribute vec4 h;uniform mat4 uF,uI;uniform vec3 uc,uh;uniform float uw,un,ut;`,
 FRAG=`uniform vec3 uk;uniform float ua;void main(){gl_FragColor=vec4(uk,ua);
#include <colorspace_fragment>
}`;
const werte=a=>({uF:{value:new T.Matrix4},uI:{value:new T.Matrix4},uc:{value:new T.Vector3},uh:{value:new T.Vector3(1,1,1)},uw:{value:.01},un:{value:.65},ut:{value:1},uk:{value:new T.Color(FARBE)},ua:{value:a}});
const art=(uniforms,vertexShader,o)=>new T.ShaderMaterial({uniforms,vertexShader,fragmentShader:FRAG,transparent:true,depthWrite:false,toneMapped:false,fog:false,...o});
/* Dieselbe Rechnung wie im gezeichneten Netz, damit nichts flimmert */
const glanzMat=u=>art(u,ECKE+`void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=h.w>5.?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});
/* Rand: nach außen geschoben, über die Flächen und weg von der Mitte, damit auch Kanten geschlossen bleiben */
const randMat=u=>art(u,ECKE+`void main(){vec3 l=(uI*modelMatrix*vec4(position,1.)).xyz,n=mat3(uI)*mat3(modelMatrix)*normal;n/=max(length(n),1e-5);l+=(n*un+clamp((l-uc)/uh,-1.,1.)*(1.3-un)*vec3(1.,1.,ut))*uw;vec4 m=viewMatrix*uF*vec4(l,1.);gl_Position=h.w>5.?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,{side:T.BackSide});
/* Rahmen aus zwölf Kanten, immer gleich dick */
const rahmenMat=u=>art(u,`attribute vec3 e;uniform mat4 uF;uniform vec3 uc,uh;uniform float uw;void main(){gl_Position=projectionMatrix*viewMatrix*uF*vec4(uc+e*uh+position*uw,1.);}`,{side:T.DoubleSide});
const rahmenForm=(()=>{const p=[],e=[],b=new T.BoxGeometry(1,1,1).toNonIndexed().attributes.position;for(let a=0;a<3;a++)for(const x of[-1,1])for(const y of[-1,1])for(let i=0;i<b.count;i++){const v=[b.getX(i),b.getY(i),b.getZ(i)],q=[0,0,0];q[a]=Math.sign(v[a]);q[(a+1)%3]=x;q[(a+2)%3]=y;p.push(...v);e.push(...q)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('e',new T.Float32BufferAttribute(e,3));return g})();
const punktBild=an=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),kr=(r,f)=>{x.beginPath();x.arc(48,48,r,0,7);x.fillStyle=f;x.fill()};if(an){kr(46,'rgba(60,25,55,.55)');kr(42,FARBE);kr(27,'rgba(60,25,55,.55)');kr(23,'#fff')}else{kr(30,'rgba(60,25,55,.5)');kr(24,'#fff')}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false})};
const M1=new T.Matrix4,v=new T.Vector3,v2=new T.Vector3,s=new T.Vector3;
const leer=o=>{o.matrixAutoUpdate=o.matrixWorldAutoUpdate=false;o.frustumCulled=false;o.castShadow=o.receiveShadow=false;o.userData.noRay=o.userData.v=1;o.visible=false;return o};
const zeigt=(o,bis)=>{for(;o&&o!==bis;o=o.parent)if(!o.visible)return false;return true};
/* Alle Netze eines Dings, ohne das, was darauf steht */
export function netze(o,l=[]){const geh=q=>{if(q.userData.noRay||q!==o&&q.userData.id)return;if(q.isMesh&&!q.isInstancedMesh&&!q.isSprite&&q.geometry?.attributes.normal){const m=[].concat(q.material)[0];if(m&&m.visible!==false&&!m.transparent)l.push({o:q})}q.children.forEach(geh)};geh(o);return l}
/* Abschnitt eines großen Netzes: Kasten einmal ausmessen */
export function abschnittKasten(l){const b=new T.Box3;for(const{o,a,n}of l){const p=o.geometry.attributes.position;for(let i=a;i<a+n;i++)b.expandByPoint(v.fromBufferAttribute(p,i))}return b}

/* Rahmen um einen Knopf auf einer Tafel: abgerundet, mit weichem Schein nach außen (1.1. gewünscht: auch in allen Menüs) */
const knopfMat=()=>new T.ShaderMaterial({uniforms:{ug:{value:new T.Vector2(1,1)},ur:{value:.01},ub:{value:.003},uk:{value:new T.Color(FARBE)}},vertexShader:`uniform vec2 ug;uniform float ub;varying vec2 vp;void main(){vp=position.xy*(ug+ub*10.);gl_Position=projectionMatrix*modelViewMatrix*vec4(vp,0.,1.);}`,
 fragmentShader:`uniform vec2 ug;uniform float ur,ub;uniform vec3 uk;varying vec2 vp;void main(){vec2 q=abs(vp)-ug*.5+ur;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-ur,w=fwidth(d)+1e-6;float rand=1.-smoothstep(ub*.5,ub*.5+w,abs(d)),innen=1.-smoothstep(0.,w,abs(d+ub*.75)-ub*.22),schein=d>0.?exp(-d/(ub*1.6))*.6:0.;vec3 c=mix(uk,vec3(.29,.12,.27),innen*(1.-rand));float a=max(max(rand,innen*.75),schein);if(a<.01)discard;gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false});
export class Ziel{
 constructor(){this.g=new T.Group;this.g.userData.noRay=1;this.P=[punktBild(0),punktBild(1)];this.p=new T.Mesh(new T.PlaneGeometry(1,1),this.P[0]);this.p.renderOrder=130;/* vor allen Tafeln, sonst verdeckt das Menü den Punkt */this.p.frustumCulled=false;this.p.visible=false;this.p.userData.noRay=this.p.userData.v=1;this.g.add(this.p);
  this.u=werte(.3);this.u.uk.value.set('#ffdf5e');this.r=werte(.95);this.gm=glanzMat(this.u);this.rm=randMat(this.r);this.fm=rahmenMat(this.r);this.f=leer(new T.Mesh(rahmenForm,this.fm));this.f.renderOrder=6;this.g.add(this.f);this.ui=leer(new T.Mesh(new T.PlaneGeometry(1,1),knopfMat()));this.ui.renderOrder=125;this.g.add(this.ui);this.l=[];this.k=null;this.art=null}
 netz(i){let q=this.l[i];if(!q){q=this.l[i]=[this.gm,this.rm].map(m=>{const o=leer(new T.Mesh(rahmenForm,m));o.renderOrder=4;o.onBeforeRender=()=>{const q=o.userData.q;o.matrixWorld.copy(q.o.matrixWorld);if(q.n!==undefined)o.geometry.setDrawRange(q.a,q.n)};o.onAfterRender=()=>{if(o.userData.q.n!==undefined)o.geometry.setDrawRange(0,Infinity)};this.g.add(o);return o})}return q}
 aus(){if(this.k===null)return;this.k=null;this.art=null;this.f.visible=false;for(const q of this.l)for(const o of q){o.visible=false;o.geometry=rahmenForm;o.userData.q=null}}
 /* z: {k, art:'netz'|'rahmen', l, box, m}. k ändert sich, sobald etwas anderes getroffen ist */
 setz(z,cam,t,dick=1){if(!z||dick<=0){this.aus();return}
  if(z.k!==this.k){this.aus();this.k=z.k;this.art=z.art;this.z=z;if(z.art==='netz')z.l.slice(0,HOECHST).forEach((q,i)=>{for(const o of this.netz(i)){o.geometry=q.o.geometry;o.userData.q=q}})}
  z=this.z;const M=z.m?.matrixWorld,u=this.r;if(M)u.uF.value.copy(M);else u.uF.value.identity();u.uI.value.copy(u.uF.value).invert();z.box.getCenter(u.uc.value);z.box.getSize(s).multiplyScalar(.5);u.uh.value.copy(s).max(v.set(.004,.004,.004));
  const k=u.uF.value.getMaxScaleOnAxis()||1,d=v.copy(u.uc.value).applyMatrix4(u.uF.value).distanceTo(v2.setFromMatrixPosition(cam.matrixWorld));u.uw.value=Math.max(.0025,d*(z.l?.[0]?.n!==undefined?.011:.0065))*dick/k*(z.art==='rahmen'?1.3:1);/* ganze Gebäude: nur der äußere Umriss, nichts nach vorn, sonst verdeckt der Rand die Fassade */const haus=z.l?.[0]?.n!==undefined;u.un.value=haus?0:.65;u.ut.value=haus?0:1;this.u.ua.value=.36+.12*Math.sin(t*5);
  if(z.art==='rahmen'){this.f.visible=true;return}
  for(let i=0;i<Math.min(z.l.length,HOECHST);i++){const a=zeigt(z.l[i].o,z.m?.parent);for(const o of this.l[i])o.visible=a}}
 /* Knopf umranden. r: {m: Tafel, x, y: Mitte auf ihr, w, h} in den Maßen der Tafel */
 knopf(r,cam,dick=1){const u=this.ui;u.visible=!!r&&dick>0;if(!u.visible)return;const q=u.material.uniforms;r.m.updateWorldMatrix(true,false);const k=r.m.matrixWorld.getMaxScaleOnAxis()||1,d=v.set(r.x,r.y,0).applyMatrix4(r.m.matrixWorld).distanceTo(v2.setFromMatrixPosition(cam.matrixWorld));q.ug.value.set(r.w,r.h);q.ub.value=d*.006*dick/k;q.ur.value=r.rund??Math.min(r.w,r.h)*.3;u.matrixWorld.copy(r.m.matrixWorld).multiply(M1.makeTranslation(r.x,r.y,.0004))}
 /* Punkt an der Spitze, immer gleich groß im Blick. an: hier lässt sich etwas auswählen */
 punkt(p,an,cam,gr=1){this.p.visible=!!p&&gr>0;if(!this.p.visible)return;this.p.material=this.P[an?1:0];this.p.position.copy(p);cam.getWorldQuaternion(this.p.quaternion);this.p.scale.setScalar(v.setFromMatrixPosition(cam.matrixWorld).distanceTo(p)*.032*gr);this.p.updateMatrixWorld(true)}
}
