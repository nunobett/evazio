import {local,validate,scenarios,forecast} from './time.mjs'
import {labels} from './labels.mjs'

const $=id=>document.getElementById(id)
const keys=['region','tariff','cycle','meter','lang']
const read=()=>keys.reduce((o,k)=>{o[k]=$(k).value;return o},{})
const basic=document.documentElement.className==='basic'
const array=list=>Array.prototype.slice.call(list)
const t=k=>labels[k][$('lang').value==='pt-PT'?0:1]
const tabs=[$('homeTab'),$('infoTab')]
function selectTab(active){
  for(const tab of tabs){
    const selected=tab===active
    tab.tabIndex=selected?0:-1
    tab.setAttribute('aria-selected',String(selected))
    $(tab.getAttribute('aria-controls')).hidden=!selected
  }
  active.focus()
  if(active===tabs[0] && data) draw()
}
tabs.forEach((tab,index)=>{
  tab.onclick=()=>selectTab(tab)
  tab.onkeydown=event=>{
    const target={Home:0,End:1,ArrowLeft:1-index,ArrowRight:1-index}[event.key]
    if(typeof target!=='number')return
    event.preventDefault()
    selectTab(tabs[target])
  }
})
const prefs='evazio.v1'
$('lang').value=document.documentElement.lang
let explicitLanguage=false, hidden=false, data, ready=false, refresh=0, zone, timers=[]
try {
  const saved=JSON.parse(localStorage.getItem(prefs)||'{}')
  for(const key of keys) if(array($(key).options).some(o=>o.value===saved[key])) $(key).value=saved[key]
  explicitLanguage=!!saved.lang
  hidden=saved.hidden===true
} catch { $('storage').hidden=false }
function save(){
  try {localStorage.setItem(prefs,JSON.stringify(Object.assign(read(),{lang:explicitLanguage?$('lang').value:undefined,hidden})));return true}
  catch { $('storage').hidden=false }
}

