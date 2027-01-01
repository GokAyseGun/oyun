// Bil Bakalım Kim: kural ve sunucu benzetimi. Tek kişi, düello, üçlü halka, takım; listeden ve sesli; gizli kişinin sızmadığı, son tahmin hakkı, süre, katılma ve kalkma
require('./yukle');const A=require('assert');let an=1.8e12;const depo=require('./on_depo')(()=>an),yayin=[];const S=CEKIRDEK.kur(depo,async(k,o,v)=>{yayin.push([o,JSON.parse(JSON.stringify(v))]);},()=>an),q=(b,ip='a')=>S({sr:1e9,...b},ip),rs=n=>Math.floor(Math.random()*n),{KISI,SORU,BUL}=BILKIM;
A.equal(KISI.length,60);A.equal(new Set(KISI.map(k=>SORU.map(s=>+s.f(k)).join(''))).size,60);A(!SORU.some(s=>/ten|kadın|erkek|cinsiyet|isim|adı/i.test(s.s)));
// pano dengesi
for(const n of [16,24,36]){let son=[];for(let t=0;t<12;t++){const Y=BIL_ARAC.panoSec(n,son);A.equal(new Set(Y).size,n);A.equal(Y.filter(i=>KISI[i].c==='e').length,n/2);if(n===24&&son.length)A(Y.filter(i=>son.slice(0,24).includes(i)).length<14);son=Y.concat(son).slice(0,36);}}
// bilgisayar düzeyleri: kişi bulana kadar geçen tur
const ort=[0,0,0,0];for(const sev of [1,2,3]){let t=0;for(let n=0;n<300;n++){const Y=BIL_ARAC.panoSec(24,[]),g=rs(24),x={c:Y.map(()=>0),sr:{}};for(let a=0;a<40;a++){t++;const k=BIL_ARAC.botSor(Y,x,sev);if(k.q){const c=BUL[k.q].f(KISI[Y[g]]);x.sr[k.q]=c?1:0;Y.forEach((m,i)=>{if(!!BUL[k.q].f(KISI[m])!==!!c&&(sev>1||rs(10)<7))x.c[i]=1;});}else{if(k.k===g)break;x.c[k.k]=1;}}}ort[sev]=t/300;}console.log('bilgisayar ortalama tur',ort.slice(1).map(x=>x.toFixed(1)).join(' / '));A(ort[3]<=ort[2]+.2&&ort[2]<ort[1]);
const say={mac:0,el:0,sor:0,ses:0,gecersiz:0,duz:0,tah:0,dog:0,son:0,iki:0,sure:0,gec:0,katil:0,git:0,dis:0,uym:0};
(async()=>{await depo.ayarYaz({sifre:await CEKIRDEK.sifreOz('123456','t'),tuz:'t'});const c=(await q({is:'giris',sifre:'123456'})).cihaz;
for(let n=0;n<+(process.argv[2]||60);n++){depo._.M.clear();yayin.length=0;const ins=1+n%7,a=await q({is:'masaAc',oyun:'bil',cihaz:c,ad:'Kurucu'});A(a.ok,a.hata);const id=a.jeton.split('.')[0],m=()=>depo._.M.get(id),T=()=>m().veri,s=()=>T().S,J={Kurucu:a.jeton},d0=await q({is:'durum',jeton:a.jeton}),kod=d0.benim.kod,izle=d0.izle;A.deepEqual(d0.ayar.ses,1);
 for(let i=1;i<ins;i++){const r=await q({is:'katil',kod,ad:'O'+i},'x'+i);A(r.ok,r.hata);J['O'+i]=r.jeton;}const K=h=>q({is:'bil',jeton:a.jeton,h}),ad=no=>m().kisi.find(k=>k.no===no).ad,P=(no,h)=>q({is:'bil',jeton:J[ad(no)],h:{tn:s()?s().tn:0,...h}});
 const ay={ses:n%2===0,yz:[16,24,36][n%3],sn:[0,30,60][n%5%3],el:[1,3,5][n%4%3],ys:n%3===1,gz:n%5===2,sev:1+n%3};let r=await K({t:'ayar',ayar:ay});A(r.ok,r.hata);if(ins>=4){await K({t:'karistir'});r=await K({t:'taraf',i:1});A(r.ok);A(r.takim);}else A(!r.takim);if(ins>1)A(!(await q({is:'bil',jeton:J.O1,h:{t:'basla'}})).ok);r=await K({t:'basla'});A(r.ok,r.hata);say.mac++;A.equal(r.S.X.length,ins===3?3:2);A.equal(r.S.X.some(x=>x.bot),ins===1);
 const sizma=()=>{for(const [o,v] of yayin.splice(0)){if(o!=='d')continue;A(!('benim' in v));A(!('son' in v));if(v.S)v.S.X.forEach(x=>{A.equal('g' in x,v.S.faz==='elson');});}};
 const ozel=async()=>{for(const [no] of s().X.flatMap((x,t)=>x.o.map(o=>[o,t]))){const z=await q({is:'durum',jeton:J[ad(no)]});A(z.ok);const t=s().X.findIndex(x=>x.o.includes(no));A.equal(z.benim.t,t);A.equal(z.benim.g,s().X[t].g);}const z=await q({is:'durum',izle});A(!('benim' in z));};
 const acikS=x=>x.c.map((v,i)=>i).filter(i=>!x.c[i]);let ad_=0;
 for(;m()&&m().durum==='oyun'&&ad_<900;ad_++){const S0=s(),X=S0.X,x=X[S0.s];sizma();an+=1500+rs(1200);for(let i=0;i<m().kisi.length;i++)await depo.gor(id,i,an);if(ad_%25===0)await ozel();
  X.forEach((y,t)=>{A(acikS(y).length>0);});
  if(S0.faz==='sec'){for(const y of X)if(y.o.length&&y.g===undefined){if(rs(4)){r=await P(y.o[0],{t:'sec',i:rs(ay.yz)});A(r.ok,r.hata);}else{r=await K({t:'secBos'});A(r.ok);break;}}continue;}
  if(S0.faz==='elson'){say.el++;const b=m().kisi.length;if(ins>1)A(!(await q({is:'bil',jeton:J[ad(m().kisi[1].no)],h:{t:'devam'}})).ok);r=await K({t:'devam'});A(r.ok,r.hata);void b;continue;}
  if(x.bot){an=Math.max(an,T().uyan);const e=S0.faz;r=await q({is:'tik',oyun:'bil',jeton:a.jeton});A(r.ok&&!r.ayni,JSON.stringify(r).slice(0,200));if(e==='soru'&&s().sor){const h=s().sor;A.equal(!!h.c,!!BUL[h.q].f(KISI[s().yz[X[1-S0.s].g]]));}continue;}
  const no=x.o[x.k%x.o.length],h=X.length===2?1-S0.s:(S0.s+1)%3,he=X[h];an=Math.max(an,S0.bas+10);
  if(ay.sn&&rs(14)===0){an=S0.biter+50;const g0=S0.faz;r=await q({is:'tik',oyun:'bil',izle});A(r.ok&&!r.ayni);say.sure++;if(g0==='son')A.equal(s().faz,'elson');continue;}
  if(rs(40)===0){r=await K({t:'gecE',tn:S0.tn});A(r.ok,r.hata);say.gec++;continue;}
  if(ins>2&&rs(150)===0){const p=m().kisi.findIndex(k=>!k.ev&&rs(2));if(p>0){const yad=m().kisi[p].ad;r=await q({is:'bil',jeton:J[yad],h:{t:'git'}});delete J[yad];say.git++;
    // kalkanlardan sonra jetondaki sıra kayar ama gizli anahtar sahibini bulur
    continue;}}
  if(ins>3&&rs(60)===0&&m().kisi.length<11){const yad='Y'+ad_;r=await q({is:'katil',kod,ad:yad},'y'+ad_);A(r.ok,r.hata);J[yad]=r.jeton;say.katil++;A(s().X.some(y=>y.o.includes(m().kisi.find(k=>k.ad===yad).no)));continue;}
  // sırası olmayan soramaz, tahmin edemez
  {const di=X.flatMap(y=>y.o).filter(o=>o!==no)[0];if(di&&rs(5)===0){A(!(await P(di,{t:'tahmin',i:0})).ok||S0.faz==='cevir');A(!(await P(di,{t:'sor',q:'gul'})).ok||S0.faz!=='soru');}}
  if(S0.faz==='son'){say.son++;const e=acikS(x),i=rs(2)?he.g:e[rs(e.length)],b=S0.bul;r=await P(no,{t:'tahmin',i});A(r.ok,r.hata);A.equal(s().faz,'elson');if(i===he.g){A.deepEqual(s().kz,[b,S0.s]);say.iki++;}else A.deepEqual(s().kz,[b]);continue;}
  if(S0.faz==='soru'){const e=acikS(x);
   if(e.length===1||rs(25)===0){const i=e.length===1?e[0]:e[rs(e.length)],d=i===he.g,once=X.map(y=>y.p);r=await P(no,{t:'tahmin',i});A(r.ok,r.hata);say.tah++;const S1=s();if(d){say.dog++;if(X.length===2&&S0.s===S0.b)A(S1.faz==='son'&&S1.s===1-S0.b);else{A.equal(S1.faz,'elson');A.equal(S1.X[S0.s].p,once[S0.s]+1);}}else if(ay.ys){say.dis++;if(X.length===2){A.equal(S1.faz,'elson');A.deepEqual(S1.kz,[1-S0.s]);}else if(S1.faz!=='elson')A(S1.X[S0.s].dis);}else{A.equal(S1.X[S0.s].c[i],1);A.notEqual(S1.s,S0.s);}continue;}
   if(ay.ses&&he.o.length&&rs(3)){if(rs(8)===0){r=await P(he.o[0],{t:'gecersiz'});A(r.ok);A.equal(s().faz,'soru');say.gecersiz++;A(!(await P(no,{t:'gecersiz'})).ok);continue;}const qq=SORU[rs(SORU.length)],dg=qq.f(KISI[S0.yz[he.g]]);A(!(await P(no,{t:'cevap',c:1})).ok);r=await P(he.o[rs(he.o.length)],{t:'cevap',c:dg?1:0});A(r.ok,r.hata);say.ses++;if(rs(6)===0){await P(he.o[0],{t:'duzelt'});A.equal(s().sor.c,dg?0:1);await P(he.o[0],{t:'duzelt'});say.duz++;}
     const L=S0.yz.map((k,i)=>[i,qq.f(KISI[k])!==dg?1:0]).filter(z=>z[1]&&!x.c[z[0]]);r=await P(x.o[rs(x.o.length)],{t:'cev',el:S0.el,mac:T().mac,L});A(r.ok,r.hata);A(!s().X[S0.s].c[he.g]);}
   else{if(!ay.ses&&he.o.length)A(!(await P(he.o[0],{t:'cevap',c:1})).ok);const u=SORU.filter(z=>x.sr[z.id]===undefined&&(l=>l>0&&l<e.length)(e.filter(i=>z.f(KISI[S0.yz[i]])).length)),z=u[rs(u.length)];A(z);A(!(await P(no,{t:'sor',q:'ten'})).ok);r=await P(no,{t:'sor',q:z.id});A(r.ok,r.hata);say.sor++;A.equal(s().sor.c,z.f(KISI[S0.yz[he.g]])?1:0);if(rs(4)){r=await P(no,{t:'uymayan'});A(r.ok);say.uym++;}A(!s().X[S0.s].c[he.g]);}
   continue;}
  if(S0.faz==='cevir'){r=await P(no,{t:'tamam'});A(r.ok,r.hata);A.equal(s().faz,'soru');A.notEqual(s().s,S0.s);continue;}
  A(0,S0.faz);}
 A(ad_<900,'bitmedi');sizma();A.equal(m().durum,'son');const Q=T().sonuc;A(Q.X.length>=2);const en=Math.max(...Q.X.map(x=>x.p));A(Q.kz.every(i=>Q.X[i].p===en));
 r=await K({t:'basla'});if(m().kisi.length>0)A(r.ok||/takım/.test(r.hata),r.hata);if(r.ok){await K({t:'oyunBit'});A.equal(m().durum,'son');await K({t:'bitir'});A.equal(m().durum,'bitti');await K({t:'lobi'});A.equal(m().durum,'lobi');A.equal(T().mac,0);}
}console.log('tamam',JSON.stringify(say));})().catch(e=>{console.error(e);process.exit(1);});
