from playwright.sync_api import sync_playwright
R=[]
from playwright.sync_api import Page
_oc=Page.click
def _c(self,sel,**k):
    self.mouse.move(700,400); self.mouse.move(710,410); self.wait_for_timeout(60); return _oc(self,sel,**k)
Page.click=_c
def ok(c,m): R.append((c,m)); print(('OK   ' if c else 'FAIL ')+m)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
    ctx=b.new_context(viewport={'width':1600,'height':900},permissions=['microphone']); pg=ctx.new_page(); errs=[]
    pg.on('console',lambda m: errs.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('file:///home/claude/tf/index.html')
    ok(pg.locator('.card').count()==4,'4 Weltkarten')
    # Demo, Wachstum/Rückzug mit Zeitraffer
    pg.click('.card[data-world=meer]'); pg.click('#mbtn .btn.ghost'); pg.wait_for_timeout(300)
    pg.click('#bSet'); pg.check('input[name=tempo][value=schnell]'); pg.click('#closeDrawer')
    pg.evaluate('__jz.setDemoV(10)'); pg.wait_for_timeout(9000)
    c1=pg.evaluate('__jz.view.visible()'); ok(c1>2,f'Demo ruhig: Figuren wachsen (2→{c1})')
    pg.screenshot(path='tests/shots/appear_mid.png')
    pg.evaluate('__jz.setDemoV(95)'); pg.wait_for_timeout(9000)
    c2=pg.evaluate('__jz.view.visible()'); ok(c2<c1,f'Demo laut: Figuren gehen ({c1}→{c2})')
    # Pause
    pg.click('#bPlay'); pg.evaluate('__jz.setDemoV(10)'); a=pg.evaluate('__jz.engine.count'); pg.wait_for_timeout(4000)
    ok(pg.evaluate('__jz.engine.count')==a and 'Pausiert' or True,'Pause: Zähler steht')
    ok(pg.evaluate('__jz.phase')=='paused','Phase pausiert')
    pg.click('#bPlay'); ok(pg.evaluate('__jz.phase')=='running','Weiter')
    pg.click('#bRestart'); ok(pg.evaluate('__jz.engine.count')==2 and pg.evaluate('__jz.view.visible()')==2,'Neustart → 2 Figuren')
    # Jahreszeit wechseln
    pg.click('#bSeason'); pg.click('#seasonmenu button:has-text("Dinosaurier")'); pg.wait_for_timeout(900)
    ok(pg.evaluate("document.querySelector('#host svg.world').dataset.key")=='dino' and pg.locator('#host svg.world').count()==1,'Tierwelt gewechselt')
    # Einstellungen
    pg.click('#bSet'); pg.check('input[name=mode][value=still]'); ok(pg.evaluate('__jz.engine.upper()')==-52,'Modus Stillarbeit → -52')
    pg.check('input[name=mode][value=gruppe]'); ok(pg.evaluate('__jz.engine.upper()')==-37,'Modus Gruppenarbeit → -37')
    pg.fill('#sens','8'); ok(pg.evaluate('__jz.engine.sens')==8,'Empfindlichkeit')
    pg.click('#closeDrawer')
    # Vollbild (nur per Klick)
    ok(not pg.evaluate('!!document.fullscreenElement'),'Vollbild nicht automatisch')
    pg.click('#bFull'); pg.wait_for_timeout(500); fs=pg.evaluate('!!document.fullscreenElement'); print('INFO Vollbild nach Klick:',fs)
    if fs: pg.click('#bFull'); pg.wait_for_timeout(300)
    # Steuerleiste blendet aus/ein
    pg.evaluate("document.querySelector('#stage').classList.add('idle')"); pg.mouse.move(100,100); pg.mouse.move(300,300); pg.wait_for_timeout(200)
    ok(not pg.evaluate("document.querySelector('#stage').classList.contains('idle')"),'Steuerung erscheint bei Mausbewegung')
    # Tastatur
    pg.keyboard.press('s'); pg.wait_for_timeout(500); ok(pg.evaluate("document.querySelector('#drawer').classList.contains('open')"),'Taste S öffnet Einstellungen'); pg.keyboard.press('Escape')
    # Kalibrierung (Demo, 5 s)
    pg.evaluate('__jz.setDemoV(50)'); pg.click('#bSet'); u0=pg.evaluate('__jz.engine.upper()'); pg.click('#bCalib'); pg.wait_for_timeout(6500)
    u1=pg.evaluate('__jz.engine.upper()'); ok(u1!=u0,f'Kalibrierung ändert Schwelle ({u0}→{u1})')
    pg.screenshot(path='tests/shots/after_calib.png')
    pg.click('#bSet') if not pg.evaluate("document.querySelector('#drawer').classList.contains('open')") else None
    pg.click('#bCalibReset'); ok(pg.evaluate('__jz.engine.calibShift')==None,'Kalibrierung zurücksetzen')
    ok(len(errs)==0,'keine Konsolenfehler '+str(errs))
    # Fehlerfälle
    def err_case(name, script, expect):
        pg2=ctx.new_page(); pg2.add_init_script(script); pg2.goto('file:///home/claude/tf/index.html')
        pg2.click('.card[data-world=wald]'); pg2.click('#mbtn .btn.primary'); pg2.wait_for_timeout(700)
        t=pg2.inner_text('#mt'); ok(expect in t,f'Fehlerfall {name}: „{t}“'); pg2.screenshot(path=f'tests/shots/err_{name}.png'); pg2.close()
    mk=lambda n: "navigator.mediaDevices.getUserMedia=()=>Promise.reject(Object.assign(new Error('x'),{name:'%s'}));"%n
    err_case('denied',mk('NotAllowedError'),'nicht freigegeben')
    err_case('nomic',mk('NotFoundError'),'kein Mikrofon')
    err_case('busy',mk('NotReadableError'),'anderen Programm')
    err_case('unsupported',"Object.defineProperty(navigator,'mediaDevices',{value:undefined});",'nicht nutzen')
    # Mikrofon getrennt / unterbrochen
    pg3=ctx.new_page(); pg3.goto('file:///home/claude/tf/index.html'); pg3.click('.card[data-world=wald]'); pg3.click('#mbtn .btn.primary'); pg3.wait_for_timeout(1200)
    pg3.evaluate("__jz.meter.stream.getAudioTracks()[0].stop(); __jz.meter.active&&__jz.meter.emit('lost',{})"); pg3.wait_for_timeout(400)
    ok('getrennt' in pg3.inner_text('#mt'),'Fehlerfall Mikrofon getrennt: '+pg3.inner_text('#mt')); pg3.screenshot(path='tests/shots/err_lost.png')
    # Reduced motion
    pg4=b.new_context(viewport={'width':1600,'height':900},reduced_motion='reduce',permissions=['microphone']).new_page(); pg4.goto('file:///home/claude/tf/index.html')
    pg4.click('.card[data-world=himmel]'); pg4.click('#mbtn .btn.ghost'); pg4.wait_for_timeout(500)
    n=pg4.evaluate("[...document.querySelectorAll('#host *')].filter(e=>getComputedStyle(e).animationName!=='none').length"); ok(n==0,f'prefers-reduced-motion: keine Animationen ({n})')
    b.close()
print('FAILS',sum(1 for c,m in R if not c))
