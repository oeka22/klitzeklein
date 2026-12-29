/* Supermarkt: Waren mit eigenen Packungen, volle Regale, Obstkisten, Kühlschränke, Eistruhe, Kasse, Schilder.
   Die Auslage ist je Möbel nur eine Handvoll Netze (sonst wären es Hunderte Zeichenaufrufe). Erst wer etwas antippt oder greift,
   bekommt ein echtes Ding: jedes Möbel kennt seine Fächer (D[t].fach: [Ware, x, y, z, halbe Breite, halbe Höhe, halbe Tiefe]).
   Neue Ware: Eintrag in WAREN, Preis in online.js (ware_…), Name in sprachen.js */
export function marktBau({T,mb,grp,C,D,def,shade,L,preis,klein,H=Math.PI/2}){
const noRay=o=>{o.userData.noRay=1;return o},still=o=>{o.castShadow=false;return o};
/* [Name, Aufschrift, Grundfarbe, Helle, Bild, Breite, Höhe, Tiefe] */
const PACK={muesli:['Müsli','Müsli','#8a4fb3','#ffe7f3','ring',.17,.24,.08],nudeln:['Nudeln','Nudeln','#2f6fc4','#ffe08a','welle',.15,.22,.07],reis:['Reis','Reis','#2f9e62','#ffffff','korn',.14,.21,.08],
 kekspack:['Kekspackung','Kekse','#c9402e','#ffe9c4','keks',.18,.2,.08],teebox:['Teepackung','Tee','#3c8f86','#f3ffe9','blatt',.14,.17,.1],mehl:['Mehl','Mehl','#e9e2d0','#fffaf0','korn',.14,.2,.09],
 chips:['Chips','Chips','#e8582a','#ffef9f','chip',.17,.22,.08],waffeln:['Waffeln','Waffeln','#d99a3a','#fff6dd','waffel',.17,.18,.08],kakaodose:['Kakaopulver','Kakao','#6b3b22','#ffd9a6','tasse',.14,.2,.09],
 erbsen:['Erbsen','Erbsen','#3f9a3b','#eaffd6','erbse',.17,.2,.07],beeren:['Beeren','Beeren','#6a3aa0','#ffd9ee','beere',.17,.2,.07],fischstab:['Fischstäbchen','Fisch','#2a7fb8','#e9f8ff','fisch',.18,.17,.07],
 tkpizza:['Tiefkühlpizza','Pizza','#b7312c','#ffe6b0','pizza',.2,.2,.05],eisbox:['Eispackung','Eis','#e76a9c','#fff2f7','eis',.18,.16,.11]};
const PT=Object.keys(PACK),KANTE=256,cv=document.createElement('canvas'),g=cv.getContext('2d');cv.width=cv.height=KANTE*4;
const kreis=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()},oval=(x,y,a,b,r,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
const BILD={ring:h=>{for(const[a,b]of[[90,180],[150,165],[122,215],[180,212]]){kreis(a,b,24,'#d98a1f');kreis(a,b,9,h)}},
 welle:()=>{g.strokeStyle='#d9a21f';g.lineWidth=10;for(let j=0;j<5;j++){g.beginPath();for(let q=0;q<9;q++)g.lineTo(60+q*17,160+j*16+(q%2)*10);g.stroke()}},
 keks:()=>{for(const[a,b]of[[92,190],[164,182]]){kreis(a,b,34,'#c98a48');for(const[u,v]of[[-12,-8],[10,-14],[4,12],[-14,14],[18,6]])kreis(a+u,b+v,6,'#5a3018')}},
 korn:()=>{for(let j=0;j<7;j++)oval(128+(j%2?20:-20),152+j*12,17,8,j%2?-.6:.6,'#d9b45a')},
 tasse:()=>{g.fillStyle='#fff';g.fillRect(90,160,70,58);g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.arc(164,186,18,-1.5,1.5);g.stroke();g.fillStyle='#5a3018';g.fillRect(96,162,58,14)},
 blatt:()=>{for(const r of[-.7,0,.7])oval(128+r*44,185,16,40,r,'#4fa04a')},
 chip:()=>{for(let j=0;j<5;j++)oval(80+j*24,190+(j%2)*14,28,20,j*.7,j%2?'#f3c14a':'#ffd873')},
 pizza:()=>{kreis(128,192,54,'#d9a04a');kreis(128,192,45,'#f4cf6a');for(const[a,b]of[[110,175],[146,180],[126,212],[152,210],[102,204]])kreis(a,b,10,'#c93a2c')},
 erbse:()=>{for(let j=0;j<9;j++)kreis(76+j%5*26,176+(j>4?26:0)+(j%2)*4,14,'#62b54a')},
 eis:()=>{for(const[a,f]of[[96,'#ffb3cd'],[128,'#8a5a3a'],[160,'#ffe28a']])kreis(a,176,26,f);g.fillStyle='#d9a04a';g.fillRect(74,190,108,34)},
 fisch:()=>{oval(120,190,48,24,0,'#4f9fd0');g.beginPath();g.moveTo(160,190);g.lineTo(196,166);g.lineTo(196,214);g.fill();kreis(92,184,5,'#112233')},
 waffel:()=>{g.fillStyle='#d9983c';g.fillRect(84,150,90,80);g.strokeStyle='#a96a1e';g.lineWidth=6;for(let j=0;j<4;j++){g.beginPath();g.moveTo(84+j*30,150);g.lineTo(84+j*30,230);g.moveTo(84,150+j*26);g.lineTo(174,150+j*26);g.stroke()}},
 beere:()=>{for(const[a,b]of[[96,180],[128,172],[160,182],[112,208],[146,210]])kreis(a,b,20,a%3?'#5b3fb0':'#c93a6c')}};
const passt=(q,t,b,s,f='Grandstander,"Baloo Bhaijaan 2",sans-serif')=>{do q.font=`800 ${s}px ${f}`;while(q.measureText(t).width>b&&--s>12)};
const tex=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=klein?2:8;return t},packT=tex(cv),packM=new T.MeshLambertMaterial({map:packT,emissive:'#ffffff',emissiveMap:packT,emissiveIntensity:.38});
/* Preisschilder: eine Zelle je Ware, immer der Preis aus der Verwaltung */
const PRW=[],pc=document.createElement('canvas'),pq=pc.getContext('2d');pc.width=pc.height=512;const preisT=tex(pc),preisM=new T.MeshBasicMaterial({map:preisT}),pZelle=t=>{let i=PRW.indexOf(t);if(i<0)i=PRW.push(t)-1;return[i%8/8,1-((i>>3)+1)/8,(i%8+1)/8,1-(i>>3)/8]},pUv=t=>{const i=PT.indexOf(t);return[i%4/4+.002,1-((i>>2)+1)/4+.002,(i%4+1)/4-.002,1-(i>>2)/4-.002]};
const schilder=[];let stand='';
function malen(){const k=L('Kasse')+'|'+PRW.map(preis).join()+'|'+schilder.length;if(k===stand)return;stand=k;
 PT.forEach((t,i)=>{const[,n,c,h,b]=PACK[t];g.save();g.translate(i%4*KANTE,(i>>2)*KANTE);g.beginPath();g.rect(0,0,KANTE,KANTE);g.clip();g.fillStyle=c;g.fillRect(0,0,256,256);oval(128,190,150,86,0,h);g.textAlign='center';g.lineWidth=5;g.strokeStyle='#00000040';const s=L(n).toUpperCase();passt(g,s,222,62);const hell=t==='mehl';if(!hell)g.strokeText(s,128,82);g.fillStyle=hell?'#b2452f':'#fff';g.fillText(s,128,82);BILD[b](h);g.restore()});packT.needsUpdate=true;
 PRW.forEach((t,i)=>{const x=i%8*64,y=(i>>3)*64,p=String(preis(t));pq.fillStyle='#ffd21f';pq.fillRect(x,y,64,64);pq.fillStyle='#2b2230';pq.textAlign='center';passt(pq,p,34,42);pq.fillText(p,x+22,y+46);pq.fillStyle='#d98f10';pq.beginPath();pq.arc(x+48,y+32,12,0,7);pq.fill();pq.fillStyle='#ffe99a';pq.beginPath();pq.arc(x+48,y+32,7.5,0,7);pq.fill()});preisT.needsUpdate=true;
 for(const f of schilder)f()}
