
// No message text, attributes containing identifiers, or editor values are read.
// Limit the effect to our mounted, docked surface, even with two split chats.
const readingCSS=`
[data-sora-pick]:is(:hover,:focus-visible),[data-sora-gallery] button:focus-visible { outline:2px solid var(--sora-tone); outline-offset:2px; }
[data-sora-gallery]::backdrop { background:#07152178; }
[data-sora-gallery] button:hover:not(:disabled) { box-shadow:0 0 0 2px var(--sora-tone); }
[data-sora-gallery] button[aria-pressed=true] { box-shadow:0 0 0 2px var(--sora-tone); }
[data-sora-gallery] canvas { height:auto; }

[data-chat-surface]:has([data-sora-tile]) [data-slot="aui_assistant-message-content"] {
  box-sizing:border-box;
  min-width:0;
  max-width:100%;
  background-color:color-mix(in srgb,var(--theme-background-seed,var(--background)) 72%,transparent);
  border-radius:14px;
}
/* Let flakes show through gaps, not through text (0.68 × 0.13 < 0.10). */
[data-chat-surface]:has([data-sora-behind="snow"]) [data-slot="aui_assistant-message-content"] {
  background-color:color-mix(in srgb,var(--theme-background-seed,var(--background)) 87%,transparent);
}
[data-chat-surface]:has([data-sora-tile]) [data-slot="aui_assistant-message-content"]:not(:empty) {
  padding:clamp(10px,2%,14px) clamp(12px,3%,18px);
}
[data-sora-tile] button[data-sora-hud]:is(:hover,:focus-visible) {
  outline:2px solid var(--sora-tone);
  outline-offset:2px;
}
[data-sora-tile] button[data-sora-hud]:is(:hover,:focus-visible) [data-sora-link] { text-decoration:underline; }
[data-chat-surface]:has([data-sora-tile]) [data-slot="aui_user-message-root"] .composer-human-message {
  background-color:var(--theme-bubble-seed,var(--user-bubble,var(--card))) !important;
  color:var(--dt-foreground,var(--foreground)) !important;
  backdrop-filter:none;
  border-color:color-mix(in srgb,var(--dt-border,var(--border)) 46%,transparent);
}
/* Keep Portal's pinned prompt position and visibility. Its default fade
   repaints the stage over the first lines of the reply on a custom sky. */
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="aui_sticky-prompt-edge"] {
  height:1px;
  mask-image:none;
  background:color-mix(in srgb,var(--dt-border,var(--border)) 54%,transparent) !important;
}
/* The native dock paints a second rectangular wallpaper behind its rounded card. */
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="composer-dock"][data-redesigned-composer]:not([data-popped-out])::before {
  background:none !important;
}
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="composer-dock"]:not([data-popped-out]) [data-slot="composer-surface"] {
  box-shadow:none !important;
  border-color:var(--dt-border,var(--border)) !important;
  border-width:1px;
  border-style:solid;
}
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="composer-dock"]:not([data-popped-out]) [data-slot="composer-surface"] > .portal-composer-edge {
  display:none;
}
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="composer-dock"]:not([data-popped-out]) [data-slot="composer-surface"]:is(:focus-within,[data-drag-active]) {
  border-color:var(--dt-composer-ring,var(--primary)) !important;
  box-shadow:inset 0 0 0 1px var(--dt-composer-ring,var(--primary)) !important;
}
[data-chat-surface]:has([data-sora-tile]) .discovery-landing-greeting {
  color:var(--dt-foreground,var(--foreground));
}
[data-chat-surface]:has([data-sora-tile]) .discovery-landing-greeting .discovery-landing-heading {
  background-color:color-mix(in srgb,var(--theme-card-seed,var(--card)) 90%,transparent);
  padding:8px 15px;
  border-radius:14px;
  max-width:100%;
  box-sizing:border-box;
}
/* The Portal fence and its pre are transparent by design. Paint the card
   itself and stand-alone code chips, not just Streamdown's outer wrapper. */
[data-chat-surface]:has([data-sora-tile]) [data-slot="composer-bounds"] [data-slot="code-card"] {
  transition-property:box-shadow;
}
[data-chat-surface]:has([data-sora-tile]) [data-slot="composer-bounds"] :is([data-slot="code-card"],[data-slot="aui_user-inline-code"],.aui-md :not(pre) > code,pre:not([data-slot="code-card"] pre),table,[data-streamdown="table"]),
[data-chat-surface]:has([data-sora-tile]) [data-slot="composer-surface"] {
  background-color:var(--theme-card-seed,var(--card)) !important;
}`
function readingLayer(surface,bounds){
  const behind=document.createElement('canvas')
  behind.setAttribute('aria-hidden','true');behind.dataset.soraBehind=''
  Object.assign(behind.style,{position:'absolute',pointerEvents:'none',zIndex:'-1',opacity:'.10',display:'none'})
  bounds.appendChild(behind)
  let rail=null,editor=null
  // Only the translucent body is sampled. The foreground still advances at
  // full simulation speed so bank/cursor collisions do not lose frames.
  let last=-Infinity,shape='',target=null
  const hide=()=>{
    if(behind.style.display!=='none')behind.style.display='none'
    if(behind.dataset.soraBehind)behind.dataset.soraBehind=''
    last=-Infinity;shape=''
  }
  function measure(tile,rect,ledge,kind){
    const snow=kind==='snow'||kind==='mixed'

    if(!editor?.isConnected||!surface.contains(editor))editor=surface.querySelector('[data-slot="composer-surface"]')
    if(!rail?.isConnected||!bounds.contains(rail))rail=bounds.querySelector('[data-slot="aui_thread-content"]')
    const e=editor?.getBoundingClientRect(), col=tile.landing?null:rail?.getBoundingClientRect()
    const left=Math.max(rect.left,(col?.width?col.left:ledge.x)-8),right=Math.min(rect.right,(col?.width?col.right:ledge.x+ledge.width)+8)
    const top=rect.top,bottom=Math.min(rect.bottom,ledge.y),width=right-left,height=bottom-top
    const hasBody=!tile.landing&&width>0&&height>0
    const box=e?.width&&e?.height?e:{left:ledge.x-8,top:ledge.y+1,width:ledge.width+16,height:Math.max(0,rect.bottom-ledge.y-1)}
    function eraseEditor(c){
      const y=Math.max(ledge.y+1,box.top)
      c.clearRect(box.left,y,box.width,Math.max(0,box.top+box.height-y))
      if(box.top>ledge.y+2)c.clearRect(ledge.x-8,ledge.y+1,ledge.width+16,box.top-ledge.y)
    }
    const skip=tile.scrolledUp||tile.quietReading
    const now=performance.now(),key=[snow,left,right,top,bottom,rect.left,rect.width,rect.height,tile.width,tile.height].join('|')
    const changed=key!==shape
    const refresh=hasBody&&!skip&&(changed||now-last>=80||now<last)
    // Full masks still run every frame. Omit only strokes strictly inside an
    // area that will be cleared without a new copy, never the border impacts.
    const occluded=hasBody&&!refresh?{left,right,top,bottom}:null
    function under(c){
      eraseEditor(c)
      if(!hasBody){hide();return}
      // Draw only the incoming particles behind the conversation column, before
      // its text and glass surfaces. Cursor and edge impacts are painted later.
      if(skip)hide()
      else if(refresh){
        const dx=rect.width/tile.width,dy=rect.height/tile.height
        const scale=Math.min(.66,Math.sqrt(312000/(width*height)))
        const W=Math.max(1,Math.round(width*scale)),H=Math.max(1,Math.round(height*scale))
        if(behind.width!==W)behind.width=W
        if(behind.height!==H)behind.height=H
        target??=behind.getContext('2d')
        if(target){
          const sx=c.canvas.width/window.innerWidth,sy=c.canvas.height/window.innerHeight
          target.clearRect(0,0,W,H);target.drawImage(c.canvas,left*sx,top*sy,width*sx,height*sy,0,0,W,H)
          if(changed){
            const style=behind.style
            style.opacity=snow?'.68':'.10'
            behind.dataset.soraBehind=snow?'snow':''
            style.left=(left-rect.left)/dx+'px';style.top='0';style.width=width/dx+'px';style.height=height/dy+'px';style.display='block'
          }
          shape=key;last=now
        }else hide()
      }
      c.clearRect(left,top,width,height+1)
    }
    return {under,eraseEditor,occluded}
  }
  return {measure,hide,remove:()=>behind.remove()}
}