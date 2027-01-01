// Okey: kural ve sunucu benzetimi. Bütün ayarlar, katılma, kalkma, süre, gösterge, çift, okeyle bitme; ellerin yayına sızmadığı
require('./yukle');const A=require('assert');let an=1.8e12;const depo=require('./on_depo')(()=>an),yayin=[];const S=CEKIRDEK.kur(depo,async(k,o,v)=>{yayin.push([o,v]);},()=>an),M=OKEY,q=(b,ip='a')=>S({sr:1e9,...b},ip),rs=n=>Math.floor(Math.random()*n);
const say={mac:0,el:0,bit:0,cift:0,okeyle:0,bos:0,gos:0,sol:0,at:0,tik:0,katil:0,git:0,yerine:0,sure:0,kat2:0};
(async()=>{await depo.ayarYaz({sifre:await CEKIRDEK.sifreOz('123456','t'),tuz:'t'});const c=(await q({is:'giris',sifre:'123456'})).cihaz;
for(let n=0;n<+(process.argv[2]||14);n++){depo._.M.clear();const ins=1+n%6,hiz=['y','n','h'][n%3],a=await q({is:'masaAc',oyun:'okey',cihaz:c,ad:'Kurucu',piyon:1,pul:2});A(a.ok,a.hata);const id=a.jeton.split('.')[0],m=()=>depo._.M.get(id),T=()=>m().veri,J={Kurucu:a.jeton},kod=(await q({is:'durum',jeton:a.jeton})).benim.kod;
 for(let i=1;i<ins;i++){const r=await q({is:'katil',kod,ad:'O'+i},'x'+i);A(r.ok,r.hata);J['O'+i]=r.jeton;}const izle=(await q({is:'durum',jeton:a.jeton})).izle,K=h=>q({is:'okey',jeton:a.jeton,h});
 const es=n%4===1;A((await K({t:'ayar',ayar:{hiz,sureli:n%2===1,sn:30,bit:n%3?'p':'e',pu:n%2?10:20,el:5,gos:n%5!==0,es,rk:n%4-1,sev:1+n%3}})).ok);if(J.O1)A(!(await q({is:'okey',jeton:J.O1,h:{t:'basla'}})).ok);
 let r=await K({t:'basla'});A(r.ok,r.hata);say.mac++;let adim=0,el=0,toplamTas;
 const canli=ad=>m().kisi.findIndex(k=>k.ad===ad&&!k.bot),kimde=()=>{const s=T().S,k=m().kisi.find(x=>x.no===s.o[s.sira]);return k;};
 const denet=()=>{const s=T().S;if(!s||m().durum!=='oyun')return;if(s.faz!=='elson'){const H=[...s.H.flat(),...s.D,...s.at.flat(),s.gos];A.equal(H.length,106,'taş sayısı');A.equal(new Set(H).size,106);s.H.forEach((h,y)=>A.equal(h.length,y===s.sira&&s.faz==='at'?15:14));}if(es){A.equal(s.p[0],s.p[2]);A.equal(s.p[1],s.p[3]);}A.equal(new Set(s.o).size,4);A(s.o.every(x=>m().kisi.some(k=>k.no===x)));};
 // Yayında ve izleyende el olmaz
 const sizma=()=>{const s=T().S;for(const [o,v] of yayin.splice(0)){if(o!=='d'||!v.S)continue;A(!('benim'in v)&&!('H'in v.S)&&!('D'in v.S)&&!('alinan'in v.S));for(const x of v.A)if(x.t==='cek')A(x.sol?x.tas!==undefined:x.tas===undefined);}void s;};
 while(m().durum==='oyun'&&adim++<6000){denet();sizma();const s=T().S,k=kimde();if(s.el!==el){el=s.el;say.el++;if(s.kat===2)say.kat2++;
   const d=await q({is:'durum',izle});A(d.ok&&!d.benim&&!JSON.stringify(d).includes('"H"'));const d2=await q({is:'durum',jeton:a.jeton});const y=s.o.indexOf(m().kisi[canli('Kurucu')].no);if(y>=0){A.deepEqual(d2.benim.h,s.H[y]);A.equal(d2.benim.hv,s.hv[y]);}else A(d2.benim.h===undefined);}
  if(s.faz==='elson'){say.bit+=s.son.bos?0:1;say.bos+=s.son.bos?1:0;if(!s.son.bos){say.cift+=s.son.cift?1:0;say.okeyle+=s.son.okeyle;const F=s.son.per.flat();A.equal(F.length,14);if(!s.son.cift)s.son.per.forEach(p=>A(M.perMi(p,s.ok)));}if(hiz==='y'){an+=9000;r=await K({t:'tamam',kn:T().kn});A(r.ok,r.hata);}else{an=Math.max(an,T().uyan);r=await q({is:'tik',oyun:'okey',izle});A(r.ok&&!r.ayni,JSON.stringify(r).slice(0,200));say.tik++;}continue;}
  if(k.bot){an=Math.max(an+10,T().uyan);r=await q({is:'tik',oyun:'okey',jeton:a.jeton});A(r.ok&&!r.ayni,'bilgisayar oynamadı');say.tik++;if(rs(260)===0&&m().kisi.filter(x=>!x.bot).length<8){const ad='Y'+rs(1e6),w=m().kisi.some(x=>x.bot&&s.o.includes(x.no));const h=await q({is:'katil',kod,ad},'y'+rs(1e6));A(h.ok,h.hata);J[ad]=h.jeton;say.katil++;const d=await q({is:'durum',jeton:h.jeton});A.equal(d.kisi[d.ben].ad,ad);A.equal(d.S.o.includes(d.ben),w);if(w)A(d.benim.h.length>13);}continue;}
  const j=J[k.ad],P=h=>q({is:'okey',jeton:j,h}),y=s.sira;an+=500;for(const x of Object.values(J)){const i=m().kisi.findIndex(z=>z.h);void i;if(rs(3)===0)await q({is:'gor',jeton:x});}
  if(T().S.biter&&rs(12)===0){an=Math.max(an,T().uyan);r=await q({is:'tik',oyun:'okey',izle});if(r.ayni){A((await q({is:'gor',jeton:a.jeton})).ok);r=await q({is:'tik',oyun:'okey',izle});}A(r.ok&&!r.ayni,JSON.stringify(r).slice(0,200));say.sure++;continue;}
  if(!k.ev&&rs(150)===0){r=await P({t:'git'});A(r.ok,r.hata);delete J[k.ad];say.git++;continue;}
  if(!k.ev&&rs(60)===0){an+=40000;r=await K({t:'yerine',kn:T().kn});A(r.ok,r.hata);say.yerine++;continue;}
  const bn=(await P({t:'elim'})).benim;A.deepEqual(bn.h,s.H[y]);if(bn.gos){r=await P({t:'gos'});A(r.ok,r.hata);say.gos++;A(!(await P({t:'gos'})).ok);}
  const yan=Object.entries(J).find(([x])=>x!==k.ad);if(yan&&rs(20)===0)A(!(await q({is:'okey',jeton:yan[1],h:{t:'cek'}})).ok);
  if(T().S.faz==='cek'){A(!(await P({t:'at',tas:T().S.H[y][0]})).ok);const sol=OKEY_ZEKA.cek(T().S,y,2);if(sol)say.sol++;r=await P({t:'cek',sol:!!sol,kn:T().kn});A(r.ok,r.hata);A.equal(r.benim.h.length,15);A(!(await P({t:'cek'})).ok);}
  const z=OKEY_ZEKA.at(T().S,y,2);if(!z.bit&&rs(10)===0){r=await P({t:'bit',tas:z.t});A(!r.ok);}A(!(await P({t:'at',tas:T().S.H[(y+1)%4][0]})).ok);r=await P({t:z.bit?'bit':'at',tas:z.t,kn:T().kn});A(r.ok,r.hata);say.at++;
 }
 A.equal(m().durum,'son','oyun bitmedi '+adim);const so=(await q({is:'durum',jeton:a.jeton})).sonuc;A(so.kz.length);if(n%3===0)A.equal(so.el,5);else A(Math.min(...so.p)<=0);
 if(n%2){r=await K({t:'basla'});A(r.ok,r.hata);A.equal(T().S.o.length,4);denet();m().durum='son';}r=await K({t:'lobi'});A(r.ok);A(m().kisi.every(x=>!x.bot));
 r=await q({is:'oyunDegis',jeton:a.jeton,oyun:'tavla'});A(r.ok,r.hata);r=await q({is:'tavla',jeton:a.jeton,h:{t:'bot'}});A(r.ok);r=await q({is:'oyunDegis',jeton:a.jeton,oyun:'okey'});A(r.ok,r.hata);A(m().kisi.every(x=>!x.bot));A((await K({t:'basla'})).ok);m().durum='son';r=await q({is:'oyunDegis',jeton:a.jeton,oyun:'tombala'});A(r.ok&&m().kisi.every(x=>!x.bot));
}
console.log(JSON.stringify(say));
// Seviyeler: karşılıklı ikişer
const dz=(A1,B1,N)=>{const w={};let bos=0,tur=0;for(let n=0;n<N;n++){const D=Array.from({length:106},(_,i)=>i);for(let i=105;i>0;i--){const j=rs(i+1);[D[i],D[j]]=[D[j],D[i]];}let g=D.findIndex(t=>t<104);const S={gos:D.splice(g,1)[0]};S.ok=M.okeyi(S.gos);const b=n%4;S.H=[0,1,2,3].map(y=>D.splice(0,y===b?15:14));S.D=D;S.at=[[],[],[],[]];S.alinan=[[],[],[],[]];let y=b,f=1;for(;;){const s=y%2?A1:B1;if(!f){if(OKEY_ZEKA.cek(S,y,s)){const t=S.at[(y+3)%4].pop();S.alinan[y].push(M.degeri(t,S.ok));S.H[y].push(t);}else S.H[y].push(D.pop());}f=0;tur++;const a=OKEY_ZEKA.at(S,y,s);if(a.bit){w[s]=(w[s]||0)+1;break;}S.H[y].splice(S.H[y].indexOf(a.t),1);S.at[y].push(a.t);if(!D.length){bos++;break;}y=(y+1)%4;}}return {w,bos,tur:tur/N/4};};
const N=+(process.argv[3]||24);const t0=Date.now();console.log('orta-kolay',dz(2,1,N),'zor-orta',dz(3,2,N),Date.now()-t0,'ms');
})().catch(e=>{console.error(e);process.exit(1);});
