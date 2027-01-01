// Yeni sunucuyu yükler; eski benzetimler için eski adları da verir
const Y=__dirname+'/../';for(const f of ['monopoly/veri.js','monopoly/motor.js','monopoly/mugla.js','tavla/motor.js','okey/motor.js','sunucu/cekirdek.js','sunucu/monopoly.js','sunucu/tombala.js','sunucu/tavla-zeka.js','sunucu/tavla.js','sunucu/okey-zeka.js','sunucu/okey.js'])require(Y+f);
const ac=(depo,yay,an)=>{const S=CEKIRDEK.kur(depo,yay,an);return async(b,ip)=>{if(b&&b._ham){b={...b};delete b._ham;return S(b,ip);}if(b.is==='kurulum'){await depo.ayarYaz({sifre:await CEKIRDEK.sifreOz(b.sifre,'t'),tuz:'t'});return S({is:'giris',sifre:b.sifre},ip);}b={sr:1e9,...b};if((b.is==='masaAc'||b.is==='tik')&&!b.oyun)b.oyun='monopoly';return S(b,ip);};};
globalThis.MASA={kur:ac,ozet:CEKIRDEK.ozet,...MONOPOLY,_sar:1};
