import json
from playwright.sync_api import sync_playwright
SIZES=[(320,568),(375,667),(768,1024),(1024,768),(1440,900),(1920,1080),(2560,1440)]
res=[]; bad=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for (w,h) in SIZES:
        pg=b.new_page(viewport={'width':w,'height':h}); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e: errs.append(str(e)))
        reqs=[]; pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:','blob:')) else None)
        pg.goto('file:///home/claude/tf/index.html'); pg.wait_for_timeout(400)
        sw=pg.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth')
        pg.screenshot(path=f'tests/shots/start_{w}x{h}.png')
        r={'size':f'{w}x{h}','start_hscroll':sw,'worlds':{}}
        for k in ['wald','meer','himmel','dino']:
            pg.goto('file:///home/claude/tf/index.html'); pg.wait_for_timeout(200)
            pg.click(f'.card[data-world={k}]'); pg.click('#mbtn .btn.ghost'); pg.wait_for_timeout(300)
            pg.evaluate('__jz.engine.count=20;__jz.view.set(20,true)'); pg.wait_for_timeout(500)
            m=pg.evaluate('''()=>{const d=document.documentElement;const q=s=>document.querySelector(s).getBoundingClientRect();
              const dock=q('#dock'),tb=q('#titlebox'),db=q('#demobadge');
              const inside=r=>r.left>=-0.5&&r.top>=-0.5&&r.right<=innerWidth+0.5&&r.bottom<=innerHeight+0.5;
              const small=[...document.querySelectorAll('#dock button')].filter(b=>{const r=b.getBoundingClientRect();return r.width<44||r.height<44}).length;
              const svg=document.querySelector('#host svg.world');
              return {hscroll:d.scrollWidth-d.clientWidth,vscroll:d.scrollHeight-d.clientHeight,dockIn:inside(dock),titleIn:inside(tb),badgeIn:inside(db),small:small,par:svg.getAttribute('preserveAspectRatio'),vis:__jz.view.visible()}}''')
            m['errors']=len(errs); r['worlds'][k]=m
            pg.screenshot(path=f'tests/shots/{k}_{w}x{h}.png')
            if m['hscroll']>0 or not m['dockIn'] or not m['titleIn'] or not m['badgeIn'] or m['small'] or m['vis']!=20: bad+=1
        r['external_requests']=reqs; r['start_hscroll']=sw
        if sw>0 or reqs or errs: bad+=1
        res.append(r); pg.close()
    b.close()
json.dump(res,open('tests/layout_result.json','w'),indent=1)
for r in res: print(r['size'],'start_h',r['start_hscroll'],'ext',len(r['external_requests']),{k:(v['hscroll'],v['dockIn'],v['titleIn'],v['badgeIn'],v['small'],v['par'].split()[1] if ' ' in v['par'] else v['par'],v['vis']) for k,v in r['worlds'].items()})
print('PROBLEME:',bad)
