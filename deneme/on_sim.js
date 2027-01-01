const Y=__dirname+'/../monopoly/';require('./yukle');
const A=require('assert'),R=Math.random,ri=n=>Math.floor(R()*n);let an=1.8e12;const depo=require('./on_depo')(()=>an);let yayin=[];
const S=MASA.kur(depo,async(k,o,v)=>{yayin.push([k,o,JSON.parse(JSON.stringify(v))]);},()=>an);const is=async(b,ip='1.1.1.1')=>S(b,ip);
(async()=>{
 await depo.ayarYaz({kurulum:await MASA.ozet('KOD-1')});let c=(await is({is:'kurulum',kod:'KOD-1',sifre:'gizli12'})).cihaz;A(c);
 A.equal((await is({is:'giris',sifre:'yok'})).ok,0);A((await is({is:'giris',sifre:'gizli12'})).cihaz);for(let i=0;i<10;i++)await is({is:'giris',sifre:'yanlis'},'9.9.9.9');A.match((await is({is:'giris',sifre:'gizli12'},'9.9.9.9')).hata,/Çok fazla/);
 A.equal((await is({is:'masaAc',cihaz:'x',ad:'Biri'})).ok,0);
 const K0=MOTOR.KURAL0,ist={};let toplam=0,enUzun=0,oyunlar=+process.argv[2]||60;
 for(let g=0;g<oyunlar;g++){yayin=[];an+=9e6;const kural={};for(const k in K0)if(typeof K0[k]==='boolean')kural[k]=R()<.5;kural.sure=false;const n=2+ri(5);if(n<3)kural.piyon=false;const bot=ri(n);// son 'bot' koltuk bilgisayar
  let r=await is({is:'masaAc',cihaz:c,ad:'Gökay',piyon:3,ayar:{harita:R()<.5?'mugla':'istanbul',kural,hiz:R()<.5?'h':'n'}});A(r.ok,r.hata);const J=[r.jeton];let d=await is({is:'durum',jeton:J[0]});A.match(d.kod,/^\d{6}$/);
  for(let i=1;i<n-bot||i<1;i++){const q=await is({is:'katil',kod:d.kod,ad:'Kişi '+i,piyon:3});A(q.ok,q.hata);J.push(q.jeton);}
  for(let i=J.length;i<n;i++)A((await is({is:'salon',jeton:J[0],h:{bot:1}})).ok);if(J[1])A.equal((await is({is:'basla',jeton:J[1]})).ok,0);
  r=await is({is:'basla',jeton:J[0]});A(r.ok,r.hata);A.equal((await is({is:'katil',kod:d.kod,ad:'Geç'})).ok,0);const id=J[0].split('.')[0];let adim=0,uz=0;const git=J.map(()=>R()<.12);
  while(adim++<6000){const m=depo._.M.get(id),T=m.veri;if(m.durum==='bitti')break;if(m.durum==='ara'){const q=await is({is:'ev',jeton:J[0],h:{t:'devam'}});A(q.ok,q.hata);continue;}
   const k=T.k;A(k,'karar yok '+JSON.stringify([T.S.asama,T.S.is]));A(k.kim.length,'kimse yok '+JSON.stringify([k,T.S.is,T.art]));A(T.uyan>0);
   const x=k.kim.find(i=>i<J.length&&!git[i]);an=Math.max(an,T.bas)+500+ri(3000);for(let i=0;i<J.length;i++)if(!git[i])await depo.gor(id,i,an);
   if(x===undefined||R()<.06){an=Math.max(an,T.uyan+20);const q=await is({is:'tik',jeton:J[0]});A(q.ok,q.hata);uz++;continue;}
   const S_=T.S,M=MASA._.motor(T.ayar.harita),kn=T.kn,h=(t,o)=>is({is:'yap',jeton:J[x],h:{t,kn,...o}});let q;const i0=S_.is[0];
   if(['zar','bitir','kodes'].includes(k.tip)&&R()<.3){for(const p of M.mulkler(S_,x)){const t=R()<.6?'koy':R()<.5?'ipotek':'sok';await is({is:'yap',jeton:J[x],h:{t,p}});}
     if(R()<.4){const b=M.kalan(S_).filter(i=>i!==x)[0],am=M.mulkler(S_,x).filter(()=>R()<.3),bm=M.mulkler(S_,b).filter(()=>R()<.3);await is({is:'yap',jeton:J[x],h:{t:'takas',x:{a:x,b,am,bm,ap:ri(60),bp:0,ak:0,bk:0}}});if(R()<.2&&T.tk)await is({is:'yap',jeton:J[x],h:{t:'takasGeri'}});}continue;}
   switch(k.tip){case 'zar':q=await h('zar');break;case 'kodes':q=await h(['zar','kefalet','kartCik'][ri(3)]);if(!q.ok)q=await h('zar');break;case 'al':q=await h(R()<.8?'al':'almadi');if(!q.ok)q=await h('almadi');break;case 'gaz':q=await h('gaz',{e:R()<.5});break;case 'otobus':q=await h('otobus',{n:i0.sec[ri(i0.sec.length)]});break;case 'ulasim':q=await h('ulasim',{e:R()<.5});break;
    case 'bitir':q=R()<.004?await h('ayril'):await h('bitir');if(!q.ok)q=await h('bitir');break;case 'borc':q=await h('iflas');if(!q.ok){an=T.uyan+50;await depo.gor(id,x,an);q=await is({is:'tik',jeton:J[0]});}break;
    case 'artirma':q=R()<.5?await h('artir',{f:T.art.en+10+ri(20)}):await h('cekil');if(!q.ok)q=await h('cekil');break;case 'zarf':q=await h('zarf',{f:R()<.4?0:M.zarfEn(i0)+ri(50)});if(!q.ok)q=await h('zarf',{f:0});break;
    case 'takas':q=await h('takasCevap',{c:['kabul','ret','karsi'][ri(3)],x:T.tk.t,no:T.tk.no});if(!q.ok)q=await h('takasCevap',{c:'ret'});break;}
   A(q.ok,k.tip+' '+q.hata);
   if(git[x]===false&&R()<.002)git[x]=true;
  }
  const m=depo._.M.get(id);if(m.durum!=='bitti'){ist.uzun=(ist.uzun||0)+1;}else{const b=m.veri.S.sonuc;A(b.length===n);}toplam+=adim;
  let en=0;for(const [,o,v] of yayin){if(o!=='d')continue;const t=JSON.stringify(v);en=Math.max(en,t.length);A(!/"(r|deste|hzL|hzB|h|d|jeton|konu|izle|botT)":\[?[-\d{"]/.test(t.replace(/"deste":"(sans|fon)"/g,'').replace(/"hiz":"h"/,'')),'sizinti '+(t.match(/"(r|deste|hzL|hzB|h|d|jeton|konu|izle|botT)":.{40}/)||[''])[0]);
    for(const a of v.A)for(const i of a.s.is)if(i.tip==='zarf'&&!i.son)A.deepEqual(i.t,{});}
  enUzun=Math.max(enUzun,en);if(m.durum==='bitti'){const q=await is({is:'ev',jeton:J[0],h:{t:'yeniden'}});A(q.ok,q.hata);}await is({is:'masaSil',cihaz:c,id});
 }
 console.log('oyun',oyunlar,'adim',toplam,'bitmeyen',ist.uzun||0,'en buyuk yayin',enUzun);
})().catch(e=>{console.error(e);process.exit(1)});
