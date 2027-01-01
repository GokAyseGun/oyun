# Tavla tahtasının üstten dokusu: ceviz zemin, akçaağaç ve gül ağacı üçgenler, sedef kakma. python3 doku.py  ->  ../tahta-sol.webp
import numpy as np, sys
from PIL import Image
from scipy.ndimage import zoom, gaussian_filter
rng = np.random.default_rng(7)
XG, ZG, H, BAR, FS = 7.05, 6.85, 5.70, .5, .55          # yarı en, yarı boy, alanın yarı derinliği, yarı orta çıta, yan çerçeve
S = int(sys.argv[1]) if len(sys.argv) > 1 else 3200; HN = int(S * ZG / XG); px = 2 * XG / S
x = (np.arange(S) + .5) * px - XG; z = (np.arange(HN) + .5) * px - ZG; X, Z = np.meshgrid(x.astype(np.float32), z.astype(np.float32))
def gur(nx, nz, s=0):  # yumuşak rastgele yüzey
    a = np.random.default_rng(100 + s).random((nz + 3, nx + 3)).astype(np.float32); return zoom(a, ((HN + 8) / (nz + 3) * 1.02, (S + 8) / (nx + 3) * 1.02), order=3)[:HN, :S]
def damar(yon, s, sik=1.):  # ağaç damarı: yön boyunca uzun, enine ince
    f = lambda a, b, k: gur(a, b, k) if yon == 'z' else gur(b, a, k)
    U = X if yon == 'z' else Z; egri = f(4, 2, s) * 1.5 + f(9, 3, s + 1) * .5; halka = .5 + .5 * np.sin((U * 1.9 * sik + egri * 5.) * 6.283 * .55)
    ince = f(int(520 * sik), 9, s + 2); orta = f(int(150 * sik), 5, s + 3); goz = np.clip(f(int(700 * sik), 40, s + 4) - .72, 0, 1) * 3.4
    return np.clip(.45 * halka + .30 * orta + .25 * ince, 0, 1), goz
renk = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
def agac(a, b, yon, s, sik=1., g=.35):
    d, go = damar(yon, s, sik); d = d[..., None]; return (renk(a) * (1 - d) + renk(b) * d) * (1 - g * go[..., None])
aa = lambda d: np.clip(.5 - d / px, 0, 1)                # mesafe -> maske
C = agac('#6E3D1F', '#935A30', 'z', 1)                     # alan: ceviz
def koy(C, m, K): return C * (1 - m[..., None]) + K * m[..., None]
AK, GUL, CER, CERX = agac('#D2A868', '#E6C48A', 'z', 11, 1.3, .2), agac('#4A1A14', '#6E2A1E', 'z', 21, 1.2, .3), agac('#3F2012', '#5E3319', 'z', 31), agac('#3F2012', '#5E3319', 'x', 41)
# sedef: küçük parçalar, her parça başka tona kayar
hx, hz = np.floor(X / .11 + 40), np.floor(Z / .11 + 90); ton = np.sin(hx * 12.9 + hz * 78.2) * 43758.5; ton = (ton - np.floor(ton)).astype(np.float32); dal = gur(60, 60, 51)
t = (ton * .6 + dal * .7)[..., None] * 6.283; SED = np.clip(np.array([.90, .89, .86], np.float32) + .07 * np.concatenate([np.cos(t), np.cos(t + 2.1), np.cos(t + 4.2)], -1) + (dal[..., None] - .5) * .16, 0, 1)
KOY = renk('#24110A') * np.ones_like(C); PIR = renk('#C99A4A') * np.ones_like(C)
def kakma(C, d, K, cizgi=.022): return koy(koy(C, aa(d - cizgi), KOY), aa(d), K)
UC, BOY = .455, 4.72
for i in range(24):
    sag = i % 12 >= 6; k = i % 6; cx = (BAR + k + .5) if sag else -(BAR + k + .5); alt = i < 12; zz = (H - Z) if alt else (H + Z); xx = np.abs(X - cx)
    n = np.hypot(BOY, UC); d = np.maximum((xx * BOY + zz * UC - BOY * UC) / n, -zz); acik = (k + (1 if sag else 0) + (1 if alt else 0)) % 2 == 0
    C = kakma(C, d, AK if acik else GUL); e = np.abs(d + .085) - .013; C = koy(C, aa(np.maximum(e, d)) * .8, GUL if acik else AK)
    # ucunda sedef damla
    uc = np.hypot(X - cx, (zz - BOY - .17)) ; kare = (np.abs(X - cx) + np.abs(zz - BOY - .20)) * .7071 - .085; C = kakma(C, kare, SED, .018)
