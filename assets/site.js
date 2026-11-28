// POE Tracker site: the demo Corner panel, the path down the page, and the download buttons.
(() => {
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]

  // ---------- the demo: a sample Tree spec drawn by the app's own MiniTree ----------
  const T = window.DEMO_TREE ?? (typeof DEMO_TREE !== 'undefined' ? DEMO_TREE : null)
  const stage = $('[data-demo-stage]')
  if (T && typeof MiniTree !== 'undefined' && stage) {
    const byId = Object.fromEntries(T.nodes.map(n => [n.id, n]))
    const spec = T.order                       // class start first, then the spec in order
    const NEXT = 5, START_TAKEN = T.nodes.filter(n => n.s === 'alloc').length
    let taken = START_TAKEN
    const cam = MiniTree.camera(1)
    const take = $('[data-demo-take]'), reset = $('[data-demo-reset]'), log = $('[data-demo-log]')
    const count = $('[data-demo-count]'), bar = $('[data-demo-bar]'), legend = $('[data-demo-legend]')
    const total = spec.length - 1              // the class start isn't a point

    function view() {
      const pos = Object.fromEntries(spec.map((id, k) => [id, k]))
      const nodes = T.nodes.map(n => {
        const k = pos[n.id]
        if (k === undefined) return { ...n, s: 'other', i: undefined }
        if (k < taken) return { ...n, s: 'alloc', i: undefined }
        if (k < taken + NEXT) return { ...n, s: 'next', i: k - taken + 1 }
        return { ...n, s: 'plan', i: undefined }
      })
      return { nodes, edges: T.edges, pending: [] }
    }
    function render() {
      stage.innerHTML = MiniTree.draw(view(), 392, 0.72, cam, { label: 'Demo Mini-tree: a sample Marauder Tree spec with the next points numbered' })
      const done = taken - 1, left = Math.min(NEXT, spec.length - taken)
      count.textContent = `${done} / ${total}`
      bar.style.width = `${100 * done / total}%`
      const sw = MiniTree.swatch
      legend.innerHTML = left
        ? `<span>${sw('next')}next ${left}</span><span>${sw('taken')}taken</span><span>${sw('later')}later</span>`
        : `<span style="color:var(--alloc)">Spec complete</span>`
      take.disabled = !left
      reset.hidden = taken === START_TAKEN
    }
    const stamp = () => {
      const d = new Date(), p = n => String(n).padStart(2, '0')
      return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
    }
    take.addEventListener('click', () => {
      if (taken >= spec.length) return
      const n = byId[spec[taken]]
      taken++
      log.textContent = `${stamp()} Successfully allocated passive skill id: ${n.sid}, name: ${n.n}`
      log.classList.remove('fresh'); void log.offsetWidth; log.classList.add('fresh')
      render()
    })
    reset.addEventListener('click', () => {
      taken = START_TAKEN
      log.textContent = 'Waiting for a point…'
      log.classList.remove('fresh')
      render()
      take.focus()
    })
    // clicking a numbered badge in the tree takes the next point too
    stage.addEventListener('click', e => { if (e.target.closest('circle[data-id]') && e.target.getAttribute('fill') === 'var(--next)') take.click() })
    render()
  }

  // ---------- the path: nodes ahead are numbered, passed ones turn gold ----------
  const rail = $('.rail'), start = $('.hero .node.start')
  const nodes = $$('.step .node')
  const later = $('.rail .later'), nextLine = $('.rail .next'), takenLine = $('.rail .taken')
  const centre = el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 }
  let ticking = false
  function path() {
    ticking = false
    if (!rail || !start || !nodes.length) return
    const top = rail.getBoundingClientRect().top
    const y0 = centre(start) - top
    const ys = nodes.map(n => centre(n) - top)
    const line = innerHeight * 0.58
    let passed = 0
    nodes.forEach((n, k) => { if (centre(n) < line) passed = k + 1 })
    nodes.forEach((n, k) => {
      const isTaken = k < passed
      n.classList.toggle('taken', isTaken)
      if (isTaken) n.removeAttribute('data-n')
      else n.dataset.n = String(k - passed + 1)
    })
    const yTaken = passed ? ys[passed - 1] : y0
    later.style.top = `${y0}px`; later.style.height = `${ys[ys.length - 1] - y0}px`
    takenLine.style.top = `${y0}px`; takenLine.style.height = `${yTaken - y0}px`
    const yNext = passed < ys.length ? ys[passed] : yTaken
    nextLine.style.top = `${yTaken}px`; nextLine.style.height = `${yNext - yTaken}px`
    // two small points in each gap: taken behind the reader, blue on the way to the next node, planned beyond
    const stops = [y0, ...ys]
    if (!dots.length) for (let k = 0; k < (stops.length - 1) * SMALL; k++) { const d = document.createElement('i'); d.className = 'dot'; rail.append(d); dots.push(d) }
    dots.forEach((d, k) => {
      const gap = Math.floor(k / SMALL), f = (k % SMALL + 1) / (SMALL + 1)
      const y = stops[gap] + (stops[gap + 1] - stops[gap]) * f
      d.style.top = `${y}px`
      d.classList.toggle('taken', gap < passed)
      d.classList.toggle('ahead', gap === passed)
    })
  }
  const dots = [], SMALL = 2
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(path) } }
  addEventListener('scroll', queue, { passive: true })
  addEventListener('resize', queue)
  document.fonts?.ready.then(queue)
  path()

  // ---------- downloads: the visitor's system first, and direct links to the latest release ----------
  const ua = navigator.userAgent
  const os = /Windows/.test(ua) ? 'win' : /Android|iPhone|iPad/.test(ua) ? null : /Linux|X11/.test(ua) ? 'linux' : /Mac/.test(ua) ? 'mac' : null
  const label = { mac: 'macOS', win: 'Windows', linux: 'Linux' }
  const primary = $('[data-dl-primary]')
  if (os) {
    $(`.system[data-os="${os}"]`)?.classList.add('mine')
    primary.textContent = `Download for ${label[os]}`
  } else {
    primary.textContent = 'Download'
  }
  // GitHub's public API, no cookies or tracking: swap the release page for each file's direct link
  fetch('https://api.github.com/repos/rodgons/poe-tracker/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(rel => {
      $$('[data-version]').forEach(el => { el.textContent = rel.tag_name })
      for (const a of $$('[data-asset]')) {
        const asset = rel.assets.find(x => x.name.endsWith(a.dataset.asset))
        if (asset) a.href = asset.browser_download_url
      }
      const mine = os && $(`.system[data-os="${os}"] [data-asset]`)
      if (mine && mine.href.includes('/download/')) primary.href = mine.href
    })
    .catch(() => {})  // the release page links still work
})()
