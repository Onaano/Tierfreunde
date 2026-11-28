import json
from playwright.sync_api import sync_playwright
SIZES=[(1440,900),(1280,800),(1366,768),(1600,900),(1920,1080),(2560,1080),(1024,768),(768,1024),(375,667),(320,568)]
with sync_playwright() as p:
    b=p.chromium.launch()
    for (w,h) in SIZES:
        pg=b.new_page(viewport={'width':w,'height':h})
        out={}
        for k in ['wald','meer','himmel','dino']:
            pg.goto('file:///home/claude/tf/index.html'); pg.wait_for_timeout(150)
            pg.click(f'.card[data-world={k}]'); pg.click('#mbtn .btn.ghost'); pg.wait_for_timeout(200)
            pg.evaluate('__jz.engine.count=20;__jz.view.set(20,true)'); pg.wait_for_timeout(300)
            r=pg.evaluate('''()=>{const bs=[...document.querySelectorAll('#host .fig.on .fx')].map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]});
              const W=innerWidth,H=innerHeight;let cut=0;bs.forEach(r=>{if(r[0]<-1||r[1]<-1||r[2]>W+1||r[3]>H+1)cut++});
              let mx=0,pairs=0;for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],c=bs[j];const iw=Math.min(a[2],c[2])-Math.max(a[0],c[0]),ih=Math.min(a[3],c[3])-Math.max(a[1],c[1]);if(iw>0&&ih>0){const ar=iw*ih,sm=Math.min((a[2]-a[0])*(a[3]-a[1]),(c[2]-c[0])*(c[3]-c[1]));const f=ar/sm;if(f>0.12)pairs++;mx=Math.max(mx,f)}}
              return {n:bs.length,cut:cut,maxov:+mx.toFixed(2),pairs:pairs}}''')
            out[k]=r
        print(w,h,out); pg.close()
    b.close()
