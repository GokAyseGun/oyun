// Karanlık Köy'ün bilgisayar köylüleri. Hile yapmazlar: yalnız kendi rollerinin bildiğini (bl), meydanda söyleneni (id, ri) ve açıklanan rolleri kullanırlar.
// K[n].zi: kişiye özel sezgi, K[n].bl: gece öğrendikleri, S.id: iddialar [{n,h,k:'s'|'t',z,r}], S.ri: kim hangi rolüm dedi, S.og: geçmiş sürgünler
(function (g) {
  'use strict';
  const X = g.KOY, tr = s => String(s).toLocaleLowerCase('tr'), taraf = k => X.B[k.rol].t, sagL = S => S.K.map((k, n) => n).filter(n => S.K[n].sag), say = (L, x) => L.filter(y => y === x).length;
  const ADLAR = ['Hasan Dayı', 'Emine Teyze', 'Nuri Usta', 'Fadime Nine', 'Çoban Ali', 'Zeliha Abla', 'Bakkal Rıza', 'Hatçe Gelin', 'Demirci Osman', 'Naciye Hala', 'Terzi Şükrü', 'Sultan Nine', 'Temel Kaptan', 'Kâmil Amca'];
  const UNVAN = ['dayı', 'teyze', 'usta', 'nine', 'abla', 'gelin', 'hala', 'amca', 'kaptan', 'çoban', 'bakkal', 'demirci', 'terzi'];
  const rnd = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; }, sec = L => L[Math.floor(rnd() * L.length)], kar = L => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ad = (S, n) => S.K[n].ad, enb = (L, f) => { let e = null, v = -1e9; L.forEach(x => { const p = f(x); if (p > v) { v = p; e = x; } }); return e; };
  const rolAd = { muhtar: 'Muhtarım', sifaci: 'Şifacıyım', bekci: 'Bekçiyim', jandarma: 'Jandarmayım', aga: 'Ağayım', avci: 'Avcıyım', falci: 'Falcıyım', koylu: 'Köylüyüm' };

  /* ---------- şüphe ---------- */
  function puan(S, n) {
    const k = S.K[n], v = taraf(k) === 'v', A = sagL(S).filter(m => m !== n), P = {}, es = m => v && taraf(S.K[m]) === 'v';
    const celiski = h => { const r = S.ri[h]; if (!r) return 0; const a = say(S.rl, r); if (!a) return 4; if (k.rol === r && a === 1) return 10; const o = S.K.map((q, m) => m).filter(m => m !== h && !S.K[m].sag && S.K[m].rol === r).length; if (o >= a) return 6; const c = S.K.map((q, m) => m).filter(m => m !== h && S.K[m].sag && S.ri[m] === r).length; return o + c >= a ? 2.2 : -.6; };
    A.forEach(h => { P[h] = (k.zi[h] || 0) + (k.bl[h] || 0) + celiski(h) - (S.K[h].mh ? 9 : 0); S.og.forEach(o => { if (o.t === 'k' && o.su.includes(h)) P[h] += .5; if (o.t === 'v') { if (o.su.includes(h)) P[h] -= .9; if (o.sz.includes(h)) P[h] += 1.1; } }); });
    const P0 = { ...P }; S.id.forEach(q => {
      if (q.n === n || q.r && k.rol !== 'falci') return; const m = S.K[q.n]; let w; if (q.h === n) { if (q.k === 's' && m.sag && taraf(k) === 'k' && P[q.n] !== undefined) P[q.n] += S.ri[q.n] === 'jandarma' ? 9 : q.z ? .5 : 1.2; return; } if (P[q.h] === undefined) return;
      if (!m.sag) { const t = taraf(m); w = t === 'k' ? q.z ? .8 : ['jandarma', 'bekci'].includes(m.rol) ? 6 : 2.5 : t === 'v' ? -2.2 : .4; } else { const b = ['jandarma', 'bekci'].includes(S.ri[q.n]) && !q.z; w = (b ? celiski(q.n) > 1 ? 1.2 : 3.4 : q.z ? .35 : 1) * Math.max(0, Math.min(1.2, 1 - (P0[q.n] || 0) / 6)); }
      P[q.h] += q.k === 's' ? w : -w * .8;
    });
    A.forEach(h => { if (es(h)) P[h] = -30; }); return P;
  }
  const enSup = (S, n) => { const P = puan(S, n), A = Object.keys(P).map(Number); return [enb(A, h => P[h]), P]; };

  /* ---------- gece ---------- */
  // q: isi() sonucu. İnsan vampir bir ev seçtiyse bilgisayar eşi ona uyar
  function geceSec(S, n, q) {
    const k = S.K[n], P = puan(S, n), H = q.h || [], A = sagL(S), insan = A.filter(m => !S.K[m].bot);
    if (q.t === 'tutsak') return 'bekle'; if (q.t === 'mahzen') return q.can && P[S.zn] >= 4.5 ? 'oldur' : 'birak'; if (q.t === 'muska') return rnd() < .55 ? 'tak' : 'takma'; if (!H.length) return -1; const r = h => P[h] + rnd() * .8;
    if (q.t === 'suphe') return enb(H, r); const degerli = h => S.K[h].mh ? 4 : { jandarma: 3.5, sifaci: 3, bekci: 2.5, aga: 2.5, falci: 2, avci: 1.5 }[(taraf(k) === 'v' && S.vb[h]) || S.ri[h]] || 0;
    // tek başına oynayan kişi ilk cinayette seçilmez, oyunun tadına varsın
    const koru = h => S.tur < 3 && insan.length === 1 && insan[0] === h && S.K.filter(x => !x.bot).length === 1, av = h => degerli(h) * .8 - P[h] * .35 + S.id.filter(y => y.n === h && y.k === 's' && !y.z && taraf(S.K[y.h]) === 'v').length * 1.5 + rnd() * 2.2 - (koru(h) ? 50 : 0);
    if (['bas', 'vampir'].includes(k.rol)) { const e = A.find(m => !S.K[m].bot && taraf(S.K[m]) === 'v' && H.includes(S.sec[m]) && ['bas', 'vampir'].includes(S.K[m].rol)); return e !== undefined ? S.sec[e] : enb(H, av); }
    if (k.rol === 'kurt') return enb(H, av); if (k.rol === 'jandarma') return enb(H, h => (k.bl[h] ? -20 : 0) + r(h)); if (k.rol === 'sifaci') return enb(H, h => degerli(h) - P[h] * .5 + (h === n ? 1 : 0) + rnd() * 2); if (k.rol === 'bekci') return enb(H, h => degerli(h) * .7 + rnd() * 2.4);
    if (k.rol === 'avci') { const h = enb(H, x => P[x]); return P[h] >= 4 ? h : -1; } if (k.rol === 'buyucu') return enb(H, h => (k.bl[h] !== undefined ? -20 : 0) + rnd()); if (k.rol === 'dilbag') return enb(H, h => degerli(h) + rnd() * 2); return enb(H, r);
  }
  // Öğrendiklerini vasiyetine yazar
  function vasiyet(S, n) { const k = S.K[n]; if (taraf(k) !== 'k') return `${rolAd[yalanRol(S, n)]}. Ben kimseye kötülük etmedim, hakkınızı helal edin.`; const H = (S.hb[n] || []).filter(h => h.v).filter(h => S.K[h.v.h] && h.v.k !== 'kurtardi').map(h => h.v.k === 't' ? `${h.g}. gece ${ad(S, h.v.h)} temiz.` : k.rol === 'bekci' ? `${h.g}. gece ölü evine giden: ${ad(S, h.v.h)}.` : `${h.g}. gece ${ad(S, h.v.h)} şüpheli.`), b = enSup(S, n); return (`${rolAd[k.rol]}. ${H.join(' ') || (b[0] !== null && b[1][b[0]] > .8 ? `Gözünüz ${ad(S, b[0])} üstünde olsun.` : 'Kimseyi göremedim, kusura bakmayın.')}`).slice(0, 300); }
  function yalanRol(S, n) { const k = S.K[n]; if (k.yr) return k.yr; const L = S.rl.filter(r => X.B[r].t === 'k' && r !== 'muhtar' && r !== 'jandarma'), B = L.filter(r => !Object.keys(S.ri).some(m => S.ri[m] === r)); return k.yr = sec(B.length ? B : L.length ? L : ['koylu']); }

  /* ---------- söz ---------- */
  // Dönen: { m: metin, h, k, z, rol }. Adlar eksiz kullanılır
  function soz(S, n) {
    const k = S.K[n], t = taraf(k), [b, P] = enSup(S, n), A = ad.bind(null, S), yeni = (S.hb[n] || []).filter(h => h.g === S.tur && h.v), rol = r => S.ri[n] ? {} : { rol: r };
    if (t === 'k') {
      const s = yeni.find(h => h.v.k === 's' && S.K[h.v.h].sag), c = yeni.find(h => h.v.k === 't' && S.K[h.v.h].sag);
      if (s && k.rol === 'jandarma') return { m: sec([`Ben Jandarmayım. Gece bir evi aradım, kan izi buldum: ${A(s.v.h)}!`, `Saklamanın âlemi yok, Jandarmayım. ${A(s.v.h)} şüpheli, gözümle gördüm.`]), h: s.v.h, k: 's', rol: 'jandarma' };
      if (s && k.rol === 'bekci') return { m: sec([`Ben Bekçiyim. Gece ölü evinin önünde birini gördüm: ${A(s.v.h)}.`, `Bekçiyim, yalan söylemem. O kapıdan ${A(s.v.h)} girdi.`]), h: s.v.h, k: 's', rol: 'bekci' };
      if (c && rnd() < .55) return { m: sec([`${A(c.v.h)} için kefilim, temiz.`, `${A(c.v.h)} temizdir, sorana söylerim.`]), h: c.v.h, k: 't' };
      if (k.rol === 'sifaci' && yeni.some(h => h.v.k === 'kurtardi')) return { m: 'Gece biri ölümden döndü, bilen bilir. Vampir boş durmuyor.' };
      if (k.rol === 'falci') { const r = S.id.filter(q => q.r && q.k === 's' && S.K[q.h].sag).pop(); if (r) return { m: sec([`Fincanda bir isim göründü: ${A(r.h)}.`, `Ölüler bana ${A(r.h)} diyor.`]), h: r.h, k: 's' }; }
    }
    if (k.rol === 'deli') return sec([() => ({ m: 'Ben dün gece kurtlarla horon teptim, size ne!' }), () => ({ m: 'Vampir görmek isteyen bana baksın, hah hah!' }), () => ({ m: `${A(b)} bana bakıp duruyor. O vampirse ben de padişahım.`, h: b, k: 's', z: 1 }), () => ({ m: 'Sürün beni, sürün. Ormanda baykuşlar bekliyor.' })])();
    if (k.rol === 'kanli' && S.K[k.hs].sag && !S.kz.includes(n)) return { m: sec([`${A(k.hs)} dedim, başka bir şey demem. Köyün belası o.`, `Dedem de söylerdi, ${A(k.hs)} uğursuzdur. Gitsin.`, `Gece ${A(k.hs)} dışarıdaydı, bu gözler gördü.`]), h: k.hs, k: 's' };
    if (t === 'v' && S.tur > 1 && !S.yj && S.rl.includes('jandarma') && !Object.values(S.ri).includes('jandarma') && !S.ri[n] && rnd() < .16) { const H = sagL(S).filter(m => m !== n && taraf(S.K[m]) !== 'v' && !S.K[m].mh), h = sec(H); S.yj = 1; return { m: `Ben Jandarmayım. Gece aradım, ${A(h)} şüpheli çıktı.`, h, k: 's', rol: 'jandarma' }; }
    const p = P[b], id = S.id.filter(q => q.h === b && q.k === 's' && !q.z && q.n !== n && !q.r).pop(), og = S.og.filter(o => o.t === 'k' && o.su.includes(b)).pop();
    if (p > 2 && id && !S.K[id.n].sag) return { m: sec([`Rahmetli ${A(id.n)} boşuna yazmadı. ${A(b)} gitmeli.`, `Vasiyeti okudunuz. ${A(b)} için söylenecek söz kalmadı.`]), h: b, k: 's', z: 1 }; if (p > 1.4 && id) return { m: sec([`${A(id.n)} doğru söylüyor. Benim de gözüm ${A(b)} üstünde.`, `${A(b)}, sana soruldu, niye susuyorsun?`, `Ben ${A(id.n)} ne diyorsa ona inanırım. ${A(b)} gitsin.`]), h: b, k: 's', z: 1 }; if (p > .7 && og && rnd() < .7) return { m: `Masumu sürerken en önde ${A(b)} vardı, unutmadım.`, h: b, k: 's', z: 1 };
    if (p > .3) return { m: sec([`Bence ${A(b)}. Gözünü kaçırıyor.`, `${A(b)} bu sabah pek sessiz.`, `${A(b)}, gece ışığın neden yanıyordu?`, `İçime doğuyor, ${A(b)} bir şey saklıyor.`, `${A(b)} gece köpekler havlarken neredeydi?`]), h: b, k: 's', z: 1 };
    return { m: sec(['Gece köpekler susmadı, uyuyamadım.', 'Kimseye iftira atmam, ama gözüm açık.', 'Kapımı sürgüledim, duamı ettim, sabahı buldum.', 'Bilen konuşsun, köy elden gidiyor.', 'Bu çınarın altında yalan söyleyen çarpılır.', 'Ben bir şey görmedim. Gören varsa söylesin.']) };
  }
  // Suçlanan ya da soru sorulan bilgisayarın cevabı
  function cevap(S, n, kim, soru) {
    const k = S.K[n], t = taraf(k), K = kim >= 0 ? ad(S, kim) : ''; if (k.rol === 'deli') return { m: sec([`Bildin ${K}! Ya da bilemedin. Sür de gör.`, 'Vampirim desem inanır mısınız? Demem ki!']) }; const r = t === 'k' ? k.rol : yalanRol(S, n), sak = ['jandarma', 'sifaci', 'muhtar'].includes(r) && t === 'k';
    if (S.ri[n]) return { m: sec([`Söyledim ya, ${rolAd[S.ri[n]]}. Bir daha sorma.`, `${K}, lafımın arkasındayım.`]) }; if (sak && soru && rnd() < .75) return { m: sec(['Kim olduğumu söylersem gece beni bulurlar. Ama köyden yanayım.', 'Önemli biriyim, üstüme gelmeyin. Gerisini siz anlayın.']) }; if (r === 'muhtar') return { m: 'Köye yıllarımı verdim, vampir olacak adam mıyım?' };
    if (soru) return { m: sec([`${rolAd[r]}. Saklayacak bir şeyim yok.`, `Bana mı dedin ${K}? Ben ${rolAd[r]}.`, `Sordun söyleyeyim, ${rolAd[r]}. Ya sen kimsin?`]), rol: r };
    return { m: sec([`${rolAd[r]}. Saklayacak bir şeyim yok.`, `Bana mı dedin ${K}? Ben ${rolAd[r]}.`, `İftira bu. Ben ${rolAd[r]}, gece evimdeydim.`]), rol: r };
  }
  function savun(S, n) { const k = S.K[n], t = taraf(k), [b] = enSup(S, n); if (k.rol === 'deli') return { m: sec(['Sonunda! Ormana giderim, baykuşlara selam söylerim.', 'Evet benim! Yok yok değilim. Neyse, sürün gitsin.']) }; const r = t === 'k' ? k.rol : yalanRol(S, n), H = (S.hb[n] || []).filter(h => h.v && S.K[h.v.h] && S.K[h.v.h].sag && h.v.k === 's').pop(), B = r === 'muhtar' ? 'Muhtarım' : rolAd[r]; if (t === 'k' && H) return { m: `Ben ${B}! Beni sürerseniz ${ad(S, H.v.h)} rahat eder, asıl o şüpheli.`, rol: r, h: H.v.h, k: 's' }; return { m: sec([`Ben ${B}. Yanlış kişiyi yargılıyorsunuz, günahımı alırsınız.`, `Yemin ederim ${B}. ${b !== null ? `Asıl ${ad(S, b)} düşünsün.` : ''}`, `Vampir olsam burada durur muyum? Ben ${B}.`]), rol: r }; }
  // Vampir eşe, mahzene ve ruhlara yazılanlar
  const gizli = (S, n, o) => { const k = S.K[n], [b, P] = enSup(S, n); if (o === 'v') { const s = S.sec[n]; return Number.isInteger(s) && s >= 0 && S.tur > 1 ? sec([`Ben ${ad(S, s)} dedim, sen ne dersin?`, `${ad(S, s)} bu gece iyi olur.`]) : sec(['Gündüz birbirimize bakmayalım, anlarlar.', 'Bu gece sessiz olalım.']); } if (o === 'z') return S.zn === n ? sec([`Ağam etme, ben ${rolAd[taraf(k) === 'k' ? k.rol : k.rol === 'deli' ? 'koylu' : yalanRol(S, n)]}. Bırak beni.`, `Yanlış kişiyi kapattın ağam. Ben ${rolAd[taraf(k) === 'k' ? k.rol : yalanRol(S, n)]}.`]) : sec(['Söyle bakalım, kimsin sen? Gece ne yaparsın?', 'Burada yalan sökmez. Kimden yanasın?']); return b !== null && P[b] > .3 ? sec([`Buradan her şey görünüyor. ${ad(S, b)}, ona dikkat edin.`, `Benim aklım ${ad(S, b)} üstünde kaldı.`]) : 'Burası soğuk. Bir şey göremedim.'; };

  /* ---------- oy ---------- */
  // Köyde gün geçtikçe sabır azalır, kimse ölmese de birinden şüphelenilir
  const esik = S => (S.tur === 1 ? 1.5 : 1.15) - Math.min(3, Math.max(0, S.tur - 2) * .12 + Math.max(0, (S.sz || 0) - 1) * .5);
  function oy(S, n, son) {
    const k = S.K[n], P = puan(S, n), A = Object.keys(P).map(Number), V = {}; for (const m in S.oy) if (+m !== n) V[S.oy[m]] = (V[S.oy[m]] || 0) + 1;
    if (k.rol === 'kanli' && !S.kz.includes(n) && S.K[k.hs].sag) return k.hs; if (k.rol === 'deli') return sec(A);
    if (son) { const T = Object.keys(V).map(Number).filter(h => h !== n), t = enb(T, h => V[h] + (h < 0 ? .1 : P[h] * .25)); if (t === null) return -1; if (t < 0) return P[S.oy[n]] > 4 ? S.oy[n] : -1; return P[t] > -.6 || rnd() < .3 ? t : S.oy[n] === undefined ? -1 : S.oy[n]; }
    const h = enb(A, x => P[x] + (V[x] || 0) * .3); return h !== null && P[h] + (V[h] || 0) * .3 >= esik(S) ? h : -1;
  }
  function karar(S, n) { const k = S.K[n], P = puan(S, n), s = S.san; if (taraf(k) === 'v' && taraf(S.K[s]) === 'v') return rnd() < .3 ? 's' : 'z'; if (k.rol === 'kanli' && k.hs === s) return 's'; if (k.rol === 'deli') return rnd() < .5 ? 's' : 'z'; if (taraf(k) === 'v') return P[s] > -1.5 || rnd() < .5 ? 's' : 'z'; return P[s] >= Math.min(.9, esik(S)) ? 's' : 'z'; }
  const kapat = (S, n) => { const P = puan(S, n), h = enb(Object.keys(P).map(Number).filter(x => x !== S.zs), x => P[x] + rnd()); return h !== null && P[h] > .2 ? h : -1; };

  /* ---------- insanların yazdığını anlama ---------- */
  function adlar(S) { const L = []; S.K.forEach((k, n) => { const w = tr(k.ad).split(/\s+/).filter(x => x), a = [tr(k.ad)].concat(w.length > 1 ? w.filter(x => !UNVAN.includes(x)) : []); a.filter(x => x.length > 1).forEach(x => L.push([x, n])); }); return L.filter(([x, n]) => !L.some(([y, m]) => y === x && m !== n)).sort((a, b) => b[0].length - a[0].length); }
  function bul(L, c) { const B = []; let s = ` ${c} `; L.forEach(([a, n]) => { const r = new RegExp(`(^|[^a-zçğıöşüâîû])${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(['’][a-zçğıöşü]+|(?:y?[ıiuüae]|n[ıiuü]n|d[ae]n?|t[ae]n?|l[ae]r?|[ıiuü]n)?)(?=[^a-zçğıöşüâîû]|$)`, 'g'); if (r.test(s)) { if (!B.includes(n)) B.push(n); s = s.replace(r, '$1 '); } }); return [B, s]; }
  const ROLK = { muhtar: 'muhtar', sifaci: 'şifacı', bekci: 'bekçi', jandarma: 'jandarma', aga: 'ağa', avci: 'avcı', falci: 'falcı', koylu: 'köylü' };
  function oku(S, n, m) {
    const L = adlar(S), R = { id: [], rol: null, soru: [], and: [] }; let once = []; for (const c of tr(m).match(/[^.!?;,\n]+[.!?;,\n]?/g) || []) {
      const [N, s] = bul(L, c), soru = /\?|(^|\s)m[ıiuü](s[ıiuü]n)?(\s|$|\?)|neredeydin|kimsin|nesin|ne yaptın/.test(c), H = (N.length ? N : /(^|\s)sen(in)?(\s|$)|s[ıiuü]n(\s|$|[.!?])/.test(c) ? once : []).filter(h => h !== n); if (N.length) once = N; N.forEach(h => { if (h !== n && !R.and.includes(h)) R.and.push(h); });
      if (soru) { H.forEach(h => { if (!R.soru.includes(h)) R.soru.push(h); }); continue; } const dg = /değil/.test(s);
      if (!H.length) for (const r in ROLK) if (new RegExp(`${ROLK[r]}(y[ıiuü]m|m)(?![a-zçğıöşü])`).test(s) || new RegExp(`(^|\\s)ben (bir )?${ROLK[r]}(?![a-zçğıöşü])`).test(s)) { if (!dg) R.rol = r; }
      if (/suçsuz|temiz|masum|kefil|güven|bizden|iyi biri/.test(s)) H.forEach(h => R.id.push({ h, k: dg || /güvenm|güvenilm/.test(s) ? 's' : 't' })); else if (/şüphe|vampir|katil|yalan|suçlu|hain|sürelim|sürün|sürülsün|gitsin|gitmeli|gidecek|kan izi|kurt adam|oyum|gördüm|o yaptı/.test(s)) H.forEach(h => R.id.push({ h, k: dg ? 't' : 's' }));
    } return R;
  }
  g.KOY_ZEKA = { ADLAR, puan, geceSec, vasiyet, soz, cevap, savun, gizli, oy, karar, kapat, oku, rnd, kar, sec, rolAd };
})(globalThis);