/* Viele kleine Bildflächen in einem Netz */
class Bilder{p=[];n=[];u=[];x=[];add(x,y,z,w,h,[a,b,c,d],liegt){const k=this.p.length/3;for(const[i,j]of[[0,0],[1,0],[1,1],[0,1]]){this.p.push(x-w/2+i*w,y+(liegt?0:j*h),z-(liegt?j*h:0));this.n.push(0,liegt?1:0,liegt?0:1);this.u.push(a+(c-a)*i,b+(d-b)*j)}this.x.push(k,k+1,k+2,k,k+2,k+3);return this}
 mesh(m){const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(this.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));q.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));q.setIndex(this.x);return new T.Mesh(q,m)}}
/* ---- Waren ---- */
const ESS={food:1,hold:1};
for(const t of PT){const[n,,c,,,w,h,d]=PACK[t];def(t,n,D[t]?.cat??'-',{...ESS,b:()=>grp(mb().box(w,h,d,c,0,0,0,{q:.008,art:0}).mesh(),still(new Bilder().add(0,.004,d/2+.002,w*.95,h*.96,pUv(t)).mesh(packM)))})}
const flasche=(m,x,y,z,c,k,s=1)=>m.cyl(.04*s,.042*s,.15*s,c,x,y,z,{n:klein?8:12,art:0}).cyl(.016*s,.04*s,.05*s,c,x,y+.15*s,z,{n:klein?8:12,art:0}).cyl(.018*s,.018*s,.025*s,k,x,y+.2*s,z,{n:8,art:0}).cyl(.0425*s,.0432*s,.06*s,C.white,x,y+.05*s,z,{n:klein?8:12,art:0});
const dose=(m,x,y,z,c)=>m.cyl(.045,.045,.12,c,x,y,z,{n:klein?8:14,art:0}).cyl(.046,.046,.012,'#d8dee3',x,y+.11,z,{n:klein?8:14,art:0}).cyl(.0462,.0462,.045,C.white,x,y+.038,z,{n:klein?8:14,art:0});
def('limo','Limonade','-',{drink:1,hold:1,b:()=>grp(flasche(mb(),0,0,0,'#d23b2f',C.white,1.05).mesh())});
def('wasserfl','Wasserflasche','-',{drink:1,hold:1,b:()=>grp(flasche(mb(),0,0,0,'#6fc3ea','#2f7fc0',1.05).mesh())});
def('maisdose','Maisdose','-',{...ESS,b:()=>grp(dose(mb(),0,0,0,'#e8b32a').mesh())});def('tomatendose','Dosentomaten','-',{...ESS,b:()=>grp(dose(mb(),0,0,0,'#c9402e').mesh())});
/* Obst: [Farbe, Halbmesser, Streckung x y z, Stiel] */
const OBST={apfel:['#d42a2f',.052,[1,.92,1],1],orange:['#f78f1e',.055,[1,.95,1]],tomate:['#e5383b',.046,[1,.88,1],1],moehre:['#f58220',.027,[1,1,3.6]],banane:['#ffd93b',.032,[3.8,1,1]],zitrone:['#ffd83a',.045,[1.3,1,1]],avocado:['#3f7d3a',.05,[.85,.95,1.25]],gurke:['#3f8f46',.034,[1,1,3.4]],pflaume:['#6a3a8f',.042,[1,.95,1.15]],kohl:['#9ad07a',.098,[1,.9,1]],paprika:['#ffb31f',.052,[1,1.05,1],1],aubergine:['#4b2560',.044,[1,1,2.5]],melone:['#4f9a48',.125,[1.1,.95,1]]};
const OB=(t,n,b)=>def(t,n,'-',{...ESS,b:()=>grp(b(mb()).mesh())});
OB('zitrone','Zitrone',m=>m.sph(.048,'#ffd83a',0,.046,0,{s:[1.3,.95,.95]}).sph(.016,'#f2c21c',.064,.046,0,{n:8,m:6}).sph(.012,'#f2c21c',-.062,.046,0,{n:8,m:6}));
OB('avocado','Avocado',m=>m.sph(.055,'#3f7d3a',.012,.052,0,{s:[1.1,.92,.92]}).sph(.038,'#4a8a40',-.048,.05,0,{s:[1.15,.9,.9]}).sph(.009,C.woodD,-.092,.052,0,{n:6,m:5}));
OB('gurke','Gurke',m=>m.add(new T.CapsuleGeometry(.032,.17,5,12),'#3f8f46',0,.034,0,{r:[0,0,H]}).sph(.01,'#a9c95a',.12,.034,0,{n:6,m:5}));
OB('pflaume','Pflaume',m=>m.sph(.044,'#6a3a8f',0,.042,0,{s:[1.15,.95,1]}).cyl(.004,.005,.025,C.woodD,-.02,.078,0,{n:5}));
OB('kohl','Kohlkopf',m=>{m.sph(.1,'#a6d886',0,.092,0,{s:[1,.92,1]});for(let i=0;i<6;i++){const a=i*1.05;m.sph(.075,i%2?'#8cc76c':'#9ad07a',Math.sin(a)*.045,.075,Math.cos(a)*.045,{s:[1,1,1],n:12,m:9})}return m});
OB('paprika','Paprika',m=>{for(let i=0;i<4;i++)m.sph(.036,'#ffb31f',Math.sin(i*1.571+.78)*.024,.052,Math.cos(i*1.571+.78)*.024,{s:[1,1.4,1],n:12,m:9});return m.cyl(.008,.012,.03,C.green,0,.092,0,{n:6})});
OB('aubergine','Aubergine',m=>m.sph(.05,'#4b2560',.045,.048,0,{s:[1.4,.95,.95]}).sph(.036,'#4b2560',-.045,.042,0,{s:[1.6,.95,.95]}).cyl(.012,.034,.03,'#4f9a48',-.105,.03,0,{r:[0,0,H],n:8}));
OB('melone','Melone',m=>m.sph(.135,(x,y,z)=>new T.Color(Math.sin(Math.atan2(y-.125,z)*9+x*18)>.25?'#2f7a36':'#5fb35a'),0,.125,0,{s:[1.12,.94,1],n:26,m:18}));
/* ---- Auslage ---- */
const ding={};/* Form eines echten Dings, damit im Regal dasselbe liegt wie in der Hand */
const legDing=(m,t,x,y,z,r=0)=>{const q=ding[t]??=(()=>{const o=D[t].b({type:t,s:{}}),l=[];o.updateMatrixWorld(true);o.traverse(n=>{if(n.isMesh&&n.geometry.attributes.color)l.push(n.geometry.clone().applyMatrix4(n.matrixWorld))});return l})();for(const e of q){const c=e.clone();for(const a of Object.keys(c.attributes))if(!['position','normal','color','tx'].includes(a))c.deleteAttribute(a);if(r)c.rotateY(r);c.translate(x,y,z);m.g.push(c)}};
const REIHE={brot:[.17,.2],schokolade:[.2,.1],milch:[.125,.27],joghurt:[.115,.1],kaese:[.24,.12],ei:[.1,.12],kuchen:[.28,.15],wurst:[.26,.09],saft:[.11,.25],limo:[.095,.25],wasserfl:[.095,.25],maisdose:[.1,.25],tomatendose:[.1,.25]};
/* Ein Fach füllen: von x0 bis x1 nebeneinander, zwei hintereinander */
const fuellen=(m,l,fach,t,x0,x1,y,zv,tief)=>{const P1=PACK[t],[b,h]=P1?[P1[5]+.008,P1[6]]:REIHE[t],n=Math.max(1,Math.floor((x1-x0+.004)/b)),s=(x0+x1)/2-(n-1)*b/2;
 for(let i=0;i<n;i++){const x=s+i*b;if(P1){m.box(P1[5],P1[6],Math.min(tief,P1[7]*2),P1[2],x,y,zv-Math.min(tief,P1[7]*2)/2,{flat:1,art:0});l.add(x,y+.004,zv+.002,P1[5]*.95,P1[6]*.96,pUv(t))}
  else{const d=['kuchen','kaese','brot','schokolade','wurst'].includes(t)?.13:.055;for(const y2 of t==='maisdose'||t==='tomatendose'?[0,.123]:[0])for(const k of klein?[0]:[0,1]){if(k*.12+d*2>tief+.05)break;if(t==='limo'||t==='wasserfl')flasche(m,x,y,zv-.045-k*.1,t==='limo'?['#d23b2f','#3f9a5a','#f2a12a'][(Math.round(y*7)+Math.round((x0+9)*3))%3]:'#6fc3ea',C.white,1.05);else if(t.endsWith('dose')&&t!=='kakaodose')dose(m,x,y+y2,zv-.05-k*.1,t==='maisdose'?'#e8b32a':'#c9402e');else legDing(m,t,x,y,zv-d-k*.13)}}}
 fach.push([t,(x0+x1)/2,y+.002,zv-.06,(x1-x0)/2+.015,h/2+.03,.4]);return n};
