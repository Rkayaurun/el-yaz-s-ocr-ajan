const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,cs] of [[1200,850,'light'],[390,844,'dark']]){const p=await b.newPage({viewport:{width:w,height:h},colorScheme:cs});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{const S={};const mk=path=>({doc:i=>({async get(){return{exists:false}},async set(v){S[path+i]=v;fire()},async delete(){delete S[path+i];fire()}}),onSnapshot(f){subs.push([path,f]);fire()}});const subs=[];const fire=()=>subs.forEach(([p,f])=>f({docs:Object.keys(S).filter(k=>k.startsWith(p)&&!k.includes('ayar')).map(k=>({id:k.slice(p.length),data:()=>Object.freeze({...S[k]})}))}));window.S=S;
const smp=async(i,o)=>{o.onText({text:'özet'});return{text:'Kısa özet.',truncated:false}};smp.limits=async()=>({images:{maxCount:5,mediaTypes:['image/jpeg','image/png']}});smp.json=async(i,o)=>{window.IM=o.images;const f=new FileReader();window.IMG=await new Promise(r=>{f.onload=()=>r(f.result);f.readAsDataURL(o.images.at(-1))});return{baslik:'Pazar alışverişi',ham:'yarın ahmetle pazara gidicez, domates\nalmayı unutma bende geliyorum',duzeltilmis:"Yarın Ahmet'le pazara gideceğiz, domates almayı unutma. Ben de geliyorum.",belirsiz:['domates']}};
window.claude={use:async n=>({sample:smp,db:{collection:mk},user:{id:async()=>'u'},assets:{upload:async()=>({id:'abc'}),delete:async()=>{}},downloads:{save:async()=>{}}})[n]}});
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','index.html')).href);await p.waitForTimeout(400);
const D=__dirname+'/cikti';require('fs').mkdirSync(D,{recursive:true});await p.screenshot({path:`${D}/a${w}.png`});
const c=await p.locator('#c').boundingBox();await p.mouse.move(c.x+80,c.y+120);await p.mouse.down();for(let i=0;i<40;i++)await p.mouse.move(c.x+80+i*5,c.y+120+30*Math.sin(i/2));await p.mouse.up();
await p.click('#kaydet');await p.waitForSelector('#not:not([hidden])');
require('fs').writeFileSync(`${D}/ink.jpg`,Buffer.from((await p.evaluate(()=>IMG)).split(',')[1],'base64'));
await p.click('#arac-ozet');await p.waitForTimeout(200);await p.screenshot({path:`${D}/b${w}.png`,fullPage:true});
await p.locator('#metin button').first().click();console.log(await p.textContent('#metin'));await p.click('#gerial2');console.log(await p.textContent('#metin'));
await p.click('#duzenle');await p.fill('#duz','Merhaba dünya');await p.waitForTimeout(900);console.log(await p.evaluate(()=>[Object.values(S).map(x=>x.metin),document.documentElement.scrollWidth,IM.length]));
await p.click('#duzenle');await p.click('#silNot');await p.click('#silNot');await p.waitForTimeout(100);console.log('sonra',await p.evaluate(()=>[Object.keys(S).length,document.getElementById('yaz').hidden,document.getElementById('kaydet').disabled]));}
await b.close()})()
