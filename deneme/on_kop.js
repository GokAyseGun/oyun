const Y=__dirname+'/../monopoly/';require('./yukle');const A=require('assert');let an=1.8e12;const depo=require('./on_depo')(()=>an);
// yazma arasına gecikme koy: yarış durumları gerçekten oluşsun
const yz=depo.yaz;depo.yaz=async(...a)=>{await new Promise(r=>setTimeout(r,Math.random()*8));return yz(...a);};const S=MASA.kur(depo,async()=>{},()=>an);
(async()=>{await depo.ayarYaz({kurulum:await MASA.ozet('K')});const c=(await S({is:'kurulum',kod:'K',sifre:'123456'},'a')).cihaz;const j=(await S({is:'masaAc',cihaz:c,ad:'A'},'a')).jeton;const id=j.split('.')[0];const kod=(await S({is:'durum',jeton:j})).kod;
 const J=await Promise.all(['B','C','D','E','F','G'].map(ad=>S({is:'katil',kod,ad},'x'+ad)));A.equal(J.filter(x=>x.ok).length,5);A.equal(J.filter(x=>!x.ok).length,1);const m=()=>depo._.M.get(id);A.equal(new Set(m().kisi.map(k=>k.piyon)).size,6);console.log('aynı anda katılma tamam:',m().kisi.map(k=>k.ad).join());
 const js=[j,...J.filter(x=>x.ok).map(x=>x.jeton)];js.sort((a,b)=>+a.split('.')[1]-+b.split('.')[1]);A((await S({is:'basla',jeton:j})).ok);
 // aynı anda 6 kez zar
 const T=()=>m().veri;let s=T().k.kim[0],h0=T().S.hamle;const R=await Promise.all(Array.from({length:6},()=>S({is:'yap',jeton:js[s],h:{t:'zar',kn:T().kn}})));A.equal(R.filter(x=>x.ok).length,1);A.equal(T().S.hamle,h0+1);
 A.equal((await S({is:'yap',jeton:js[(T().k.kim[0]+1)%6],h:{t:'bitir'}})).ok,0);
 // aynı anda 6 telefondan tik
 for(let i=0;i<6;i++)await depo.gor(id,i,an);an=T().uyan+100;for(let i=0;i<6;i++)await depo.gor(id,i,an);let v=m().v;const q=await Promise.all(js.map(x=>S({is:'tik',jeton:x})));A(q.every(x=>x.ok));console.log('tik sonrası sürüm artışı',m().v-v);
 // kopma: sıradaki kişi yok, 2 dk beklenir, sonra bilgisayar oynar
 while(T().k.tip==='artirma'||T().k.tip==='zarf'){an=T().uyan+50;for(let i=0;i<6;i++)await depo.gor(id,i,an);await S({is:'tik',jeton:js[0]});}
 let x=T().k.kim[0];const diger=js.find((_,i)=>i!==x);const son=an;await depo.gor(id,x,son);an=Math.max(T().son,son+36000)+1000;for(let i=0;i<6;i++)if(i!==x)await depo.gor(id,i,an);await S({is:'tik',jeton:diger});A.equal(T().k.kim[0],x);A.equal(T().son,Math.max(T().son,son+120000));A(!m().kisi[x].uzak);
 an=T().uyan+50;for(let i=0;i<6;i++)if(i!==x)await depo.gor(id,i,an);v=m().v;await S({is:'tik',jeton:diger});A(m().kisi[x].uzak,'uzak olmalı');A(m().v>v);console.log('2 dakikada devraldı');
 A((await S({is:'gor',jeton:js[x]})).ok);A(!m().kisi[x].uzak);console.log('geri döndü');
 // dönüş kodu
 const d=await S({is:'ev',jeton:j,h:{t:'donus',i:3}});A.match(d.donus,/^\d{6}$/);const y=await S({is:'katil',kod:d.donus,ad:''},'yeni');A(y.ok,y.hata);A.equal((await S({is:'durum',jeton:y.jeton})).ben,3);A.equal((await S({is:'durum',jeton:js[3]})).ok,0);A.equal((await S({is:'katil',kod:d.donus,ad:''},'yeni')).ok,0);
 // çıkarma: jeton ölür, bilgisayar oynar
 A((await S({is:'ev',jeton:j,h:{t:'cikar',i:4}})).ok);A.equal((await S({is:'durum',jeton:js[4]})).ok,0);A.equal((await S({is:'ev',jeton:js[1],h:{t:'ara'}})).ok,0);
 // kimse yokken durur
 an=T().uyan+200000;await S({is:'tik',jeton:j});A.equal(m().durum,'ara');A.equal(T().oto,1);A((await S({is:'ev',jeton:j,h:{t:'devam'}})).ok);A.equal(m().durum,'oyun');
 // bozuk girişler
 for(const h of [null,{t:'__proto__'},{t:'takas',x:{a:0,b:9}},{t:'koy',p:-4},{t:'artir',f:1e9},{t:'bosalt',g:'constructor'}])for(const z of js)await S({is:'yap',jeton:z,h});A.equal((await S({is:'constructor'})).ok,0);A.equal((await S({is:'yap',jeton:'x',h:{t:'zar'}})).ok,0);console.log('hepsi tamam');})().catch(e=>{console.error(e);process.exit(1)});
