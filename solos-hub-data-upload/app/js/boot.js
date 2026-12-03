/* Standalone mode: Solo's Hub without Claude.
   Replaces the Claude runtime (window.claude.use) with local versions:
   - db:     your data, saved in this browser (localStorage), first filled from data/seed.json
   - assets: pictures you add, saved in this browser (IndexedDB), served at /_blob/<id> by the service worker
   - sample / mcp: not available outside Claude (AI photo matching, Claude refreshes) — those buttons are hidden
   Backup / restore / move to another device: the ⚙ button in the top bar. */
(function(){
const KEY="hub_db_v1";
/* older app versions kept updates in a service-worker cache; on Android updates now live in the app's own storage */
if(window.AndroidBridge&&"caches" in window){caches.has("hub-app").then(h=>{if(!h)return;
  /* reload at most once, and only if the old cache really held files (an empty one can be re-created by an old service worker) */
  return caches.open("hub-app").then(c=>c.keys()).then(k=>caches.delete("hub-app").then(()=>{let once=null;try{once=sessionStorage.getItem("hub_rl")}catch(e){}
    if(k.length&&!once){try{sessionStorage.setItem("hub_rl","1")}catch(e){}location.reload()}}))}).catch(()=>{})}
document.documentElement.classList.add("standalone");
const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
let store=null;const listeners=new Set();
function save(){try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){alert("Storage is full — export a backup and remove some photos.")}}
async function load(){
  if(store)return store;
  try{store=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){store=null}
  if(!store){try{store=await (await fetch("data/seed.json",{cache:"no-store"})).json()}catch(e){store={}}save()}
  return store}
const ready=load();
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}

/* ---- automatic data updates ----
   New games, anime episodes, posters and guides come from GitHub (updated by Claude every 3 days).
   Only catalog data is replaced. Your ratings, watchlist, episodes, photos and imports stay. */
const RAW_ROOT="https://raw.githubusercontent.com/Solox21/solos-hub-data/main/";
/* the files may sit at the top of the project or inside the uploaded folder */
/* repo folder of the data ("" or "solos-hub-data-upload/"); files are read with the app's GitHub key so the repo can be private */
const PFXS=["solos-hub-data-upload/",""];
let PFX=(lsGet("hub_base")||PFXS[0]).replace(RAW_ROOT,"");if(!PFXS.includes(PFX))PFX=PFXS[0];
const API="https://api.github.com/repos/Solox21/solos-hub-data/contents/";
async function ghGet(rel,ms){const t=await ghToken();const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),ms||15000);
  try{if(t){try{const r=await fetch(API+rel.split("/").map(encodeURIComponent).join("/")+"?ref=main",{headers:{Authorization:"Bearer "+t,Accept:"application/vnd.github.raw"},cache:"no-store",signal:ac.signal});if(r.ok)return r}catch(e){}}
    return await fetch(RAW_ROOT+rel+"?t="+Date.now(),{cache:"no-store",signal:ac.signal})}finally{clearTimeout(tm)}}
