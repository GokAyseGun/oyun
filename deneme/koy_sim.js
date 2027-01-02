// İzbe Köy: kural ve sunucu benzetimi. Her kişi sayısı, üç tempo, elle seçilen roller; rollerin ve gizli yazışmaların sızmadığı; oyunun hep bittiği
require('./yukle');const A=require('assert');let an=1.8e12;const depo=require('./on_depo')(()=>an),yayin=[];const S=CEKIRDEK.kur(depo,async(k,o,v)=>{yayin.push(v);},()=>an),q=(b,ip='a')=>S({sr:1e9,...b},ip),rs=n=>Math.floor(Math.random()*n),sec=L=>L[rs(L.length)];
const say={mac:0,gece:0,sur:0,ber:0,kaz:{},rol:{},mes:0,red:0,kac:0,ned:{}},N=+(process.argv[2]||90);
for(let n=4;n<=15;n++)for(let i=0;i<60;i++){const D=KOY.dagit(n,rs);A.equal(D.length,n);const v=D.filter(d=>KOY.B[d].t==='v').length;A.equal(v,KOY.cinSay(n));A(v*2<n);A((D.includes('cin')||D.includes('karakon'))&&D.includes('jandarma')&&D.includes('sifaci')||n===4&&D.includes('cin'));}
(async()=>{await depo.ayarYaz({sifre:await CEKIRDEK.sifreOz('123456','t'),tuz:'t'});const c=(await q({is:'giris',sifre:'123456'})).cihaz;
for(let n=0;n<N;n++){depo._.M.clear();const ins=4+n%12,a=await q({is:'masaAc',oyun:'koy',cihaz:c,ad:'Kurucu'});A(a.ok,a.hata);const id=a.jeton.split('.')[0],M=()=>depo._.M.get(id),T=()=>M().veri,J={Kurucu:a.jeton},kod=(await q({is:'durum',jeton:a.jeton})).benim.kod,K=(h,ad='Kurucu')=>q({is:'koy',jeton:J[ad],h});
 A((await K({t:'ayar',ayar:{bs:[0,0,2][n%3]}})).ok);for(let i=1;i<ins;i++){const r=await q({is:'katil',kod,ad:'O'+i},'x'+n+i);A(r.ok,r.hata);J['O'+i]=r.jeton;}
 const sr=['n','h','yok','y'][n%4];A((await K({t:'ayar',ayar:{sr}})).ok);if(n%4===3){const v=KOY.cinSay(ins),rl={cin:1,...(v>1?{korsak:1}:{}),...(v>2?{basan:1}:{}),aga:1,falci:1,kahveci:1,...(ins>7?{buyucu:1,kanli:1}:{})};A((await K({t:'ayar',ayar:{dg:'sec',rl}})).ok);const x=await K({t:'ayar',ayar:{rl:{...rl,cin:2,karakon:1,korsak:2,basan:2}}});A(x.ok);if(ins<10)A(!(await K({t:'basla'})).ok);A((await K({t:'ayar',ayar:{rl}})).ok);}
 A(!(await K({t:'basla'},'O1')).ok);yayin.length=0;const b=await K({t:'basla'});A(b.ok,b.hata);say.mac++;const izle=(await q({is:'durum',jeton:a.jeton})).izle;
 const canli=async()=>{for(const ad in J)await q({is:'gor',jeton:J[ad]});},R=i=>T().S.K[i].rol;let tur=0,ekle=0;
 const gizli=async()=>{const St=T().S;if(!St||M().durum!=='oyun')return;const v=await q({is:'durum',izle}),s=JSON.stringify(v);v.S.K.forEach((k,i)=>{if(k.sag){A(k.rol===undefined&&k.vs===undefined);}else A.equal(k.rol,St.K[i].rol);});A(!/"(hs|hb|sec|zn|sp|kay|bag|es|zi|bl|vb|bz|og|ri)":/.test(s),'sızıntı '+s.match(/"(hs|hb|sec|zn|sp|kay|bag|es|zi|bl|vb|bz|og|ri)":/));v.S.Y.forEach(y=>A.equal(y.k,'m'));
  for(const ad in J){const d=await q({is:'durum',jeton:J[ad]}),z=d.benim,k=St.K[z.n];if(!k)continue;A.equal(z.rol,k.rol);const vmp=KOY.B[k.rol].t==='v';A(!!z.es===vmp);z.yz.forEach(y=>{A(z.od.includes(y.k));if(y.k==='v')A(vmp);if(y.k==='r')A(!k.sag||k.rol==='falci');if(y.k==='z')A(k.rol==='aga'||St.zn===z.n);if(y.i===-1)A.equal(y.k,'z');});}};
 for(let ad=0;M().durum==='oyun';ad++){A(ad<9000,'bitmedi');an+=300+rs(1500);if(ad%12===0)await canli();const St=T().S,sg=St.K.map((k,i)=>i).filter(i=>St.K[i].sag);if(ad%9===0)await gizli();tur=St.tur;
  if(['iz','sabah','sonuc'].includes(St.faz)){say.ned;if(St.faz==='sonuc'&&!St._s){St.sn.sur?say.sur++:say.ber++;}const u=T().uyan;A(u>0);const e=await q({is:'tik',oyun:'koy',jeton:a.jeton});A(e.ok);if(an<u-40)A(e.ayni);an=u+5;await canli();await q({is:'tik',oyun:'koy',izle});continue;}
  if(rs(40)===0&&T().uyan){const k=T().kn,bt=St.biter;for(let z=0;z<90&&T().kn===k&&T().uyan&&M().durum==='oyun';z++){an=Math.max(an,T().uyan)+10;await canli();await q({is:'tik',oyun:'koy',jeton:a.jeton});}A(!bt||T().kn>k||M().durum==='son');continue;}
  if(rs(70)===0){an+=5200;const k=T().kn,x=await K({t:'ilerle',kn:k});A(x.ok,x.hata);A(T().kn>k);continue;}
  const i=rs(St.K.length),k=St.K[i],ad2=k.ad;if(!J[ad2])continue;const kn=T().kn;
  if(rs(9)===0){const o=sec(['m','v','r','z']),x=await K({t:'yaz',k:o,m:'selam '+o+i},ad2);x.ok?say.mes++:say.red++;if(x.ok&&o==='m')A(k.sag&&!St.bag.includes(i)&&St.faz!=='gece');continue;}
  if(!k.sag){const x=await K({t:'oy',s:0,kn},ad2);A(!x.ok);continue;}
  if(rs(14)===0){A((await K({t:'vasiyet',m:'Vasiyetim '+i},ad2)).ok);continue;}
  if(rs(260)===0&&ad2!=='Kurucu'&&sg.length>3){A((await K({t:'git'},ad2)).ok);delete J[ad2];say.kac++;continue;}
  if(rs(200)===0&&ekle<2&&M().kisi.length<15){ekle++;const y='Geç'+ekle,x=await q({is:'katil',kod,ad:y},'g'+n+ekle);A(x.ok,x.hata);J[y]=x.jeton;A.equal((await q({is:'durum',jeton:x.jeton})).benim.n,-1);A(!(await K({t:'oy',s:0,kn},y)).ok);continue;}
  if(St.faz==='rol'){A((await K({t:'hazir',kn},ad2)).ok);continue;}
  if(St.faz==='gece'){say.gece++;const z=(await K({t:'elim'},ad2)).benim,w=z.is;let s;if(w.t==='tutsak')s='bekle';else if(w.t==='mahzen')s=rs(2)&&w.can?'oldur':'birak';else if(w.t==='muska')s=rs(2)?'tak':'takma';else s=w.gec&&rs(6)===0?-1:sec(w.h);if(s===undefined)continue;const x=await K({t:'sec',s,kn},ad2);A(x.ok,x.hata);if(w.h&&!w.h.includes(i)&&rs(5)===0)A(!(await K({t:'sec',s:i,kn:T().kn},ad2)).ok||T().S.faz!=='gece');continue;}
  if(k.rol==='aga'&&rs(3)===0){const s=sec(sg);const x=await K({t:'kapat',s},ad2);A.equal(x.ok,s===i||s===St.zs&&St.zn!==s&&!x.ok?0:1);continue;}
  if(k.rol==='muhtar'&&!k.mh&&['konus','oyla'].includes(St.faz)&&rs(4)===0){A((await K({t:'muhur'},ad2)).ok);continue;}
  if(St.faz==='konus'){A((await K({t:'hazir',kn},ad2)).ok);continue;}
  if(St.faz==='oyla'){const h=rs(5)?sg.find(x=>x!==i&&x%3===tur%3)??-1:sec([...sg.filter(x=>x!==i),-1]);const x=await K({t:'oy',s:h,kn},ad2);A(x.ok,x.hata);continue;}
  if(St.faz==='savun'){const x=await K({t:'sustum'},ad2);A.equal(x.ok,i===St.san?1:0);continue;}
  if(St.faz==='karar'){const x=await K({t:'karar',s:rs(3)?'s':'z',kn},ad2);A.equal(x.ok,i===St.san?0:1);continue;}}
 const Q=T().sonuc;A(Q&&Q.trf);say.kaz[Q.trf]=(say.kaz[Q.trf]||0)+1;Q.K.forEach(k=>{if(k.cik)say.ned[k.cik.n]=(say.ned[k.cik.n]||0)+1;});Q.kz.forEach(i=>{say.rol[Q.K[i].rol]=(say.rol[Q.K[i].rol]||0)+1;});const sg=Q.K.filter(k=>k.sag),v=sg.filter(k=>KOY.B[k.rol].t==='v').length;if(Q.trf==='koy')A(v===0);if(Q.trf==='cin')A(v*2>=sg.length&&!sg.some(k=>k.rol==='buyucu'));if(Q.trf==='buyucu')A(sg.length<=2&&sg.some(k=>k.rol==='buyucu'));
 await K({t:'ayar',ayar:{dg:'oto'}});const y=await K({t:'basla'});{A(y.ok,y.hata);A((await K({t:'oyunBit'})).ok);A.equal(T().sonuc.trf,'yarim');}A((await K({t:'lobi'})).ok);const d=await q({is:'oyunDegis',jeton:a.jeton,oyun:'tombala'});A(d.ok||/en çok/.test(d.hata),d.hata);}
console.log('tamam',JSON.stringify(say));})().catch(e=>{console.error(e);process.exit(1);});
