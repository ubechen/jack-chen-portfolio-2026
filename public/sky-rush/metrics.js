// Share the game's opt-in on this origin. Do not load Google on previews or embeds.
(() => {
  if (location.origin !== 'https://taiyun.design' || window.top !== window.self) return
  const id = 'G-JG20116BZ7'
  const key = 'jack-campus.metrics.v1'
  const panel = document.querySelector('#statistics')
  const settings = document.querySelector('#settings')
  const choices = panel.querySelectorAll('button')
  const canonical = new URL('./', location.href)
  const game = new URL('../play-lab/', canonical)
  const page = {page_location: canonical.href, page_title: document.title, page_referrer: ''}
  try { page.page_referrer = new URL(document.referrer).origin } catch { /* direct visit */ }
  const params = new URLSearchParams(location.search)
  const photo = params.get('utm_content')
  if (params.get('utm_source') === 'photo' && params.get('utm_medium') === 'qr' &&
      ['garage', 'explore'].includes(photo)) {
    Object.assign(page, {campaign_source: 'photo', campaign_medium: 'qr',
      campaign_name: 'sky_rush', campaign_content: photo})
  }
  let active = false
  let initialized = false
  function tag() {
    try { (window.dataLayer ??= []).push(arguments) } catch { /* blocked tag */ }
  }
  function display(open) {
    panel.hidden = !open
    settings.setAttribute('aria-expanded', String(open))
  }
  function apply(value) {
    active = value === 'yes'
    window['ga-disable-' + id] = !active
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.value === value)))
    display(!active && value !== 'no')
    if (!active) {
      try { localStorage.removeItem(key + '.player') } catch { /* private browsing */ }
      return
    }
    if (initialized) return
    initialized = true
    tag('js', new Date())
    tag('config', id, {...page, send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false})
    tag('event', 'page_view', page)
    const script = document.createElement('script')
    script.async = true
    script.referrerPolicy = 'strict-origin'
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    try { document.head.append(script) } catch { /* navigation still works */ }
  }
  function sync() {
    let value
    try { value = localStorage.getItem(key) } catch { /* require a choice in this tab */ }
    apply(value)
  }
  settings.hidden = false
  settings.onclick = () => {
    const footer = settings.closest('footer')
    const reopen = panel.hidden || panel.nextElementSibling !== footer
    footer.before(panel)
    display(reopen)
    if (reopen) choices[0].focus()
  }
  choices.forEach(button => {
    button.onclick = () => {
      try { localStorage.setItem(key, button.value) } catch { /* this document only */ }
      apply(button.value)
      if (panel.nextElementSibling.tagName === 'FOOTER') settings.focus({preventScroll: true})
    }
  })
  addEventListener('pageshow', event => { if (event.persisted) sync() })
  addEventListener('storage', event => { if (!event.key || event.key === key) sync() })
  sync()

  // Only stable controls, catalog codes and route IDs. Never forward a raw link or visitor ID.
  const slots = {start: 'hero', raceLink: 'race', customize: 'customize', explore: 'explore'}
  const codes = new Set([...document.querySelectorAll('.fleet a')].map(a => new URL(a.href).searchParams.get('car')))
  function launch(event) {
    if (!active || event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return
    const link = event.target.closest('a[href]')
    if (!link) return
    const target = new URL(link.href)
    if (target.origin !== game.origin || target.pathname !== game.pathname) return
    const slot = slots[link.id] || (link.closest('.fleet') ? 'collection' : 'story')
    const fields = {...page, entry: 'intro_' + slot, transport_type: 'beacon'}
    const car = target.searchParams.get('car')
    const course = target.searchParams.get('course')
    if (codes.has(car)) fields.car_code = car
    if (['exhibit', 'outer', 'city'].includes(course)) fields.course = course
    tag('event', 'sky_launch', fields)
  }
  document.addEventListener('click', launch)
  document.addEventListener('auxclick', launch)
})()
