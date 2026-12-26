import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import * as content from './copy.mjs'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const data=path=>JSON.parse(fs.readFileSync('_src/'+path+'.json','utf8'))
const lessons=data('lessons'),info=data('info')
const domain='https://emiralpseniz0316.github.io/stitchlens-site/'
const shop='https://apps.apple.com/app/id6850268985'
const languages=['tr','en','de','es','ja']
const locales={tr:'tr_TR',en:'en_US',de:'de_DE',es:'es_ES',ja:'ja_JP'}
const urls=[]
const dir=l=>l==='tr'?'':l+'/'
const route=(l,type)=>dir(l)+(type==='home'?'':Number.isInteger(type)?content[l].tutorials[type][2]+'/':type+'.html')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const glyph={
apple:'<path fill="currentColor" stroke="none" d="M17.07 1.04c.19 1.23-.39 2.65-1.21 3.64-.86 1.04-2.25 1.84-3.59 1.73-.18-1.36.5-2.74 1.27-3.59.85-.98 2.31-1.73 3.53-1.78ZM20.83 8.44c-.14.1-2.62 1.55-2.59 4.51.03 3.42 3.01 4.55 3.04 4.56-.04.11-.48 1.63-1.57 3.21-.94 1.37-1.91 2.74-3.46 2.77-1.52.04-2.01-.9-3.76-.9-1.74 0-2.29.87-3.73.94-1.49.06-2.64-1.49-3.58-2.86C3.23 17.86 1.74 12.7 3.72 9.26c.99-1.72 2.76-2.8 4.69-2.83 1.47-.03 2.86.99 3.75.99.9 0 2.59-1.22 4.37-1.04.75.03 2.86.31 4.3 2.06Z"/>',
play:'<path fill="currentColor" stroke="none" d="M7 4.9q0-2 1.9-1L21 11q1.6 1 0 2L9 20q-2 1-2-1z"/>',
arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
away:'<path d="M5 19 19 5M6 5h13v13"/>',
globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
down:'<path d="m6 9 6 6 6-6"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
check:'<path d="m4 12 5 5L20 6"/>',
books:'<path d="M2 4q5-2 10 1v16q-5-3-10-1zM22 4q-5-2-10 1v16q5-3 10-1z"/>',
film:'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3Z"/>',
lock:'<rect x="4" y="10" width="16" height="12" rx="4"/><path d="M7 10V7a5 5 0 1 1 10 0v3M12 15v2"/>',
star:'<path d="M10 2Q10 11 1 12Q10 12 10 22Q11 12 20 12Q10 11 10 2M19 1v6m-3-3h6"/>',
scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M1 12h22"/>',
grid:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18m6 0V3M3 9h18M3 15h18"/>',
note:'<path d="M5 4q0-1 2-1h10q2 0 2 2v16l-7-5-7 5Z"/><path d="M9 8h6M9 11h4"/>',
palette:'<path d="M12 22a10 10 0 1 1 0-20c11 0 14 14 3 13q-4-1-3 3t0 4Z"/><circle cx="7" cy="11" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="9" r="1"/>',
repeat:'<path d="m14 2 4 4-4 4M6 18a5 5 0 0 1 0-10M18 6H9m1 16-4-4 4-4m8-8a5 5 0 0 1 0 10M6 18h9"/>'}
const icon=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${glyph[n]}</svg>`
function page(lang,type){
const c=content[lang],home=type==='home',guide=Number.isInteger(type),current=route(lang,type),base=domain+current
const root='../'.repeat(current.split('/').length-1),assets=root+'assets/',at=root+dir(lang)
const lesson=lessons[lang][type],title=home?c.meta:(guide?c.tutorials[type][0]:type==='support'?c.nav[4]:c.policy)+' | StitchLens'
const desc=home?c.description:guide?c.tutorials[type][1]:type==='support'?c.help:info.privacy[lang].match(/class="lead">([^<]+)/)[1]
const brand=`<a class="brand" href="${at||'./'}"><img src="${assets}yarn.png" width="40" height="40" alt="">StitchLens</a>`
const dl=(label=c.cta[0],style='')=>`<a class="cta ${style}" href="${shop}" aria-label="${label.includes('App Store')?label:label+' · App Store'}">${icon('apple')}${label}</a>`
const links=['features','academy','premium','faq'].map((a,i)=>`<a href="${home?'':(at||'./')}#${a}">${c.nav[i]}</a>`).join('')
const nav=`<header><div class="wrap bar">${brand}<nav class="desk">${links}</nav>
<div class="tools"><details class="language"><summary aria-label="${c.nav[6]}">${icon('globe')}${lang.toUpperCase()}${icon('down')}</summary>
<nav>${languages.map(l=>`<a lang="${l}" hreflang="${l}" href="${root+route(l,type)||'./'}" ${lang===l?'aria-current="page"':''}>${content[l].language}${lang===l?icon('check'):''}</a>`).join('')}</nav></details>
<a class="topStore" href="${shop}">App Store ${icon('away')}</a><details class="hamb"><summary aria-label="${c.nav[7]}">${icon('menu')}</summary><nav>${links}<a href="${at}support.html">${c.nav[4]}</a><a href="${shop}">App Store ${icon('away')}</a></nav></details></div></div></header>`
const footer=`<footer><div class="wrap foot">${brand}<nav><a href="${at}support.html">${c.nav[4]}</a><a href="${at}privacy.html">${c.nav[5]}</a><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">${c.cta[9]}</a></nav><small>© 2026 StitchLens</small></div></footer>`
const cards=lessons[lang].map((v,i)=>i===type?'':`<a class="lesson" href="${root+route(lang,i)}"><div class="thumb"><img src="${assets}lessons/${v.id}.webp" loading="lazy" width="860" height="559" alt=""><span>${icon('play')}</span><small>0:${v.duration}</small></div><h3>${c.tutorials[i][0]} ${icon('arrow')}</h3></a>`).join('')
const phone=(i,main=false)=>`<div class="phone"><div class="screen"><div class="island" aria-hidden="true"><b>9:41</b><i></i><svg viewBox="0 0 68 16"><path d="M1 14v-3h3v3zm5 0V8h3v6zm5 0V5h3v9zm5 0V2h3v12zM23 6q8-8 16 0l-2 2q-6-6-12 0zm3 3q5-5 10 0l-2 2q-3-3-6 0zm3 3q2-2 4 0l-2 2z"/><rect x="44" y="2" width="21" height="12" rx="3" fill="none" stroke="currentColor"/><rect x="46" y="4" width="17" height="8" rx="1.5"/><path d="M66 6h1v4h-1z"/></svg></div>
<img ${main?'fetchpriority="high"':'loading="lazy"'} src="${assets+lang+i}.webp" width="708" height="1316" alt="${c.alt[[1,2,4,5,6].indexOf(i)]}"><div class="homebar"></div></div></div>`
const heading=(k,t)=>`<div class="eyebrow">${k}</div><h2>${t}</h2>`
const plan=(items,p)=>`<article class="plan ${p?'paid':''}"><div class="eyebrow">${p?items[0]:'StitchLens'}</div><h3>${p?'Premium '+icon('star'):items[0]}</h3><ul>${items.slice(1,5).map(x=>`<li>${icon('check')}${x}</li>`).join('')}</ul><p>${items[5]}</p></article>`
const end=`<section class="end"><h2>${c.bottom}</h2>${dl(c.cta[2])}</section>`
let main
if(home)main=`<section class="hero">
<div class="still"><img src="${assets}wool-1254.webp" srcset="${assets}wool-768.webp 768w, ${assets}wool-1254.webp 1254w" sizes="(max-width: 760px) 100vw, 53vw" width="1254" height="1254" fetchpriority="high" alt=""></div>
<div class="wrap spread"><div class="copy"><div class="eyebrow">${icon('star')}${c.tag}</div>
<h1>${c.title[0]}<br><em>${c.title[1]}</em></h1><p>${c.lead}</p>
<div class="actions">${dl()}<a class="watch" href="${root+route(lang,1)}"><span>${icon('play')}</span>${c.cta[1]}</a></div></div>
<div class="hero-device">${phone(1,true)}</div></div></section>
<div class="ribbon"><div class="wrap">${c.perks.map((k,i)=>`<div>${icon(['books','film','lock'][i])}${k}</div>`).join('')}</div></div>
<section class="wrap section showcase" id="features"><div class="featurecopy">${heading(c.nav[0],c.intro)}
<div class="steps">${c.features.map(([a,b],i)=>`<details name="feature" ${i===0?'open':''} data-img="${assets+lang+[2,1,5,6][i]}.webp" data-alt="${c.alt[[1,0,3,4][i]]}"><summary>${icon(['scan','grid','note','palette'][i])}${a}${icon('down')}</summary><p>${b}</p></details>`).join('')}</div></div>
<div class="featureDevice"><span class="swatch"></span>${phone(2)}</div>
<small>${c.version}</small></section>
<section class="learn" id="academy"><div class="wrap section">${heading(c.nav[1],c.academy)}<p class="desc">${c.classes}</p><div class="lessons">${cards}</div></div></section>
<section class="wrap section plans" id="premium">${heading('StitchLens Premium',c.plans)}<div class="plansgrid">${plan(c.free,false)}${plan(c.paid,true)}</div><p class="fine">${c.renew}</p></section>
<section class="wrap section faqs" id="faq"><div><h2>${c.nav[3]}</h2><p>${c.more} <a href="${at}support.html">${c.nav[4]} ${icon('away')}</a></p></div><div class="faq">${c.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
${end}`
else if(guide)main=`<section class="wrap guide"><a class="back" href="${at}#academy">← ${c.nav[1]}</a><h1>${c.tutorials[type][0]}</h1><p class="desc">${desc}</p>
<div class="tutorial"><div class="viewer"><video playsinline controls preload="none" poster="${assets}lessons/${lesson.id}.webp" width="960" height="624" aria-label="${lesson.title}" src="${assets}lessons/${lesson.id}.mp4"></video>
<div class="now"><span>${c.cta[6]} <b id="count">1</b> / ${lesson.steps.length}</span><h2 id="stepname">${lesson.steps[0][1]}</h2><p id="caption">${lesson.steps[0][2]}</p>
<div class="player"><label>${c.cta[7]} <select id="speed">${[0.5,0.75,1,1.25].map(v=>`<option value="${v}" ${v===1?'selected':''}>${v}×</option>`).join('')}</select></label><button id="repeat" aria-pressed="false">${icon('repeat')}${c.cta[8]}</button></div></div></div>
<ol>${lesson.steps.map(([t,h,b],i)=>`<li><button data-time="${t}" ${i===0?'aria-current="step"':''}><span>0:${String(Math.round(t)).padStart(2,'0')}</span><strong>${h}</strong><small>${b}</small></button></li>`).join('')}</ol></div>
<div class="related"><h2>${c.nav[1]}</h2><div class="lessons">${cards}</div></div></section>${end}`
else main=info[type][lang]
const schema=home?{'@type':'MobileApplication',name:'StitchLens',operatingSystem:'iOS, iPadOS',applicationCategory:'LifestyleApplication',downloadUrl:shop,image:domain+'assets/apple.png',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}:guide?{'@type':'HowTo',name:c.tutorials[type][0],image:domain+'assets/lessons/'+lesson.id+'.webp',step:lesson.steps.map(([time,name,text],i)=>({'@type':'HowToStep',position:i+1,name,text}))}:{'@type':'WebPage',name:title}
const redirect=lang!=='tr'||guide?'':`<script>const legacy=new URLSearchParams(location.search).get("lang");if(["en","de","es","ja"].includes(legacy))location.replace("./"+legacy+"/${home?'':type+'.html'}"+location.hash)</script>`
let html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#fcf8f3">
<meta name="referrer" content="no-referrer">
<link rel="canonical" href="${base}">
${languages.concat('x-default').map(l=>`<link rel="alternate" hreflang="${l}" href="${domain+route(l==='x-default'?'en':l,type)}">`).join('\n')}
<meta property="og:site_name" content="StitchLens"><meta property="og:type" content="${guide?'article':'website'}"><meta property="og:locale" content="${locales[lang]}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${base}">
<meta property="og:image" content="${domain}assets/${lang}-share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.alt[0]}"><meta name="twitter:card" content="summary_large_image">
<meta name="apple-itunes-app" content="app-id=6850268985">
<link rel="icon" href="${assets}yarn.png"><link rel="apple-touch-icon" href="${assets}apple.png">
${redirect}
<link rel="stylesheet" href="${assets}site.css"><script defer src="${assets}site.js"></script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...schema,url:base,description:desc,inLanguage:lang}).replaceAll('<','\\u003c')}</script>
</head>
<body class="${home?'landing':guide?'lessonPage':'info'}"><a class="skip" href="#content">${c.nav[8]}</a>${nav}
<main id="content">${main}</main>
${footer}
</body></html>`
const file=current+(current.endsWith('.html')?'':'index.html')
fs.mkdirSync(fileURLToPath(new URL('../'+file+'/..',import.meta.url)),{recursive:true})
fs.writeFileSync(file,html+'\n')
urls.push(base)
}
for(const l of languages)for(const t of ['home',0,1,2,'support','privacy'])page(l,t)
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log('StitchLens',urls.length,'pages')
