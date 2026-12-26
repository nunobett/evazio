import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {labels} from '../src/labels.mjs'
const html=readFileSync('index.html','utf8')
const script=html.match(/<script>([\s\S]+?)<\/script>/)[1]
const base=JSON.parse(readFileSync('app.webmanifest'))
for(const [languages,expected] of [
  [['en-US','pt'],'WattNow'],[['pt-PT'],'É Vazio?'],[['fr','pt-BR'],'É Vazio?'],
  [['de'],'WattNow'],[[],'WattNow']
]){
  let link
  const meta={}
  const document={documentElement:{},querySelector:()=>meta,createElement:()=>({}),head:{appendChild:item=>link=item}}
  vm.runInNewContext(script,{document,navigator:{languages,language:'en-GB'}})
  const app=JSON.parse(readFileSync(link.href))
  assert.equal(link.rel,'manifest')
  assert.equal(document.documentElement.lang,app.lang)
  for(const name of [document.title,meta.content,app.short_name,labels.brand[app.lang==='pt-PT'?0:1]])assert.equal(name,expected)
  const full={pt:'É Vazio? – WattNow',en:'WattNow – É Vazio?'}
  assert.equal(app.name,full[app.lang.slice(0,2)])
  assert.deepEqual(app.name_localized,full)
  assert.deepEqual(app.short_name_localized,{pt:'É Vazio?',en:'WattNow'})
  for(const term of labels.brand)assert.ok(app.description.includes(term))
  assert.equal(app.id,'./')
  for(const key of ['id','start_url','scope','icons'])assert.deepEqual(app[key],base[key])
}
console.log('Installation name and shared identity checks passed')
