from playwright.sync_api import sync_playwright
import os
url='http://127.0.0.1:9400/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
 p=b.new_page(reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(url)

 print(p.title(),p.locator('body').inner_text()[:250],flush=True)
 p.set_default_timeout(15000)
 for w,h in [(1440,960),(390,844),(320,640)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.goto(url)

  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert p.locator('.card img').count()==4
  assert p.locator('.card canvas').count()==0
  p.locator('.controls button').last.click()
  assert 'Line Apartment' in p.locator('.slide:visible').inner_text()
  p.locator('.filters').get_by_role('button',name='Interiors').click()
  assert p.locator('.card:visible').count()==2
  p.locator('.card:visible').first.click()
  p.wait_for_selector('.story')
  assert p.locator('h1').inner_text()=='Line Apartment'
  assert 'Interiors' in p.locator('.back').inner_text()
  p.locator('.next-work').click()
  assert p.locator('h1').inner_text()=='Still Room'
  p.locator('.back').click()
  p.wait_for_selector('.card:visible')
  assert p.locator('.card:visible').count()==2
  print(w,'filtered navigation passed',flush=True)
 for slug in ['line','courtyard','dune','still']:
  p.goto(url+'?visit='+slug)
  assert p.locator('.story').inner_text().strip()
  if p.locator('.walkbar').count():
   assert p.locator('.stops button').count()==3
   for mode in ['Photo','Model','Tour']:
    p.locator('.modes').get_by_role('button',name=mode,exact=True).click()
    assert p.locator('.study').get_attribute('data-mode') in ({'model','overview'} if mode=='Model' else {mode.lower()})
 assert not errors, errors
