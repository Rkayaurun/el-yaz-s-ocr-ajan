const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,cs] of [[1200,850,'light'],[390,844,'dark']]){const p=await b.newPage({viewport:{width:w,height:h},colorScheme:cs});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{const S={};const mk=path=>({doc:i=>({async get(){return{exists:false}},async set(v){S[path+i]=v;fire()},async delete(){delete S[path+i];fire()}}),onSnapshot(f){subs.push([path,f]);fire()}});const subs=[];const fire=()=>subs.forEach(([p,f])=>f({docs:Object.keys(S).filter(k=>k.startsWith(p)&&!k.includes('ayar')).map(k=>({id:k.slice(p.length),data:()=>Object.freeze({...S[k]})}))}));window.S=S;
const smp=async(i,o)=>{o.onText({text:'özet'});return{text:'Kısa özet.',truncated:false}};smp.limits=async()=>({images:{maxCount:5,mediaTypes:['image/jpeg','image/png']}});smp.json=async(i,o)=>{if(i.includes('"olaylar"')){window.P=i;return{olaylar:[{ad:'Dişçi',gun:'2030-01-08',bas:'15:00',bit:'',tahmin:true,tekrar:'',yer:'Kadıköy',soz:'salı 3te dişçi'},{ad:'Annemin doğum günü',gun:'2030-03-05',bas:'',bit:'',tekrar:'YEARLY',yer:'',soz:'5 mart annemin doğum günü'},{ad:'Bozuk',gun:'2030-02-31'}]}}window.IM=o.images;const f=new FileReader();window.IMG=await new Promise(r=>{f.onload=()=>r(f.result);f.readAsDataURL(o.images.at(-1))});return{baslik:'Pazar alışverişi',ham:'yarın ahmetle pazara gidicez, domates\nalmayı unutma bende geliyorum',duzeltilmis:"Yarın Ahmet'le pazara gideceğiz, domates almayı unutma. Ben de geliyorum.",belirsiz:['domates']}};
window.claude={use:async n=>({sample:smp,db:{collection:mk},user:{id:async()=>'u'},assets:{upload:async()=>({id:'abc'}),delete:async()=>{}},mcp:{callTool:async(s,t,g)=>{(window.C??=[]).push([s,t,g]);if(t==='list_events')return{payload:{events:[{summary:'Dişçi',htmlLink:'https://calendar.google.com/x'}]}};if(!window.K){window.K=1;throw{code:'server_unavailable'}}return{payload:{htmlLink:'https://calendar.google.com/y'}}}},downloads:{save:async()=>{}}})[n]}});
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','index.html')).href);await p.waitForTimeout(400);
const D=__dirname+'/cikti';require('fs').mkdirSync(D,{recursive:true});await p.screenshot({path:`${D}/a${w}.png`});
const c=await p.locator('#c').boundingBox();await p.mouse.move(c.x+80,c.y+120);await p.mouse.down();for(let i=0;i<40;i++)await p.mouse.move(c.x+80+i*5,c.y+120+30*Math.sin(i/2));await p.mouse.up();
await p.click('#kaydet');await p.waitForSelector('#not:not([hidden])');
require('fs').writeFileSync(`${D}/ink.jpg`,Buffer.from((await p.evaluate(()=>IMG)).split(',')[1],'base64'));
const A=require('assert');await p.click('#tBul');await p.waitForSelector('.etk');A.equal(await p.locator('.etk').count(),2);
A.equal(await p.inputValue('#t0-bit'),'16:00');await p.screenshot({path:`${D}/t${w}.png`,fullPage:true});
await p.click('#t0-ekle');await p.waitForSelector('text=Kontrol et ve ekle');A.equal(await p.evaluate(()=>C.length),1);
await p.click('#t0-ekle');await p.waitForSelector('text=Takvimde aç');A.deepEqual(await p.evaluate(()=>C.map(x=>x[1])),['create_event','list_events']);
await p.click('#t1-ekle');await p.waitForFunction(()=>document.querySelectorAll('.etk a').length===2);
A.deepEqual(await p.evaluate(()=>C[2][2]),{summary:'Annemin doğum günü',startTime:'2030-03-05T00:00:00',endTime:'2030-03-06T00:00:00',allDay:true,recurrenceData:['RRULE:FREQ=YEARLY'],description:'El yazısı notumdan: 5 mart annemin doğum günü'});
A.deepEqual(await p.evaluate(()=>Object.values(S)[0].takvim.map(x=>x.durum)),['eklendi','eklendi']);
await p.click('#tBul');await p.waitForSelector('text=Yeni bir tarih bulunamadı');A.equal(await p.locator('.etk').count(),2);
A.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);if(w>1000)console.log(await p.evaluate(()=>P.split('\n')[2]),await p.evaluate(()=>C[0]));console.log('takvim tamam',w);}
await b.close()})()