async function ghJSON(rel,ms){const r=await ghGet(rel,ms);if(!r.ok)throw new Error(r.status);return r.json()}
const CATALOG=["games","guides","animeinfo","animeposters","meta","carmap"];
const GAME_USER=["rating","ratedAt","liked","likedAt","hidden","removedAt"];
const AT_KEY="hub_data_at",IDS_KEY="hub_cat_ids",CHK_KEY="hub_data_chk";
function applyData(x){
  if(!x||x.app!=="solos-hub"||!x.db||!x.at)return false;
  const cur=lsGet(AT_KEY)||"";if(x.at<=cur)return false;
  let prevIds={};try{prevIds=JSON.parse(lsGet(IDS_KEY)||"{}")}catch(e){}
  const newIds={};
  for(const col of CATALOG){const src=x.db[col];if(!src)continue;
    const old=store[col]||{};const out={};
    for(const id in src){const d=clone(src[id]);
      if(col==="games"&&old[id]){for(const k of GAME_USER)if(k in old[id])d[k]=old[id][k];
        for(const k of ["trailer","trailerPoster"])if(old[id][k]&&!d[k])d[k]=old[id][k]}
      out[id]=d}
    /* keep things you added yourself (not from an earlier update) */
    const was=new Set(prevIds[col]||[]);
    for(const id in old)if(!(id in out)&&!was.has(id)&&!(x.base&&x.base[col]&&x.base[col].includes(id)))out[id]=old[id];
    store[col]=out;newIds[col]=Object.keys(src)}
  save();lsSet(IDS_KEY,JSON.stringify(newIds));lsSet(AT_KEY,x.at);
  /* covers stored in the (private) repo are fetched by the app itself: /ghimg/<file> */
  if(x.blobmap)for(const k in x.blobmap){const v=x.blobmap[k];if(typeof v==="string"&&v.startsWith(RAW_ROOT)&&/\/img\/[^/]+$/.test(v))x.blobmap[k]=window.AndroidBridge?"/ghimg/"+v.split("/").pop():v}
  if(x.blobmap&&"caches" in window)caches.open("hub-remote").then(c=>c.put("/data/blobmap-remote.json",new Response(JSON.stringify(x.blobmap),{headers:{"Content-Type":"application/json"}}))).then(()=>{
    if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.controller.postMessage("blobmap")}).catch(()=>{});
  CATALOG.forEach(notify);pushBlobMap();return true}
async function getJSON(url,ms){const ac=new AbortController();const t=setTimeout(()=>ac.abort(),ms||10000);
  try{const r=await fetch(url,{cache:"no-store",signal:ac.signal});if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(t)}}
let checking=null;
function checkUpdates(force){
  if(checking)return checking;
  const last=+(lsGet(CHK_KEY)||0);if(!force&&Date.now()-last<3*3600e3)return Promise.resolve(null);
  checking=(async()=>{await ready;let changed=false;
    try{changed=applyData(await getJSON("data/hub-data.json",5000))||changed}catch(e){}
    let rem=null,err=null;
    for(const b of [PFX,...PFXS.filter(x=>x!==PFX)]){try{rem=await ghJSON(b+"hub-data.json",20000);if(PFX!==b||lsGet("hub_base")!==b){PFX=b;lsSet("hub_base",b);lsSet(AT_KEY,"")}break}catch(e){err=e}}
    if(rem){changed=applyData(rem)||changed;lsSet(CHK_KEY,String(Date.now()))}else if(force)throw err
    if(changed)toastUpd("Neue Daten geladen ✓");return changed})().finally(()=>{checking=null});
  return checking}
function toastUpd(t){const d=document.createElement("div");d.className="sa-toast";d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3500)}
/* ---- your own anime & games -> GitHub (custom.json), so GitHub can look them up (TMDB / Steam) ---- */
const GH_API="https://api.github.com/repos/Solox21/solos-hub-data/contents/";
async function ghToken(){let t=lsGet("hub_gh_token");if(!t){try{const j=await getJSON("data/sync.json",3000);if(j&&j.token){t=j.token;lsSet("hub_gh_token",t)}}catch(e){}}return t||""}
function customPayload(){const by=(a,b)=>a.id<b.id?-1:1;
  const anime=Object.entries(store.animecustom||{}).map(([id,x])=>({id,title:x.title||"",sea:x.sea||"",date:x.date||""})).filter(x=>x.title).sort(by);
  const games=Object.entries(store.games||{}).filter(([id,x])=>x&&x.addedBy==="solo").map(([id,x])=>({id,title:x.title||"",note:x.note||"",video:x.video||""})).filter(x=>x.title).sort(by);
  /* guides you asked for: the daily sync (Claude) researches them */
  const guides=Object.entries(store.guides||{}).filter(([id,x])=>x&&x.custom&&x.title&&(!x.updated||(x.refreshRequested&&x.refreshRequested>x.updated))).map(([id,x])=>({id,title:x.title,platform:x.platform||"",notes:x.notes||"",sections:x.sections||[],requested:x.refreshRequested||""})).sort(by);
  return {anime,games,guides}}