const auslage=(t,name,bau,o={})=>{const f=[];let probe=null;const neu=()=>{f.length=0;const r=bau(f);return r};def(t,name,'-',{fixed:1,nofree:1,fach:f,b:()=>probe=neu(),...o})};
const regal=(t,name,w,F,c,fh=.36,o={})=>auslage(t,name,f=>{const m=mb(),v=mb(),l=new Bilder,pr=new Bilder,U=.12,d=.42,h=F.length*fh+U+.1;m.box(w,U,d,shade(c,.7),0,0,0,{flat:1,art:0}).box(w,h,.03,'#eceef4',0,0,-d/2,{flat:1,art:0}).box(w+.05,.05,d,c,0,h,0,{flat:1,art:0});for(const x of[-w/2,w/2])m.box(.05,h,d+.01,c,x,0,0,{flat:1,art:0});
  F.forEach((r,j)=>{const y=U+j*fh,b=(w-.08)/r.length;m.box(w,.03,d,'#eef0f5',0,y,0,{flat:1,art:0}).box(w,.055,.02,c,0,y-.012,d/2+.004,{flat:1,art:0});r.forEach((t,i)=>{const x0=-w/2+.04+i*b;fuellen(v,l,f,t,x0+.012,x0+b-.012,y+.03,.18,.34);pr.add(x0+b/2,y-.03,d/2+.018,.1,.09,pZelle(t))})});
  return grp(m.mesh(),still(v.mesh()),still(l.mesh(packM)),still(pr.mesh(preisM)))},o);
