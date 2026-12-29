/* Tiere aus weichen Formen: Teile werden zu einer glatten Haut verschmolzen (Abstandsfeld, dann Netz) */
import * as T from 'three';
export const V=(x,y,z)=>new T.Vector3(x,y,z);
const h3=(x,y,z)=>{let n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)};
export const rausch=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k),l=(a,b,t)=>a+(b-a)*t;return l(l(l(h3(i,j,k),h3(i+1,j,k),u),l(h3(i,j+1,k),h3(i+1,j+1,k),u),v),l(l(h3(i,j,k+1),h3(i+1,j,k+1),u),l(h3(i,j+1,k+1),h3(i+1,j+1,k+1),u),v),w)};
/* Zum Kopf gehört, was mit kz:1 markiert ist. seite: unter 0 näher am Kopf, über 0 näher am Rumpf */
export class Koerper{constructor(){this.t=[]}
 kegel(a,b,ra,rb,c,o={}){this.t.push({a,b,ra,rb,c:new T.Color(c),k:.03,f:null,...o});return this}
 ei(m,r,c,o={}){this.t.push({m,r,c:new T.Color(c),k:.03,...o});return this}
 kette(pts,rs,c,o={}){for(let i=0;i<pts.length-1;i++)this.kegel(pts[i],pts[i+1],rs[i],rs[i+1],c,o);return this}
 teil(q,x,y,z){if(q.m){const p=V(x-q.m.x,y-q.m.y,z-q.m.z);if(q.q)p.applyQuaternion(q.q);const X=p.x/q.r[0],Y=p.y/q.r[1],Z=p.z/q.r[2],k0=Math.hypot(X,Y,Z),k1=Math.hypot(X/q.r[0],Y/q.r[1],Z/q.r[2]);return k1<1e-9?-Math.min(...q.r):k0*(k0-1)/k1}
  const f=q.f??[1,1,1],px=(x-q.a.x)/f[0],py=(y-q.a.y)/f[1],pz=(z-q.a.z)/f[2],bx=(q.b.x-q.a.x)/f[0],by=(q.b.y-q.a.y)/f[1],bz=(q.b.z-q.a.z)/f[2],t=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz+1e-12)));return(Math.hypot(px-bx*t,py-by*t,pz-bz*t)-(q.ra+(q.rb-q.ra)*t))*Math.min(...f)}
 d(x,y,z){let d=1e3;for(const q of this.t){const e=this.teil(q,x,y,z);if(q.weg){const k=q.k,h=Math.max(k-Math.abs(d+e),0)/k;d=Math.max(d,-e)+h*h*k*.25}else{const k=q.k,h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*.25}}return this.fein?d+this.fein(x,y,z):d}
 seite(x,y,z){let a=1e3,b=1e3;for(const q of this.t){if(q.weg)continue;const e=this.teil(q,x,y,z);if(q.kz)a=Math.min(a,e);else b=Math.min(b,e)}return a-b}
 kopfAb(x,y,z){return Math.min(...this.t.filter(q=>q.kz&&!q.weg).map(q=>this.teil(q,x,y,z)))}
 farbe(x,y,z,o){let w=0,r=0,g=0,b=0;const ds=this.t.map(q=>Math.abs(this.teil(q,x,y,z))*(q.weg?.75:1)),m=Math.min(...ds);this.t.forEach((q,i)=>{const e=Math.exp(-(ds[i]-m)/(q.s??.008));if(e<.01)return;w+=e;r+=q.c.r*e;g+=q.c.g*e;b+=q.c.b*e});return o.setRGB(r/w,g/w,b/w)}
 netz(n,malen,strich,laenge){/* Oberfläche als Netz (surface nets) */
  const lo=V(9,9,9),hi=V(-9,-9,-9);for(const q of this.t){if(q.weg)continue;for(const[p,r]of q.m?[[q.m,Math.max(...q.r)]]:[[q.a,q.ra],[q.b,q.rb]]){lo.min(V(p.x-r,p.y-r,p.z-r));hi.max(V(p.x+r,p.y+r,p.z+r))}}lo.subScalar(.03);hi.addScalar(.03);
  const s=Math.max(hi.x-lo.x,hi.y-lo.y,hi.z-lo.z)/n,X=Math.ceil((hi.x-lo.x)/s)+1,Y=Math.ceil((hi.y-lo.y)/s)+1,Z=Math.ceil((hi.z-lo.z)/s)+1,F=new Float32Array(X*Y*Z),I=(i,j,k)=>i+X*(j+Y*k);
  for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)F[I(i,j,k)]=this.d(lo.x+i*s,lo.y+j*s,lo.z+k*s);
  const id=new Int32Array(X*Y*Z).fill(-1),P=[],ix=[];
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let m=0,ax=0,ay=0,az=0;const v=[];for(let c=0;c<8;c++)v.push(F[I(i+(c&1),j+(c>>1&1),k+(c>>2&1))]);for(let c=0;c<8;c++)for(const b of[1,2,4])if(!(c&b)&&v[c]<0!==v[c|b]<0){const t=v[c]/(v[c]-v[c|b]);ax+=(c&1)+(b===1?t:0);ay+=(c>>1&1)+(b===2?t:0);az+=(c>>2&1)+(b===4?t:0);m++}if(m){id[I(i,j,k)]=P.length/3;P.push(lo.x+(i+ax/m)*s,lo.y+(j+ay/m)*s,lo.z+(k+az/m)*s)}}
  const Q=(a,b,c,d,r)=>r?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c);
  for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const f=F[I(i,j,k)]<0;if(f!==F[I(i+1,j,k)]<0)Q(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],f);if(f!==F[I(i,j+1,k)]<0)Q(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],f);if(f!==F[I(i,j,k+1)]<0)Q(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],f)}
  const N=[],C=[],D=[],L=[],c=new T.Color,nn=V(),dd=V(),e=.004;
  for(let v=0;v<P.length;v+=3){let[x,y,z]=[P[v],P[v+1],P[v+2]];const gr=()=>nn.set(this.d(x+e,y,z)-this.d(x-e,y,z),this.d(x,y+e,z)-this.d(x,y-e,z),this.d(x,y,z+e)-this.d(x,y,z-e)).normalize();for(let q=0;q<2;q++){gr();const w=this.d(x,y,z)*.8;x-=nn.x*w;y-=nn.y*w;z-=nn.z*w}gr();P[v]=x;P[v+1]=y;P[v+2]=z;N.push(nn.x,nn.y,nn.z);
   this.farbe(x,y,z,c);malen?.(c,x,y,z,nn);C.push(c.r,c.g,c.b);strich(dd,x,y,z);dd.addScaledVector(nn,-dd.dot(nn));if(dd.lengthSq()<1e-6)dd.set(1,0,0).addScaledVector(nn,-nn.x);dd.normalize();D.push(dd.x,dd.y,dd.z);L.push(laenge(x,y,z))}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('fd',new T.Float32BufferAttribute(D,3));g.setAttribute('fl',new T.Float32BufferAttribute(L,1));g.setIndex(ix);return g}}
