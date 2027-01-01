// 101: "Hepsini işle" seçimi. node deneme/yb_hepsi.js
require('./yukle');const A=require('assert'),Y=YUZBIR,T=(c,n,k=0)=>(c*13+n-1)*2+k,ok=OKEY.okeyi(T(3,4)),J=ok*2,P=(...L)=>({c:0,y:0,L}),h=(H,m,o)=>Y.hepsi(H,m,ok,o);
// zincir: 7, 8, 9 aynı sıraya gider; uymayan kalır
A.equal(h([T(0,9),T(0,7),T(0,8),T(1,1)],[P(T(0,4),T(0,5),T(0,6))]).length,3);
// mavi 7 hem gruba hem sıraya gider; sıraya giderse 8 de gider
A.deepEqual(h([T(2,7),T(2,8),T(1,1)],[P(T(0,7),T(1,7),T(3,7)),P(T(2,4),T(2,5),T(2,6))]).map(x=>x[1]),[1,1]);
// atmaya bir taş kalır, küçük olan
A.deepEqual(h([T(0,7),T(0,3)],[P(T(0,4),T(0,5),T(0,6))]).map(x=>x[0]),[T(0,7)]);
// eldeki pere dokunmaz; soldan alınan taş mutlaka gider
A.equal(h([T(0,7),T(1,7),T(2,7),T(1,1)],[P(T(0,4),T(0,5),T(0,6))],{koru:[T(0,7),T(1,7),T(2,7)]}).length,0);
A.deepEqual(h([T(0,3),T(0,7)],[P(T(0,4),T(0,5),T(0,6))],{sol:T(0,3)}).map(x=>x[0]),[T(0,3)]);
// okey elde kalır; el bitecekse ya da orta azaldıysa gider
A.equal(h([J,T(1,1),T(1,9)],[P(T(0,4),T(0,5),T(0,6))],{kal:12}).length,0);A.equal(h([J,T(1,1)],[P(T(0,4),T(0,5),T(0,6))],{kal:12}).length,1);A.equal(h([J,T(1,1),T(1,9)],[P(T(0,4),T(0,5),T(0,6))],{kal:3}).length,1);
A.deepEqual(h([J,T(0,7)],[P(T(0,4),T(0,5),T(0,6))],{kal:12}).map(x=>x[0]),[T(0,7)]);
let en=0;for(let n=0;n<4000;n++){const D=Array.from({length:106},(_,i)=>i).sort(()=>Math.random()-.5),H=D.slice(0,1+n%14),q=Y.enIyi(D.slice(14,70),ok),t0=Date.now(),L=h(H,q.per.map(L=>({c:0,y:0,L})),{kal:n%20});en=Math.max(en,Date.now()-t0);let m=q.per.map(L=>({c:0,y:0,L})),K=H.slice();for(const [t,i] of L){const y=Y.yeri(m[i],t,ok);A(y&&K.includes(t));m[i]=Y.ekle(m[i],t,y);A(Y.oku(m[i].L,ok));K=K.filter(x=>x!==t);}A(K.length>0);}
console.log('hepsi tamam, en uzun',en,'ms');
