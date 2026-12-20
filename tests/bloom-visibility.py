"""Run with Python Playwright and a local public/ server or a deployed preview URL."""
import sys
from playwright.sync_api import sync_playwright

def verify(browser,url,blocked):
    page=browser.new_page(ignore_https_errors=True)
    page.goto(url+'#fxtest',wait_until='domcontentloaded')
    page.locator('[data-bloom-test]').click()
    page.locator('[data-bloom-view]').select_option('hwando')
    page.locator('[data-life]').select_option(index=1)
    page.locator('[data-intent="0"]').click()
    assert '결박' in page.locator('[data-reason]').text_content()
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
