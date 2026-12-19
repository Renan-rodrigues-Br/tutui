# Teste das fases do Tutui: abre o jogo, entra em cada fase, joga alguns segundos andando e pulando,
# confere que não há erro e salva a imagem inicial de cada fase (para comparar antes/depois).
import asyncio,sys,os
from playwright.async_api import async_playwright
URL=sys.argv[1];OUT=sys.argv[2];os.makedirs(OUT,exist_ok=True)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    pg=await b.new_page(viewport={'width':960,'height':540});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.add_init_script("Math.random=(()=>{let s=7;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}})()")
    await pg.goto(URL);await pg.wait_for_timeout(1500)
    n=await pg.evaluate("NLV")
    res=[]
    for i in range(n):
      await pg.evaluate(f"try{{hideMenu()}}catch(e){{}};newGame();startLevel({i});lives=99")
      await pg.wait_for_timeout(400)
      await pg.screenshot(path=f'{OUT}/fase{i:02d}.png')
      await pg.keyboard.down('ArrowRight')
      for k in range(6):
        await pg.keyboard.press('Space');await pg.wait_for_timeout(300)
      await pg.keyboard.up('ArrowRight')
      st=await pg.evaluate("[LV[lvl].name,state,Math.round(P.x)]")
      res.append(st)
    print('fases',n);[print(' ',r) for r in res]
    print('ERROS',errs);await b.close()
    sys.exit(1 if errs else 0)
asyncio.run(main())
