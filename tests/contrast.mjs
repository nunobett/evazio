// U1, U3 and U5. Check the declared palette, independent of browser rendering.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const css=readFileSync('src/style.css','utf8')
function luminance(hex){
  const [r,g,b]=hex.slice(1).match(/../g).map(pair=>{
    const v=parseInt(pair,16)/255
    return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4
  })
  return .2126*r+.7152*g+.0722*b
}
function check(name,a,b,min){
  const [dark,light]=[luminance(a),luminance(b)].sort((x,y)=>x-y)
  const ratio=(light+.05)/(dark+.05)
  console.log(name,ratio.toFixed(2))
  assert.ok(ratio>=min,name)
}
const ink=css.match(/\.row\{background:var\(--tone\);color:(#\w+)/)[1]
const bands=new Set()
for(const [,selectors,tone] of css.matchAll(/([.\w,]+)\{--tone:(#\w+)/g)){
  for(const band of selectors.split(',')) bands.add(band)
  check(selectors+' text',ink,tone,4.5)
  check(selectors+' against separator',tone,'#10352e',3)
}
assert.deepEqual(bands,new Set(['.vazio','.fora_de_vazio','.cheias','.ponta']))
assert.ok(css.includes('.fora_de_vazio,.ponta{--tone:#ffb5bc}'))
assert.ok(css.includes('.strip span,.key i{background:var(--tone)}'))
assert.ok(css.includes('.strip,.key i{outline:2px solid #10352e}'))
check('Timeline outline','#10352e','#ffffff',3)
check('Select border',css.match(/select\{border-color:(#\w+)/)[1],css.match(/:root\{.*background:(#\w+)/)[1],3)
