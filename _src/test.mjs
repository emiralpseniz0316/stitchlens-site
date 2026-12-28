import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8')
const home='https://emiralpseniz0316.github.io/stitchlens-site/'
const urls=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1])
const languages=['tr','en','de','es','ja'],lessons=JSON.parse(read('_src/lessons.json'))
const total=languages.length*(19+3)
assert.equal(urls.length,total)
assert.equal(new Set(urls).size,total)
const tested=new Set(),clipped=new Set(),descriptions=new Set()
const byLanguage=new Map(),titles=new Set(),canonicals=new Set(),linked=new Set()
const file=url=>url.slice(home.length)+(url.endsWith('/')?'index.html':'')
const pages=new Map(urls.map(url=>[url,read(file(url))]))
for(const [url,html] of pages) {
  const lang=html.match(/<html lang="([^"]+)"/)[1]
  byLanguage.set(lang,(byLanguage.get(lang)||0)+1)
  assert(!/undefined|localhost|127\.0\.0\.1|\/Users\/|<script[^>]*src="https/i.test(html),url)
  assert.equal((html.match(/<h1>/g)||[]).length,1,url)
  assert(html.includes('href="https://apps.apple.com/app/id6850268985"'))
  const title=html.match(/<title>([^<]+)<\/title>/)[1]
  titles.add(title)
  const canonical=html.match(/rel="canonical" href="([^"]+)"/)[1]
  assert.equal(canonical,url);canonicals.add(canonical)
  assert(html.match(/name="description" content="[^"]{15,}"/),url)
  const ld=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  assert.equal(ld.url,url)
  if(ld.step){
    assert(!descriptions.has(ld.description));descriptions.add(ld.description)
    const id=html.match(/src="[^"]*lessons\/(\d{2})\.mp4"/)[1]
    const lesson=lessons[lang][Number(id)]
    assert.equal(lesson.id,id)
    assert.equal(url,home+(lang==='tr'?'':lang+'/')+lesson.slug+'/')
    assert.equal(ld.name,lesson.headline)
    assert.equal(ld.description,lesson.description)
    assert.equal(ld.inLanguage,lang)
    assert.equal(ld.step.length,lesson.steps.length+lesson.textSteps.length)
    assert.deepEqual([...html.matchAll(/data-time="([^"]+)"/g)].map(m=>Number(m[1])),lesson.steps.map(x=>x[0]))
    assert.equal(lesson.steps[0][0],0)
    for(const [n,[time,h,b]] of lesson.steps.entries()){
      assert(time<lesson.duration && (!n || time>lesson.steps[n-1][0]))
      assert.equal(ld.step[n].name,h)
      assert.equal(ld.step[n].text,b)
    }
    for(const [n,item] of ld.step.entries()){
      assert(item.name && item.text)
      assert.equal(item.position,n+1)
      assert.equal(item.url,url+'#step-'+(n+1))
      assert(html.includes('id="step-'+(n+1)+'"'))
    }
    assert(!html.includes('>0:63<'))
    assert.equal(html.includes('id="written"'),Number(id)>=9)
    assert.equal(!!lesson.textSteps.length,Number(id)>=9)
    if(Number(id)>=9)clipped.add(id)
    assert(!tested.has(lang+id));tested.add(lang+id)
  }
  if(ld['@type']==='MobileApplication'){
    const academy=html.split('id="academy"')[1].split('</section>')[0]
    const links=[...academy.matchAll(/<a class="(?:lesson|topic)" href="([^"]+)"/g)].map(x=>new URL(x[1],url).href)
    assert.equal(new Set(links).size,19)
    assert.deepEqual(links, lessons[lang].map(l=>url+l.slug+'/'))
  }
  const links=[...html.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
  assert.equal(links.length,6)
  for(const [,target,alternate] of links){
    const destination=pages.get(alternate)
    assert(destination?.includes('hreflang="'+lang+'" href="'+url+'"'),alternate)
    assert(destination.includes('<html lang="'+(target==='x-default'?'en':target)+'"'))
  }
  assert(fs.existsSync(file(html.match(/property="og:image" content="([^"]+)"/)[1])))
  for (const [,type,value] of html.matchAll(/(href|src|poster|data-img)="([^"]+)"/g)) {
    const dest=new URL(value,url)
    if(!dest.href.startsWith(home))continue
    const hash=dest.hash
    dest.hash=''
    const destFile=file(dest.href)
    assert(fs.existsSync(destFile),url+' -> '+value)
    if(hash)assert(read(destFile).includes('id="'+hash.slice(1)+'"'),url+' -> '+value)
    if(type==='href'&&pages.has(dest.href))linked.add(dest.href)
  }
}
assert.equal(titles.size,total);assert.equal(canonicals.size,total);assert.equal(linked.size,total)
assert.equal(tested.size,95);assert.equal(clipped.size,10);assert.equal(descriptions.size,95)
for(const [,count] of byLanguage)assert.equal(count,22)
for(const [,value] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g))assert(fs.existsSync(path.join('assets',value)))
console.log('OK', Object.fromEntries(byLanguage),titles.size,'unique titles',linked.size,'linked URLs, schema, asset paths and reciprocal language links')
