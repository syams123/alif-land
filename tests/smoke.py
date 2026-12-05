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
  if h>w:
   assert page.locator('.art').bounding_box()['height']>=h-1
  page.get_by_role('button',name='Mulai petualangan').click()
  page.get_by_role('heading',name='Jelajahi Alif Land!').wait_for()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert page.locator('.location').count()==8
  page.get_by_role('button',name='Matikan audio').click()
  page.get_by_role('button',name='Prestasi & Ranking').click()
  assert 'Mode lokal' in page.locator('.hij-card').inner_text()
  page.get_by_role('button',name='Peta').click()
  page.get_by_role('button',name='Studio Suara').click()
  assert page.locator('select option').count()==29
  page.get_by_role('button',name='Peta').click()
  page.locator('.location').nth(0).click()
  assert page.locator('.hij-grid button').count()==29
  page.get_by_role('button',name='Tandai sudah belajar').click()
  assert '1/29' in page.locator('.hij-head').inner_text()
  page.get_by_role('button',name='Tebak').click()
  names=['Alif','Ba','Ta','Tsa','Jim','Ha (tenggorokan)','Kha','Dal','Dzal','Ra','Zai','Sin','Syin','Shad','Dhad','Tha','Zha','Ain','Ghain','Fa','Qaf','Kaf','Lam','Mim','Nun','Ha','Waw','Hamzah','Ya']
  letters=list('ابتثجحخدذرزسشصضطظعغفقكلمنهوءي')
  for j in range(5):
   name=page.locator('.hij-quiz h2').inner_text().removeprefix('Pilih huruf ')
   page.locator('.hij-options button').get_by_text(letters[names.index(name)],exact=True).click()
   page.get_by_role('button',name='Lanjut').click()
  assert '5 bintang' in page.locator('.hij-quiz h2').inner_text()
  page.get_by_role('button',name='Kembali ke peta').click()
  page.locator('.location').nth(1).click()
  page.locator('.rain-categories button').first.wait_for()
  assert page.locator('.rain-categories button').count()==8
  count=0
  for category in range(8):
   page.locator('.rain-categories button').nth(category).click()
   count+=page.locator('.rain-grid button').count()
   page.locator('.rain-grid button').first.click()
   assert page.locator('.rain-paper svg [data-part]').count()>0
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
   page.get_by_role('button',name='Gambar',exact=False).first.click()
   page.get_by_role('button',name='Tema',exact=False).first.click()
  assert count==97,count
  page.locator('.rain-categories button').first.click()
  page.locator('.rain-grid button').first.click()
  bg=page.locator('.rain-paper svg [data-part]').first
  bg.focus();bg.press('Enter');assert bg.get_attribute('fill')=='transparent'
  part=page.locator('.rain-paper svg [data-part]').last
  part.focus();part.press('Enter')
  assert part.get_attribute('fill')=='#ef4444'
  page.get_by_role('button',name='Undo').click()
  assert part.get_attribute('fill')=='transparent'
  page.get_by_role('button',name='Redo').click()
  assert part.get_attribute('fill')=='#ef4444'
  page.get_by_role('button',name='Simpan karya').click()
  assert 'Karya tersimpan' in page.get_by_role('status').inner_text()
  with page.expect_download() as download:
   page.get_by_role('button',name='Unduh PNG').click()
  assert download.value.suggested_filename.endswith('.png')
  page.get_by_role('button',name='Karyaku').click()
  assert page.locator('.rain-grid button').count()==1
  page.locator('.rain-grid button').first.click()
  assert page.locator('.rain-paper svg [data-part]').last.get_attribute('fill')=='#ef4444'
  page.get_by_role('button',name='Gambar',exact=False).first.click()
  page.get_by_role('button',name='Tema',exact=False).first.click()
  page.get_by_role('button',name='Peta',exact=False).first.click()
  for loc in range(2,6):
   page.locator('.location').nth(loc).click()
   assert page.locator('.pg-levels button').count()==3
   page.get_by_role('button',name='Mudah').click()
   if loc==2:
    cards=page.locator('.memory-grid button')
    known={}
    while not page.locator('.pg-win').count():
     unknown=[i for i in range(cards.count()) if not cards.nth(i).is_disabled() and i not in known]
     active=[i for i in range(cards.count()) if not cards.nth(i).is_disabled()]
     pair=next(((i,j) for i in active for j in active if i<j and i in known and j in known and known[i]==known[j]),None)
     if pair:
      cards.nth(pair[0]).click();cards.nth(pair[1]).click();continue
     a=unknown[0] if unknown else active[0];cards.nth(a).click();known[a]=cards.nth(a).inner_text()
     second=next((i for i in active if i!=a and known.get(i)==known[a]),None)
     if second is None:second=next(i for i in (unknown+active) if i!=a)
     cards.nth(second).click()
     if not page.locator('.pg-win').count():
      known[second]=cards.nth(second).inner_text();page.wait_for_timeout(800)
   elif loc==3:
    for j in range(5):
     target=page.locator('.pg-progress strong').inner_text()
     page.get_by_role('button',name='Balon '+target,exact=True).first.click()
   elif loc==4:
    for j in range(4):
     if page.locator('.pg-win').count():break
     tiles=page.locator('.puzzle-grid button');values=[int(t.inner_text()) for t in tiles.all()]
     if values[j]!=j+1:
      other=values.index(j+1);tiles.nth(j).click();tiles.nth(other).click()
   else:
    for j in range(5):
     n=page.locator('.number-art').inner_text().count('🍎')
     page.locator('.pg-options').get_by_role('button',name=str(n),exact=True).click()
     page.get_by_role('button',name='Lanjut').click()
   assert page.locator('.pg-win').count()==1
   page.get_by_role('button',name='Kembali ke peta').click()
  for i,correct in enumerate([1,2,0,1,1,1,1,0]):
   if i<6:continue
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
  print(f'PASS {w}x{h}: splash, map, 4 playground games + 8 locations, 97 coloring pages, undo/redo, gallery and PNG, stars, mute, offline reload, no overflow or JS errors',flush=True)
  c.close()
 b.close()
server.shutdown()
