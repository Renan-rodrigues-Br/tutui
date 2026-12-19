# Gera o pacote do Tutui para enviar à CrazyGames (zip com index.html na raiz).
# Uso (na pasta do jogo): python3 ferramentas/pacote-crazygames.py
# - tira o modo app (manifest e service worker), liga o modo CrazyGames (window.TUTUI_CG)
# - coloca o SDK v3 da CrazyGames e as fontes dentro do pacote (sem Google Fonts)
import re,os,shutil,zipfile,glob,urllib.request
OUT='dist/tutui-crazygames';shutil.rmtree('dist',ignore_errors=True);os.makedirs(OUT+'/js');os.makedirs(OUT+'/fonts')
s=open('index.html',encoding='utf8').read()
s='\n'.join(l for l in s.split('\n') if not re.search(r'rel="manifest"|name="theme-color"|rel="apple-touch-icon"|apple-mobile-web-app|serviceWorker',l))
s=s.replace('<script src="js/base.js"></script>','<script>window.TUTUI_CG=1</script>\n<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>\n<script src="js/base.js"></script>',1)
s=re.sub(r'<link[^>]*fonts\.(googleapis|gstatic)[^>]*>\n?','',s)
css="<style>@font-face{font-family:'Lilita One';src:url(fonts/lilita-one-latin-400-normal.woff2) format('woff2');font-display:swap}"+"".join(f"@font-face{{font-family:'Nunito';font-weight:{w};src:url(fonts/nunito-latin-{w}-normal.woff2) format('woff2');font-display:swap}}" for w in (400,700,800))+"</style>"
s=s.replace('</head>',css+'\n</head>',1)
open(OUT+'/index.html','w',encoding='utf8').write(s)
for f in glob.glob('js/*.js'):shutil.copy(f,OUT+'/js/')
for f in glob.glob('ferramentas/fontes/*.woff2'):shutil.copy(f,OUT+'/fonts/')
shutil.copy('icon-192.png',OUT)
with zipfile.ZipFile('dist/tutui-crazygames-jogo.zip','w',zipfile.ZIP_DEFLATED) as z:
  for r,_,fs in os.walk(OUT):
    for f in fs:z.write(os.path.join(r,f),os.path.relpath(os.path.join(r,f),OUT))
print('pronto: dist/tutui-crazygames-jogo.zip')
