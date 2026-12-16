// Scope and cache only the two public emergency assets in the travel directory.
const prefix='family-travel-card-'
const name=prefix+'b6bda31a10c3e57c'
const root=self.registration.scope
const page=new URL('emergency.html',root).href
const files=[page,new URL('emergency.png',root).href]
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(name)
  await cache.addAll(files.map(url=>new Request(url,{credentials:'omit',cache:'reload',redirect:'error'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const request=event.request
  if(request.method!=='GET'||!request.url.startsWith(root))return
  const u=new URL(request.url)
  u.search=''
  u.hash=''
  if(files.includes(u.href)){
    event.respondWith((async()=>await (await caches.open(name)).match(u.href) || fetch(request))())
  }else if(request.mode==='navigate' && (u.href===root||u.href===root+'index.html')){
    event.respondWith(fetch(request).catch(async()=>await (await caches.open(name)).match(page)||Response.error()))
  }
})
