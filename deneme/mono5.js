// Monopoly: tapu ve takas bekletme yazısı, hızlı satış, gündüz ışığı, zar kutusu, açık mavi yazılar. node deneme/mono5.js (UZAK=1: tahta telefonlarda)
(async()=>{const {sv,b,ac,cek,tik,yaz,hata,uyu}=await require('./ort')('mono5',8251);global.HT=[hata,sv.hatalar,sv.yok];
const T=await ac('TV','tv',1280,720,1,false);await uyu(600);await T.evaluate(()=>document.querySelector('#acB').click());await T.waitForSelector('.kod',{timeout:20000});const tk=(await T.$eval('.kod',e=>e.textContent)).replace(/\D/g,'');
const A=await ac('A','');await A.evaluate(()=>CATI._.git('sifre','monopoly'));await yaz(A,'[name=s]','gizli12');await tik(A,'.oForm .oBuy');await tik(A,'[data-on=yeniE]');await yaz(A,'[name=a]','Gökay');await tik(A,'.oForm .oBuy');await A.waitForSelector('.oKodK b');const kod=(await A.$eval('.oKodK b',e=>e.textContent)).replace(/\D/g,'');
const B=await ac('B','#kod='+kod);await yaz(B,'[name=a]','Ayşe');await tik(B,'.oPy button:nth-child(3)');await tik(B,'.oForm .oBuy');await B.waitForSelector('.oHar');
await tik(A,'[data-on=tvE]');await yaz(A,'[name=tv]',tk);await tik(A,'.oPen .oForm .oDug, .oPen .oTek .oDug');await uyu(2500);await tik(A,'[data-on=gun][data-v=gunduz]');await uyu(400);await tik(A,'[data-on=sureT][data-v="0"]');await uyu(400);
const m=()=>[...sv.depo._.M.values()][0],S=()=>m().veri.S;for(const p of [A,B]){await uyu(300);await p.evaluate(()=>{const e=document.querySelector('.oPen [data-on=tvGor][data-v="1"]');e&&e.click();});}
await tik(A,'[data-on=basla]');const bekle=async(f,ms=90000)=>{const t=Date.now();while(!await f()){if(Date.now()-t>ms)throw new Error('bekleme '+f);await uyu(150);}};
for(const p of [A,B])await p.evaluate(()=>{const e=document.querySelector('.oPen [data-on=tvGor][data-v="1"]');e&&e.click();});
await bekle(()=>m().veri.k&&m().veri.k.tip==='zar');const s=S(),i=s.sira,X=m().kisi[i].ad==='Gökay'?A:B,Q=X===A?B:A;
// açık mavi takım üçer evli, yarısı ötekinde
for(const [p,ev] of [[6,3],[8,3],[9,3],[1,0],[3,0],[39,0]])s.m[p]={s:i,ev,ip:false};s.m[11]={s:1-i,ev:0,ip:false};m().v+=1;for(const p of [T,A,B])await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await A.reload();await B.reload();await T.reload();await uyu(700);await T.evaluate(()=>document.querySelector('#acB').click());await uyu(5000);
for(const p of [A,B])await p.evaluate(()=>{const e=document.querySelector('.oPen [data-on=tvGor][data-v="1"]');e&&e.click();});await uyu(1500);
if(process.env.UZAK)for(const p of [A,B])await p.evaluate(()=>{document.querySelector('[data-on=menu]').click();document.querySelector('.oPen [data-on=tvGor]').click();document.querySelector('.oPen [data-on=kapat]').click();});await uyu(1500);
global.O={sv,b,ac,cek,tik,yaz,hata,uyu,T,A,B,X,Q,m,S,i,bekle};
await cek(T,'gunduz');await cek(X,'el');await cek(Q,'el');
await tik(X,'.oNav [data-on=tapular]');await uyu(900);await cek(X,'tapular');await cek(Q,'bekle-tapu');await cek(T,'bekle-tapu');
await require('./mono5b')(O);
console.log('hata',hata,'sunucu',sv.hatalar,'yok',sv.yok);await b.close();process.exit();})().catch(e=>{console.error('DENEME',String(e.stack||e).slice(0,900),global.HT);process.exit(1);});
