// F1–F2, R1–R3. Only the supply region determines the active band.
const clocks = new Map()
function local(ms, zone) {
  if (!clocks.has(zone)) clocks.set(zone, new Intl.DateTimeFormat('en-GB', {
    timeZone:zone, year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', hourCycle:'h23'
  }))
  const p = Object.fromEntries(clocks.get(zone).formatToParts(ms).map(x=>[x.type,x.value]))
  const day = [p.year,p.month,p.day].join('-')
  const clock = p.hour+':'+p.minute
  const wall = Date.parse(day+'T'+clock+'Z')
  return {day, clock, month:+p.month, weekday:new Date(wall).getUTCDay(),
    summer:wall-Math.floor(ms/60000)*60000 > (zone==='Atlantic/Azores' ? -3600000 : 0)}
}

export function scenarios(data, region, ms, meter) {
  const {day} = local(ms,data.schedules.find(s=>s.region===region).timeZone)
  const t = data.transition
  if (region!==t.region || day<t.earliestDate || day>t.deadlineInclusive) return ['auto']
  return meter==='unknown' ? ['old','new'] : [meter]
}

export function period(data, opts, ms) {
  const records = data.schedules.filter(s=>s.region===opts.region)
  const {day,clock,month,weekday,summer} = local(ms,records[0].timeZone)
  const t = data.transition
  const changed = day>t.deadlineInclusive || (day>=t.earliestDate && opts.meter==='new')
  function reached(bound) {
    if (bound===null) return false
    if (typeof bound==='string') return day>=bound
    if (bound.event!==t.id) throw Error('Unknown transition')
    return changed
  }
  const record=records.find(({validity:v})=>reached(v.validFrom)&&!reached(v.validUntilExclusive))
  if (!record) return null
  const profiles=record[opts.cycle]
  const profile=profiles.allYear || profiles[summer?'summer':'winter'] ||
    profiles[month>=6 && month<=10?'juneToOctober':'novemberToMay']
  const rows=profile.all || profile[weekday===0?'sunday':weekday===6?'saturday':'mondayToFriday']
  const row=rows.find(r=>clock>=r.start && clock<r.end)
  const band=data.tariffMappings[opts.tariff][row.band]
  if (!band) throw Error('Invalid band')
  return band
}

// Walk absolute instants so repeated and skipped hours require no clock arithmetic.
export function forecast(data, opts, now) {
  const step=15*60000
  const first=period(data,opts,now)
  if (!first) throw Error('No current schedule')
  const spans=[{start:now,band:first}]
  let nextOff
  const horizon=now+24*3600000
  for(let at=(Math.floor(now/step)+1)*step; at<=now+96*3600000; at+=step) {
    const band=period(data,opts,at)
    if (band!==spans.at(-1).band) {
      spans.at(-1).end=at
      spans.at(-1).changed=!!band
      if (!band) break
      if (band==='vazio' && !nextOff) nextOff=at
      spans.push({start:at,band})
    }
    if (at>=horizon && nextOff) break
  }
  return {spans:spans.filter(s=>s.start<horizon),nextOff}
}

export function validate(data) {
  for (const s of data.schedules) for(const cycle of [s.daily,s.weekly])
    for(const season of Object.values(cycle)) for(const rows of Object.values(season)) {
      let last='00:00'
      for(const row of rows) {
        if(last!==row.start || row.end<=last || !/^(?:[01]\d|2[0-3]):(?:00|15|30|45)$|^24:00$/.test(row.end)
           || !Object.values(data.tariffMappings).every(m=>m[row.band])) throw Error('Invalid interval')
        last=row.end
      }
      if(last!=='24:00') throw Error('Incomplete day')
    }
}
