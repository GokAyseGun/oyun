// İzbe Köy rolleri: telefon, TV ve sunucu aynı listeyi kullanır. t: taraf (k köy, v cinler, y yalnız). Resim koy/rol.webp içinde bu sıradadır (4 sütun, 5 satır).
// Köylü "cin" demez, anlatıcı da demez: üç harfliler, iyi saatte olsunlar. Rol adlarında açık yazılır ki oyuncu şaşırmasın.
(function (g) {
  'use strict';
  const A = g.KOY_SOZ.A, KOY = 'Üç harflileri bul, köyden sürdür.', CIN = 'Sizin sayınız kalanlara eşitlenince köy sizindir.';
  const R = [
    { id: 'muhtar', ad: 'Muhtar', t: 'k', oz: 'Mührünü basınca oyu ağır çeker.', amac: KOY, gece: 'Gücün gündüz. Gece istediğin yere git, kim nerede öğren.', gunduz: 'Meydanda mührünü basarsan herkes muhtar olduğunu öğrenir, oyun katlanır. Ama cinler de seni tanır.' },
    { id: 'sifaci', ad: 'Şifacı', t: 'k', oz: 'Her gece birini ölümden korur.', amac: KOY, gece: 'Bu gece kimi koruyacaksın? Aynı kişiyi üst üste iki gece koruyamazsın. Kendini yalnız bir kez koruyabilirsin.' },
    { id: 'bekci', ad: 'Bekçi', t: 'k', oz: 'Bir evi gözetler, gelenleri görür.', amac: KOY, gece: 'Hangi evin önünde bekleyeceksin? O eve kim geldiyse sabah adını öğrenirsin.' },
    { id: 'jandarma', ad: 'Jandarma', t: 'k', oz: 'Birinin evini arar, şüpheli mi bakar.', amac: KOY, gece: 'Kimin evini arayacaksın? Sabah şüpheli mi, temiz mi öğrenirsin. Karakoncolos temiz görünür, aklında olsun.' },
    { id: 'aga', ad: 'Ağa', t: 'k', oz: 'Birini gece mahzenine kapatır, sorguya çeker.', amac: KOY, gece: 'Mahzendeki kişiyle yazış, sonra kararını ver. Kimseyi kapatmadıysan sen de köyde gezebilirsin.', gunduz: 'Gündüz birini seç. Gece mahzeninde kilitli kalır: gücünü kullanamaz, ona kimse de dokunamaz. Aynı kişiyi üst üste iki gece kapatamazsın. Masumu öldürürsen bir daha el kaldıramazsın.' },
    { id: 'avci', ad: 'Avcı', t: 'k', oz: 'Tüfeğinde sayılı fişek var.', amac: KOY, gece: 'Kime ateş edeceksin? Emin değilsen tüfeği indir. Köyden birini vurursan tüfeğini gömersin. İlk gece ateş edilmez.' },
    { id: 'falci', ad: 'Falcı', t: 'k', oz: 'Geceleri ölülerle konuşur.', amac: KOY, gece: 'Fincanı kapat, ruhlara yaz, sana cevap verirler. Bir yere gitmek de serbest.' },
    { id: 'kahveci', ad: 'Kahveci', t: 'k', oz: 'Gece birini kahvede lafa tutar, o kişi gücünü kullanamaz.', amac: KOY, gece: 'Kimi kahveye çağırıp lafa tutacaksın? Cini tutarsan can yanmaz, Şifacıyı tutarsan köy korumasız kalır. Birini üst üste değil, oyun boyunca en çok iki kez tutabilirsin.' },
    { id: 'koylu', ad: 'Köylü', t: 'k', oz: 'Gücü yok, aklı ve dili var.', amac: KOY, gece: 'Gücün yok ama ayağın var. Nereye gidersen sabah anlatacak bir sözün olur.' },
    { id: 'karakon', ad: 'Karakoncolos', t: 'v', oz: 'Cinlerin başı. Kurbanı o seçer, Jandarma’ya temiz görünür.', amac: CIN, gece: 'Zemheride çıkar, adamın önünü keser. Bu gece kimin kapısı çalınacak? Son söz senin.' },
    { id: 'cin', ad: 'Cin', t: 'v', oz: 'İnsan kılığındadır, ayakları terstir. Gece eve girer, canı o alır.', amac: CIN, gece: 'Bu gece kimin kapısını çalacaksın?' },
    { id: 'korsak', ad: 'Karakorşak', t: 'v', oz: 'Tanıdık bir sesle seslenir, birinin gerçekte kim olduğunu öğrenir.', amac: CIN, gece: 'Kimin kapısında, anasının sesiyle sesleneceksin? Sabah gerçek rolünü öğrenirsiniz.' },
    { id: 'basan', ad: 'Karabasan', t: 'v', oz: 'Birinin göğsüne çöker, ertesi gün sesi çıkmaz.', amac: CIN, gece: 'Kimin göğsüne çökeceksin? Yarın meydanda tek söz edemez.' },
    { id: 'deli', ad: 'Köyün Delisi', t: 'y', oz: 'Köyden sürülmek ister.', amac: 'Köyü kandır, seni sürsünler. Sürüldüğün an kazanırsın.', gece: 'Gez dolaş, kendini göster. Yarın ne saçmalayacağını da düşün.' },
    { id: 'kanli', ad: 'Kan Davalı', t: 'y', oz: 'Hasmını köyden sürdürmek ister.', amac: 'Hasmını meydanda suçla, köyden sürdür. Hasmın gece ölürse aklını kaçırır, Köyün Delisi olursun.', gece: 'Hasmının gecesini öğren, yarın yüzüne vur.' },
    { id: 'buyucu', ad: 'Büyücü', t: 'y', oz: 'Dolunayda mezarlıkta büyü yapar. Ona cinler bile dokunamaz.', amac: 'Köyde en sona sen kal.', gece: 'Dolunay var. Kimin adını muskaya yazacaksın? Büyü eşiğe gömülür, o gece o eve gelenler de sağ çıkmaz.' },
    { id: 'kacak', ad: 'Kaçak', t: 'y', oz: 'Tek derdi sağ kalmak.', amac: 'Oyun bittiğinde sağ ol, kim kazanırsa kazansın sen de kazanırsın.', gece: 'Muskanı takarsan bu gece kimse seni öldüremez. Muskan sayılı, iyi kullan.' }
  ];
  const B = {}; R.forEach((r, i) => { r.n = i; B[r.id] = r; });
  const TARAF = { k: 'Köy', v: 'Cinler', y: 'Yalnız' };
  // Her evin rengi: güneşte solmuş kök boyalar. Kim nerede oturursa otursun değişmez
  const RENK = ['#B0603F', '#B8934A', '#5B7488', '#868455', '#A9766F', '#7D6A84', '#C08A62', '#6F8F84', '#A3A079', '#8C5A4E', '#8A95A0', '#9A7B3A', '#B59C86', '#667A5C', '#9C6F8A'];
  // Kişi sayısına göre dengeli dağıtım. rs(n): 0..n-1
  const cinSay = n => n < 8 ? 1 : n < 11 ? 2 : n < 14 ? 3 : 4, yalnizSay = n => n < 5 ? 0 : n < 10 ? 1 : n < 13 ? 2 : 3;
  function dagit(n, rs) {
    const kar = L => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rs(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }, v = cinSay(n), y = yalnizSay(n);
    const V = v === 1 ? [kar(['cin', 'karakon'])[0]] : v === 2 ? ['cin', kar(['karakon', 'korsak', 'basan'])[0]] : v === 3 ? ['cin', 'karakon', kar(['korsak', 'basan'])[0]] : ['cin', 'karakon', 'korsak', 'basan'];
    // Az kişide güçler azalır, yoksa tek cin hemen bulunur
    const Y = kar(n < 6 ? ['deli', 'kacak'] : n < 8 ? ['deli', 'kanli', 'kacak'] : ['deli', 'kanli', 'kacak', 'buyucu']).slice(0, y), k = n - v - y, K = ['jandarma', 'sifaci'].concat(kar(n < 7 ? ['bekci', 'avci', 'muhtar', 'kahveci'] : ['bekci', 'avci', 'muhtar', 'kahveci', 'falci', 'aga']).slice(0, n < 8 ? Math.min(1, k - 3) : n < 11 ? 3 : k)).slice(0, k); while (K.length < k) K.push('koylu');
    return V.concat(K, Y);
  }
  // Ölüm haberleri; sunucu yalnız nedeni ve sırasını yollar. Anlatıcı aynı cümleyi okur: neden + (sıra + 1)
  const sira = (k, n) => Array.from({ length: n }, (x, i) => A[k + (i + 1)]), NED = { cin: sira('cin', 6), buyu: sira('buyu', 3), avci: sira('avci', 2), aga: sira('aga', 2), kacti: sira('kacti', 1), surgun: sira('surgun', 3) };
  // Hız: yavaşta süre sınırı yoktur, sahneler ve bilgisayarlar ağırdan alır. sah: anlatıcının okuduğu sahneler hızlıda bile kesilmesin
  const HIZ = { y: 1.5, n: 1, h: .7 }, sah = c => Math.max(.88, c || 1);
  // Gecenin gölgeleri: önce söz, sonra her iz sırayla. iz: [[yön: c çıkan, g giren, b kapıda bekleyen, m mezarlıkta; ev; feneri var mı; kılığı], ...], kv: kahvede ışık var mı
  const izS = (iz, kv, c) => { const e = sah(c), L = [], t = (kv ? 7400 : 3700) * e; iz.forEach((q, i) => L.push({ t: t + i * 4800 * e, s: 6200 * e, y: q[0], e: q[1], f: q[2], v: q[3] === undefined ? i % 6 : q[3] })); return { L, top: t + (Math.max(0, iz.length - 1) * 4800 + 7000) * e }; };
  // Sabahın akışı: önce haber, sonra her ölü için bir sahne. Süreler ms. ac: rolün açıldığı an, vt: vasiyetin okunduğu an
  const AC = 9800, VT = 14600, vasS = vs => vs ? Math.min(15000, 4200 + vs * 75) : 0, olS = (o, e) => (VT + 700 + vasS(o.vs)) * e;
  const sabah = (ol, c) => { const e = sah(c), L = [{ t: 0, s: (ol.length ? 7600 : 8200) * e }]; let t = L[0].s; ol.forEach((o, i) => { const s = olS(o, e); L.push({ t, s, i }); t += s; }); return { L, top: t, ac: AC * e, vt: VT * e }; };
  // Sürgün: karar okunur, sonra ormana yürür, sonra rolü açılır
  const SU = 5800, RO = SU + 6200, sonucS = (s, c) => (s.sur ? RO + 5000 + vasS(s.vs) + (s.deli ? 3800 : 0) : 7200) * sah(c);
  const KAZ = { koy: ['Karakoyak kurtuldu', 'Üç harfliler çekildi. Karakoyak bu kışı da gördü.'], cin: ['Karakoyak artık onların', 'Ocaklar yine tütüyor. Ama ateşi yakan eller bizden değil.'], buyucu: ['Büyücü kazandı', 'Mezarlıktan son duman yükseldi. Köyde bir tek o kaldı.'], yok: ['Köyde kimse kalmadı', 'Evler boş, çeşme kendi kendine akıyor.'], yarim: ['Oyun yarıda kaldı', 'Kimin kim olduğu aşağıda.'] };
  const FAZ = { rol: 'Kimsin?', gece: 'Gece', yol: 'Gece yarısı', iz: 'Gölgeler', sabah: 'Sabah', konus: 'Meydan', yuz: 'Yüzleşme', oyla: 'Suçlama', savun: 'Savunma', karar: 'Köyden kovma', sonuc: 'Köyün kararı' };
  // Anlatıcının sözleri, gelen adımlara göre: [gecikme, sesler]. Sesler sırayla okunur; n: ev sahibinin adı, v: o köylünün kendi sesi
  function anlat(v) {
    const L = [], S = v.S; let bos = 0; const se = (k, n, x) => k + ((x || 0) % n + 1), rol = id => 'r_' + id, t = S ? S.tur : 0;
    const vas = (n, g) => { const k = S.K[n]; if (k.vs) { const Z = k.vp && k.vp.length ? [{ v: n, L: k.vp }] : []; L.push([g, ['vasiyet'].concat(Z)]); } };
    for (const a of v.A || []) {
      if (a.t === 'muhur') L.push([0, ['muhur']]); else if (a.t === 'celis') L.push([1200, [se('cel', 2, a.a + a.b)]]); else if (a.t === 'bosgec') { L.push([0, ['kimse']]); bos = 4200; } else if (a.t === 'macson') { if (a.trf !== 'yarim') L.push([900, ['k_' + a.trf]]); }
      else if (a.t === 'faz' && S) {
        const f = a.f, e = sah(S.hk); if (f === 'rol') L.push([1100, [se('rol', 2, v.mac)]]);
        else if (f === 'gece') L.push([bos + 1500, [t === 1 ? 'gece0' : t % 2 ? se('gece', 6, (t - 3) / 2 + v.mac) : se('ay', 3, t / 2 - 1 + v.mac)]]);
        else if (f === 'yol') L.push([500, [se('yol', 4, t - 1 + v.mac)]]); else if (f === 'yuz') L.push([500, [se('yuz', 2, t + v.mac)]]);
        else if (f === 'iz') { L.push([300, [se('iz', 5, t + v.mac)].concat(S.kv ? ['kahve'] : [])]); const Q = izS(S.iz, S.kv, S.hk).L, m = Q.filter(q => q.y === 'm')[0], z = Q.filter(q => !q.f && q.y !== 'm')[0]; if (m) L.push([m.t + 700, ['mezar']]); if (z && (t < 3 || (t + v.mac) % 2)) L.push([z.t + 900, ['fenersiz']]); }
        else if (f === 'sabah') { const q = sabah(S.ol.map(n => ({ vs: (S.K[n].vs || '').length })), S.hk); L.push([1500, [S.ol.length > 1 ? 'sabah21' : S.ol.length ? se('sabah1', 2, t) : se('sabah0', 2, t)]]); S.ol.forEach((n, i) => { const k = S.K[n], b = q.L[i + 1].t; L.push([b + 900, [{ n }, k.cik.n + (k.cik.c + 1)]]); L.push([b + q.ac + 300, [rol(k.rol)]]); vas(n, b + q.vt); }); }
        else if (f === 'konus') { if (!a.d) L.push([500, [se('konus', 5, t - 1 + v.mac)]].concat((S.isr || []).some(q => q[1] === 'ters') ? [[700, ['ters1']]] : [])); } else if (f === 'oyla') L.push([400, [se('oyla', 3, t + (S.mah || 0))]]); else if (f === 'savun') L.push([500, [{ n: S.san }, S.dil ? 'savundil' : se('savun', 2, t)]]); else if (f === 'karar') L.push([500, [se('karar', 2, t)]]);
        else if (f === 'sonuc') { const q = S.sn, k = S.K[q.n]; L.push([600, [q.sur ? se('surul', 2, t) : se('beraat', 2, t)]]); if (q.sur) { L.push([(SU + 300) * e, [k.cik.n + (k.cik.c + 1)]]); L.push([(RO + 200) * e, [rol(k.rol)].concat(q.deli ? ['deli'] : [])]); vas(q.n, (RO + 4900 + (q.deli ? 3800 : 0)) * e); } }
      }
    }
    return L;
  }
  g.KOY = { R, B, TARAF, RENK, NED, KAZ, FAZ, HIZ, SU, RO, sah, anlat, izS, sabah, sonucS, dagit, cinSay, yalnizSay, buyuk: s => { try { return String(s).toLocaleUpperCase('tr'); } catch (e) { return String(s).toUpperCase(); } } };
})(typeof globalThis !== 'undefined' ? globalThis : window);
