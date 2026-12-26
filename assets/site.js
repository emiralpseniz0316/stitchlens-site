'use strict'
const menus = document.querySelectorAll('.tools details')
document.addEventListener('click', e => {
  for (const menu of menus) if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') for (const menu of menus) if (menu.open) {
    menu.open = false
    menu.querySelector('summary').focus()
  }
})
const previews = document.querySelectorAll('.steps details')
const image = document.querySelector('.featureDevice .screen img')
for (const item of previews) item.addEventListener('toggle', () => {
  if (!item.open) return
  for (const other of previews) if (other !== item) other.open = false
  image.src = item.dataset.img
  image.alt = item.dataset.alt
})
const video = document.querySelector('video')
if (video) {
  const steps = Array.from(document.querySelectorAll('button[data-time]'))
  const start = steps.map(el => Number(el.dataset.time))
  const repeat = document.querySelector('#repeat')
  const speed = document.querySelector('#speed')
  let selected = 0
  let looping = false
  function show(i) {
    if (selected === i) return
    steps[selected].removeAttribute('aria-current')
    selected = i
    const item = steps[i]
    item.setAttribute('aria-current', 'step')
    document.querySelector('#count').textContent = String(i+1)
    document.querySelector('#stepname').textContent = item.querySelector('strong').textContent
    document.querySelector('#caption').textContent = item.querySelector('small').textContent
  }
  function play(i) {
    show(i)
    video.currentTime = start[i]
    video.play().catch(() => { /* Native controls remain available. */ })
  }
  steps.forEach((item,i) => item.addEventListener('click', () => {
    play(i)
    if (video.getBoundingClientRect().top < -30) video.scrollIntoView({block:'start'})
  }))
  function sync() {
    const t = video.currentTime
    if (looping && t >= (start[selected+1] ?? video.duration)) {
      if (!video.ended) video.currentTime = start[selected]
    } else if (!looping) {
      let step = 0
      while (step + 1 < start.length && start[step+1] <= t) step++
      show(step)
    }
  }
  video.addEventListener('timeupdate',sync)
  video.addEventListener('ended',() => { if (looping) play(selected) })
  repeat.addEventListener('click', () => {
    looping = !looping
    repeat.setAttribute('aria-pressed', String(looping))
    if (looping) play(selected)
  })
  speed.addEventListener('change', () => {
    video.defaultPlaybackRate = video.playbackRate = Number(speed.value)
  })
}