const ROT='#c9402e';
regal('regal1','Warenregal',2.05,[['kekspack','muesli','chips'],['nudeln','reis','mehl'],['limo','saft','wasserfl'],['teebox','kakaodose','waffeln'],['maisdose','tomatendose','teebox']],ROT);
regal('regal2','Warenregal',2.05,[['reis','nudeln','mehl'],['muesli','waffeln','kekspack'],['brot','schokolade','brot'],['maisdose','kakaodose','tomatendose'],['teebox','chips','muesli']],ROT);
regal('regal3','Warenregal',1.4,[['mehl','nudeln'],['kekspack','waffeln'],['chips','muesli']],ROT,.34);
regal('regal4','Warenregal',1.2,[['chips','limo'],['waffeln','kekspack'],['schokolade','teebox'],['saft','wasserfl']],'#3f9a5a',.34);
/* Obst in schrägen Holzkisten, vier Stufen */
const STUFEN=[['apfel','orange','tomate','avocado','zitrone','pflaume'],['orange','apfel','paprika','zitrone','apfel','tomate'],['moehre','gurke','zitrone','orange','avocado','paprika'],['kohl','aubergine','banane','kohl','melone','banane']];
auslage('obstregal','Obstregal',f=>{let zf=7;const R=()=>(zf=zf*16807%2147483647)/2147483647,m=mb(),v=mb(),pr=new Bilder,w=3.9,b=w/6,k=.42,cy=Math.cos(k),sy=Math.sin(k);
 STUFEN.forEach((r,j)=>{const y=.3+j*.36,zz=.34-j*.23,P=(u,q)=>[y+q*cy+u*sy,zz+q*sy-u*cy];/* u nach hinten, q nach oben */r.forEach((t,i)=>{const x=-w/2+(i+.5)*b,[c,rr,s,stiel]=OBST[t],br=(bw,h,d,u,q,dx=0)=>{const[a,e]=P(u,q);m.box(bw,h,d,C.wood,x+dx,a-h/2,e,{r:[k,0,0],flat:1})};br(b-.03,.025,.4,0,0);br(b-.03,.13,.022,-.2,.05);br(b-.03,.17,.022,.2,.07);for(const e of[-1,1])br(.022,.13,.4,0,.05,e*(b/2-.03));
   const sx=Math.max(rr*2*(s[0]>2?s[0]*.95:s[0]),rr*2),sz=Math.max(rr*2*(s[2]>2?s[2]*.95:s[2]),rr*2),nx=Math.max(1,Math.floor((b-.09)/sx)),nz=Math.max(1,Math.floor(.36/sz)),leg=(px,u,q,g1)=>{const[a,e]=P(u,q);v.sph(rr*g1,shade(c,.93+R()*.14),px,a,e,{s,n:klein?7:10,m:klein?5:8,r:s[2]>2?[k,0,0]:undefined,art:0});if(stiel&&!klein)v.cyl(.004,.006,.02,t==='apfel'?C.woodD:C.green,px,a+rr*.82,e,{n:5,art:0})};
   for(let a=0;a<nx;a++)for(let q=0;q<nz;q++)leg(x+(a-(nx-1)/2)*((b-.09)/nx)+(nx>2?(q%2?.012:-.012):0),-.17+sz/2+q*(.34/nz),.02+rr*.95,.95+R()*.1);if(rr<.07&&nx>1)for(let a=0;a<nx-1;a++)leg(x+(a-(nx-2)/2)*((b-.09)/nx),.05,.02+rr*2.3,1);
   const[py,pz]=P(-.225,-.01),[fy,fz]=P(-.02,.12);pr.add(x,py-.02,pz+.045,.13,.12,pZelle(t));f.push([t,x,fy,fz,b/2,.2,.26])})});
 for(const x of[-w/2,w/2])m.box(.05,2,.05,'#6f7a99',x,0,-.42,{flat:1,art:0}).box(.05,.05,.86,'#6f7a99',x,.12,0,{flat:1,art:0}).box(.05,1.5,.05,'#6f7a99',x,.05,-.03,{flat:1,art:0,r:[-.55,0,0]});m.box(w,.2,.05,'#5f6a88',0,.05,.42,{flat:1,art:0});return grp(m.mesh(),still(v.mesh()),still(pr.mesh(preisM)))});
