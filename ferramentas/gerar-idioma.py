# Atualiza o dicionário dentro de js/idioma.js a partir de ferramentas/traducoes.py
# Uso: python3 ferramentas/gerar-idioma.py
import json,re,os,sys
here=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,here)
from traducoes import T,EXTRA,PAGINA
idx=json.load(open(os.path.join(here,'textos-indice.json'),encoding='utf8'))
d={idx[i]:v for i,v in T.items()};d.update(EXTRA);d.update(PAGINA)
en={k:v[0] for k,v in d.items() if v[0]!=k};es={k:v[1] for k,v in d.items() if v[1]!=k}
f=os.path.join(here,'..','js','idioma.js');s=open(f,encoding='utf8').read()
s=re.sub(r"const I18N=\{en:.*?\};\n",lambda m:"const I18N={en:"+json.dumps(en,ensure_ascii=False)+",es:"+json.dumps(es,ensure_ascii=False)+"};\n",s,count=1,flags=re.S)
open(f,'w',encoding='utf8').write(s);print('idioma.js:',len(en),'textos em inglês,',len(es),'em espanhol')
