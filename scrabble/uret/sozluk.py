# scrabble/sozluk.js içindeki kelime listesini üretir. Kaynak: zemberek-nlp (Ahmet A. Akın, Mehmet D. Akın; Apache 2.0) morphology/src/main/resources/tr
# İkinci kaynak: Vikisözlük kelime listesi (github.com/mertemin/turkish-word-list, içerik CC BY-SA). Türemiş kelimeler (yazıcı, uygulama, tuzlu) oradan gelir.
# Kullanım: python3 scrabble/uret/sozluk.py <zemberek kaynak klasörü> <turkish-word-list/words.txt>
import re,sys,os
K=sys.argv[1];HF='abcçdefgğhıijklmnoöprsştuüvyz';UN='aeıioöuü'
SAP=str.maketrans('âîû','aiu')
kucuk=lambda s:s.replace('I','ı').replace('İ','i').lower().translate(SAP)
D={}
def oku(ad,yab):
    for l in open(os.path.join(K,ad),encoding='utf8'):
        l=l.strip()
        if not l or l[0]=='#': continue
        ham=l.split('[')[0].strip()
        if ' ' in ham or ham!=ham.lower() and not ham.startswith('İ'): continue
        w=kucuk(ham); oz=''.join(re.findall(r'A:([^;\]]+)',l)); A={x.strip() for x in oz.split(',')}; p=(re.findall(r'P:([^;\]]+)',l) or [''])[0].split(',')[0].strip()
        if p in('Punc','') and not p=='' or not all(c in HF for c in w) or not 2<=len(w)<=15: continue
        if not any(c in UN for c in w): continue
        if yab and (len(w)<4 or 'NoSuffix' in A or w in D): continue
        if p=='Dup': continue
        v=p in('','Verb') and w.endswith(('mak','mek')) and len(w)>4
        f=set()
        if v:
            k=w[:-3]; n=sum(c in UN for c in k); f.add('V')
            if 'Voicing' in A: f.add('U')
            if 'Aorist_A' in A or n==1 and 'Aorist_I' not in A: f.add('A')
        elif p in('','Noun','Adj','Num','Pron') :
            n=sum(c in UN for c in w); f.add('N'); son=w[-1]
            if 'CompoundP3sg' in A: f.add('P')
            if 'NoSuffix' in A or 'ImplicitPlural' in A: f.discard('N'); f.add('L' if 'ImplicitPlural' in A else 'X')
            if 'Voicing' in A or n>1 and son in 'pçtk' and not A&{'NoVoicing','InverseHarmony'} or w.endswith(('nk','og')) and 'NoVoicing' not in A: f.add('S')
            if 'LastVowelDrop' in A: f.add('D')
            if 'Doubling' in A: f.add('K')
            if 'InverseHarmony' in A: f.add('T')
        else: f.add('X')
        if 'Vulgar' in A: f.add('Z')
        if yab: f.add('Y')
        if w in D:
            e=D[w]
            if 'X' in e and 'X' not in f: D[w]=f|(e&{'Z'})
            elif 'X' in f: pass
            else: e|=f
        else: D[w]=f
oku('master-dictionary.dict',0); oku('non-tdk.dict',1)
for l in open(sys.argv[2],encoding='utf8'):
    h=l.strip()
    if not h or ' ' in h or h[0].lower()!=h[0]: continue
    w=kucuk(h)
    if not all(c in HF for c in w) or not 2<=len(w)<=15 or not any(c in UN for c in w): continue
    if w in D: D[w].discard('Y'); D[w].add('W'); continue
    n=sum(c in UN for c in w)
    if w.endswith(('mak','mek')) and len(w)>4 and n>1: k=w[:-3]; D[w]={'V','W'}|({'A'} if sum(c in UN for c in k)==1 else set())
    else: D[w]={'N','W'}|({'S'} if n>1 and w[-1] in 'pçk' else set())
# Günlük dilde yerleşmiş, kaynak listede eksik kalan kelimeler
for w,f in (x.split(':') for x in open(os.path.join(os.path.dirname(__file__),'ek-kelimeler.txt'),encoding='utf8').read().split()):
    if w not in D: D[w]=set(f)
    elif 'Z' in f: D[w].add('Z')  # geçerli, ama bilgisayar oynamaz
SIK={kucuk(x.strip()) for x in open(os.path.join(K,'first-10K'),encoding='utf8')}
# Sık geçen kelimeler yalın ve mastar hali için: listede gövdesi geçenler
for w,f in D.items():
    k=w[:-3] if 'V' in f else w
    if w in SIK or 'V' in f and any((k+e) in SIK for e in('dı','di','du','dü','tı','ti','tu','tü','an','en','yan','yen','ar','er','ır','ir','ur','ür','r','ıyor','iyor','uyor','üyor')): f.add('C')
L=sorted(D,key=lambda w:[HF.index(c) for c in w]); veri=' '.join(w+''.join(sorted(D[w])) for w in L)
js=os.path.join(os.path.dirname(__file__),'..','sozluk.js'); s=open(js,encoding='utf8').read(); i=s.index('/*VERI*/`')+9; j=s.index('`/*SON*/'); open(js,'w',encoding='utf8').write(s[:i]+veri+s[j:])
print(len(L),len(veri),sum('C' in D[w] for w in L),sum('V' in D[w] for w in L),sum('Y' in D[w] for w in L))
