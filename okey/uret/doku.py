# Okeyin dokuları: meşe ıstaka, çuha ve televizyondaki masa. python3 doku.py  ->  ../istaka.webp, ../cuha.webp, ../masa.webp
import numpy as np
from PIL import Image
from scipy.ndimage import zoom, gaussian_filter
renk = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
kaydet = lambda C, ad, q: Image.fromarray((np.clip(C, 0, 1) * 255).astype(np.uint8)).save('../' + ad, quality=q, method=6)
def gur(h, w, nz, nx, s, sar=0):
    a = np.random.default_rng(s).random((nz, nx)).astype(np.float32)
    if sar: a = np.pad(a, 4, mode='wrap'); k = (h / nz, w / nx); return zoom(a, k, order=3)[int(4 * k[0]):int(4 * k[0]) + h, int(4 * k[1]):int(4 * k[1]) + w]
    return zoom(a, ((h + 8) / nz * 1.06, (w + 8) / nx * 1.06), order=3)[:h, :w]
def mese(h, w, s, px=1.):  # damar x boyunca uzanır
    y = np.arange(h)[:, None] / h * px; egri = gur(h, w, 4, 5, s) * .55 + gur(h, w, 7, 9, s + 1) * .16
    halka = .5 + .5 * np.sin((y * 2.6 + egri) * 6.283 * 2.1); ince = gur(h, w, max(8, h // 2), max(6, w // 70), s + 2); orta = gur(h, w, max(8, h // 7), max(5, w // 160), s + 3); goz = np.clip(gur(h, w, max(8, int(h / 1.6)), max(8, w // 26), s + 4) - .74, 0, 1) * 3.2
    d = np.clip(.40 * halka ** 1.5 + .30 * orta + .30 * ince, 0, 1)[..., None]; C = renk('#E0AA58') * (1 - d) + renk('#AE7030') * d; return C * (1 - .42 * goz[..., None])
# ıstaka
I = mese(256, 1024, 11, .9); kaydet(I, 'istaka.webp', 82)
# çuha: her yönde yinelenir
def cuha(n, s):
    r = np.random.default_rng(s).random((n, n)).astype(np.float32); f = gaussian_filter(r, .7, mode='wrap'); f = (f - f.mean()) / f.std(); l = sum(gaussian_filter(np.random.default_rng(s + 1 + k).random((n, n)).astype(np.float32), sg, mode='wrap') for k, sg in enumerate([(4, .6), (.6, 4)])); l = (l - l.mean()) / l.std(); g = gaussian_filter(np.random.default_rng(s + 5).random((n, n)).astype(np.float32), 14, mode='wrap'); g = (g - g.mean()) / g.std(); return f * .5 + l * .6 + g * .35
n = cuha(256, 3); K = np.zeros((256, 256, 4), np.float32); K[..., :3] = (n > 0)[..., None] * 1.; K[..., 3] = np.clip(np.abs(n) * .055, 0, .16); Image.fromarray((K * 255).astype(np.uint8)).save('../cuha.webp', quality=70, method=6, alpha_quality=60)
# masa: meşe çerçeve, çuha, buz mavisi ince şerit
XM, ZM, C0 = 9.3, 8.1, .62; W = 1536; H = int(W * ZM / XM); px = 2 * XM / W; x = (np.arange(W) + .5) * px - XM; z = (np.arange(H) + .5) * px - ZM; X, Z = np.meshgrid(x, z)
aa = lambda d: np.clip(.5 - d / px, 0, 1)[..., None]; kut = lambda a, b, r: np.hypot(np.maximum(np.abs(X) - a + r, 0), np.maximum(np.abs(Z) - b + r, 0)) + np.minimum(np.maximum(np.abs(X) - a + r, np.abs(Z) - b + r), 0) - r
t = np.tile(cuha(512, 21), (H // 512 + 1, W // 512 + 1))[:H, :W]; r = np.clip(np.hypot(X / 9.6, (Z + .6) / 8.6), 0, 1)[..., None]; F = renk('#2F8AA3') * (1 - r ** 1.5) + renk('#0F4557') * r ** 1.5; F = F * (1 + .05 * t[..., None])
ic = kut(XM - C0, ZM - C0, .9); F = F * (1 - .45 * np.exp(-np.clip(-ic, 0, 9) / .22))[..., None]; ser = np.abs(kut(XM - C0 - .34, ZM - C0 - .34, .62)) - .028; F = F * (1 - aa(ser) * .55) + renk('#BFE2F0') * aa(ser) * .55
yat = mese(H, W, 31, 6.); dik = np.transpose(mese(W, H, 41, 6.), (1, 0, 2)); kos = (np.abs(X) - (XM - ZM)) > np.abs(Z); CE = np.where(kos[..., None], dik, yat) * .80; bir = np.abs((np.abs(X) - (XM - ZM)) - np.abs(Z)); CE = CE * (1 - .5 * np.exp(-(bir / .025) ** 2))[..., None]
dis = kut(XM, ZM, .9); b = (-dis) / C0; CE = CE * (.72 + .5 * np.maximum(np.sin(np.clip(b, 0, 1) * 3.1416), 0) ** .7)[..., None]; C = F * aa(ic) + CE * (1 - aa(ic)); kaydet(C, 'masa.webp', 84)