let syncT=null;function scheduleSync(){clearTimeout(syncT);syncT=setTimeout(()=>syncCustom().catch(()=>{}),2500)}
const b64=s=>btoa(unescape(encodeURIComponent(s)));
async function syncCustom(force){await ready;const t=await ghToken();if(!t)return false;
  const body=JSON.stringify(customPayload(),null,1);if(!force&&body===lsGet("hub_custom_sent"))return false;
  const path=PFX+"custom.json";
  const h={Authorization:"Bearer "+t,Accept:"application/vnd.github+json"};
  let sha;const r=await fetch(GH_API+path+"?ref=main",{headers:h,cache:"no-store"});if(r.ok)sha=(await r.json()).sha;else if(r.status===401||r.status===403){toastUpd("GitHub-Sync: Schlüssel ungültig (⚙)");return false}
  const put=await fetch(GH_API+path,{method:"PUT",headers:Object.assign({"Content-Type":"application/json"},h),body:JSON.stringify({message:"My anime & games from the app",content:b64(body),sha,branch:"main"})});
  if(!put.ok){if(put.status===409||put.status===422)scheduleSync();return false}
  lsSet("hub_custom_sent",body);lsSet("hub_custom_at",new Date().toISOString());toastUpd("An GitHub gesendet ✓");
  setTimeout(()=>checkUpdates(true).catch(()=>{}),150000);setTimeout(()=>checkUpdates(true).catch(()=>{}),300000);return true}
ready.then(()=>setTimeout(scheduleSync,4000));
async function pushBlobMap(){try{if(!window.AndroidBridge||!AndroidBridge.setBlobMap)return;let m={};
  try{m=await (await fetch("data/blobmap.json")).json()}catch(e){}
  try{const r=await (await caches.open("hub-remote")).match("/data/blobmap-remote.json");if(r)Object.assign(m,await r.json())}catch(e){}
  AndroidBridge.setBlobMap(JSON.stringify(m))}catch(e){}}
ready.then(()=>setTimeout(pushBlobMap,500));
/* installed app version (from the APK), shown in ⚙ as "v1.5 · Update 9" */
getJSON("data/sync.json",3000).then(j=>{if(j&&j.apk)lsSet("hub_apk",String(j.apk))}).catch(()=>{});

/* ---- app updates: new looks/features come from GitHub too, so the APK only has to be installed once ----
   Files are downloaded completely first, then used from the next start on (served by the service worker). */

const APP_V_KEY="hub_app_v",BUNDLED_APP_V=12;
async function checkAppUpdate(){
  if(!("caches" in window))return false;
  let cur=+(lsGet(APP_V_KEY)||BUNDLED_APP_V);
  /* fresh install / no downloaded update on the phone: the bundled files are what runs */
  if(window.AndroidBridge&&AndroidBridge.hasLiveApp&&!AndroidBridge.hasLiveApp()){cur=BUNDLED_APP_V;lsSet(APP_V_KEY,String(cur))}
  const man=await ghJSON(PFX+"app/version.json",15000);
  if(!man||!(+man.v>cur)||!Array.isArray(man.files)||!man.files.length)return false;
  const got=[];
  for(const f of man.files){if(!/^[a-z0-9_\-\/.]+$/i.test(f)||f.includes(".."))return false;
    const r=await ghGet(PFX+"app/"+f,20000);if(!r.ok)return false;got.push([f,await r.blob()])}
  if(window.AndroidBridge&&AndroidBridge.saveAppFile){
    AndroidBridge.startApp();
    for(const [f,b] of got){const d=(await toData(b)).split(",")[1]||"";if(!AndroidBridge.saveAppFile(f,d))return false}
    if(!AndroidBridge.commitApp())return false;
    lsSet(APP_V_KEY,String(man.v));toastUpd("App-Update geladen – beim nächsten Öffnen aktiv ✓");return true}
  const mime=f=>f.endsWith(".html")?"text/html; charset=utf-8":f.endsWith(".css")?"text/css; charset=utf-8":f.endsWith(".js")?"application/javascript; charset=utf-8":f.endsWith(".json")?"application/json":f.endsWith(".png")?"image/png":f.endsWith(".jpg")?"image/jpeg":"application/octet-stream";
  await caches.delete("hub-app-next");const c=await caches.open("hub-app-next");
  for(const [f,b] of got)await c.put("/"+f,new Response(b,{headers:{"Content-Type":mime(f)}}));
  /* swap in one go */
  await caches.delete("hub-app");const live=await caches.open("hub-app");
  for(const req of await c.keys())await live.put(req,await c.match(req));
  await caches.delete("hub-app-next");lsSet(APP_V_KEY,String(man.v));
  toastUpd("App-Update geladen – beim nächsten Öffnen aktiv ✓");return true}
