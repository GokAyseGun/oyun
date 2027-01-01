// Kendi kendine oynayarak öğrenme (TD). Değer: hamlesini yeni yapan oyuncunun gözünden [kazanma, mars yapma, mars olma]
require('../motor.js');const T=TAVLA,fs=require('fs');const G=196,H=+process.argv[2]||48,tohum=+process.argv[3]||1,DK=+process.argv[4]||40,cik=process.argv[5];
const r6=()=>1+Math.floor(Math.random()*6);const W=new Float64Array((G+1)*H),V=new Float64Array((H+1)*3);for(let i=0;i<W.length;i++)W[i]=(Math.random()-.5)*.2;for(let i=0;i<V.length;i++)V[i]=(Math.random()-.5)*.2;
const ix=new Int32Array(70),vx=new Float64Array(70);let nx=0;
function gir(P,k){nx=0;for(let s=0;s<2;s++){const a=P[s?1-k:k],o=s*98;for(let i=1;i<25;i++){const c=a[i];if(!c)continue;const b=o+(i-1)*4;ix[nx]=b+(c===1?0:1);vx[nx++]=1;if(c>=3){ix[nx]=b+2;vx[nx++]=1;}if(c>3){ix[nx]=b+3;vx[nx++]=(c-3)/2;}}if(a[25]){ix[nx]=o+96;vx[nx++]=a[25]/2;}if(a[0]){ix[nx]=o+97;vx[nx++]=a[0]/15;}}}
const h=new Float64Array(H),y=new Float64Array(3);
function ileri(P,k){gir(P,k);for(let j=0;j<H;j++)h[j]=W[G*H+j];for(let n=0;n<nx;n++){const b=ix[n]*H,v=vx[n];for(let j=0;j<H;j++)h[j]+=W[b+j]*v;}for(let j=0;j<H;j++)h[j]=1/(1+Math.exp(-h[j]));for(let o=0;o<3;o++){let t=V[H*3+o];for(let j=0;j<H;j++)t+=h[j]*V[j*3+o];y[o]=1/(1+Math.exp(-t));}}
const deger=()=>2*y[0]-1+y[1]-y[2];
function ogren(P,k,h0,h1,h2,lr){ileri(P,k);const d=[h0-y[0],h1-y[1],h2-y[2]];const e=new Float64Array(H);for(let j=0;j<H;j++){let t=0;for(let o=0;o<3;o++)t+=d[o]*V[j*3+o];e[j]=t*h[j]*(1-h[j])*lr;}for(let o=0;o<3;o++){for(let j=0;j<H;j++)V[j*3+o]+=lr*d[o]*h[j];V[H*3+o]+=lr*d[o];}for(let n=0;n<nx;n++){const b=ix[n]*H,v=vx[n];for(let j=0;j<H;j++)W[b+j]+=e[j]*v;}for(let j=0;j<H;j++)W[G*H+j]+=e[j];}
function sec(P,k,z,vk){const L=T.hepsi(P,k,z,vk);let en=null,ed=-9;for(const x of L){if(T.bitti(x.P,k))return x.P;ileri(x.P,k);const d=deger();if(d>ed){ed=d;en=x.P;}}return en;}
// Basit sezgisel rakip: karşılaştırma için
function basit(P,k,z,vk){const L=T.hepsi(P,k,z,vk);let en=null,ed=-1e9;for(const x of L){const a=x.P[k],b=x.P[1-k];let d=b[25]*12-T.sayi(a)*.25+a[0]*3;for(let i=1;i<25;i++){if(a[i]===1)d-=2+(25-i)*.18;if(a[i]>1)d+=i<8&&i>3?2.6:1;if(a[i]>4)d-=.6*(a[i]-4);}d-=a[25]*8;if(d>ed){ed=d;en=x.P;}}return en;}
function yaris(n){let p=0,w=0;for(let o=0;o<n;o++){let P=T.kur(),k=o%2;for(;;){const z=[r6(),r6()],Q=(k===0?sec:basit)(P,k,z,true);if(Q)P=Q;if(T.bitti(P,k)){const m=T.mars(P,k)?2:1;p+=k===0?m:-m;if(k===0)w++;break;}k=1-k;}}return [(w/n).toFixed(3),(p/n).toFixed(3)];}
const t0=Date.now();let o=0,son=t0;while(Date.now()-t0<DK*60000){const ilr=(Date.now()-t0)/(DK*60000),lr=ilr<.25?.1:ilr<.55?.05:ilr<.8?.02:.006;let P=T.kur(),k=o%2,E=null;const vk=o%4>0;
 for(let s=0;s<600;s++){const z=[r6(),r6()],Q=sec(P,k,z,vk)||T.kop(P);if(T.bitti(Q,k)){const m=T.mars(Q,k)?1:0;if(E)ogren(E,1-k,0,0,m,lr);/* kazanan */break;}ileri(Q,k);if(E){const a=y[0],b=y[1],c=y[2];ogren(E,1-k,1-a,c,b,lr);}E=Q;P=Q;k=1-k;}
 o++;if(Date.now()-son>120000){son=Date.now();console.log(((son-t0)/60000).toFixed(0)+' dk',o,'oyun, sezgisele karşı',...yaris(400));}}
console.log('bitti',o,...yaris(2000));fs.writeFileSync(cik,JSON.stringify({H,W:[...W],V:[...V]}));