/* Kühl- und Gefrierschränke mit Glastüren */
const glasM=new T.MeshLambertMaterial({color:'#dff4ff',emissive:'#dff4ff',emissiveIntensity:.25,transparent:true,opacity:.13,depthWrite:false}),lichtM=new T.MeshBasicMaterial({color:'#f6fdff'});
const TUER=[['milch','joghurt','kaese','milch'],['ei','wurst','joghurt','kuchen'],['limo','saft','wasserfl','limo'],['tkpizza','erbsen','fischstab','beeren'],['eisbox','tkpizza','beeren','eisbox']];
auslage('kuehlwand','Kühlwand',f=>{const b=.86,n=TUER.length,w=n*b,h=2.12,BL='#4d79c9',m=mb(),v=mb(),l=new Bilder,pr=new Bilder,li=mb(),R='#39404f';m.box(w+.08,.24,.72,shade(BL,.75),0,0,0,{q:.02,art:0}).box(w+.08,.28,.72,BL,0,h-.1,0,{q:.02,art:0}).box(w,h-.3,.04,'#eaf6fb',0,.22,-.34,{flat:1,art:0});for(let i=0;i<=n;i++)m.box(.05,h-.3,.68,'#e3e8ee',-w/2+i*b,.22,-.01,{flat:1,art:0});
 TUER.forEach((r,i)=>{const x=-w/2+(i+.5)*b;for(const s of[-1,1])li.box(.02,h-.42,.02,'#fff',x+s*(b/2-.04),.28,.28,{flat:1});r.forEach((t,j)=>{const y=.27+j*.41;m.box(b-.06,.018,.56,'#cfd9e2',x,y,-.04,{flat:1,art:0});fuellen(v,l,f,t,x-b/2+.07,x+b/2-.07,y+.02,.2,.4);pr.add(x-.2+(j%2)*.3,y-.06,.262,.09,.08,pZelle(t))});
  m.box(b-.04,.05,.04,R,x,.24,.35,{flat:1,art:0}).box(b-.04,.05,.04,R,x,h-.17,.35,{flat:1,art:0});for(const s of[-1,1])m.box(.035,h-.4,.04,R,x+s*(b/2-.035),.26,.35,{flat:1,art:0});m.cyl(.014,.014,.55,'#e9edf2',x+b/2-.09,.95,.4,{n:8,art:0})});
 const gl=noRay(still(new T.Mesh(new T.PlaneGeometry(w-.05,h-.4),glasM)));gl.position.set(0,h/2+.03,.355);gl.renderOrder=3;return grp(m.mesh(),still(v.mesh()),still(l.mesh(packM)),still(pr.mesh(preisM)),noRay(still(li.mesh(lichtM,false))),gl)});
