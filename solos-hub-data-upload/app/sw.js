/* Solo's Hub service worker (v7).
   It only serves pictures at /_blob/<id> (your own uploads from IndexedDB, everything else through the app).
   App files are NOT cached here any more: the Android app serves them itself (bundled or downloaded updates),
   so an update is always used right away. */
const KEEP=["hub-remote"];
self.addEventListener("install",e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();await Promise.all(ks.filter(k=>!KEEP.includes(k)).map(k=>caches.delete(k)));
  await self.clients.claim();
  /* reload open windows once so they stop using files from the old cache */
  const cs=await self.clients.matchAll({type:"window"});cs.forEach(c=>{try{c.navigate(c.url)}catch(x){}})})())});
let MAP=null;
async function blobMap(){if(MAP)return MAP;let m={};try{m=await (await fetch("data/blobmap.json")).json()}catch(e){}
  try{if(await caches.has("hub-remote")){const r=await (await caches.open("hub-remote")).match("/data/blobmap-remote.json");if(r)Object.assign(m,await r.json())}}catch(e){}
  MAP=m;return MAP}
self.addEventListener("message",e=>{if(e.data==="blobmap")MAP=null});
function idbGet(id){return new Promise(res=>{const r=indexedDB.open("hub_blobs",1);r.onupgradeneeded=()=>r.result.createObjectStore("b");r.onerror=()=>res(null);
  r.onsuccess=()=>{try{const t=r.result.transaction("b").objectStore("b").get(id);t.onsuccess=()=>res(t.result||null);t.onerror=()=>res(null)}catch(e){res(null)}}})}
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(u.origin!==location.origin||!u.pathname.startsWith("/_blob/"))return;   /* everything else: straight to the app */
  const id=u.pathname.slice(7);
  e.respondWith((async()=>{const b=await idbGet(id);if(b)return new Response(b,{headers:{"Content-Type":b.type||"image/jpeg"}});
    try{const r=await fetch(e.request);if(r.ok)return r}catch(x){}
    const m=(await blobMap())[id];if(m){if(/^https?:/.test(m))return Response.redirect(m,302);return fetch(m)}
    return new Response("",{status:404})})())});
