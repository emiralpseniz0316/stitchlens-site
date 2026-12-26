import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8')
const home='https://emiralpseniz0316.github.io/stitchlens-site/'
const urls=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1])
assert.equal(new Set(urls).size,30)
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
  if(ld.step)assert.equal(ld.step.length,html.match(/data-time="/g).length)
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
assert.equal(titles.size,30);assert.equal(canonicals.size,30)
for(const [,count] of byLanguage)assert.equal(count,6)
for(const [,value] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g))assert(fs.existsSync(path.join('assets',value)))
console.log('OK', Object.fromEntries(byLanguage),titles.size,'unique titles',linked.size,'linked URLs, schema, asset paths and reciprocal language links')
