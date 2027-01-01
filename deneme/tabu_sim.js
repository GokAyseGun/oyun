// Tabu: kural ve sunucu benzetimi. Takımlı ve tek, süreli ve süresiz; kelimenin ve kapalı yasaklıların sızmadığı; puan, sıra, harf ve pas sınırları, katılma, kalkma
require('./yukle');const A=require('assert');let an=1.8e12;const depo=require('./on_depo')(()=>an),yayin=[];const S=CEKIRDEK.kur(depo,async(k,o,v)=>{yayin.push([o,v]);},()=>an),q=(b,ip='a')=>S({sr:1e9,...b},ip),rs=n=>Math.floor(Math.random()*n),D=TABU_DESTE;
A(D.length>=1500);A.equal(new Set(D.map(k=>k.k.toLocaleLowerCase('tr'))).size,D.length);D.forEach(k=>{A.equal(k.y.length,5,k.k);A.equal(new Set(k.y).size,5,k.k);A(k.y.every(y=>y&&y!==k.k));});
const say={mac:0,tur:0,d:0,p:0,t:0,gecT:0,harf:0,ac:0,katil:0,git:0,duz:0,sure:0,gec:0,kart:0};
(async()=>{await depo.ayarYaz({sifre:await CEKIRDEK.sifreOz('123456','t'),tuz:'t'});const c=(await q({is:'giris',sifre:'123456'})).cihaz;
for(let n=0;n<+(process.argv[2]||24);n++){depo._.M.clear();const ins=2+n%8,a=await q({is:'masaAc',oyun:'tabu',cihaz:c,ad:'Kurucu'});A(a.ok,a.hata);const id=a.jeton.split('.')[0],m=()=>depo._.M.get(id),T=()=>m().veri,J={Kurucu:a.jeton},kod=(await q({is:'durum',jeton:a.jeton})).benim.kod;
 for(let i=1;i<ins;i++){const r=await q({is:'katil',kod,ad:'O'+i},'x'+i);A(r.ok,r.hata);J['O'+i]=r.jeton;}const izle=(await q({is:'durum',jeton:a.jeton})).izle,K=h=>q({is:'tabu',jeton:a.jeton,h});
 const ay={sn:[0,45,60,90][n%4],yk:3+n%3,ps:[0,1,3,5,99][n%5],zr:n%4,hh:n%4,hd:20,tc:n%3>0,sb:true,tur:n%3===0?[]:n%3===1?['hayvan','film']:['deyim']};let r=await K({t:'ayar',ayar:ay});A(r.ok,r.hata);A(!('cik' in r.ayar));A.deepEqual(r.ayar.tur,ay.tur.length?r.ayar.tur:[]);
 if(ins>=4){await K({t:'karistir'});r=await K({t:'taraf',i:1});A(r.ok);const x=r.takim;if(x.some(L=>L.length<2)){A(!(await K({t:'basla'})).ok);await K({t:'karistir'});}}A(!(await q({is:'tabu',jeton:J.O1,h:{t:'basla'}})).ok);r=await K({t:'basla'});A(r.ok,r.hata);say.mac++;A.equal(!!r.S.tk,ins>=4);const gor=new Set();let adim=0,tekrar=0;
 const s=()=>T().S,ad=no=>m().kisi.find(k=>k.no===no).ad,P=(no,h)=>q({is:'tabu',jeton:J[ad(no)],h});
 const sizma=()=>{for(const [o,v] of yayin.splice(0)){if(o!=='d')continue;A(!('benim' in v));A(!('cik' in v.ayar));if(!v.S||v.S.faz!=='oyna')continue;const ss=s();if(ss.faz!=='oyna'||v.S.kid!==ss.kid||v.v!==m().v)continue;const k=D[ss.kart],js=JSON.stringify({...v,S:{...v.S,L:[],sn:null},A:v.A.filter(x=>x.t!=='son'&&x.t!=='gec'),kisi:0});A(!js.includes(`:"${k.k}"`)&&!js.includes(k.k.toLocaleUpperCase("tr")+"\""),k.k);A.equal(v.S.ys.length,ay.yk);k.y.slice(0,ay.yk).forEach((y,i)=>A(ss.ac[i]?v.S.ys[i]===y:v.S.ys[i]===0));A.equal(v.S.ms.length,[...k.k].length);A.equal([...v.S.ms].filter(c=>c!=='_'&&/[\p{L}\p{N}]/u.test(c)).length,ss.hf.length);}};
 while(m().durum==='oyun'&&adim++<4000){sizma();const X=s(),d=await q({is:'durum',izle});A(d.ok&&!d.benim);
  const oyn=X.tk?X.tk.flat():X.o;if(X.tk)A(X.tk.every(L=>L.length>1));A.equal(new Set(oyn).size,oyn.length);A(oyn.includes(X.an));
  if(rs(60)===0&&m().kisi.length<12){const y='Y'+rs(1e6),h=await q({is:'katil',kod,ad:y},'y'+rs(1e6));A(h.ok,h.hata);J[y]=h.jeton;say.katil++;continue;}
  if(rs(90)===0&&m().kisi.length>(X.tk?4:2)){const k=m().kisi[1+rs(m().kisi.length-1)];r=await q({is:'tabu',jeton:J[k.ad],h:{t:'git'}});A(r.ok,r.hata);delete J[k.ad];say.git++;continue;}
  if(X.faz==='hazir'){const v=(await q({is:'durum',izle})).S;if(X.L.length&&rs(6)===0){const e=JSON.stringify(v.p);r=await K({t:'duzelt',n:rs(X.L.length)});A(r.ok,r.hata);say.duz++;void e;continue;}
   if(!X.tk&&X.o.length===2&&X.L.length){const d=X.L.filter(x=>x.s==='d').length,t=X.L.filter(x=>x.s==='t').length,b=X.o.find(x=>x!==X.lan),j=v.o.findIndex(i=>m().kisi[i].no===b);if(j>=0)A.equal(v.p[j],X.p[b]);void d;void t;}if(v.bit){const mx=Math.max(...v.p);A(mx>=20);A(!(await P(X.an,{t:'tur'})).ok);r=await P(X.an,{t:'sonuc'});A(r.ok,r.hata);break;}
   if(rs(25)===0){r=await K({t:'gec'});A(r.ok,r.hata);say.gec++;continue;}const ba=oyn.find(x=>x!==X.an&&x!==m().kisi[0].no);if(ba)A(!(await P(ba,{t:'tur'})).ok);r=await P(X.an,{t:'tur'});A(r.ok,r.hata);A.equal(r.benim.rol,'a');A(r.benim.kart.k);say.tur++;A.equal(r.S.L.length,0);A(!(await P(X.an,{t:'dogru',kid:r.S.kid})).ok);an+=3300;continue;}
  // tur
  const k=X.kid,kt=X.kart;if(!gor.has(kt)){gor.add(kt);say.kart++;}const B=D[kt];if(ay.zr)A.equal(B.z,ay.zr);if(ay.tur.length)A(ay.tur.includes(B.t));
  const tk=no=>X.tk?X.tk.findIndex(L=>L.includes(no)):-1,bil=oyn.filter(x=>x!==X.an&&(!X.tk||tk(x)===tk(X.an))),kar=X.tk?oyn.filter(x=>tk(x)!==tk(X.an)):[];
  for(const b of bil){const e=await P(b,{t:'elim'});A(!e.benim.kart&&e.benim.rol==='t');}for(const b of kar){const e=await P(b,{t:'elim'});A(e.benim.kart.k===B.k&&e.benim.rol==='k');}
  an+=500+rs(9000);const z=rs(10);
  if(X.biter&&an>=X.biter){r=await q({is:'tik',oyun:'tabu',izle});A(r.ok&&!r.ayni,JSON.stringify(r).slice(0,200));say.sure++;A.equal(s().faz,'hazir');continue;}
  if(z<2){const b=bil[rs(bil.length)],o=(X.hk[b]||0),e=X.hf.length;r=await P(b,{t:'harf',kid:k});const en=Math.floor([...B.k].filter(c=>/[\p{L}\p{N}]/u.test(c)).length/2);if(o<ay.hh&&e<en){A(r.ok,r.hata);A.equal(s().hf.length,e+1);say.harf++;}else A(!r.ok);A(!(await P(X.an,{t:'harf',kid:k})).ok);continue;}
  if(z<4){const i=rs(ay.yk);r=await P(X.an,{t:'ac',kid:k,i});A(r.ok,r.hata);say.ac++;A(!(await P(bil[0],{t:'ac',kid:k,i})).ok);continue;}
  const L0=X.L.length;if(z<8){A(!(await P(bil[0],{t:'dogru',kid:k})).ok);const bb=bil[rs(bil.length)];r=await P(X.an,{t:'dogru',kid:k,b:m().kisi.findIndex(x=>x.no===bb)});A(r.ok,r.hata);say.d++;r=await P(X.an,{t:'dogru',kid:k});A(r.ok);if(s().faz==='oyna')A.equal(s().L.length,L0+1);}
  else if(z===8){r=await P(X.an,{t:'pas',kid:k});if(X.pas<ay.ps){A(r.ok,r.hata);say.p++;}else{A(!r.ok);r=await P(X.an,{t:'tabu',kid:k});A(r.ok);say.t++;}}
  else if(L0&&X.sn&&X.L[X.sn.n]&&X.L[X.sn.n].s==='d'&&an-X.sn.an<12000){r=await P((kar[0]||bil[0]),{t:'tabu',kid:X.sn.kid});A(r.ok,r.hata);A.equal(s().L[X.sn.n].s,'t');say.gecT++;}
  else{r=await P(kar[0]||X.an,{t:'tabu',kid:k});A(r.ok,r.hata);say.t++;}
  if(s().faz==='oyna'&&s().kid!==k)A(s().kart!==kt);}
 A.equal(m().durum,'son','bitmedi '+adim);const d=await q({is:'durum',jeton:a.jeton});A(d.sonuc.kz.length);A(d.sonuc.kz.every(i=>i>=0));r=await K({t:'lobi'});A(r.ok);r=await q({is:'oyunDegis',jeton:a.jeton,oyun:'yuzbir'});if(m().kisi.length<=8){A(r.ok,r.hata);r=await q({is:'oyunDegis',jeton:a.jeton,oyun:'tabu'});A(r.ok,r.hata);A.equal(r.ayar.yk,ay.yk);A(T().ayar.cik.length>10);}
}
// deste bitince baştan: tek tür ve zorlukta tekrar yok, sonra yeniden başlar
console.log(JSON.stringify(say));
depo._.M.clear();const a=await q({is:'masaAc',oyun:'tabu',cihaz:c,ad:'K'}),b=await q({is:'katil',kod:(await q({is:'durum',jeton:a.jeton})).benim.kod,ad:'B'},'z'),M=()=>[...depo._.M.values()][0].veri;await q({is:'tabu',jeton:a.jeton,h:{t:'ayar',ayar:{sn:0,zr:3,tur:['spor'],hd:50}}});await q({is:'tabu',jeton:a.jeton,h:{t:'basla'}});const g=[];for(let i=0;i<120;i++){const S=M().S,j=m2=>m2===1?a.jeton:b.jeton;if(S.faz==='hazir'){await q({is:'tabu',jeton:j(S.an),h:{t:'tur'}});an+=3300;continue;}g.push(S.kart);const r=await q({is:'tabu',jeton:j(S.an),h:{t:'tabu',kid:S.kid}});A(r.ok,r.hata);}
const n3=D.filter(k=>k.t==='spor'&&k.z===3).length;A.equal(new Set(g.slice(0,n3)).size,n3);A(g.length>n3);
// telefonun sakladığı çıkmış kartlar yeni masaya taşınır
const ck=(await q({is:'durum',jeton:a.jeton})).benim.cik,y=await q({is:'masaAc',oyun:'tabu',cihaz:c,ad:'K',ayar:{cik:ck,yk:4}}),yd=await q({is:'durum',jeton:y.jeton});A.equal(yd.benim.cik,ck);A.equal(yd.ayar.yk,4);console.log('tabu tamam, kart',D.length);
})().catch(e=>{console.error(e);process.exit(1);});