ready.then(()=>setTimeout(()=>{checkUpdates(false).catch(()=>{}).finally(()=>checkAppUpdate().catch(()=>{}))},1500));
document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkUpdates(false).catch(()=>{})});
function split(path){const p=String(path).split("/");return [p[0],p.slice(1).join("/")]}
function docSnap(col,id){const d=store[col]&&store[col][id];return {id,exists:d!==undefined,data:()=>clone(d)}}
function colSnap(col){const c=store[col]||{};return {docs:Object.keys(c).map(id=>docSnap(col,id))}}
function notify(col){listeners.forEach(l=>{if(l.col===col)setTimeout(()=>l.fire(),0)});if(col==="animecustom"||col==="games"||col==="guides")scheduleSync()}
const db={
  doc(path){const [col,id]=split(path);return {
    async get(){await ready;return docSnap(col,id)},
    async set(data){await ready;(store[col]=store[col]||{})[id]=clone(data);save();notify(col)},
    async update(patch){await ready;const c=(store[col]=store[col]||{});const cur=c[id]||{};
      for(const k in patch){const v=patch[k];if(v&&typeof v==="object"&&v.__delete__)delete cur[k];else cur[k]=clone(v)}c[id]=cur;save();notify(col)},
    async delete(){await ready;if(store[col])delete store[col][id];save();notify(col)},
    onSnapshot(cb,err){const l={col,fire:()=>{try{cb(docSnap(col,id))}catch(e){console.error(e)}}};listeners.add(l);ready.then(l.fire,err);return ()=>listeners.delete(l)}}},
  collection(col){return {
    async get(){await ready;return colSnap(col)},
    onSnapshot(cb,err){const l={col,fire:()=>{try{cb(colSnap(col))}catch(e){console.error(e)}}};listeners.add(l);ready.then(l.fire,err);return ()=>listeners.delete(l)}}}
};
/* pictures you add */
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open("hub_blobs",1);r.onupgradeneeded=()=>r.result.createObjectStore("b");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function putBlob(id,blob){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction("b","readwrite");t.objectStore("b").put(blob,id);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function allBlobs(){const d=await idb();return new Promise((res,rej)=>{const out={};const t=d.transaction("b");const s=t.objectStore("b").openCursor();s.onsuccess=()=>{const c=s.result;if(c){out[c.key]=c.value;c.continue()}else res(out)};s.onerror=()=>rej(s.error)})}
const assets={async upload(file){const id="u"+Array.from(crypto.getRandomValues(new Uint8Array(15)),b=>b.toString(16).padStart(2,"0")).join("");await putBlob(id,file);return {url:"/_blob/"+id,id}}};
window.claude={async use(name){if(name==="db"){await ready;return db}if(name==="assets")return assets;return null}};

/* service worker: offline + serves /_blob/ pictures */
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

/* ⚙ backup / restore */
const toData=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function exportAll(){await ready;const bl=await allBlobs().catch(()=>({}));const pics={};for(const k in bl)pics[k]=await toData(bl[k]);
  const local={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("hub_")&&k!==KEY)local[k]=localStorage.getItem(k)}
  const blob=new Blob([JSON.stringify({app:"solos-hub",v:1,at:new Date().toISOString(),db:store,local,pics})],{type:"application/json"});
  const fname="solos-hub-backup-"+new Date().toISOString().slice(0,10)+".json";
  if(window.AndroidBridge){const b64=(await toData(blob)).split(",")[1];window.AndroidBridge.saveFile(fname,b64,"application/json");return}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="solos-hub-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function importAll(file){const x=JSON.parse(await file.text());if(!x||x.app!=="solos-hub"||!x.db){alert("That isn't a Solo's Hub backup.");return}
  store=x.db;save();for(const k in (x.local||{}))localStorage.setItem(k,x.local[k]);
  for(const k in (x.pics||{})){const b=await (await fetch(x.pics[k])).blob();await putBlob(k,b)}location.reload()}
