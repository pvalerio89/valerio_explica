"""Confere um cenas.js do estilo dinâmico contra o roteiro: palavras de W(b,f,...) existem na frase, T(b,f) dentro do bloco, imagens existem.
Uso: python motion/validar_cenas.py video-NN-*/roteiro.md motion/hf/vNN/cenas.js motion/hf/vNN/img"""
import re,unicodedata,sys,os,json
rot,cen,imgdir=sys.argv[1:4]
t=open(rot,encoding='utf-8').read()
partes=re.split(r"^## BLOCO (\d+)",t,flags=re.M)
def frases(txt):
    fs = re.findall(r"[^.!?…]+[.!?…]+\"?\.?(?:\s|$)|[^.!?…]+$", txt); out=[]
    for f in fs:
        f=f.strip().lstrip('" ').strip()
        if not f: continue
        if out and len(re.sub(r"\W","",f))<4: out[-1]+=" "+f
        else: out.append(f)
    return out
B={int(partes[i]):frases(" ".join(l[1:].strip() for l in partes[i+1].splitlines() if l.startswith(">") and l[1:].strip())) for i in range(1,len(partes),2)}
norm=lambda s: re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
js=open(cen,encoding='utf-8').read(); bad=0
for m in re.finditer(r"\bW\((\d+),\s*(\d+),\s*'([^']+)'(?:,\s*(\d+))?\)",js):
    b,f,w,n=int(m[1]),int(m[2]),m[3],int(m[4] or 0)
    if f>=len(B[b]): print("F fora",m[0]); bad+=1; continue
    c=[x for x in B[b][f].split() if norm(x).startswith(norm(w))]
    if len(c)<=n: print("FALTA",b,f,w,n,'|',B[b][f]); bad+=1
for m in re.finditer(r"\bT\((\d+),\s*(\d+)\)",js):
    if int(m[2])>=len(B[int(m[1])]): print("T fora",m[0]); bad+=1
for m in re.finditer(r"[A-Z]+\((\d+), \d+, '[^']*', '[^']+', '([^']+)'\)",js):
    if not [x for x in B[int(m[1])][0].split() if norm(x).startswith(norm(m[2]))]: print("HELPER falta",m[0]); bad+=1
imgs=set(re.findall(r"F\((?:[^'()]|\([^()]*\))*'([a-z0-9]+)'",js))|set(re.findall(r"\(\d+, \d+, '[^']*', '([a-z0-9]+)'",js))|set(re.findall(r"'(v\d\d|[a-z]+)'\]",js))
print("imagens:",' '.join(sorted(imgs)))
for n in imgs:
    if not os.path.exists(f'{imgdir}/{n}.jpg'): print('sem img',n)
print("problemas",bad)
