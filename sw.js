// GG Oyun: internet yokken de açılsın. Sayfalar önce ağdan gelir; sürüm numaralı dosyalar değişmediği için doğrudan önbellekten açılır.
// Yeni sürümde buradaki SURUM ve sayfalardaki ?v= birlikte artar.
const SURUM = 20, CACHE = 'gg-v' + SURUM, v = L => L.map(f => f + '?v=' + SURUM);
const DOSYA = ['./', 'monopoly/', 'monopoly/masa.html', 'tombala/', 'tavla/', 'okey/', 'yuzbir/', 'tabu/', 'bil/', 'scrabble/', 'ada/', 'koy/', 'manifest.json', 'ikon-192.png', 'ortak/logo.webp', 'ortak/logo-acik.webp', 'monopoly/harita/kapak.webp', 'tombala/kapak.webp', 'tavla/kapak.webp', 'tavla/tahta-sol.webp', 'okey/kapak.webp', 'okey/cuha.webp', 'okey/istaka.webp', 'yuzbir/kapak.webp', 'tabu/kapak.webp', 'bil/kapak.webp', 'scrabble/kapak.webp', 'ada/kutu.webp', 'ada/parsomen.webp', 'ada/ahsap.webp', 'ada/font/new-rocker-latin-400-normal.woff2', 'ada/font/new-rocker-latin-ext-400-normal.woff2', 'ada/font/alegreya-sans-latin-500-normal.woff2', 'ada/font/alegreya-sans-latin-ext-500-normal.woff2', 'ada/font/alegreya-sans-latin-800-normal.woff2', 'ada/font/alegreya-sans-latin-ext-800-normal.woff2', 'ada/arazi.webp', 'ada/parca.webp', 'ada/kart.webp', 'koy/kapak.webp', 'koy/rol.webp', 'koy/font/baslik.woff2', 'koy/font/baslik-ek.woff2', 'koy/font/yazi600.woff2', 'koy/font/yazi600-ek.woff2', 'koy/font/yazi800.woff2', 'koy/font/yazi800-ek.woff2', 'koy/doku/ahsap.webp', 'koy/doku/cerceve.webp', 'koy/doku/levha.webp', 'koy/doku/dg-sade.webp', 'koy/doku/dg-ana.webp', 'koy/doku/dg-kir.webp', 'koy/doku/dg-yes.webp', 'koy/doku/dg-acik.webp', 'koy/doku/kilim.webp', 'koy/doku/serit.webp', 'koy/doku/dantel.webp', 'koy/doku/kagit.webp', 'hundred/kutu.webp', 'portale/kapak.webp', 'scrabble/tahta.webp', 'scrabble/tas.webp', 'scrabble/istaka.webp', 'ortak/font/gabarito-latin.woff2', 'ortak/font/gabarito-latin-ext.woff2',
  ...v(['ortak/taban.css', 'ortak/cati.css', 'ortak/oyunlar.js', 'ortak/ortak.js', 'ortak/baglanti.js', 'ortak/piyon.js', 'ortak/logo3b.js', 'ortak/zar3b.js', 'ortak/elzar.js', 'ortak/cati.js']),
  ...v(['online.css', 'oyun.css', 'veri.js', 'kural.js', 'mugla.js', 'model3b.js', 'para3b.js', 'cark3b.js', 'tahta3b.js', 'sahne.js', 'motor.js', 'haber.js', 'onay.js', 'online.js', 'kayit.js', 'ekran.js'].map(f => 'monopoly/' + f)),
  ...v(['tombala.css', 'torba3b.js', 'tombala.js'].map(f => 'tombala/' + f)),
  ...v(['tavla.css', 'motor.js', 'zaryol.js', 'tahta3b.js', 'tavla.js'].map(f => 'tavla/' + f)),
  ...v(['okey.css', 'motor.js', 'tas.js', 'masa3b.js', 'okey.js'].map(f => 'okey/' + f)),
  ...v(['yuzbir.css', 'motor.js', 'yuzbir.js'].map(f => 'yuzbir/' + f)),
  ...v(['tabu.css', 'kum.js', 'tabu.js'].map(f => 'tabu/' + f)),
  ...v(['bil.css', 'kisiler.js', 'bil.js'].map(f => 'bil/' + f)),
  ...v(['scrabble.css', 'sozluk.js', 'motor.js', 'scrabble.js'].map(f => 'scrabble/' + f)),
  ...v(['tahta.css', 'ada.css', 'motor.js', 'tahta.js', 'ada.js'].map(f => 'ada/' + f)),
  ...v(['sahne.css', 'hikaye.css', 'koy.css', 'soz.js', 'roller.js', 'yer.js', 'sahne.js', 'sesler.js', 'hikaye.js', 'koy.js', 'gece.webp', 'sabah.webp', 'isik.webp', 'ay.webp', 'sis.webp', 'hayvan.webp', 'insan.webp', 'agac-gece.webp', 'agac-gunduz.webp'].map(f => 'koy/' + f))];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(DOSYA.map(d => new Request(d, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gg-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/tv')) return;
  const sakla = r => { if (r && r.status === 200) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; };
  if (u.search.startsWith('?v=') || /\.(woff2|png|webp)$/.test(u.pathname)) { e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(sakla))); return; }
  // Ağ yoksa sayfanın saklanan hali açılır; başka dosyanın yerine sayfa konmaz
  e.respondWith(fetch(e.request).then(sakla).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
