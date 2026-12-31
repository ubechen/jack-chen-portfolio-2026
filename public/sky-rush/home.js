(() => {
  'use strict'
  const one = selector => document.querySelector(selector)
  const all = selector => [...document.querySelectorAll(selector)]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const nav = one('nav')
  const menu = one('.menu')
  const dialog = one('dialog')
  const film = one('#film')

  // Carry the two public photo codes through to the game's existing opt-in metrics.
  const query = new URLSearchParams(location.search)
  const origin = query.get('utm_content')
  if (query.get('utm_source') === 'photo' && query.get('utm_medium') === 'qr'
      && ['garage', 'explore'].includes(origin)) {
    for (const link of all('a.cta')) {
      const url = new URL(link.href)
      url.search = new URLSearchParams({utm_source:'photo',utm_medium:'qr',utm_content:origin})
      link.href = url.href
    }
  }
  const icon = (button, id) => button.querySelector('use').setAttribute('href', '#' + id)
  function expand(open) {
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? '關閉導覽' : '展開導覽')
    icon(menu, open ? 'close' : 'menu')
  }
  menu.addEventListener('click', () => expand(menu.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) expand(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      expand(false)
      menu.focus()
    }
  })
  nav.addEventListener('focusout', e => {
    if (!nav.contains(e.relatedTarget) && e.relatedTarget !== menu) expand(false)
  })

  // Independent groups, with arrow navigation as well as touch and keyboard activation.
  function choose(attr, callback) {
    const buttons = all('button[data-' + attr + ']')
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)))
        callback(button.dataset[attr])
      })
      button.addEventListener('keydown', e => {
        if (!['ArrowRight','ArrowLeft'].includes(e.key)) return
        e.preventDefault()
        const next = buttons[(index + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length]
        next.focus({preventScroll: true})
        next.click()
      })
    })
  }
  const cars = {F40:'紅色 F40', GC8:'藍色拉力塗裝 GC8', Revuelto:'綠色 LB744', Taxi:'黃色 SKY RUSH 計程車'}
  const model = one('.model')
  const lead = one('#lead')
  let request = 0
  const imageReady = async filename => {
    const image = new Image()
    image.src = 'assets/' + filename + '.webp'
    await image.decode()
    return image.src
  }
  const lights = one('#lights')
  let selectedCar = 'F40', illuminated = true
  async function showCar() {
    const current = ++request
    const car = selectedCar
    const switching = model.dataset.car !== car
    const source = await imageReady(car + (illuminated ? '' : '-off'))
    if (current !== request) return
    if (car === 'F40' && !switching && !reduce.matches) {
      // Frame-accurate pop-up positions captured with the game's headlight rig.
      const frames = await Promise.all(Array.from({length:7}, (_,i) => imageReady('F40-lift' + (i+1))))
      if (!illuminated) frames.reverse()
      if (current !== request) return
      model.setAttribute('data-dark','')
      for (const src of frames) {
        if (current !== request) return
        lead.src = src
        await new Promise(resolve => setTimeout(resolve, 34))
      }
    }
    if (current !== request) return
    lead.src = source
    lead.alt = cars[car] + (illuminated ? '，頭燈開啟' : '，頭燈關閉')
    model.dataset.car = car
    model.toggleAttribute('data-dark', !illuminated)
    if (switching && !reduce.matches) {
      model.animate([{translate:'-4% 0',opacity:.18},{translate:'0 0',opacity:1}],
                    {duration:440,easing:'cubic-bezier(.16,.7,.28,1)'})
    }
  }
  choose('lead', car => {
    selectedCar = car
    showCar()
  })
  lights.addEventListener('click', () => {
    illuminated = !illuminated
    lights.setAttribute('aria-pressed', String(illuminated))
    showCar()
  })

  const clip = one('#clip')
  const motion = one('#motion')
  const reels = {
    race: ['雙車競賽', one('.description').textContent],
    garage: ['車庫賞車','挑一台小黃，換上自己喜歡的車牌。繞到車尾，再打開車門，看看車內的執業登記證上寫了什麼。'],
    tune: ['改裝零件','替大安分局的 020 換一套輪圈，選尺寸、挑卡鉗顏色。拍照前，還可以把車身降到藏輪的高度。'],
    photo: ['自由攝影','把車停在圓山觀景台。等一場日落，調好焦距，換個位置，和喜歡的車拍張合照。']
  }
  let selected = 'race', inView = false, manualPause = reduce.matches
  const reflectMotion = () => {
    motion.setAttribute('aria-label', clip.paused ? '播放片段' : '暫停片段')
    icon(motion, clip.paused ? 'triangle' : 'pause')
  }
  function updateClip() {
    if (inView && !manualPause && !dialog.open && !document.hidden) {
      if (!clip.getAttribute('src')) clip.src = 'assets/' + selected + '.mp4?v=07-score-qr'
      clip.play().catch(reflectMotion)
    } else clip.pause()
  }
  clip.addEventListener('play', reflectMotion)
  clip.addEventListener('pause', reflectMotion)
  motion.addEventListener('click', () => {
    manualPause = !clip.paused
    updateClip()
  })
  choose('reel', key => {
    selected = key
    clip.pause()
    clip.removeAttribute('src')
    clip.poster = 'assets/' + key + '.jpg?v=07-score-qr'
    clip.setAttribute('aria-label', reels[key][0] + '的遊戲畫面')
    one('.description').textContent = reels[key][1]
    clip.load()
    updateClip()
  })
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    updateClip()
  }, {threshold:0.06}).observe(clip)
  document.addEventListener('visibilitychange', updateClip)
  reduce.addEventListener('change', e => {
    if (e.matches) {manualPause = true; updateClip()}
  })

  // Restrict the video context menu only. Links, text and controls keep normal browser behaviour.
  for (const video of [film, clip]) {
    video.addEventListener('contextmenu', e => e.preventDefault())
    video.addEventListener('dragstart', e => e.preventDefault())
  }
  const cinema = one('.cinema')
  const play = one('#play-film')
  const seek = one('#seek')
  const sound = one('#sound')
  const volume = one('#volume')
  const full = one('#expand-film')
  const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')
  function buttonState(button, label, glyph) {
    button.title = label
    button.setAttribute('aria-label', label)
    icon(button, glyph)
  }
  function showTime() {
    const time = clock(film.currentTime)
    one('#time').textContent = time
    seek.value = film.currentTime
    seek.setAttribute('aria-valuetext', time + ' / ' + one('#duration').textContent)
  }
  function showPlayback() {
    buttonState(play, film.ended ? '重新播放' : film.paused ? '播放' : '暫停', film.paused ? 'triangle' : 'pause')
  }
  function toggleFilm() {
    if (film.paused) film.play().catch(showPlayback)
    else film.pause()
  }
  function showVolume() {
    const silent = film.muted || !film.volume
    volume.value = silent ? 0 : film.volume
    buttonState(sound, silent ? '開啟聲音' : '靜音', silent ? 'quiet' : 'speaker')
  }
  function showSize() {
    const expanded = document.fullscreenElement === cinema || dialog.classList.contains('wide')
    buttonState(full, expanded ? '離開全螢幕' : '全螢幕', expanded ? 'shrink' : 'enlarge')
  }
  film.addEventListener('loadedmetadata', () => {
    if (!Number.isFinite(film.duration)) return
    seek.max = film.duration
    seek.disabled = false
    one('#duration').textContent = clock(film.duration)
    showTime()
  })
  for (const event of ['play','pause','ended']) film.addEventListener(event, showPlayback)
  film.addEventListener('timeupdate', showTime)
  film.addEventListener('volumechange', showVolume)
  film.addEventListener('click', toggleFilm)
  play.addEventListener('click', toggleFilm)
  seek.addEventListener('input', () => { film.currentTime = Number(seek.value) })
  sound.addEventListener('click', () => {
    if (!film.volume) {
      film.volume = 1
      film.muted = false
    } else film.muted = !film.muted
  })
  volume.addEventListener('input', () => {
    film.volume = Number(volume.value)
    film.muted = !film.volume
  })
  // iPhones that cannot expand a container use the system movie player.
  const canExpand = document.fullscreenEnabled && cinema.requestFullscreen
  function fitWindow(fit) {
    dialog.classList.toggle('wide', fit)
    showSize()
  }
  full.addEventListener('click', async () => {
    if (document.fullscreenElement === cinema) return document.exitFullscreen()
    if (dialog.classList.contains('wide')) return fitWindow(false)
    try {
      if (canExpand) return await cinema.requestFullscreen()
      if (film.readyState && film.webkitEnterFullscreen) return film.webkitEnterFullscreen()
    } catch {
      // Some browsers deny fullscreen for a modal. Keep controls usable in the viewport.
    }
    if (dialog.open) fitWindow(true)
  })
  dialog.addEventListener('cancel', e => {
    if (dialog.classList.contains('wide')) {
      e.preventDefault()
      fitWindow(false)
    }
  })
  document.addEventListener('fullscreenchange', showSize)
  dialog.addEventListener('keydown', e => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.target.matches('input')) return
    if (e.key === 'k' || (e.key === ' ' && !e.target.matches('button'))) toggleFilm()
    else if (e.key === 'm') sound.click()
    else if (e.key === 'f') full.click()
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      if (film.readyState) film.currentTime = Math.max(0, Math.min(film.duration, film.currentTime + (e.key === 'ArrowRight' ? 5 : -5)))
    } else return
    e.preventDefault()
  })
  showPlayback()
  showVolume()
  showSize()
  film.controls = false
  one('.transport').hidden = false

  // Request the full trailer only on user interaction.
  one('.watch').addEventListener('click', () => {
    dialog.showModal()
    updateClip()
    if (!film.getAttribute('src')) film.src = 'assets/SKY-RUSH-07.mp4?v=07-score-qr'
    play.focus({preventScroll:true})
    film.play().catch(showPlayback)
  })
  one('.close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
  dialog.addEventListener('close', () => {
    fitWindow(false)
    film.pause()
    updateClip()
  })

  const stage = one('.stage')
  const split = one('#split')
  const real = one('.real')
  const game = one('.game')
  const nameFor = code => code === 'Taxi' ? '計程車' : code
  function reveal() {
    const percentage = split.valueAsNumber
    stage.style.setProperty('--at', percentage + '%')
    split.setAttribute('aria-valuetext','模型實拍 ' + percentage + '%，遊戲畫面 ' + (100-percentage) + '%')
    one('.tag.left').style.opacity = percentage < 20 ? '0' : '1'
    one('.tag.right').style.opacity = percentage > 80 ? '0' : '1'
  }
  split.addEventListener('input', reveal)
  reveal()
  let comparison = 0
  choose('match', async car => {
    const current = ++comparison
    const [photo, render] = await Promise.all([imageReady(car + '-model'),imageReady(car + '-game')])
    if (current !== comparison) return
    const name = nameFor(car)
    stage.dataset.match = car
    real.src = photo
    real.alt = '實體 ' + name + ' 模型車'
    game.src = render
    game.alt = '遊戲裡的 ' + name
    one('#match-name').textContent = name
    split.setAttribute('aria-label', name + ' 模型實拍顯示比例')
    split.value = '50'
    reveal()
  })
})()
