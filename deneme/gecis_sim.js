// Masada oyun değiştirme: kişiler, kod, izleme anahtarı ve jetonlar korunur
require('./yukle');const A=require('assert');let an=1.8e12;const depo=require('./on_depo')(()=>an);const Y=[];const S=MASA.kur(depo,async(k,o,v)=>{Y.push([o,v]);},()=>an);
(async()=>{const c=(await S({is:'kurulum',sifre:'123456'},'a')).cihaz;A((await S({is:'masaAc',oyun:'yok',cihaz:c,ad:'K'},'a')).ok===0);A((await S({is:'masaAc',oyun:'constructor',cihaz:c,ad:'K'},'a')).ok===0);A((await S({is:'masaAc',oyun:'tombala',cihaz:'x',ad:'K'},'a')).ok===0);
const a=await S({is:'masaAc',oyun:'tombala',cihaz:c,ad:'Gökay',piyon:2},'a');A.equal(a.oyun,'tombala');const id=a.jeton.split('.')[0],m=()=>depo._.M.get(id),J=[a.jeton];const d=await S({is:'durum',jeton:J[0]});const kod=d.benim.kod,izle=d.izle;
for(let i=1;i<8;i++){const r=await S({is:'katil',kod,ad:'K'+i,piyon:2},'x'+i);A(r.ok&&r.oyun==='tombala',r.hata);J.push(r.jeton);}for(let i=0;i<4;i++)A((await S({is:'tb',jeton:J[0],h:{t:'bot'}})).ok);A.equal(m().kisi.length,12);
await S({is:'tb',jeton:J[0],h:{t:'ayar',ayar:{fiyat:25,tv:true,hiz:'y',oto:true}}});A(m().kisi.every(k=>k.oto));
let r=await S({is:'oyunDegis',jeton:J[1],oyun:'monopoly'});A(!r.ok);r=await S({is:'oyunDegis',jeton:J[0],oyun:'monopoly'});A(!r.ok&&/2 kişi/.test(r.hata),r.hata);console.log(r.hata);A.equal(m().kisi.length,12);
A((await S({is:'tb',jeton:J[3],h:{t:'git'}})).ok);A((await S({is:'tb',jeton:J[5],h:{t:'git'}})).ok);const G=[0,1,2,4,6,7].map(i=>J[i]);
// el sürerken geçilemez
A((await S({is:'tb',jeton:J[0],h:{t:'basla'}})).ok);r=await S({is:'oyunDegis',jeton:J[0],oyun:'monopoly'});A(!r.ok);console.log(r.hata);m().durum='son';Y.length=0;
r=await S({is:'oyunDegis',jeton:J[0],oyun:'monopoly'});A(r.ok,r.hata);A.equal(r.oyun,'monopoly');A.equal(Y[0][0],'d');A.equal(Y[0][1].oyun,'monopoly');A.equal(m().kisi.length,6);A.equal(new Set(m().kisi.map(k=>k.piyon)).size,6);A.equal(m().kod,kod);A.equal(m().izle,izle);A(m().kisi.every(k=>!('para'in k)&&!k.bot));A.equal(m().veri.ayar.tv,1);A.equal(m().veri.ayar.hiz,'y');
for(let i=0;i<6;i++){const q=await S({is:'durum',jeton:G[i]});A(q.ok,q.hata);A.equal(q.ben,i);A.equal(q.oyun,'monopoly');A.equal(q.kod,kod);}A((await S({is:'durum',izle})).oyun==='monopoly');
r=await S({is:'tb',jeton:G[1],h:{t:'bak'}});A(!r.ok);console.log(r.hata);r=await S({is:'tik',oyun:'tombala',jeton:G[1]});A(!r.ok);
A((await S({is:'basla',jeton:G[0]})).ok);A.equal(m().kod,kod);r=await S({is:'katil',kod,ad:'Yeni'},'z');A(!r.ok);console.log(r.hata);r=await S({is:'oyunDegis',jeton:G[0],oyun:'tombala'});A(!r.ok);
m().durum='bitti';r=await S({is:'oyunDegis',jeton:G[0],oyun:'tombala'});A(r.ok,r.hata);A.equal(m().veri.ayar.fiyat,25);A.equal(new Set(m().kisi.map(k=>k.renk)).size,6);A(m().kisi.every(k=>k.para===500&&k.aday.length===6));A(!JSON.stringify(r).includes('"aday":[[')||r.benim===undefined);
r=await S({is:'katil',kod,ad:'Yeni'},'z');A(r.ok,r.hata);for(let i=0;i<6;i++)A.equal((await S({is:'durum',jeton:G[i]})).ben,i);A.equal(Object.keys((await depo.idyle(id)).gor).length,7);
// eski sayfa
A(/yenilendi/.test((await S({_ham:1,is:'katil',kod,ad:'E'},'q')).hata));const L=await S({is:'masalar',cihaz:c});A.equal(L.masa[0].oyun,'tombala');console.log('geçiş tamam');})().catch(e=>{console.error(e);process.exit(1)});
