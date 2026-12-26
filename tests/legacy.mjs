// R1, R2, S4. Compare the fallback across all PT zones and both clock changes.
import {local} from '../src/time.mjs'
import assert from 'node:assert/strict'
const cases=[]
for(const zone of ['Europe/Lisbon','Atlantic/Madeira','Atlantic/Azores']){
  for(let ms=Date.UTC(2026,0,1);ms<Date.UTC(2028,0,1);ms+=3600000)
    cases.push([ms,zone,local(ms,zone)])
}
const intl=globalThis.Intl
try {
  globalThis.Intl=undefined
  for(const [ms,zone,expected] of cases)assert.deepEqual(local(ms,zone),expected)
  await import('./time.mjs')
} finally { globalThis.Intl=intl }
console.log(cases.length,'hourly supply clocks agree')
