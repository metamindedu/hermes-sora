"""Offline Desktop markup fixture. Run with playwright and Edge installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
bundle = Path(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parents[1]/'newmeta-sora/desktop/plugin.js').read_text(encoding='utf8')
source = 'const SDK={},React={};\n'+'\n'.join(bundle.splitlines()[2:]).split('export default {')[0]
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='msedge')
    page=b.new_page(offline=True)
    for width in [760,1200]:
        page.set_viewport_size({'width':width,'height':520})
        page.goto('about:blank')
        page.set_content('''<style>body{background:#111c29;color:white;margin:0;--background:#111c29;--card:#1b3046;font:16px sans-serif}#bounds{isolation:isolate;position:relative;height:488px;background:#344862}main{width:70%;margin:auto;padding-top:70px}article{height:110px}aside{position:absolute;top:410px;width:70%;height:68px}footer{display:flex;justify-content:space-around;align-items:center;height:32px}button{background:#253340;color:white;border:none;padding:3px 8px}#tip{position:fixed;right:5%;bottom:32px;z-index:50;background:white;color:black;padding:6px}</style><div data-chat-surface><div id=bounds data-slot=composer-bounds><div data-sora-tile></div><main data-slot=aui_thread-content><article data-slot=aui_assistant-message-content>본문은 눈보다 앞에 표시됩니다. <code>code</code></article><aside data-slot=composer-surface>입력창</aside></main></div></div><footer><span>Cache cold</span><button style="position:relative;z-index:40">Off</button>문의 자동 조사<button id=version>v1.1.2</button></footer>''')
        page.evaluate('()=>{'+source+'''
        let seed=37;Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
        let now=0,cb;performance.now=()=>now;window.requestAnimationFrame=f=>{cb=f;return 1};window.setTimeout=f=>{cb=f;return 2};
        window.advance=n=>{for(let i=0;i<n;i++){now+=45;cb();cb()}};
        document.head.appendChild(document.createElement('style')).textContent=readingCSS;
        const scene=createWindowScene(),el=document.querySelector('#bounds'),w=innerWidth;
        scene.mount({el,width:w,height:488,focused:true,box:{left:w*.15,width:w*.7,top:410},reader:readingLayer(el.parentNode,el),fx:{kind:'snow',dark:true,intensity:1,strength:1}});scene.stage();
        version.onmouseenter=()=>{document.body.insertAdjacentHTML('beforeend','<div id="tip" data-radix-popper-content-wrapper><div data-slot="tooltip-content">Hermes Desktop v1.1.2<span role="tooltip"></span></div></div>')};
        window.sample=()=>{const fg=document.querySelector('[data-sora-weather]'),bg=document.querySelector('[data-sora-behind]');
        function count(c,x,y,w,h){const data=c.getContext('2d').getImageData(x,y,w,h).data;let n=0;for(let i=3;i<data.length;i+=4)n+=data[i]>40;return n}
        return {bottom:count(fg,0,518,w,2),crest:count(fg,0,515,w,1),text:count(fg,0,496,w,17),front:count(fg,w*.2,0,w*.6,380),back:count(bg,0,0,bg.width,bg.height),opacity:getComputedStyle(bg).opacity,box:getComputedStyle(document.querySelector('article')).backgroundColor}}
        advance(370)
        }''')
        print(width,'base',page.evaluate('sample()'))
        page.locator('#version').hover(timeout=3000)
        page.evaluate('advance(10)')
        result=page.evaluate('sample()');print(width,'tooltip',result)
        if len(sys.argv)>2: page.screenshot(path=sys.argv[2]+str(width)+'.png')
        assert page.locator('#tip').is_visible() and result['bottom']>width and result['text']<width//2
        assert result['crest']>width//3, 'snow should reach the fifth pixel from the bottom'
        assert result['front']==0 and result['back']>0 and float(result['opacity'])>.5 and '0.87' in result['box']
        page.evaluate('tip.remove();document.body.insertAdjacentHTML("beforeend",`<div role="menu" data-state="open"></div>`);advance(12)')
        assert page.evaluate('sample().bottom')==0
        page.evaluate('document.querySelector(`[role="menu"]`).remove();advance(12)')
        assert page.evaluate('sample().bottom')>width
    b.close()
