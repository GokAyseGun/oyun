// Açık masalar: herkes görür ve katılır, kodu ve anahtarı göremez; kilit ve kapatma yalnız şifreyle
require('./yukle');const A=require('assert');let an=1.8e12;const depo=require('./on_depo')(()=>an),S0=CEKIRDEK.kur(depo,async()=>{},()=>an),S=(b,ip='a')=>S0({sr:1e9,...b},ip);
(async()=>{await depo.ayarYaz({sifre:await CEKIRDEK.sifreOz('123456','t'),tuz:'t'});const c=(await S({is:'giris',sifre:'123456'})).cihaz,T={};
A.deepEqual((await S({is:'acik'})).masa,[]);for(const o of Object.keys(OYUN_SUNUCU)){const r=await S({is:'masaAc',oyun:o,cihaz:c,ad:'Gökay'});A(r.ok,r.hata);T[o]=r.jeton;an+=1000;}
let r=await S({is:'acik'});A.equal(r.masa.length,Object.keys(OYUN_SUNUCU).length);A.equal(r.yetki,0);A.equal((await S({is:'acik',cihaz:c})).yetki,1);A.equal((await S({is:'acik',cihaz:'yalan'})).yetki,0);
const js=JSON.stringify(r);for(const m of depo._.M.values()){A(!js.includes(m.kod));A(!js.includes(m.izle));A(!js.includes(m.konu));A(!js.includes(m.kisi[0].h));}A.deepEqual(Object.keys(r.masa[0]).sort(),['an','dolu','durum','el','harita','id','kapali','kilit','kisi','oyun','tur'].sort());A(r.masa.every(m=>m.kisi.length===1&&m.kisi[0].ad==='Gökay'&&m.kisi[0].v===1));
for(const m of r.masa){const k=await S({is:'kodBak',masa:m.id});A(k.ok);A.equal(k.oyun,m.oyun);let j=await S({is:'katil',masa:m.id,ad:'Ayşe'},'b');A(j.ok,m.oyun+' '+j.hata);A.equal(j.oyun,m.oyun);A.equal((await S({is:'durum',jeton:j.jeton})).ben,1);
 // yetkisiz kilit ve kapatma
 for(const q of [{is:'masaKilit',id:m.id,kilit:true},{is:'masaSil',id:m.id},{is:'masaGir',id:m.id},{is:'masaKilit',id:m.id,kilit:true,cihaz:'yalan'}])A(!(await S(q,'b')).ok);A(depo._.M.has(m.id));
 A.equal((await S({is:'masaKilit',id:m.id,kilit:true,cihaz:c})).kilit,1);A.equal((await S({is:'acik'})).masa.find(x=>x.id===m.id).kilit,1);j=await S({is:'katil',masa:m.id,ad:'Yabancı'},'c');A(/kilitli/.test(j.hata));j=await S({is:'katil',kod:depo._.M.get(m.id).kod,ad:'Yabancı'},'c');A(/kilitli/.test(j.hata));
 // eski oyuncu telefonu kapanınca kilitli masaya da döner
 an+=60000;j=await S({is:'katil',masa:m.id,ad:'ayşe'},'b');A(j.ok||m.oyun==='monopoly'&&/alınmış/.test(j.hata),m.oyun+' '+j.hata);await S({is:'masaKilit',id:m.id,kilit:false,cihaz:c});j=await S({is:'katil',masa:m.id,ad:'Barış'},'d');A(j.ok,j.hata);}
// oyun değişince kilit kalır; kilitli ya da başlamış Monopoly kapalı görünür
{const id=T.monopoly.split('.')[0],bak=async()=>(await S({is:'acik'})).masa.find(x=>x.id===id).kapali;A.equal(await bak(),0);await S({is:'masaKilit',id,kilit:true,cihaz:c});A.equal(await bak(),1);await S({is:'masaKilit',id,kilit:false,cihaz:c});A((await S({is:'basla',jeton:T.monopoly})).ok);A.equal(await bak(),1);}
{const id=T.tabu.split('.')[0];await S({is:'masaKilit',id,kilit:true,cihaz:c});A((await S({is:'oyunDegis',jeton:T.tabu,oyun:'bil'})).ok);A.equal((await S({is:'acik'})).masa.find(x=>x.id===id).kilit,1);}
an+=60000;r=await S({is:'acik'});A(r.masa.every(m=>m.kisi.every(k=>!k.v)));const id=r.masa[0].id;A((await S({is:'masaSil',id,cihaz:c})).ok);A(!(await S({is:'acik'})).masa.some(m=>m.id===id));A(/kapatılmış/.test((await S({is:'katil',masa:id,ad:'X'},'e')).hata));
let n=0;const id2=r.masa[1].id;for(let i=0;i<40;i++){const j=await S({is:'katil',masa:id2,ad:'Çok'+i},'f');if(/sık/.test(j.hata||''))n++;}A(n>5);console.log('açık masalar tamam');})().catch(e=>{console.error(e);process.exit(1);});
