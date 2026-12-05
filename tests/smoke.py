import os, threading, http.server, functools
from playwright.sync_api import sync_playwright
handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory='dist')
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox','--disable-gpu'])
 for w,h in [(1280,720),(844,390),(390,844)]:
  c=b.new_context(viewport={'width':w,'height':h}); page=c.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(url)
  bar=page.get_by_role('progressbar');bar.wait_for();page.wait_for_timeout(600); assert int(bar.get_attribute('aria-valuenow'))>0
  page.get_by_role('heading',name='Selamat datang di Alif Land!').wait_for()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.get_by_role('button',name='Mulai petualangan').click()
  page.get_by_role('heading',name='Jelajahi Alif Land!').wait_for()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert page.locator('.location').count()==8
  page.get_by_role('button',name='Matikan audio').click()
  for i,correct in enumerate([1,2,0,1,1,1,1,0]):
   page.locator('.location').nth(i).click()
   page.locator('.answers button').nth(correct).click()
   assert 'Hebat' in page.locator('.feedback').inner_text()
   page.get_by_role('button',name='Kembali ke peta').click()
  assert '8/8' in page.locator('.star-count').inner_text()
  page.wait_for_function('navigator.serviceWorker.controller !== null')
  c.set_offline(True);page.reload();page.get_by_role('heading',name='Selamat datang di Alif Land!').wait_for()
  page.get_by_role('button',name='Mulai petualangan').click()
  assert '8/8' in page.locator('.star-count').inner_text()
  assert not errors,errors
  print(f'PASS {w}x{h}: splash, map, 8 games, stars, mute, offline reload, no overflow or JS errors',flush=True)
  c.close()
 b.close()
server.shutdown()
