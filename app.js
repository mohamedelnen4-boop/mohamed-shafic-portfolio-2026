const routes = Array.from(document.querySelectorAll('.route'))

function render(){
  const hash = (location.hash || '#/').replace(/^#\/?/, '')
  const name = hash || 'home'
  let found = false
  routes.forEach(function(s){
    const match = s.dataset.route === name
    s.classList.toggle('show', match)
    if (match) found = true
  })
  if (!found) {
    const home = document.querySelector('[data-route="home"]')
    if (home) home.classList.add('show')
  }
  document.querySelectorAll('[data-nav]').forEach(function(a){
    const key = a.dataset.nav
    const active = (name === key) || (key === 'work' && (name === 'graphic' || name.indexOf('project/') === 0 || name.indexOf('work/') === 0))
    a.classList.toggle('on', active)
  })
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
}

window.addEventListener('hashchange', render)
render()

const filters = document.getElementById('filters')
if (filters) {
  filters.addEventListener('click', function(e){
    const btn = e.target.closest('button')
    if (!btn) return
    filters.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b === btn) })
    const cat = btn.dataset.f
    document.querySelectorAll('#work-grid .card').forEach(function(c){
      c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none'
    })
  })
}

const gfilters = document.getElementById('g-filters')
if (gfilters) {
  const empty = document.getElementById('g-empty')
  const apply = function(cat){
    const names = ['logo','social','print','cards','profiles']
    const ids = {logo:'g-grid', social:'g-social', print:'g-print', cards:'g-cards', profiles:'g-profiles'}
    names.forEach(function(k){
      const el = document.getElementById(ids[k])
      if (el) el.hidden = k !== cat
    })
    if (empty) empty.hidden = names.indexOf(cat) !== -1
  }
  gfilters.addEventListener('click', function(e){
    const btn = e.target.closest('button')
    if (!btn) return
    gfilters.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b === btn) })
    apply(btn.dataset.g)
  })
  apply('logo')
}

document.querySelectorAll('[data-scroll]').forEach(function(a){
  a.addEventListener('click', function(e){
    e.preventDefault()
    const id = a.dataset.scroll
    const go = function(){ const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
    if ((location.hash || '#/') !== '#/') { location.hash = '#/'; setTimeout(go, 90) }
    else go()
  })
})

;(function(){
  const aboutLink = document.querySelector('.nav a[data-scroll="about"]')
  const homeLink = document.querySelector('.nav a[data-nav="home"]')
  if (!aboutLink || !homeLink) return
  function spy(){
    const homeShown = document.querySelector('.route[data-route="home"].show')
    if (!homeShown) { aboutLink.classList.remove('on'); return }
    const about = document.getElementById('about')
    const on = !!about && about.getBoundingClientRect().top <= window.innerHeight * 0.6
    homeLink.classList.toggle('on', !on)
    aboutLink.classList.toggle('on', on)
  }
  window.addEventListener('scroll', spy, { passive: true })
  window.addEventListener('resize', spy)
  window.addEventListener('hashchange', function(){ setTimeout(spy, 80) })
  spy()
})()

;(function(){
  const poster = document.getElementById('reel-poster')
  const btn = document.getElementById('reel-play')
  const img = document.getElementById('reel-img')
  const audio = document.getElementById('reel-audio')
  const note = document.getElementById('reel-note')
  if (!poster || !btn || !img || !audio) return
  const idle = 'Tap to play · 0:50 · sound on'
  function reset(){
    img.src = 'assets/aqd-poster.webp'
    btn.style.display = 'flex'
    note.textContent = idle
  }
  btn.addEventListener('click', function(e){
    e.preventDefault()
    e.stopPropagation()
    img.src = 'assets/aqd-reel.webp?play=' + Date.now()
    btn.style.display = 'none'
    note.textContent = 'Playing · 0:50'
    audio.currentTime = 0
    audio.play()
  })
  poster.addEventListener('click', function(){
    if (audio.paused || audio.ended) return
    audio.pause()
    reset()
  })
  audio.addEventListener('ended', reset)
  window.addEventListener('hashchange', function(){
    if (!audio.paused) audio.pause()
    reset()
  })
})()
