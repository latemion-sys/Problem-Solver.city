"""Run with Python Playwright and a local public/ server or a deployed preview URL."""
import sys
from playwright.sync_api import sync_playwright

def verify(browser,url,blocked):
    page=browser.new_page(ignore_https_errors=True)
    page.goto(url+'#fxtest',wait_until='domcontentloaded')
    page.locator('[data-bloom-test]').click()
    page.locator('[data-bloom-view]').select_option('hwando')
    page.locator('[data-life]').select_option(index=1)
    assert page.locator('[data-intent]').count()==8
    for i,word in enumerate(['결박','중심침','파단면','차광판','두 줄','부리','타격면','두 잎']):
        page.locator(f'[data-intent="{i}"]').click()
        assert word in page.locator('[data-reason]').text_content(),i
        mode='reference' if blocked else 'live'
        page.wait_for_selector(f'canvas[data-render="{mode}"]',timeout=60000)
        # Transparency and the flat background are both invalid, even with a caption.
        count=page.locator('canvas[data-render]').evaluate('''cv=>{
          const data=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;
          let n=0;
          for(let i=0;i<data.length;i+=4)if(data[i+3]>60&&data[i]>85)n++;
          return n;
        }''')
        assert count>1000,count
        print(mode,count,flush=True)

with sync_playwright() as pw:
    for blocked in [True,False]:
        args=['--disable-webgl'] if blocked else ['--enable-unsafe-swiftshader']
        b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=args)
        verify(b,sys.argv[1],blocked)
        b.close()
