import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {labels} from '../src/labels.mjs'
const html=readFileSync('index.html','utf8')
const script=html.match(/<script>([\s\S]+?)<\/script>/)[1]
const base=JSON.parse(readFileSync('app.webmanifest'))
for(const [languages,expected,saved] of [
  [['en-GB'],'É Vazio?','pt-PT'],[['pt-PT'],'WattNow','en-GB'],[['en-US','pt'],'WattNow'],[['pt-PT'],'É Vazio?'],[['fr','pt-BR'],'É Vazio?'],
  [['de'],'WattNow'],[[],'WattNow']
]){
  let link
  const meta={}
  const document={documentElement:{},querySelector:()=>meta,createElement:()=>({getAttribute(k){return this[k]}}),head:{appendChild:item=>link=item}}
  const context={document,navigator:{languages,language:'en-GB'}}
  if(saved)context.localStorage={getItem:()=>JSON.stringify({lang:saved})}
  vm.runInNewContext(script,context)
  const app=JSON.parse(readFileSync(link.href))
  assert.ok(!app.name_localized && !app.short_name_localized)
  assert.equal(link.rel,'manifest')
  assert.equal(document.documentElement.lang,app.lang)
  for(const name of [document.title,meta.content,app.name,app.short_name,labels.brand[app.lang==='pt-PT'?0:1]])assert.equal(name,expected)
  for(const key of ['id','start_url','scope','icons'])assert.deepEqual(app[key],base[key])
  for(const [lang,name] of [['pt-PT','É Vazio?'],['en-GB','WattNow'],['pt-PT','É Vazio?']]){
    context.setInstallationLanguage(lang)
    const active=JSON.parse(readFileSync(link.href))
    assert.equal(active.lang,lang)
    for(const value of [active.name,active.short_name,meta.content,document.title])assert.equal(value,name)
  }
}
console.log('Installation name and shared identity checks passed')
