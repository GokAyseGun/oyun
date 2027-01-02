// TV dosyalarını üretir: node tv/yap.js  (typescript gerekir). Eski TV tarayıcıları için hepsi ES5'e çevrilir.
// Çatı her zaman yüklenir; oyunların dosyası ancak masada o oyun varsa iner. Yeni oyun için buraya bir satır eklenir.
const fs = require('fs'), path = require('path'), ts = require(process.env.TSYOL || 'typescript'), k = path.join(__dirname, '..');
const ek = `(function(g){if(!g.globalThis)g.globalThis=g;function t(o,a,f){if(!o[a])Object.defineProperty(o,a,{value:f,writable:true,configurable:true});}
t(Object,'values',function(o){return Object.keys(o).map(function(k){return o[k];});});t(Object,'entries',function(o){return Object.keys(o).map(function(k){return [k,o[k]];});});t(Object,'fromEntries',function(L){var o={};L.forEach(function(x){o[x[0]]=x[1];});return o;});t(Object,'hasOwn',function(o,k){return Object.prototype.hasOwnProperty.call(o,k);});
t(Array.prototype,'includes',function(x){return this.indexOf(x)>=0;});t(String.prototype,'includes',function(x){return this.indexOf(x)>=0;});t(Array.prototype,'flat',function(){return [].concat.apply([],this);});t(Array.prototype,'flatMap',function(f,x){return [].concat.apply([],this.map(f,x));});t(Array.prototype,'at',function(i){return this[i<0?this.length+i:i];});t(Array.prototype,'findLast',function(f){for(var i=this.length-1;i>=0;i--)if(f(this[i],i,this))return this[i];});t(Array.prototype,'fill',function(v){for(var i=0;i<this.length;i++)this[i]=v;return this;});
t(String.prototype,'padStart',function(n,c){var s=String(this);while(s.length<n)s=(c||' ')+s;return s;});t(String.prototype,'padEnd',function(n,c){var s=String(this);while(s.length<n)s+=c||' ';return s;});t(String.prototype,'replaceAll',function(a,b){return this.split(a).join(b);});t(String.prototype,'startsWith',function(a){return this.indexOf(a)===0;});t(Math,'hypot',function(){var t=0,i;for(i=0;i<arguments.length;i++)t+=arguments[i]*arguments[i];return Math.sqrt(t);});t(Math,'trunc',function(x){return x<0?Math.ceil(x):Math.floor(x);});t(Math,'sign',function(x){return x>0?1:x<0?-1:0;});})(window);\n`;
const D = {
  cati: ['ortak/oyunlar.js', 'ortak/baglanti.js', 'ortak/piyon.js', 'ortak/logo3b.js', 'tv/kaynak/tvcati.js'],
  monopoly: ['monopoly/veri.js', 'monopoly/mugla.js', 'monopoly/motor.js', 'monopoly/haber.js', 'monopoly/cark3b.js', 'monopoly/model3b.js', 'monopoly/onay.js', 'tv/kaynak/sahne.js', 'tv/kaynak/yonetmen.js', 'tv/kaynak/tvmonopoly.js'],
  tombala: ['tombala/torba3b.js', 'tv/kaynak/tvtombala.js'],
  tavla: ['tavla/motor.js', 'tavla/zaryol.js', 'tavla/tahta3b.js', 'tv/kaynak/tvtavla.js'],
  okey: ['okey/motor.js', 'okey/tas.js', 'okey/masa3b.js', 'tv/kaynak/tvokey.js'],
  yuzbir: ['okey/motor.js', 'okey/tas.js', 'okey/masa3b.js', 'yuzbir/motor.js', 'tv/kaynak/tvyuzbir.js'],
  tabu: ['tabu/kum.js', 'tv/kaynak/tvtabu.js'],
  bil: ['bil/kisiler.js', 'tv/kaynak/tvbil.js'],
  scrabble: ['scrabble/motor.js', 'tv/kaynak/tvscrabble.js'],
  ada: ['ada/motor.js', 'ada/tahta.js', 'tv/kaynak/tvada.js'],
  koy: ['koy/soz.js', 'koy/roller.js', 'koy/yer.js', 'koy/sahne.js', 'koy/sesler.js', 'tv/kaynak/tvkoy.js']
};
for (const ad in D) {
  const s = D[ad].map(f => { const x = fs.readFileSync(path.join(k, f), 'utf8'); if (f.endsWith('model3b.js')) return x; return ts.transpileModule(x, { compilerOptions: { target: ts.ScriptTarget.ES5, downlevelIteration: true, module: ts.ModuleKind.None, removeComments: true, ignoreDeprecations: '5.0' } }).outputText; });
  const f = path.join(__dirname, ad + '.js'); fs.writeFileSync(f, '// Üretilen dosya, kaynakları tv/yap.js içinde. Elle değiştirme: node tv/yap.js\n' + (ad === 'cati' ? ek : '') + s.join('\n;\n')); console.log(ad, fs.statSync(f).size);
}
