/* Menüs liegen seitlich: das Zimmer bleibt sichtbar und das Bild springt nicht nach oben */
import {open,pruefe,ende} from './browser.mjs';
for(const[w,h]of[[390,780],[844,390],[1200,760]]){
  const n=w+'x'+h,{b,p}=await open(w,h);await p.evaluate(()=>{KK.R.setAnimationLoop(null);window.run=k=>{const r=KK.R.render;KK.R.render=()=>{};for(let i=0;i<k;i++)KK.step(.05);KK.R.render=r};KK.wahl(false);KK.goPlace('home');run(20)});
  const stand=()=>p.evaluate(async()=>{await new Promise(f=>setTimeout(f,250));run(70);await new Promise(f=>setTimeout(f,60));const q=s=>{const e=document.querySelector(s);if(!e||e.hidden)return null;const r=e.getBoundingClientRect();return r.width?[r.left,r.top,r.right,r.bottom].map(Math.round):null};return{y:KK.orb.t.y,d:KK.orb.d,sb:KK.SB,sheet:q('#sheet'),tabs:q('#tabs'),reiter:q('#sheet .reiter'),topf:q('#sheet .topfreihe'),mode:q('#mode')}});
  const frei=z=>z.sheet[0]>=w*.55&&z.sheet[2]<=w,ueber=(a,c)=>a&&c&&a[0]<c[2]-1&&c[0]<a[2]-1&&a[1]<c[3]-1&&c[1]<a[3]-1;
  await p.evaluate(()=>{const r=KK.roomsOf('home').find(r=>KK.W.rooms[r[0]].type==='kueche');KK.zimmerZoom(r)});const a=await stand();
  await p.evaluate(()=>{const o=Object.values(KK.W.items).find(i=>KK.D[i.type].stove&&i.place==='home');window.herd=o.id;KK.kochen(o.id)});const k=await stand();
  pruefe(n+' Kochen: Menü rechts, Zimmer frei',frei(k),k);pruefe(n+' Kochen: Bild springt nicht hoch',Math.abs(k.y-a.y)<.25,[a,k]);
  const x=await p.evaluate(()=>{const v=KK.V[herd].getWorldPosition(new KK.T.Vector3());v.y+=.5;v.project(KK.cam);return[(v.x+1)/2*KK.W2,(1-v.y)/2*innerHeight]});
  pruefe(n+' Kochen: Herd im freien Teil',x[0]>0&&x[0]<k.sheet[0]&&x[1]>60&&x[1]<h-60,x);pruefe(n+' Kochen: nichts überdeckt sich',!ueber(k.sheet,k.mode)&&!ueber(k.sheet,k.tabs)&&!ueber(k.topf,k.tabs),k);
  for(const t of['bauen','kiste']){await p.evaluate(t=>KK.openSheet(t),t);const z=await stand();pruefe(`${n} ${t}: seitlich, Bild bleibt`,frei(z)&&Math.abs(z.y-a.y)<.25&&!ueber(z.sheet,z.mode)&&!ueber(z.reiter,z.tabs),z)}
  await p.evaluate(()=>KK.openSheet(null));const e=await stand();pruefe(n+' geschlossen: Bild wieder ganz',e.sb===0&&!e.sheet&&Math.abs(e.d-a.d)<.1&&!await p.evaluate(()=>KK.cam.view?.enabled),[a,e]);
  /* Menü unten: eingeklappt, auf Knopfdruck da, nach dem Antippen der Welt wieder weg */
  const zu=()=>p.evaluate(async()=>{await new Promise(f=>setTimeout(f,80));const s=q=>document.querySelector(q).getBoundingClientRect().width>0;return[s('#tabs'),s('#menue')].join()}),m=[await zu()];await p.click('#menue');m.push(await zu());await p.mouse.click(w/2,h*.45);m.push(await zu());await p.click('#menue');await p.click('#tabs button:has-text("Kiste")');m.push(await zu());await p.evaluate(()=>KK.openSheet(null));m.push(await zu());
  await p.evaluate(()=>KK.C2.menuSek=.3);await p.click('#menue');await p.waitForTimeout(500);m.push(await zu());await p.evaluate(()=>{KK.C2.menuZu=false;KK.openSheet(null)});await p.evaluate(()=>KK.openSheet('kiste'));await p.evaluate(()=>KK.openSheet(null));m.push(await zu());
  pruefe(n+' Menü klappt auf und zu',m.join(' ')==='false,true true,false false,true true,false false,true false,true true,false',m);
  await(w>1000?ende(b):b.close())}