function settings(){let d=document.getElementById("sa-dlg");
  if(!d){d=document.createElement("div");d.id="sa-dlg";d.className="sa-dlg";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","App settings");
    d.innerHTML='<div class="sa-box"><button type="button" class="sa-x" aria-label="Close">✕</button><h2>Solo\'s Hub · App</h2><p>Your data is saved on <b>this device</b>. To move it to your phone or PC, export a backup here and import it there.</p><div class="sa-act"><button type="button" class="sa-b" data-sa="exp">⬇ Export backup</button><label class="sa-b">⬆ Import backup<input type="file" accept="application/json,.json" hidden></label><button type="button" class="sa-b" data-sa="upd">🔄 Jetzt nach neuen Daten suchen</button><button type="button" class="sa-b warn" data-sa="reset">Reset to starting data</button></div><div class="sa-sync"><b>Eigene Anime & Spiele</b><span class="sa-sst"></span><div class="sa-row"><input type="password" class="sa-tok" placeholder="GitHub-Schlüssel (github_pat_…)" autocomplete="off"><button type="button" class="sa-b sm" data-sa="tok">Speichern</button></div></div><p class="sa-note sa-at"></p><p class="sa-note">New games, anime episodes and guides arrive automatically (Claude updates them every 3 days). Not in the app: AI photo matching. Anime posters load from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.</p></div>';
    document.body.append(d);
    d.addEventListener("click",e=>{if(e.target===d||e.target.closest(".sa-x"))d.hidden=true;const b=e.target.closest("[data-sa]");if(!b)return;
      if(b.dataset.sa==="exp")exportAll();
      if(b.dataset.sa==="tok"){const v=d.querySelector(".sa-tok").value.trim();if(v){lsSet("hub_gh_token",v);d.querySelector(".sa-tok").value="";syncCustom(true).then(ok=>{toastUpd(ok?"GitHub-Sync aktiv ✓":"Gespeichert");showAt(d)})}}
      if(b.dataset.sa==="upd"){b.disabled=true;b.textContent="Suche…";checkUpdates(true).then(async c=>[c,await checkAppUpdate().catch(()=>false)]).then(([c,a])=>{if(!c&&!a)toastUpd("Alles aktuell ✓");showAt(d)}).catch(()=>toastUpd("Keine Verbindung – später nochmal")).finally(()=>{b.disabled=false;b.textContent="🔄 Jetzt nach neuen Daten suchen"})}
      if(b.dataset.sa==="reset"&&confirm("Reset everything on this device to the starting data? Export a backup first if you want to keep your changes.")){[KEY,AT_KEY,IDS_KEY,CHK_KEY,APP_V_KEY].forEach(k=>localStorage.removeItem(k));try{window.AndroidBridge&&AndroidBridge.clearApp()}catch(x){}Promise.resolve("caches" in window&&caches.delete("hub-app")).finally(()=>location.reload())}});
    d.querySelector('input[type=file]').addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(f)importAll(f).catch(()=>alert("Couldn't read that backup."))})}
  showAt(d);d.hidden=false}
