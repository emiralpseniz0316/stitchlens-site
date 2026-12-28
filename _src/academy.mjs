// The first nine lessons include the complete video. Later lessons have a
// timed excerpt followed by the remaining instructions in reading order.
const number = n => String(n).padStart(2, '0')
const clock = seconds => {
  const s = Math.round(seconds)
  return Math.floor(s / 60) + ':' + number(s % 60)
}
export function academy({list, labels, c, icon, esc, assets, link, shop, at}) {
  const ref = i => number(i+1)
  const premium = l => l.textSteps.length > 0
  const duration = l => (premium(l) ? labels.preview+' · ' : '') + clock(l.duration)
  const image = l => assets+'lessons/'+l.id+'.webp'
  const poster = l => `<img src="${image(l)}" loading="lazy" width="860" height="559" alt="">`
  const card = i => {
    const l=list[i]
    return `<a class="lesson" href="${link(i)}"><div class="thumb">${poster(l)}<span>${icon('play')}</span><small>${duration(l)}</small></div><h3>${esc(l.headline)} ${icon('arrow')}</h3></a>`
  }
  const catalog = (title,start,end) => {
    const links=list.slice(start,end).map((l,n)=>`<a class="topic" href="${link(n+start)}"><span>${ref(n+start)}</span>${poster(l)}<span>${esc(l.title)}</span><small>${clock(l.duration)}</small>${icon('arrow')}</a>`).join('')
    return `<details class="chapter"><summary>${icon(start===9?'star':'books')}<span>${title}</span><small>${end-start}</small>${icon('down')}</summary><div class="topicList">${links}</div></details>`
  }
  function library() {
    return `<p class="desc">${labels.intro}</p>
<div class="lessons">${[0,1,2].map(card).join('')}</div>
<div class="chapters">${catalog(labels.basics,3,9)}${catalog(labels.advanced,9,19)}</div>`
  }
  function guide(i) {
    const l=list[i], advance=premium(l)
    const clip = assets+'lessons/'+l.id+'.mp4'
    const steps = l.steps.map(([time,h,b],n)=>`<li id="step-${n+1}"><button type="button" data-time="${time}" ${n===0?'aria-current="step"':''}><span>${clock(time)}</span><strong>${esc(h)}</strong><small>${esc(b)}</small></button></li>`).join('')
    const rest = l.textSteps.map(([h,b],k)=>`<li id="step-${l.steps.length+k+1}"><strong>${esc(h)}</strong><p>${esc(b)}</p></li>`).join('')
    const written = advance ? `<section id="written" class="written"><h2>${labels.written}</h2><ol start="${l.steps.length+1}">${rest}</ol></section>` : ''
    const note = advance ? `<div class="clipNote">${icon('film')}<p>${labels.premium} <a href="${shop}">App Store ${icon('away')}</a></p></div>` : ''
    const nearby = i<list.length-2 ? [i+1,i+2] : i===17 ? [18,16] : [13,14]
    return `<section class="wrap guide"><div class="crumb"><a class="back" href="${at}#academy">← ${c.nav[1]}</a><span>${labels.lesson} ${ref(i)} / ${list.length}</span></div>
<h1>${esc(l.headline)}</h1><p class="desc">${esc(l.description)}</p>
<div class="lessonMeta"><span>${advance ? labels.advanced : labels.level}</span> ${advance ? labels.preview : labels.full} · ${clock(l.duration)}${advance?`<a href="#written">${labels.written} ↓</a>`:''}</div>
<div class="tutorial"><div class="viewer"><video playsinline controls preload="none" poster="${image(l)}" width="960" height="624" aria-label="${esc(l.title)} · ${advance ? labels.preview : labels.full}" src="${clip}"></video>
<div class="now"><span>${advance ? labels.preview+' · ' : ''}${c.cta[6]} <b id="count">1</b> / ${l.steps.length}</span>
<h2 id="stepname">${esc(l.steps[0][1])}</h2><p id="caption">${esc(l.steps[0][2])}</p>
<div class="player"><label>${c.cta[7]} <select id="speed">${[0.5,0.75,1,1.25].map(v=>`<option value="${v}" ${v===1?'selected':''}>${v}×</option>`).join('')}</select></label><button type="button" id="repeat" aria-pressed="false">${icon('repeat')}${c.cta[8]}</button></div></div>${note}</div>
<div class="directions"><ol aria-label="${labels.videoSteps}">${steps}</ol>${written}</div></div>
<div class="related"><div class="moreGuides"><h2>${labels.next}</h2><a class="back" href="${at}#academy">${c.cta[5]} ${icon('arrow')}</a></div><div class="lessons">${nearby.map(card).join('')}</div></div></section>`
  }
  return {library,guide}
}
