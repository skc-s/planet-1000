'use strict';
const prefix='planet1000-'+self.registration.scope+'-',version=prefix+'4.0.3';
const files=['./index.html','./style.css','./model.js','./app.js','./coast.js','./sky.js',
  './flight.js','./data/lab-world.js','./data/lab-life.js','./music.js','./chronicle.js','./data/echo.js','./data/later.js','./data/dispatch.js','./data/tech.js','./data/life.js','./data/culture.js','./data/ends.js','./manifest.webmanifest',
  './icons/192.png','./icons/512.png','./icons/apple.png','./icons/maskable.png'];
const home=new URL('./index.html',self.registration.scope).href;
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})));
  await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin)return;
  const dest=url.origin+url.pathname,nav=req.mode==='navigate';
  if(!urls.has(dest)&&!(nav&&dest===self.registration.scope))return;
  const key=nav?home:dest;
  // Every app request tries the network first. Keep the cached shell for timeouts.
  e.respondWith((async()=>{
    const cache=await caches.open(version),controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),nav?1600:2300);
    try{
      const resp=await fetch(req,{signal:controller.signal,cache:'no-cache'});
      if(!resp.ok)throw Error('HTTP '+resp.status);
      if(!resp.redirected)await cache.put(key,resp.clone()).catch(()=>{});
      return resp
    }catch{
      return (await cache.match(key))||Response.error()
    }finally{clearTimeout(timer)}
  })())
});