function showAt(d){ghToken().then(t=>{const el=d.querySelector(".sa-sst");if(el)el.textContent=t?" ✓ wird automatisch an GitHub gesendet und dort nachgeschlagen (TMDB / Steam)":" – noch kein GitHub-Schlüssel"});const a=lsGet(AT_KEY);const el=d.querySelector(".sa-at");if(el)el.textContent=(a?"Datenstand: "+new Date(a).toLocaleString("de-DE",{dateStyle:"medium",timeStyle:"short"}):"Datenstand: Installation")+" · Solo's Hub v"+(lsGet("hub_apk")||"1.5")+" · Update "+(lsGet(APP_V_KEY)||BUNDLED_APP_V)}
window.addEventListener("DOMContentLoaded",()=>{const tin=document.querySelector(".top .tin");if(!tin)return;
  const rf=document.createElement("button");rf.type="button";rf.className="sa-gear sa-rf";rf.setAttribute("aria-label","Check for new data");rf.title="Neue Daten suchen";rf.textContent="⟳";
  rf.onclick=()=>{if(rf.classList.contains("spin"))return;rf.classList.add("spin");checkUpdates(true).then(async c=>[c,await checkAppUpdate().catch(()=>false)]).then(([c,a])=>{if(!c&&!a)toastUpd("Alles aktuell ✓")}).catch(()=>toastUpd("Keine Verbindung – später nochmal")).finally(()=>rf.classList.remove("spin"))};tin.append(rf);
  const b=document.createElement("button");b.type="button";b.className="sa-gear";b.setAttribute("aria-label","App settings and backup");b.textContent="⚙";b.onclick=settings;tin.append(b);
  const st=document.createElement("style");st.textContent=`.standalone .rfb,.standalone [data-abulk],.standalone [data-lkbulk],.standalone .gst .busy{display:none!important}
.sa-gear{all:unset;cursor:pointer;width:38px;height:38px;display:grid;place-items:center;border-radius:50%;font-size:19px;color:var(--muted);flex:none}
.sa-rf{font-size:22px;margin-left:auto;margin-right:-10px}.sa-rf.spin{animation:sa-spin .8s linear infinite;pointer-events:none}@keyframes sa-spin{to{transform:rotate(360deg)}}
.sa-gear:hover{color:var(--fg);background:var(--surface)}.sa-gear:focus-visible{outline:2px solid var(--accent)}
.sa-dlg{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.75)}.sa-dlg[hidden]{display:none!important}
.sa-box{position:relative;width:min(520px,100%);background:var(--surface);color:var(--fg);border:1px solid var(--line);border-radius:14px;padding:22px}
.sa-box h2{margin:0 0 8px;font:700 20px var(--display,system-ui)}.sa-box p{color:var(--muted);font-size:14px;line-height:1.5}
.sa-act{display:grid;gap:8px;margin:14px 0}.sa-b{all:unset;cursor:pointer;text-align:center;padding:11px 14px;border-radius:10px;background:var(--surface-2);border:1px solid var(--line);font:700 14px var(--body,system-ui)}
.sa-b:hover{border-color:var(--accent)}.sa-b.warn{color:#ff8a8a}.sa-note{font-size:12px!important}
.sa-toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:130;background:var(--surface-2);color:var(--fg);border:1px solid var(--line);padding:10px 16px;border-radius:999px;font:600 14px var(--body,system-ui);box-shadow:0 6px 20px rgba(0,0,0,.4)}
.sa-sync{margin:6px 0 4px;font-size:13.5px;color:var(--muted)}.sa-sync b{color:var(--fg)}
.sa-row{display:flex;gap:8px;margin-top:8px}.sa-tok{flex:1;min-width:0;font:500 14px var(--body,system-ui);color:var(--fg);background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:9px 11px}
.sa-b.sm{padding:9px 12px}
.sa-b[disabled]{opacity:.6;cursor:wait}
.sa-x{all:unset;cursor:pointer;position:absolute;top:10px;right:10px;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:var(--surface-2)}`;
  document.head.append(st)});
})();
