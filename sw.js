// Update the release key whenever any cached file changes.
const prefix='evazio:'+self.registration.scope+':'
const key=prefix+'0.1.0-dev.12'
const files=['./','./index.html','./src/style.css','./src/app.mjs','./src/time.mjs',
  './src/legacy.js','./src/labels.mjs','./src/hills.svg','./icon.svg','./apple.png','./192.png','./512.png',
  './app.webmanifest','./app.en.webmanifest','./data/PT/schedules.json']
const urls=new Set(files.map(path=>new URL(path,self.registration.scope).href))
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(key).then(cache=>cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key)
    .map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
  const request=event.request
  if(request.method!=='GET')return
  const url=new URL(request.url)
  url.search=''
  if(!urls.has(url.href))return
  event.respondWith(caches.open(key).then(cache=>cache.match(url.href))
    .then(hit=>hit||fetch(request)))
})
