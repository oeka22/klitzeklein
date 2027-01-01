// Kauf mit echtem Geld in der Brille: Ort antippen öffnet das Kauffenster, der Zeigefinger kauft, auch wenn der Laden die Brillen-Sitzung beendet
import{open,pruefe,ende}from'./browser.mjs';
const{b,p}=await open(600,600,true);const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);let z;
await p.addInitScript(()=>{window.getDigitalGoodsService=async()=>({getDetails:async l=>l.map(i=>({itemId:i,price:{currency:'EUR',value:'1.99'}})),listPurchases:async()=>[]});window.PaymentRequest=class{async show(){window.GEKAUFT=(window.GEKAUFT||0)+1;await KK.R.xr.getSession()?.end();return{complete:async()=>{window.FERTIG=1}}}}});
await p.route('**/config.json*',r=>r.fulfill({json:{config:{},codes:[],events:[],server:{url:'',key:''},kauf:{an:true}}}));await p.reload();await p.waitForFunction(()=>window.KK?.V&&Object.keys(KK.V).length>50);
await p.waitForSelector('#vr:not([hidden])');await E(()=>{window.w=ms=>new Promise(r=>setTimeout(r,ms));dev.position.set(0,1.6,0);KK.wahl(false);KK.W.neu=0;KK.zurKarte('hometown')});await W(800);await p.click('#vr',{force:true});await p.waitForFunction(()=>KK.leiste.visible,null,{timeout:30000});await W(1200);
z=await E(async()=>{KK.panel.visible=false;KK.betreten('wald');await w(900);return[KK.panel.visible,KK.xrTab,KK.xw.visible,KK.pbtn.map(k=>k.k)]});if(process.env.BILD)await p.screenshot({path:process.env.BILD+'.png'});
pruefe('Kauffenster auf der Menütafel, ohne Auswahl Puppenhaus oder Brille',z[0]&&z[1]==='geld:ort_wald'&&!z[2]&&z[3].some(k=>/1[.,]99/.test(k)),z);
z=await E(async()=>{KK.pbtn.find(k=>/^(Kaufen|Buy) ·/.test(k.k)).f();for(let i=0;i<60&&!window.FERTIG;i++)await w(100);await w(1200);return[GEKAUFT,window.FERTIG,KK.KAUF.hat('ort_wald'),KK.R.xr.isPresenting,KK.mode,KK.offenDa('wald')]});
pruefe('Kauf gelingt, auch wenn die Brillen-Sitzung dabei endet',z[0]===1&&z[1]===1&&z[2]&&z[5]&&z[4]==='karte',z);
await W(1500);/* die nachgestellte Brille lässt ihr Bild über den Knöpfen liegen */await E(()=>{document.getElementById('vr').onclick()});await p.waitForFunction(()=>KK.leiste.visible,null,{timeout:30000});await W(1200);z=await E(async()=>{KK.panel.visible=false;KK.betreten('wald');await w(900);return[KK.xw.visible,KK.panel.visible]});pruefe('Danach geht es wie gewohnt hinein',z[0]&&!z[1],z);
await ende(b);
