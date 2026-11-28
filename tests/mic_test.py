# Echte Pipeline: getUserMedia -> AnalyserNode -> Engine mit simuliertem Mikrofon (Chromium Fake-Capture, WAV: 40 s leise, 40 s laut, Schleife)
import sys, json, time
from playwright.sync_api import sync_playwright
WAV='/tmp/claude-0/-home-claude/b74b1949-9ccc-506b-ac27-69bf9ce27699/scratchpad/mic.wav'
log=open('tests/mic_test.log','w')
def P(*a):
    s=' '.join(str(x) for x in a); print(s); log.write(s+'\n'); log.flush()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture='+WAV,'--autoplay-policy=no-user-gesture-required'])
    ctx=b.new_context(viewport={'width':1600,'height':900}, permissions=['microphone'])
    pg=ctx.new_page(); errs=[]
    pg.on('console',lambda m: errs.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('file:///home/claude/tf/index.html')
    pg.click('.card[data-world=himmel]'); pg.click('#mbtn .btn.primary'); pg.wait_for_timeout(1500)
    P('phase',pg.evaluate('__jz.phase'),'live',pg.evaluate('__jz.meter.isLive()'))
    pg.click('#bSet'); pg.check('input[name=tempo][value=schnell]'); pg.click('#closeDrawer')
    pg.evaluate('__jz.engine.timeScale=1')
    t0=time.time(); rows=[]
    while time.time()-t0<100:
        pg.wait_for_timeout(5000)
        r=pg.evaluate('({t:Math.round(performance.now()/1000),db:Math.round(__jz.meter.read()),lvl:Math.round(__jz.engine.level),dec:Math.round(__jz.engine.decision),up:Math.round(__jz.engine.upper()),zone:__jz.engine.zone,count:__jz.engine.count,vis:__jz.view.visible()})')
        rows.append(r); P(json.dumps(r))
    pg.screenshot(path='tests/mic_final.png')
    P('errors',errs)
    b.close()
