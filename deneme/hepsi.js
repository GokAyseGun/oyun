// Sunucu kurallarının bütün benzetimleri: node deneme/hepsi.js
const { spawnSync } = require('child_process'); let kotu = 0;
for (const f of ['on_kop', 'on_sim', 'on_yavas', 'on_suresiz', 'on_geri', 'on_inc', 'tb_sim', 'tv_sim', 'ok_sim', 'yb_sim', 'yb_hepsi', 'tabu_sim', 'bil_sim', 'scr_sim', 'ada_sim', 'koy_sim', 'koy_bot_sim', 'koy_goc', 'gecis_sim', 'acik_sim']) { const t = Date.now(), r = spawnSync(process.execPath, [__dirname + '/' + f + '.js'], { encoding: 'utf8' }), iyi = r.status === 0; if (!iyi) kotu++; console.log((iyi ? 'tamam ' : 'HATA  ') + f + ' ' + Math.round((Date.now() - t) / 1000) + ' sn'); if (!iyi) console.log((r.stdout + r.stderr).slice(-1500)); }
process.exit(kotu ? 1 : 0);
