import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {forecast,scenarios,period,validate} from '../src/time.mjs'
const data=JSON.parse(readFileSync('data/PT/schedules.json'))
validate(data)
const invalid=structuredClone(data)
invalid.schedules[0].daily.winter.all[0].end='07:10'
assert.throws(()=>validate(invalid))
let checks=0
for(const s of data.schedules){
  for(const cycle of ['daily','weekly'])for(const tariff of ['twoPeriod','threePeriod']){
    const revised=s.id.endsWith('revised')
    const year=revised?2027:Number(s.validity.validFrom.slice(0,4))
    const opts={region:s.region,cycle,tariff,meter:revised?'new':'old'}
    for(const [season,groups] of Object.entries(s[cycle])){
      const summer=['summer','juneToOctober'].includes(season)
      const month=summer?7:11
      for(const [group,rows] of Object.entries(groups)){
        let start=Date.UTC(year,month,1)
        const weekday={saturday:6,sunday:0}[group]??3
        while(new Date(start).getUTCDay()!==weekday)start+=86400000
        start-=((summer?1:0)-(s.region==='azores'?1:0))*3600000
        for(const row of rows){
          for(const [time,delta] of [[row.start,0],[row.end,-1]]){
            const [h,m]=time.split(':').map(Number)
            const at=start+(60*h+m)*60000+delta
            assert.equal(period(data,opts,at),data.tariffMappings[tariff][row.band],JSON.stringify({opts,at,season}))
            checks++
          }
        }
      }
    }
  }
}
const opts={region:'mainland',cycle:'daily',tariff:'twoPeriod',meter:'old'}
for(const [instant,expected] of [
  ['2026-03-29T00:00Z','2026-03-29T07:00Z'],
  ['2026-10-25T00:00Z','2026-10-25T08:00Z'],
  ['2026-12-24T11:00Z','2026-12-24T22:00Z']]){
  assert.equal(forecast(data,opts,Date.parse(instant)).spans[0].end,Date.parse(expected))
}
const sat=forecast(data,{...opts,cycle:'weekly'},Date.parse('2026-12-26T23:00Z'))
assert.equal(sat.spans[0].end,Date.parse('2026-12-28T07:00Z'))
assert.equal(sat.nextOff,Date.parse('2026-12-29T00:00Z'))
const at=Date.parse('2027-07-12T21:15Z')
assert.deepEqual(scenarios(data,'mainland',at,'unknown'),['old','new'])
assert.equal(period(data,opts,at),'vazio')
assert.equal(period(data,{...opts,meter:'new'},at),'fora_de_vazio')
assert.equal(period(data,{...opts,region:'madeira'},Date.parse('2028-01-01T00:00Z')),null)
console.log(checks,'interval edges passed, plus DST, rollout, merged periods and expiry')

// F2–F3. Same start on Saturday, different starts on Monday (Lisbon).
for(const [day,cycle,band,start,end] of [
  [26,'daily','ponta',26*24+22,27*24+8],
  [26,'weekly','cheias',26*24+22,28*24+7],
  [28,'daily','ponta',28*24+22,29*24+8],
  [28,'weekly','ponta',29*24,29*24+7]
]){
  const base=Date.UTC(2026,11,0)
  const f=forecast(data,{...opts,cycle,tariff:'threePeriod'},Date.UTC(2026,11,day,19,41,43))
  assert.equal(f.spans[0].band,band)
  assert.equal(f.nextOff,base+start*3600000)
  assert.equal(f.nextOffEnd,base+end*3600000)
}