function network(){
  $('network').textContent=navigator.onLine?'':t(ready && data?'cached':'disconnected')
}
function translate(){
  setInstallationLanguage($('lang').value)
  array(document.querySelectorAll('[data-t]')).forEach(el=>el.textContent=t(el.dataset.t))
  network()
}
function node(parent,tag,cls='',value=''){
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=value
  parent.appendChild(el)
  return el
}
const pad=x=>(x<10?'0':'')+x
function tick(now){
  for(const {end,out,btn} of timers){
    const sec=Math.max(0,Math.ceil((end-now)/1000))
    out.hidden=hidden
    out.textContent=t('left')+' '+[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(pad).join(':')
    btn.textContent=t(hidden?'show':'hide')
  }
}

// Keep each tick at its boundary. Stagger labels when nearby times would overlap.
function positionTimes(){
  array(document.querySelectorAll('.axis')).forEach(axis=>{
    const width=axis.clientWidth
    if(!width)return
    const edges=[]
    array(axis.children).forEach(tick=>{
      const label=tick.firstChild
      const x=width*Number(tick.getAttribute('data-position'))
      const w=label.offsetWidth
      const left=Math.max(0,Math.min(width-w,x-w/2))
      let lane=0
      while(edges[lane]>left-6)lane++
      edges[lane]=left+w
      tick.style.height=(lane*1.6+.5)+'em'
      label.style.left=(left-x)+'px'
    })
    axis.style.height=edges.length?(edges.length*1.6+.5)+'em':'0'
  })
}
window.addEventListener('resize',positionTimes)

function draw(now=Date.now()){
  timers=[]
  const results=$('results')
  const opened=array(results.querySelectorAll('details')).map(e=>e.open)
  const focus=results.contains(document.activeElement)?document.activeElement.id:null
  results.textContent=''
  $('error').textContent=''
  $('retry').hidden=true
  try {
    if(!data)throw Error('Missing schedules')
    const opts=read()
    zone=''
    try {zone=Intl.DateTimeFormat().resolvedOptions().timeZone || ''} catch {}
    const supply=data.schedules.find(s=>s.region===opts.region).timeZone
    const format=options=>new Intl.DateTimeFormat(opts.lang,Object.assign({hour:'2-digit',minute:'2-digit'},options))
    const localTime=ms=>{
      const d=new Date(ms)
      return pad(d.getHours())+':'+pad(d.getMinutes())
    }
    const time=basic?{format:localTime}:format({})
    const date=basic?null:format({weekday:'short',day:'numeric',month:'short',timeZoneName:'short'})
    const stamp=ms=>{
      if(date)return date.format(ms)
      const d=new Date(ms), minutes=-d.getTimezoneOffset()
      return pad(d.getDate())+'/'+pad(d.getMonth()+1)+' '+localTime(ms)+' UTC'+
        (minutes<0?'-':'+')+pad(Math.floor(Math.abs(minutes)/60))+':'+pad(Math.abs(minutes)%60)
    }
    const clockAt=timeZone=>timeZone===supply?local(now,supply).clock:localTime(now)
    $('regionZone').textContent=clockAt(supply)+' · '+supply
    $('zone').textContent=zone===supply?'':t('local')+' '+clockAt(zone)+(zone?' · '+zone:'')
    if(new Date(now).toISOString().slice(0,10)>data.reviewBy) $('zone').textContent+=' · '+t('review')
    const modes=scenarios(data,opts.region,now,opts.meter)
    $('change').hidden=modes[0]==='auto'
    refresh=now+60000-now%60000
    const announcements=[]
    modes.forEach((meter,index)=>{
      const {spans,nextOff,nextOffEnd}=forecast(data,Object.assign({},opts,{meter}),now)
      const current=spans[0]
      const name=meter==='auto'?'':t(meter)+' · '
      const hero=node(results,'section','hero '+current.band)
      const copy=node(hero,'div','copy')
      node(copy,'div','eyebrow',name+t('now'))
      node(copy,'h2','',t(current.band))
      const endText=(current.changed?t('until'):t('limited'))+' '+stamp(current.end)
      node(copy,'div','',endText)
      const timer=node(copy,'div','timer')
      const out=node(timer,'span')
      out.setAttribute('role','timer')
      const btn=node(timer,'button')
      btn.id='toggle'+index
      btn.onclick=()=>{hidden=!hidden;save();tick(Date.now())}
      timers.push({end:current.end,out,btn})
      const nextLabel=t(current.band==='vazio'?'again':'next')
      node(copy,'div','',nextLabel)
      const nextText=nextOff?stamp(nextOff):t('missing')
      node(copy,'strong','next',nextText)
      const offEnd=nextOffEnd?t('until')+' '+stamp(nextOffEnd):''
      if(offEnd)node(copy,'div','offEnd',offEnd)
      announcements.push([name+t(current.band),endText,nextLabel,nextText,offEnd].join('. '))

      const panel=node(results,'section','panel')
      const line=node(panel,'div','line')
      node(line,'h3','',name+t('day'))
      const legend=node(line,'div','key')
      for(const band of spans.map(s=>s.band).filter((b,i,a)=>a.indexOf(b)===i)){
        node(legend,'i',band)
        node(legend,'span','',t(band))
      }
      const horizon=now+86400000
      const end=Math.min(horizon,spans[spans.length-1].end||horizon)
      const graph=node(panel,'div')
      graph.setAttribute('aria-hidden','true')
      const strip=node(graph,'div','strip')
      const axis=node(graph,'div','axis')
      spans.forEach((s,i)=>{
        const fraction=(s.start-now)/(end-now)
        const segment=node(strip,'span',s.band)
        segment.style.left=(100*fraction)+'%'
        segment.style.right=(100*(end-Math.min(end,s.end||end))/(end-now))+'%'
        if(!i)return
        const tick=node(axis,'div','tick')
        tick.style.left=segment.style.left
        tick.setAttribute('data-position',String(fraction))
        node(tick,'time','',time.format(s.start)).dateTime=new Date(s.start).toISOString()
      })
      if(end<horizon) node(panel,'p','',t('limited')+' · '+stamp(end))
      const list=node(panel,basic?'div':'details')
      list.open=!!opened[index]
      node(list,basic?'h3':'summary','',t('list')).id='periods'+index
      spans.forEach((s,i)=>{
        const row=node(list,'div','row '+s.band)
        node(row,'strong','',t(s.band))
        if(i)node(row,'time','',stamp(s.start)).dateTime=new Date(s.start).toISOString()
        else node(row,'span','current',t('now'))
      })
    })
    positionTimes()
    tick(now)
    const message=announcements.join('. ')
    if($('status').textContent!==message) $('status').textContent=message
    if(focus && $(focus)) $(focus).focus({preventScroll:true})
  }catch{
    results.textContent=''
    $('status').textContent=''
    $('error').textContent=t('error')
    $('retry').hidden=false
    refresh=now+60000
  }
}
// Safari can retain the installation title it saw when the document loaded.
const returnTab='evazio.languageReturn'
for(const key of keys) $(key).onchange=()=>{
  const changed=key==='lang' && $('lang').value!==document.documentElement.lang
  if(key==='lang')explicitLanguage=true
  const saved=save()
  if(changed && saved && navigator.standalone===false && navigator.onLine){
    try{
      sessionStorage.setItem(returnTab,$('info').hidden?'home':'info')
      location.reload()
      return
    }catch{ /* Keep the current page usable when session storage is blocked. */ }
  }
  translate()
  draw()
}
if(basic || !document.querySelector('dialog').showModal){
  $('install').hidden=true
  document.querySelector('dialog').hidden=true
}
$('install').onclick=()=>document.querySelector('dialog').showModal()
$('retry').onclick=()=>location.reload()
translate()
try{
  const previous=sessionStorage.getItem(returnTab)
  if(previous){
    sessionStorage.removeItem(returnTab)
    if(previous==='info')selectTab(tabs[1])
    $('lang').focus()
  }
}catch{ /* No tab to restore. */ }
function start(payload){
  try {
    data=JSON.parse(payload)
    validate(data)
    for(const src of Object.keys(data.sources).map(id=>data.sources[id])){
      const a=node(node($('sources'),'li'),'a','',src.title)
      if(src.url.startsWith('https://www.erse.pt/')) a.href=src.url
      a.lang='pt'
    }
  }catch{ data=null }
  network()
  draw()
  setInterval(()=>{
    if(document.hidden)return
    const now=Date.now()
    if(now>=refresh || now<refresh-60000) draw(now)
    else tick(now)
  },1000)
  for(const event of ['pageshow','online','offline']) window.addEventListener(event,()=>{network();draw()})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)draw()})
}
const request=new XMLHttpRequest()
request.open('GET','./data/PT/schedules.json',true)
request.timeout=20000
request.onloadend=()=>{
  start(request.status===200?request.responseText:'')
  $('compat').hidden=true
}
request.send()
if(!basic && 'serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
    .then(()=>navigator.serviceWorker.ready).then(()=>{ready=true;network()})
    .catch(()=>{network()})
}else{network()}
