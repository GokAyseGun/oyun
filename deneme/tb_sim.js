const Y=__dirname+'/../monopoly/';require('./yukle');const A=require('assert');let an=1.8e12;const depo=require('./on_depo')(()=>an);const S=MASA.kur(depo,async()=>{},()=>an);
for(let i=0;i<20000;i++){const K=TOMBALA.kart();for(const s of K)A.equal(s.filter(Boolean).length,5);for(let c=0;c<9;c++){const L=K.map(s=>s[c]).filter(Boolean);A(L.length>=1&&L.length<=3);A.deepEqual(L,[...L].sort((a,b)=>a-b));for(const x of L)A(x>=(c?c*10:1)&&x<=(c===8?90:c*10+9));}}
const say={el:0,tas:0,bolusme:0,yanlis:0,tik:0,oto:0,git:0,katil:0};let mt=0;
(async()=>{await depo.ayarYaz({kurulum:await MASA.ozet('K')});const c=(await S({is:'kurulum',kod:'K',sifre:'123456'},'a')).cihaz;
for(let n=0;n<60;n++){depo._.M.clear();const ins=1+n%11,hiz=['y','n','h'][n%3],a=await S({is:'masaAc',oyun:'tombala',cihaz:c,ad:'Kurucu',piyon:2,ayar:{hiz,fiyat:10+n,para:300}},'a');A(a.ok,a.hata);const js=[a.jeton],id=a.jeton.split('.')[0],m=()=>depo._.M.get(id),T=()=>m().veri;const kod=(await S({is:'durum',jeton:js[0]})).benim.kod;
for(let i=1;i<ins;i++){const r=await S({is:'katil',kod,ad:'O'+i,piyon:2},'x'+i);A(r.ok,r.hata);js.push(r.jeton);}for(let i=0;i<Math.max(1,3-ins)&&m().kisi.length<12;i++)A((await S({is:'tb',jeton:js[0],h:{t:'bot'}})).ok);
const N0=m().kisi.length;if(N0===12)A(!(await S({is:'katil',kod,ad:'Fazla'},'z')).ok);
const J={};js.forEach((j,i)=>J[i]=j);const canli=async(yok=-1)=>{for(const i in J)if(+i!==yok)await S({is:'gor',jeton:J[i]});};
for(let el=0;el<3;el++){for(const i in J){const r=await S({is:'tb',jeton:J[i],h:{t:'sec',L:[0,1,2].slice(0,1+(+i+el)%3)}});A(r.ok,r.hata);A.equal(r.benim.sec.length,1+(+i+el)%3);}
 A(!(await S({is:'tb',jeton:J[1]||'x',h:{t:'ayar',ayar:{oto:true}}})).ok);{const r=await S({is:'tb',jeton:J[0],h:{t:'ayar',ayar:{oto:n%2===1,cek:n%4<2?'k':'o'}}});A(r.ok,r.hata);A(m().kisi.every(x=>!!x.oto===(n%2===1)));}
 const top0=m().kisi.reduce((t,k)=>t+k.para,0);const b=await S({is:'tb',jeton:J[0],h:{t:'basla'}});A(b.ok,b.hata);const pot=T().S.pot;A.equal(m().kisi.reduce((t,k)=>t+k.para,0)+pot,top0);let k=0;const yok=ins>2&&n%4===1?1:-1;
 while(m().durum==='oyun'&&k++<3000){await canli(yok);let s=T().S;an=Math.max(an,T().bas-3000);let ol=false;
  if(Math.random()<.03){const r=await S({is:'tb',jeton:J[0],h:{t:'ayar',ayar:{cek:Math.random()<.5?'o':'k'}}});A(r.ok,r.hata);say.degis=(say.degis||0)+1;const c=T().S;if(c&&c.faz==='cek')A((c.cek<0)===(T().ayar.cek==='o'));}
  if(m().durum==='oyun'&&Math.random()<.02){const i=Math.floor(Math.random()*ins);if(i!==yok){const r=await S({is:'tb',jeton:J[i],h:{t:'cinko'}});if(r.yanlis)say.yanlis++;}}
  if(m().durum!=='oyun')break;an=Math.max(an,T().bas);s=T().S;
  if(s.faz==='bak'){for(const i in J){if(+i===yok||m().durum!=='oyun'||T().S.faz!=='bak')continue;const r=await S({is:'tb',jeton:J[i],h:{t:'bak'}});if(r.cinko){if(Math.random()<.8||hiz==='y'){const q=await S({is:'tb',jeton:J[i],h:{t:'cinko'}});A(q.ok,q.hata);ol=true;}}else if(r.ok)ol=true;else if(m().durum==='oyun')A(0,r.hata);}}
  else if(s.faz==='cek'&&J[s.cek]&&s.cek!==yok&&Math.random()<.8){const r=await S({is:'tb',jeton:J[s.cek],h:{t:'cek',kn:T().kn}});A(r.ok,r.hata);ol=true;}
  if(m().durum==='oyun'&&T().uyan&&Math.random()<.6||!ol){an=Math.max(an+300,Math.min(T().uyan||an,an+20000)+60);await canli(yok);const r=await S({is:'tik',oyun:'tombala',jeton:J[0]});if(!r.ayni)say.tik++;}
  A(new Set(T().S?T().S.cikan:[]).size===(T().S?T().S.cikan.length:0));an+=200;}
 A(k<3000,'tıkandı '+n+' '+hiz+' '+JSON.stringify({...T().S,torba:0}));A.equal(m().durum,'son');const Z=T().S;A.equal(Z.kaz.length,3);A.equal(m().kisi.reduce((t,x)=>t+x.para,0),top0,'para korunmadı');for(const x of Z.kaz){if(x.kim.length>1)say.bolusme++;for(const i of x.kim)A(m().kisi[i].kart.some(q=>TOMBALA.kalan(q,new Set(Z.cikan.slice(0,x.tas)),x.a)===0));}
 A.equal(T().sonuc.fark.reduce((a,b)=>a+b,0),0);say.el++;say.tas+=Z.cikan.length;mt=Math.max(mt,JSON.stringify(m()).length);
 if(m().kisi.length<12&&n%5===0&&el===0){const r=await S({is:'katil',kod,ad:'Geç'+el},'g');A(r.ok,r.hata);J[m().kisi.length-1]=r.jeton;say.katil++;}
 A((await S({is:'tb',jeton:J[0],h:{t:'yeni'}})).ok);if(ins>3&&el===1){const r=await S({is:'tb',jeton:J[2],h:{t:'git'}});A(r.ok,r.hata);say.git++;break;}}
 }console.log(say,'ortalama taş',(say.tas/say.el).toFixed(1),'kayıt bayt',mt);
 // yayında torba ve başkasının aday kartları sızmasın
 console.log('bitti');})().catch(e=>{console.error('HATA',e);process.exit(1)});
