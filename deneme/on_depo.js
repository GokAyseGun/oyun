// Bellekte depo: Supabase tablolarının taklidi
const kl=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
module.exports=(an=()=>Date.now())=>{const M=new Map(),G=new Map(),C=new Map(),D=[],KL=new Set();let A={sifre:null,tuz:null,kurulum:null,cihaz:[]};
const tam=r=>r?{...kl(r),gor:kl(G.get(r.id)||{})}:null,bul=f=>{for(const r of M.values())if(f(r))return tam(r);return null;};
const DR=['lobi','oyun','ara','son','bitti'],bak=d=>{if(d!==undefined&&!DR.includes(d))throw new Error('depo 400 durum '+d);};
return {_:{M,G,A:()=>A},ayarOku:async()=>kl(A),ayarYaz:async x=>{A={...A,...kl(x)};},ekle:async r=>{if([...M.values()].some(x=>x.kod&&x.kod===r.kod))return false;const {gor,...y}=r;M.set(r.id,kl({...y,guncel:an()}));return true;},
kodla:async k=>bul(r=>r.kod===k),idyle:async i=>tam(M.get(i)),izle:async i=>bul(r=>r.izle===i),donusle:async k=>bul(r=>r.veri.donus&&r.veri.donus.kod===k),kisa:async i=>{const r=M.get(i);return r?kl({id:r.id,v:r.v,konu:r.konu,durum:r.durum,kisi:r.kisi,gor:G.get(i)||{}}):null;},
yaz:async(i,v,y)=>{const r=M.get(i);if(!r||r.v!==v)return false;bak(y.durum);Object.assign(r,kl(y),{guncel:an()});return true;},sil:async i=>{M.delete(i);},temizle:async()=>{},liste:async()=>[...M.values()].map(r=>({...kl(r),gor:kl(G.get(r.id)||{}),kilit:r.veri.kilit,harita:r.veri.ayar.harita,tur:r.veri.S&&r.veri.S.tur,oyun:r.veri.oyun})),
gor:async(i,s,t)=>{const g=G.get(i)||{};g[s]=t;G.set(i,g);},gorKur:async(i,y)=>{G.set(i,kl(y));},sohEkle:async(i,x)=>{const L=C.get(i)||[];L.push(x);C.set(i,L.slice(-60));},sohOku:async i=>kl(C.get(i)||[]),
kelimeOku:async()=>[...KL],kelimeEkle:async L=>{L.forEach(k=>KL.add(k));},kelimeSil:async k=>{KL.delete(k);},
deneme:async(k,s)=>D.filter(d=>d[0]===k&&d[1]>s).length,denemeYaz:async(L,t)=>{L.forEach(k=>D.push([k,t]));}};};

// Denemeler sürüm alanını yazmaz; gerçek telefon isteği (_ham) olduğu gibi geçer
if(globalThis.MASA&&!MASA._sar){const k=MASA.kur;MASA._sar=1;MASA.kur=(...x)=>{const f=k(...x);return (b,ip)=>{if(b&&b._ham){b={...b};delete b._ham;}else if(b&&b.sr===undefined)b={...b,sr:1e9};return f(b,ip);};};}
