// Exercise the service worker with an in-memory cache and no live network.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const scope='https://example.org/evazio/'
const version=readFileSync('VERSION','utf8').trim()
const number='(?:0|[1-9][0-9]*)'
const pre='(?:'+number+'|[0-9]*[A-Za-z-][0-9A-Za-z-]*)'
const build='[0-9A-Za-z-]+'
assert.match(version,new RegExp('^'+number+'[.]'+number+'[.]'+number+
  '(?:-'+pre+'(?:[.]'+pre+')*)?(?:[+]'+build+'(?:[.]'+build+')*)?{}, stored=new Map(), deleted=[]
const cache={
  addAll(requests){
    for(const {url} of requests){
      assert.ok(url.startsWith(scope))
      stored.set(url,readFileSync(url.slice(scope.length)||'index.html'))
    }
  },
  match(url){return stored.get(url)}
}
const context={
  self:{registration:{scope},clients:{claim(){}},addEventListener:(k,fn)=>events[k]=fn},
  URL,Request:class {constructor(path){this.url=new URL(path,scope).href}},
  caches:{open:async key=>{assert.equal(key,'evazio:'+scope+':'+version);return cache},keys:async()=>['other','evazio:'+scope+':old'],delete:key=>deleted.push(key)},
  fetch(){throw Error('Network disabled')}
}
vm.runInNewContext(readFileSync('sw.js','utf8'),context)
let task
for(const type of ['install','activate']){
  events[type]({waitUntil(p){task=p}})
  await task
}
assert.deepEqual(deleted,['evazio:'+scope+':old'])
for(const [url,value] of stored){
  task=null
  events.fetch({request:{url:url+'?home',method:'GET'},respondWith(p){task=p}})
  assert.equal(await task,value)
}
for(const {src,sizes} of JSON.parse(readFileSync('app.webmanifest')).icons){
  const icon=stored.get(new URL(src,scope).href)
  assert.equal(icon.readUInt32BE(16)+'x'+icon.readUInt32BE(20),sizes)
}
for(const path of ['src/app.mjs','src/labels.mjs','src/time.mjs','data/PT/schedules.json','apple.png'])
  assert.ok(stored.has(scope+path))
console.log(stored.size,'offline resources and scoped cache clean-up passed')
))
assert.ok(readFileSync('index.html','utf8').includes('· v'+version+'</span>'))
const events={}, stored=new Map(), deleted=[]
const cache={
  addAll(requests){
    for(const {url} of requests){
      assert.ok(url.startsWith(scope))
      stored.set(url,readFileSync(url.slice(scope.length)||'index.html'))
    }
  },
  match(url){return stored.get(url)}
}
const context={
  self:{registration:{scope},clients:{claim(){}},addEventListener:(k,fn)=>events[k]=fn},
  URL,Request:class {constructor(path){this.url=new URL(path,scope).href}},
  caches:{open:async()=>cache,keys:async()=>['other','evazio:'+scope+':old'],delete:key=>deleted.push(key)},
  fetch(){throw Error('Network disabled')}
}
vm.runInNewContext(readFileSync('sw.js','utf8'),context)
let task
for(const type of ['install','activate']){
  events[type]({waitUntil(p){task=p}})
  await task
}
assert.deepEqual(deleted,['evazio:'+scope+':old'])
for(const [url,value] of stored){
  task=null
  events.fetch({request:{url:url+'?home',method:'GET'},respondWith(p){task=p}})
  assert.equal(await task,value)
}
for(const {src,sizes} of JSON.parse(readFileSync('app.webmanifest')).icons){
  const icon=stored.get(new URL(src,scope).href)
  assert.equal(icon.readUInt32BE(16)+'x'+icon.readUInt32BE(20),sizes)
}
for(const path of ['src/app.mjs','src/labels.mjs','src/time.mjs','data/PT/schedules.json','apple.png'])
  assert.ok(stored.has(scope+path))
console.log(stored.size,'offline resources and scoped cache clean-up passed')
