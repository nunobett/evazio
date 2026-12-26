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
const bands=new Map()
for(const [,selectors,tone,ink] of css.matchAll(/([.\w,]+)\{--tone:(#\w+);--ink:(#\w+)\}/g)){
  for(const band of selectors.split(',')) bands.set(band,tone)
  check(selectors+' text and card outlines',ink,tone,4.5)
  check(selectors+' against separator',tone,'#000000',3)
}
assert.deepEqual(Object.fromEntries(bands),{
  '.vazio':'#15803d','.cheias':'#facc15','.fora_de_vazio':'#dc2626','.ponta':'#dc2626'
})
for(const selector of ['.row','.hero h2']){
  const rule=css.split('\n'+selector+'{')[1].split('}')[0]
  assert.ok(rule.includes('background:var(--tone);color:var(--ink)'))
}
assert.ok(css.includes('.strip span,.key i{background:var(--tone)}'))
assert.ok(css.includes('.strip,.key i{outline:2px solid #000000}'))
assert.ok(css.includes('.strip span+span{border-left:2px solid #000000}'))
check('Timeline outline','#000000','#ffffff',3)
check('Select border',css.match(/select\{border-color:(#\w+)/)[1],css.match(/:root\{.*background:(#\w+)/)[1],3)
