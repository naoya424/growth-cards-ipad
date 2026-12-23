const PREFIX = 'learning-growth-cards-ipad-'
const CACHE = PREFIX + '62dc36c71d6d'
const FILES = ["./","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","assets/index-rd4JR195.js","assets/calculation-DN_AHC_J.webp","assets/class-a1-DCxWTofu.webp","assets/class-a10-wxOBsDgB.webp","assets/class-a11-oxfgSfwY.webp","assets/class-a12-BQPc7tXe.webp","assets/class-a13-BCQy8n6j.webp","assets/class-a14-Q35fcO2E.webp","assets/class-a15-7dMyQ_U_.webp","assets/class-a2-Bh7gDfLh.webp","assets/class-a3-CYkjaFe5.webp","assets/class-a4-BfmHuIrV.webp","assets/class-a5-CM7i9QXs.webp","assets/class-a6-CK3h7gQN.webp","assets/class-a7-CDqhuY_H.webp","assets/class-a8-C4pmtIPo.webp","assets/class-b1-BNq9Up8P.webp","assets/class-b10-kWKsAwnH.webp","assets/class-b11-CaMZ10v4.webp","assets/class-b12-CRuklNIo.webp","assets/class-b13-DMvQfXhV.webp","assets/class-b14-BYwgX3DL.webp","assets/class-b15-BvcqWvVb.webp","assets/class-b2-BJMMVFDW.webp","assets/class-b3-yADiEC4b.webp","assets/class-b4-BCIlFoFD.webp","assets/class-b5-CfOpoUsw.webp","assets/class-b6-ADN2iAsp.webp","assets/class-b7-BOgGykDX.webp","assets/class-b8-BJbHkzxD.webp","assets/class-b9-0F32vNoX.webp","assets/class-c1-B4_pwm7Z.webp","assets/class-c10-BjmvuLWJ.webp","assets/class-c11-thd5g0Ib.webp","assets/class-c12-iiSxdRAt.webp","assets/class-c2-jXM7nB7r.webp","assets/class-c3-QeYNJ1O5.webp","assets/class-c4-Ff4NmR_b.webp","assets/class-c5-D7p4FAAP.webp","assets/class-c6-BYoXZL5h.webp","assets/class-c7-CZ-QQPD1.webp","assets/class-c8-BBKfWzIx.webp","assets/class-c9-mOh-r6qH.webp","assets/directions-BeEZOoc8.webp","assets/discussion-Cu522KoY.webp","assets/evaporation-Dzfvuk5W.webp","assets/folding-ErQFqCgp.webp","assets/index-CWSNuArp.css","assets/landing-CD_V8Twy.webp","assets/rhythm-BzC2ZC8P.webp","assets/takeoff-DP-oXy-1.webp","assets/town-ChzkTAgh.webp"]

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE)
  await Promise.all(FILES.map(async file => {
    // Names in assets/ contain a content hash. Reuse unchanged photos.
    const kept = file.startsWith('assets/') && await caches.match(file)
    if (kept) return cache.put(file, kept)
    return cache.add(new Request(file, { cache: 'reload' }))
  }))
  await self.skipWaiting()
})()))

self.addEventListener('activate', event => event.waitUntil((async () => {
  const names = await caches.keys()
  await Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CACHE).map(name => caches.delete(name)))
  await self.clients.claim()
})()))

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  event.respondWith((async () => {
    const cache = await caches.open(CACHE)
    return await cache.match(request.mode === 'navigate' ? './' : request) || fetch(request)
  })())
})
