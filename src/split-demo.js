;(() => {
  const stage = document.getElementById('stage')
  const divider = document.getElementById('divider')
  const ratio = document.getElementById('ratio')
  const scene = document.getElementById('scene')
  const description = document.getElementById('mode-description')
  const buttons = [...document.querySelectorAll('[data-mode-button]')]
  const panorama = document.getElementById('panorama')
  const left = document.getElementById('left-print')
  const right = document.getElementById('right-print')
  const mounts = { unified: [panorama], tiled: [left, right] }
  const prints = new Map()
  // A fixed sunset composition, not the device clock or actual weather.
  const clock = { day: true, p: .92, glow: .68, light: .66, dawn: false }
  const sceneIndex = new Map(SCENES.map(([kind], index) => [kind, index]))
  const min = Number(divider.getAttribute('aria-valuemin'))
  const max = Number(divider.getAttribute('aria-valuemax'))
  let split = Number(divider.getAttribute('aria-valuenow'))
  let mode = null, variant = sceneIndex.get('mill'), frame = null, drag = null

  scene.replaceChildren(...SCENES.map(([kind, label]) => new Option(label, kind)))
  scene.value = 'mill'

  function draw() {
    frame = null
    document.querySelector('.note').textContent = sceneTips[variant]
    for (const [mount, print] of prints) {
      const w = mount.clientWidth, h = mount.clientHeight
      if (!w || !h || (print.w === w && print.h === h && print.variant === variant)) continue
      const [kind, , tone] = SCENES[variant]
      let part = null
      const H = paintSky(print.sky, w, h, {
        clock, weather: null, dark: true, variant, landing: true,
        base: PACK[tone].darkColors.background, live: item => { part = item }
      })
      print.brush.update({ enabled: !!H, height: h, empty: true, w, H, kind, day: clock.day, strength: 1 }, part)
      Object.assign(print, {w, h, variant})
    }
  }

  function scheduleDraw() {
    if (frame === null) frame = requestAnimationFrame(draw)
  }

  function setMode(next) {
    if (next === mode) return
    for (const [mount, print] of prints) {
      print.brush.dispose()
      print.sky.remove()
      mount.hidden = true
    }
    prints.clear()
    for (const mount of mounts[next]) {
      const sky = document.createElement('canvas')
      sky.className = 'sky'
      mount.append(sky)
      mount.hidden = false
      prints.set(mount, { sky, brush: livingPrint(sky, true) })
    }
    mode = stage.dataset.mode = next
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.modeButton === next))
    description.textContent = next === 'unified' ? '두 세션을 가로지르는 한 풍경' : '같은 풍경을 세션마다 따로 표시'
    scheduleDraw()
  }

  function setSplit(value) {
    const next = Math.min(max, Math.max(min, Math.round(value)))
    if (next === split) return
    split = next
    stage.style.setProperty('--split', `${split}%`)
    divider.setAttribute('aria-valuenow', String(split))
    divider.setAttribute('aria-valuetext', `왼쪽 ${split}%, 오른쪽 ${100 - split}%`)
    ratio.textContent = `${split} / ${100 - split}`
    if (mode === 'tiled') scheduleDraw()
  }

  divider.addEventListener('pointerdown', event => {
    if (drag || !event.isPrimary || event.button !== 0) return
    const r = stage.getBoundingClientRect()
    drag = { id: event.pointerId, offset: event.clientX - r.left - r.width * split / 100 }
    divider.setPointerCapture(event.pointerId)
    divider.dataset.dragging = ''
  })
  function moveDivider(event) {
    if (drag?.id !== event.pointerId) return
    const r = stage.getBoundingClientRect()
    if (r.width) setSplit(100 * (event.clientX - r.left - drag.offset) / r.width)
  }
  divider.addEventListener('pointermove', moveDivider)
  divider.addEventListener('pointerup', moveDivider)
  divider.addEventListener('lostpointercapture', event => {
    if (drag?.id !== event.pointerId) return
    drag = null
    delete divider.dataset.dragging
  })
  divider.addEventListener('keydown', event => {
    let next
    switch (event.key) {
      case 'ArrowLeft': case 'ArrowDown': next = split - 1; break
      case 'ArrowRight': case 'ArrowUp': next = split + 1; break
      case 'PageDown': next = split - 10; break
      case 'PageUp': next = split + 10; break
      case 'Home': next = min; break
      case 'End': next = max; break
      default: return
    }
    event.preventDefault()
    setSplit(next)
  })
  for (const button of buttons) button.addEventListener('click', () => setMode(button.dataset.modeButton))
  scene.addEventListener('change', () => {
    if (!sceneIndex.has(scene.value)) return
    variant = sceneIndex.get(scene.value)
    scheduleDraw()
  })
  const layout = new ResizeObserver(scheduleDraw)
  layout.observe(stage)
  window.addEventListener('pagehide', event => {
    if (event.persisted) return
    layout.disconnect()
    if (frame !== null) cancelAnimationFrame(frame)
    for (const {brush} of prints.values()) brush.dispose()
    prints.clear()
  })
  setMode('unified')
})()