/* Eistruhe, von oben offen */
auslage('eistruhe','Eistruhe',f=>{const w=2.1,m=mb(),l=new Bilder,pr=new Bilder,S=['eisbox','tkpizza','beeren','waffeln','eisbox'],b=(w-.16)/S.length;m.box(w,.66,.82,'#f3f6f9',0,0,0,{q:.04,art:0}).box(w+.01,.12,.83,C.red,0,.4,0,{flat:1,art:0}).box(w-.1,.02,.7,'#cfe8f5',0,.65,0,{flat:1,art:0});
 S.forEach((t,i)=>{const x0=-w/2+.08+i*b,c=PACK[t][2];for(let a=0;a<2;a++)for(let q=0;q<3;q++){const x=x0+b*(a+.5)/2,z=.22-q*.23;m.box(b/2-.012,.05,.21,c,x,.66,z,{flat:1,art:0});l.add(x,.712,z+.1,b/2-.02,.2,pUv(t),1)}pr.add(x0+b/2,.56,.417,.11,.1,pZelle(t));f.push([t,x0+b/2,.72,.1,b/2,.14,.42])});
 for(const s of[-1,1])m.box(w,.09,.04,'#8894a8',0,.66,s*.4,{flat:1,art:0}).box(.04,.09,.82,'#8894a8',s*(w/2-.02),.66,0,{flat:1,art:0});return grp(m.mesh(),still(l.mesh(packM)),still(pr.mesh(preisM)))});
