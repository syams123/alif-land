import functools,http.server,threading,os,zipfile,io,json
from playwright.sync_api import sync_playwright
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
 c=b.new_context(viewport={'width':390,'height':844},permissions=['microphone'],accept_downloads=True);page=c.new_page()
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(f'http://127.0.0.1:{server.server_port}/')
 page.get_by_role('button',name='Mulai petualangan').click()
 page.get_by_role('button',name='Studio Suara').click()
 page.get_by_role('button',name='Rekam / rekam ulang').click()
 page.get_by_role('button',name='Hentikan').wait_for();page.wait_for_timeout(850);page.get_by_role('button',name='Hentikan').click()
 page.get_by_text('Rekaman tersimpan!').wait_for()
 with page.expect_download() as d:page.get_by_role('button',name='Unduh paket suara publik').click()
 with zipfile.ZipFile(d.value.path()) as z:
  assert z.testzip() is None
  m=json.loads(z.read('public/audio/hijaiyah/index.json'));assert z.read('public/audio/hijaiyah/'+m['0'])
 print('PASS voice recording with fake microphone, valid ZIP manifest and audio',flush=True)
 page.get_by_role('button',name='Peta').click();page.locator('.location').nth(1).click()
 for i in range(8):
  page.locator('.rain-categories button').nth(i).click()
  page.locator('.rain-grid button').first.click()
  page.get_by_role('button',name='Langit',exact=True).click()
  assert page.locator('.rain-paper [data-part="0"]').get_attribute('fill').startswith('url(#')
  page.get_by_role('button',name='Undo').click()
  assert page.locator('.rain-paper [data-part="0"]').get_attribute('fill')=='transparent'
  page.get_by_role('button',name='Redo').click()
  assert page.locator('.rain-paper [data-part="0"]').get_attribute('fill').startswith('url(#')
  page.get_by_role('button',name='Simpan karya').click()
  with page.expect_download() as d:page.get_by_role('button',name='Unduh PNG').click()
  assert d.value.suggested_filename.endswith('.png')
  page.get_by_role('button',name='Gambar').first.click();page.get_by_role('button',name='Tema').first.click()
 assert not errors,errors
 print('PASS mobile 390x844: gradient, undo/redo, save and PNG in all 8 categories',flush=True)
 b.close()
server.shutdown()
