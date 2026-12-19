# Foto de uma fase numa posição: python3 foto.py URL fase xtile saida.png
import asyncio,sys
from playwright.async_api import async_playwright
URL,FASE,XT,OUT=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':960,'height':540});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.goto(URL);await pg.wait_for_timeout(1200)
    await pg.evaluate(f"hideMenu();newGame();startLevel(LV.findIndex(l=>l.name==={FASE!r}));lives=3;P.inv=99;place({XT}*T,7*T)")
    await pg.wait_for_timeout(1500)
    await pg.evaluate("document.body.classList.add('play')")
    el=await pg.query_selector('#cv');await el.screenshot(path=OUT);print('erros',errs);await b.close()
asyncio.run(main())