/* Kassentisch mit Band: was darauf liegt, zählt wie im Wagen */
def('band','Kassenband','-',{fixed:1,korb:1,b:()=>{const m=mb().box(1.5,.72,.62,'#eceff4',0,0,0,{art:0}).box(1.51,.12,.63,C.green,0,.32,0,{flat:1,art:0}).box(1.44,.04,.5,C.dark,0,.72,0,{flat:1,art:0}).box(1.5,.07,.05,C.grey,0,.72,.28,{flat:1}).box(1.5,.07,.05,C.grey,0,.72,-.28,{flat:1}).box(.05,1.5,.05,'#6f7a99',.7,.3,-.27,{flat:1,art:0}).cyl(.12,.12,.05,C.green,.7,1.82,-.27,{r:[H,0,0],art:0});return grp(m.mesh())}});
def('kassentisch','Kassentisch','-',{fixed:1,nofree:1,oben:.72,b:()=>grp(mb().box(.8,.72,.62,'#eceff4',0,0,0,{art:0}).box(.81,.12,.63,C.green,0,.32,0,{flat:1,art:0}).box(.8,.03,.62,'#cfd6e0',0,.7,0,{flat:1,art:0}).mesh())});
/* Hängeschild über einer Abteilung: s.k ist der Text, s.c die Farbe */
def('marktschild','Schild','-',{fixed:1,nofree:1,b:it=>{const q=document.createElement('canvas'),x=q.getContext('2d'),t=tex(q);q.width=512;q.height=120;const w=1.7,zeichne=()=>{x.clearRect(0,0,512,120);x.fillStyle=it.s?.c??C.green;x.beginPath();x.roundRect(4,4,504,112,26);x.fill();x.lineWidth=6;x.strokeStyle='#fff';x.stroke();x.fillStyle='#fff';x.textAlign='center';const s=L(it.s?.k??'Kasse');passt(x,s,450,62);x.fillText(s,256,81);t.needsUpdate=true};zeichne();schilder.push(zeichne);if(schilder.length>24)schilder.shift();
 const o=noRay(still(new T.Mesh(new T.PlaneGeometry(w,w*120/512),new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide})))),m=mb();for(const s of[-1,1])m.cyl(.008,.008,.3,'#7a8296',s*w*.4,w*.11,0,{n:5,art:0});return grp(o,noRay(still(m.mesh())))}});