# orta şeritte iki sekiz köşeli yıldız ve ince çifte çizgi
for s in (1, -1):
    cx = s * 3.5; a, b = X - cx, Z; r = np.hypot(a, b); kare = lambda q, w, y: np.maximum(np.abs(q), np.abs(w)) - y; c45 = .70711; u, v = (a + b) * c45, (a - b) * c45
    yil = np.minimum(kare(a, b, .46), kare(u, v, .46)); C = kakma(C, np.abs(r - .76) - .022, SED, .014); C = kakma(C, yil, AK); ic = np.minimum(kare(a, b, .34), kare(u, v, .34)); C = kakma(C, ic, GUL, .014); C = kakma(C, np.minimum(kare(a, b, .20), kare(u, v, .20)), SED, .016); C = kakma(C, r - .075, GUL, .01)
    for q in range(8): an = q * np.pi / 4 + np.pi / 8; e = (np.abs(a - .60 * np.cos(an)) + np.abs(b - .60 * np.sin(an))) * c45 - .045; C = kakma(C, e, SED, .012)
    for yn in (-1, 1): C = koy(C, aa(np.maximum(np.abs(Z - 0) - .016, np.abs(X - cx - yn * 1.72) - .82)), SED)
    for yn in (-1, 1): e = (np.abs(X - cx - yn * 2.66) + np.abs(Z)) * c45 - .075; C = kakma(C, e, SED, .014)
# çerçevenin alana düşen gölgesi ve köşe karanlığı (ışık sol önden)
ax = np.abs(X); alanI = (ax > BAR) & (ax < XG - FS) & (np.abs(Z) < H); sol = np.where(X > 0, X - BAR, X + XG - FS); sag = np.where(X > 0, XG - FS - X, -BAR - X); ust = Z + H; altt = H - Z
ao = sum(w * np.exp(-np.clip(d, 0, 9) / l) for d, w, l in ((sol, .30, .20), (sag, .22, .16), (ust, .22, .16), (altt, .30, .20))); dus = 1 / (1 + np.exp((sol - .27) / .035)) * .30 + 1 / (1 + np.exp((altt - .33) / .035)) * .30
C = np.where(alanI[..., None], C * np.clip(1 - ao - dus, .2, 1)[..., None], C)
# çerçeve
cer = ~alanI; yatay = np.abs(Z) > H; C = np.where(cer[..., None], np.where((yatay)[..., None], CERX, CER), C)
def bant(C, m, a, b, adim, yar):  # boyuna sedef baklava dizisi; a: dizi boyunca, b: enine
    q = (a / adim - np.floor(a / adim) - .5) * adim; d = (np.abs(q) * .62 + np.abs(b)) * .85 - yar; d2 = (np.abs((a / adim + .5) - np.floor(a / adim + .5) - .5) * adim + np.abs(b)) * .7071 - yar * .36; return koy(koy(koy(C, aa(d - .014) * m, KOY), aa(d) * m, SED), aa(d2) * m, AK)
cz = lambda C, m, d, g=.014: koy(C, aa(np.abs(d) - g) * m, PIR)
for s in (1, -1):
    m = (X * s > XG - FS).astype(np.float32); b = X * s - (XG - FS / 2); C = bant(C, m * (np.abs(Z) < H + .1), Z, b, .38, .085); C = cz(C, m * (np.abs(Z) < H + .1), np.abs(b) - .165, .011)
    y = (Z * s > H).astype(np.float32); b = Z * s - (H + (ZG - H) / 2); ms = y * (X > .62) * (X < XG - .32); C = bant(C, ms, X, b, .52, .145); C = cz(C, ms, np.abs(b) - .27, .013); C = cz(C, ms, np.abs(b) - .35, .010)
    # taş yuvası: toplananlar buraya dizilir
    d = np.maximum(np.abs(X + 3.55) - 2.85, np.abs(b) - .47); C = koy(C, aa(d) * y, C * .55); C = cz(C, y * (X < -.3), d - .035, .012)
m = (ax < BAR).astype(np.float32) * (np.abs(Z) < H + .01); C = koy(C, aa(ax - .018) * m, KOY); C = bant(C, m, Z, ax - .27, .38, .06); C = cz(C, m, ax - .40, .010); C = cz(C, m, ax - .13, .010)
for zc in (-3.3, 3.3):  # pirinç menteşe
    d = np.maximum(np.abs(X) - .21, np.abs(Z - zc) - .42) ; C = koy(C, aa(d - .02), KOY); C = koy(C, aa(d), PIR * (.82 + .3 * np.exp(-((X + .06) / .07) ** 2))[..., None]); 
    for q in (-.28, 0, .28):
        for w in (-.13, .13): C = koy(C, aa(np.hypot(X - w, Z - zc - q) - .035), renk('#6E4A18') * np.ones_like(C))
# çerçevenin dış ve iç kenarında aşınmış parlak hat
C = np.clip(C, 0, 1); I = Image.fromarray((C * 255).astype(np.uint8)).resize((S // 2, HN // 2), Image.LANCZOS); I.save('../tahta-sol.webp', quality=86, method=6); print(I.size)
I.resize((900, int(900 * HN / S))).save('/tmp/doku.png')
