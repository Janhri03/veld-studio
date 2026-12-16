from playwright.sync_api import sync_playwright
import os
url='http://127.0.0.1:9400/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
 p=b.new_page(reduced_motion='reduce')
 p.on('pageerror',lambda e: print(e))
 p.goto(url)

 print(p.title(),p.locator('body').inner_text()[:250],flush=True)
 p.set_default_timeout(3000)
 for w,h in [(1440,960),(390,844),(320,640)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.goto(url)

  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  p.locator('.controls button').last.click()
  assert 'Line Apartment' in p.locator('.slide:visible').inner_text()
  p.get_by_role('button',name='Interiors').click()
  assert p.locator('.card:visible').count()==2
  p.locator('.card:visible').first.click()
  p.wait_for_selector('.story')
  print(w,p.locator('h1').inner_text(),flush=True)
 for slug in ['line','courtyard','dune','still']:
  p.goto(url+'?visit='+slug)
  assert p.locator('.story').inner_text().strip()
