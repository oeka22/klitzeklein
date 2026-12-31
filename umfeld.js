/* Umgebung: die Stadt der Landkarte rings um den Ort. Häuserreihen auf Stufen, in der Mitte gerade, an den Seiten im Bogen nach vorn.
   Alles aus den Häusern von haeuser.js, zusammengefasst in wenige Netze. Wer etwas ändert: Dreiecke zählen (Test umfeld) */
const gl=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
/* Reihen: r = Abstand der Häuser, mauer = Abstand der Stützmauer davor, h = Höhe der Stufe */
export const REIHEN=[{r:11,mauer:5.6,h:.7},{r:20,mauer:14.6,h:3.3},{r:29,mauer:23.6,h:6.4}],HANG=[34,50,11.5];
export const GROSS={hometown:['schule','cafe','krankenhaus','supermarkt','restaurant','laden','friseur','wache','tierladen','praxis'],bucht:['cafe','hotel']};
const TYP={schule:'schule',cafe:'cafe',krankenhaus:'kranken',supermarkt:'markt',restaurant:'restaurant',laden:'kaufhaus',friseur:'friseur',wache:'polizei',tierladen:'tier',praxis:'arzt',hotel:'hotel'};
export function umfeld(T,o){const{m,w,li,HS,MASS,FARBEN,tree,tanne,versetzt,x0,x1,y,k,stadt,wald,klein,haus,forst=k==='wald',luecke}=o,schnee=stadt==='schneetal',meer=stadt==='bucht',S=3.4,xm=(x0+x1)/2,s=(x1-x0)/2+6,zc=-3,W0=1.62;
 let sa=[...k].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0;const zuf=()=>{sa=(sa*1664525+1013904223)>>>0;return sa/4294967296};
 const ab=a=>1-gl(.8,1.6,a),hin=(r,v,a,l)=>a?[xm+v*(s+Math.sin(a)*r),zc-Math.cos(a)*r]:[xm+l,zc-r],an=(r,l)=>{const q=Math.abs(l),v=l<0?-1:1,a=q>s?(q-s)/r:0,[x,z]=hin(r,v,a,l);return{x,z,a,ry:-v*a}};
 /* Stationen: gerade Mitte, dann Bogen */
 const ST=[];for(let i=14;i>0;i--)ST.push([-1,W0*i/14,0]);for(let i=0;i<=4;i++)ST.push([1,0,-s+s*i/2]);for(let i=1;i<=14;i++)ST.push([1,W0*i/14,0]);
 const band=(r0,h0,r1,h1,c,art,wand)=>{const v=[],p=ST.map(([d,a,l])=>[[r0,h0],[r1,h1]].map(([r,h])=>{const[x,z]=hin(r,d,a,l);return[x,y+h*ab(a),z]}));for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c2,d]=p[i+1];v.push(...a,...c2,...b,...c2,...d,...b)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();m.add(g,c,0,0,0,{art})};
 const GR=schnee?'#eef4fa':meer?'#c9cf8f':'#86c96c',MA=schnee?'#cfd9e4':meer?'#e8d7b4':'#cbb999',GA=schnee?5:3,WEG=schnee?'#dfe6ee':'#d9ccb4';
 /* Palme mit wenig Flächen */
 let pa=null;const palme=(x,Y,z,f)=>{if(!pa){pa=[];for(let i=0;i<5;i++)pa.push([new T.CylinderGeometry(.1-i*.008,.13-i*.008,.5,6).translate(Math.sin(i*.2)*.3,i*.47+.25,0),i%2?'#b98a55':'#a87a48',8]);for(let i=0;i<9;i++){const a=i*.698,q=new T.ConeGeometry(.2,1.25,4,3);q.scale(1,1,.28);q.translate(0,.62,0);const p=q.attributes.position;for(let j=0;j<p.count;j++){const e=p.getY(j);p.setZ(j,p.getZ(j)+e*e*.42)}q.computeVertexNormals();q.rotateX(1-(i%2)*.3).rotateY(a).translate(.24,2.3,0);pa.push([q,i%2?'#4f9f4a':'#69b552',4])}}const n=m.g.length;for(const[g,c,art]of pa)m.add(g.clone(),c,0,0,0,{art});versetzt(m,n,x,Y,z,f,x*2.3)};
 const kugel=(x,Y,z,f,c)=>{m.sph(.5*f,c,x,Y+.85*f,z,{n:9,m:6,s:[1,1.25,1],art:4});m.cyl(.06*f,.09*f,.5*f,'#7a5a40',x,Y,z,{n:5,art:1})};
 const baum=(x,Y,z,f)=>{if(schnee){const n=m.g.length;tanne(m);versetzt(m,n,x,Y,z,f*1.15,x)}else if(meer)palme(x,Y,z,f*1.1);else if(zuf()<.4)kugel(x,Y,z,f*1.5,'#4f9f58');else{m.cyl(.1*f,.15*f,1*f,'#7a5a40',x,Y,z,{n:6,art:1});for(const[a,b,c,r,q]of[[0,1.5,0,.6,'#5cae5a'],[-.42,1.2,.1,.42,'#4f9f58'],[.42,1.25,-.1,.44,'#63b660'],[.04,1.95,.1,.4,'#7cc870']])m.sph(r*f,q,x+a*f,Y+b*f,z+c*f,{n:9,m:6,art:4})}};
 const setz=(f,p,Y,g=S)=>{const a=m.g.length,b=w.g.length;f();versetzt(m,a,p.x,Y,p.z,g,p.ry);versetzt(w,b,p.x,Y,p.z,g,p.ry)};
 HS.neu(m,w);let vor=0;const wahr=(GROSS[stadt]??[]).filter(q=>q!==k);let wi=sa%Math.max(1,wahr.length);
 REIHEN.forEach((R,n)=>{const h=R.h,next=REIHEN[n+1]?.mauer??HANG[0];if(wald){/* im Freien sanfte Hänge statt Mauern */const u=n?3.2:1;band(R.mauer-u,vor,R.mauer+.3,h,GR,GA);band(R.mauer+.3,h,REIHEN[n+1]?next-3.2:next,h,GR,GA)}else{band(R.mauer,vor,R.mauer+.02,h+.12,MA,16);band(R.mauer,h+.12,R.mauer+.3,h+.12,MA,16);band(R.mauer+.3,h,next,h,GR,GA)}if(!wald||n)band(R.r-4.5,h+.04,R.r-3,h+.04,schnee?'#aeb8c4':'#6a6870',9);if(!wald||n)band(R.r-3,h+.07,R.r-2.35,h+.07,WEG,10);vor=h;
  const fern=wald&&(n<1||n<2&&forst),L=s+R.r*1.2;let l=-L+zuf()*2,i=n;if(fern){for(;l<L;l+=forst?2+zuf()*1.4:3.6+zuf()*3.4){const p=an(R.r-2+zuf()*3.4,l);baum(p.x,y+h*ab(p.a)-.05,p.z,1.4+zuf()*.8)}return}
  while(l<L){i++;const Y=p=>y+h*ab(p.a),verdeckt=haus&&n===0&&Math.abs(l+2)<s-6;
   if(i%4===3){for(let j=0;j<(klein?2:3);j++){const p=an(R.r+(j%2)*1.6-.8,l+.8+j*1.7);if(!verdeckt)baum(p.x,Y(p)-.03,p.z,1.5+zuf()*.7)}l+=5;continue}
   const gross=wahr.length&&!verdeckt&&(klein?i%8===1:i%4===(n===1?2:0));
   if(gross){const t=TYP[wahr[wi++%wahr.length]],b=MASS[t][0]*S*.94,p=an(R.r,l+b/2+.4);setz(()=>HS.O[t](0,{}),p,Y(p),S*.94);l+=b+.9;continue}
   const b=1.16+zuf()*.16,hh=1.75+zuf()*.55,F=FARBEN[i*3%FARBEN.length],p=an(R.r,l+b*S/2+.05);if(!verdeckt)setz(()=>HS.alt(0,b,hh,F[0],F[1],schnee?'#f3f7fb':F[2],i),p,Y(p));l+=b*S+.12}
  /* Laternen und kleine Bäume am Gehweg */
  for(let q=-L;q<L;q+=klein?9:6.3){const p=an(R.r-2.62,q),Y=y+h*ab(p.a);if(haus&&n===0&&Math.abs(q)<s-5)continue;m.cyl(.04,.06,2,'#3d4148',p.x,Y,p.z,{n:6,art:0});li.sph(.17,'#fff',p.x,Y+2.1,p.z,{n:7,m:5})}});
 band(HANG[0],vor,HANG[0]+.02,vor+.8,wald?GR:MA,wald?GA:16);band(HANG[0],vor+.8,HANG[1],HANG[2],GR,GA);band(HANG[1],HANG[2],HANG[1]+30,2,GR,GA);
 for(let i=0,N=klein?22:54;i<N;i++){const r=HANG[0]+2+zuf()*13,l=(i/N*2-1)*(s+r*1.15),p=an(r,l),f=(r-HANG[0])/(HANG[1]-HANG[0]);baum(p.x,y+(vor+.8+(HANG[2]-vor-.8)*f)*ab(p.a)-.1,p.z,2.1+zuf()*1.3)}
 /* Rückseite: Bäume in der Lücke zwischen den beiden Bögen */
 if(luecke)for(let i=0;i<(klein?10:20);i++){const v=i%2?1:-1;baum(xm+v*(s+7+i*2.6),y-.05,zc+7+zuf()*9,1.5+zuf()*.9)}
 /* Berge hinter dem Schneetal */
 if(schnee)for(let i=0;i<9;i++){const a=(i/8-.5)*2.9,h=26+(i*7%5)*6,x=xm+Math.sin(a)*105,z=-Math.cos(a)*105,g=new T.ConeGeometry(h*.95,h,7,3),p=g.attributes.position;for(let j=0;j<p.count;j++){const e=p.getY(j)/h+.5;if(e<.99&&e>.01){const d=Math.sin(p.getX(j)*3+i)*.13+1;p.setX(j,p.getX(j)*d);p.setZ(j,p.getZ(j)*d)}}m.add(g,i%2?'#c9d8e8':'#dbe6f1',x,h/2-6,z,{art:5});m.add(new T.ConeGeometry(h*.42,h*.44,7),'#ffffff',x,h*.785-6,z,{art:5})}
 return m}
