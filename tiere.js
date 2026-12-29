/* Tiere im gezeichneten Stil, passend zu den Figuren: zwei harte Farbtöne und Umriss (FIGMAT aus figuren.js).
   Die Netze sind fertig gebacken (tiere-fein.js, tiere-klein.js), die Formen dazu stehen in werkzeug/tiere/.
   Jedes Tier besteht aus Rumpf und Kopf (Name kopf, dreht sich um die Kopfmitte), je ein Zeichenaufruf. Gleiche Tiere teilen sich die Netze */
export function tierNetze({T,FIGMAT,NETZE}){const fertig={};
/* Zahlen liegen als Unterschied zum Vorgänger in der Datei, niedriges und hohes Byte getrennt */
const auspacken=t=>{const s=atob(t.d),V=t.v,b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);
 const lies=(o,l,zwei,f)=>{let x=0;if(zwei)for(let i=0;i<l;i++){x=(x+(b[o+i]|b[o+l+i]<<8))&65535;f(i,x)}else for(let i=0;i<l;i++){x=(x+b[o+i])&255;f(i,x)}};
 const p=new Float32Array(V*6),n=new Int8Array(V*6),c=new Uint16Array(V*6),h=new Uint8Array(V*8),I=new Uint32Array(t.i+t.r);
 for(let a=0;a<3;a++){lies(V*2*a,V,1,(i,x)=>p[i*3+a]=t.lo[a]+x*16*t.s);lies(V*6+V*a,V,0,(i,x)=>n[i*3+a]=(x>127?x-256:x)*4);lies(V*9+V*a,V,0,(i,x)=>c[i*3+a]=(x/63)**2*65535)}
 lies(V*12,t.i,1,(i,x)=>I[i]=x);/* Umriss: zweite Hülle nur für die ersten r Ecken */for(const q of[p,n,c])q.copyWithin(V*3,0,V*3);for(let i=V;i<V*2;i++)h[i*4+3]=10;for(let i=0;i<t.r;i++)I[t.i+i]=I[i]+V;
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3,true));g.setAttribute('color',new T.BufferAttribute(c,3,true));g.setAttribute('h',new T.BufferAttribute(h,4));g.setIndex(new T.BufferAttribute(I,1));g.userData.innen=t.i;return g};
const ohne=function(){this.geometry.setDrawRange(0,this.geometry.userData.innen)},mit=function(){this.geometry.setDrawRange(0,Infinity)};
const netz=g=>{const m=new T.Mesh(g,FIGMAT);m.castShadow=true;m.onBeforeShadow=ohne;m.onAfterShadow=mit;return m};
return art=>{const N=NETZE[art],[a,b]=fertig[art]??=N.teile.map(auspacken),g=new T.Group,k=netz(b);k.name='kopf';k.position.set(...N.kopf);g.add(netz(a),k);return g}}