malen();document.fonts?.ready?.then(()=>{stand='';malen()});
/* Welches Fach liegt an diesem Punkt? p im Raum des Möbels */
const fachBei=(t,p)=>{let b=null,e=1.12;for(const q of D[t]?.fach??[]){const d=Math.max(Math.abs(p.x-q[1])/q[4],Math.abs(p.y-(t==='obstregal'||t==='eistruhe'?q[2]:q[2]+q[5]-.03))/q[5],Math.abs(p.z-q[3])/(q[6]+.12));if(d<e){e=d;b=q}}return b};
/* Räume: Obst und Gemüse, Lebensmittel, Kühlung, Kasse */
const schild=(k,c)=>['marktschild',0,2.2,.75,0,{s:{k,c}}];
const RAUM={obst:{n:'Obst und Gemüse',w:7,b:0,pur:1,win:[],seed:[['obstregal',-.25,0,-1.75,0],['wagen',2,0,-1.2,.1],['wagen',2,0,-.2,.1],['pflanze',-2.2,0,.9,0],schild('Obst und Gemüse','#4f9f4b')]},
 waren:{n:'Lebensmittel',w:6,b:7,pur:1,win:[],seed:[['regal1',-1.08,0,-2.1,0],['regal2',1.08,0,-2.1,0],['regal3',0,0,-.35,0],schild('Lebensmittel',ROT)]},
 kuehl:{n:'Kühlung',w:12,b:14,pur:1,win:[],seed:[['kuehlwand',0,0,-1.95,0],['eistruhe',.35,0,-.2,0],schild('Kühl und gefroren','#4d79c9')]},
 kassen:{n:'Kassenbereich',w:6,b:7,pur:1,win:[],seed:[['band',-1.25,0,-.6,0],['kassentisch',-.1,0,-.6,0,{c:[['kasse',0,.72,0,0]]}],['regal4',1.55,0,-2.1,0],['bank',2,0,.2,-H],['pflanze',-2.1,0,-2,0],schild('Kasse','#d9951c')]}};
/* Muss einmal gebaut sein, damit die Fächer bekannt sind */
for(const t of['regal1','regal2','regal3','regal4','obstregal','kuehlwand','eistruhe'])if(!D[t].fach.length)D[t].b({type:t,s:{}});
return{fachBei,marktMalen:malen,RAUM,PACK,OBST,NEUWARE:[...PT.filter(t=>t!=='nudeln'),'limo','wasserfl','maisdose','tomatendose','zitrone','avocado','gurke','pflaume','kohl','paprika','aubergine','melone']}}
