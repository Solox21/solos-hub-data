/* Hub shell: navigation between views, Home dashboard, database connection, Release Radar refresh. */
const HUB=(()=>{
const $=id=>document.getElementById(id);
const VIEWS={home:"v-home",radar:"v-radar",anime:"v-anime",guides:"v-guides",gta:"v-gta",poe:"v-poe",cguide:"v-cguide"};
const LEGACY={moves:"gta",cheats:"gta",poe2:"poe"};
const RADAR_TASK="trig_01JpY16vUeSxCeMJGoPvf2Wr";
const H={view:"home",noDb:false};

/* ---------- navigation ---------- */
function go(v,opts){opts=opts||{};v=LEGACY[v]||v;if(!VIEWS[v])v="home";
  H.view=v;
  for(const [k,id] of Object.entries(VIEWS))$(id).hidden=k!==v;
  document.body.className="v-"+v;
  document.querySelectorAll("[data-nav]").forEach(b=>{const n=b.dataset.nav;
    const on=n===v||(n==="guides"&&["guides","gta","poe","cguide"].includes(v))||(n==="guides-all"&&["guides","gta","poe","cguide"].includes(v));
    if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  closeMenu();
  const T={home:["Hub","Solo's Hub"],radar:["Release Radar","Release Radar"],anime:["Anime Radar","Anime Radar"],guides:["Gaming Guides","Gaming Guides"],gta:["Gaming Guides","GTA VI · Gaming Guides"],poe:["Gaming Guides","Path of Exile 2 · Gaming Guides"]}[v]||["Hub","Solo's Hub"];
  const lg=$("logo");if(lg)lg.innerHTML="Solo's <span>"+T[0]+"</span>";document.title=T[1];
  if(v==="gta"||v==="poe"){if(opts.tab)G.setTab(v,opts.tab);else G.render(v)}
  if(v==="guides"){G.status("gta6");G.status("poe2");if(typeof CG!=="undefined")CG.cards()}
  if(v==="cguide"&&typeof CG!=="undefined")CG.view();
  if(v==="home"){renderHome();renderFeed()}
  if(v==="radar")radarStatus();
  if(v==="anime"&&typeof ANIME!=="undefined")ANIME.render();
  try{localStorage.setItem("hub_view",v)}catch(e){}
  if(opts.push!==false){try{history.replaceState(null,"","#"+v)}catch(e){}window.scrollTo(0,0)}}
const menu=$("gmenu"),mbtn=$("nvguides");
function closeMenu(){menu.hidden=true;mbtn.setAttribute("aria-expanded","false")}
mbtn.onclick=e=>{e.stopPropagation();go("guides")};
document.addEventListener("click",e=>{
  if(!menu.hidden&&!e.target.closest(".nvg"))closeMenu();
  const g=e.target.closest("[data-go]");if(g){e.preventDefault();go(g.dataset.go,{tab:g.dataset.tab})}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!menu.hidden){closeMenu();mbtn.focus()}});
window.addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(VIEWS[h]||LEGACY[h])go(h,{push:false})});

/* ---------- Home ---------- */
function renderHome(){
  const today=new Date();today.setHours(0,0,0,0);
  const rel=$("h-rel");rel.textContent="";
  if(!loaded){rel.append(el("div","hnone",H.noDb?"Open this page in Claude to load your watchlist.":"Loading the watchlist…"))}
  else{
    const up=games.filter(g=>!g.hidden&&g.date&&g.status!=="released"&&parse(g.date)>=today).sort((a,b)=>a.date.localeCompare(b.date));
    const days=g=>Math.round((parse(g.date)-today)/864e5);
    const wk=up.filter(g=>days(g)<=7),mo=up.filter(g=>days(g)<=30);
    rel.append(el("p","hsum",wk.length+" this week · "+mo.length+" in the next 30 days · "+games.filter(g=>!g.hidden&&g.status!=="released").length+" tracked"));
    const list=(mo.length?mo:up).slice(0,6);
    if(!list.length)rel.append(el("div","hnone","Nothing with a date coming up."));
    const gr=el("div","hrg");
    list.forEach(g=>{const b=el("button","hr");b.type="button";const c=CATS[g.cat]||CATS.aaa;
      const th=el("span","hth");th.style.background=c.c1;if(g.img){const im=el("img");im.src=g.img;im.alt="";im.loading="lazy";im.onerror=()=>im.remove();th.append(im)}
      const tx=el("span","htx");tx.append(el("b",null,g.title),el("span",null,[g.platforms,g.genre].filter(Boolean).join(" · ")));
      const d=days(g);const pill=el("span","hdate",d===0?"Today":d===1?"Tomorrow":d<=7?"In "+d+" days":fmtShort(parse(g.date),parse(g.date).getFullYear()!==today.getFullYear()));
      if(d<=7)pill.classList.add("soon");
      b.append(th,tx,pill);b.onclick=()=>{go("radar");jumpTo(g)};gr.append(b)});
    rel.append(gr)}
  renderAnimeSoon(today);
  const nl=$("h-news");nl.textContent="";const news=(report&&report.news)||[];
  if(!news.length)nl.append(el("li","hnone",loaded?"No news today.":"—"));
  news.slice(0,4).forEach(it=>{const li=el("li");const g=findGame(it.game);const b=el(g?"button":"span","hnb",it.game||"");if(g){b.type="button";b.onclick=()=>{go("radar");jumpTo(g)}}li.append(b,el("span",null,it.text||""));nl.append(li)});
  const hg=$("h-guides");hg.textContent="";
  [["gta6","gta","GTA VI","Moves & cheats"],["poe2","poe","Path of Exile 2","Builds & tips"]].forEach(([id,v,name,sub])=>{
    const m=G.meta[id]||{};const b=el("button","hgi");b.type="button";b.onclick=()=>go(v);
    const t=el("span","htx");t.append(el("b",null,name),el("span",null,G.busy(m)?"Refreshing…":(m.updated?"Updated "+G.fmtDate(m.updated):sub)));
    const ch=Array.isArray(m.changes)&&m.changes[0]?el("span","hch",m.changes[0]):null;
    b.append(t);if(ch)b.append(ch);b.append(el("span","harr","→"));hg.append(b)});
  const hb=$("h-build");hb.textContent="";const mb=G.myBuild();
  if(!mb){hb.append(el("div","hnone","No build pinned yet. Open the builds and tap ★ on one."))}
  else{const card=el("button","hbuild");card.type="button";card.onclick=()=>go("poe");
    card.append(el("span","htier",mb.tier||""),el("b",null,mb.name),el("span",null,[mb.cls,mb.asc].filter(Boolean).join(" · ")),el("em",null,mb.skills||""));
    if(Array.isArray(mb.ascOrder)&&mb.ascOrder.length)card.append(el("span","hnext","Next ascendancy: "+mb.ascOrder[0]));
    hb.append(card)}
  const hc=$("h-cheats");hc.textContent="";const [n,t]=G.cheatCount();
  const bar=el("div","hprog");const fill=el("i");const em=el("em");em.style.width=(t?Math.round(n/t*100):0)+"%";fill.append(em);
  bar.append(el("b",null,n+" / "+t),el("span",null," cheats unlocked"),fill);hc.append(bar);
  hc.append(el("p","hnote",n?"Tick more on the Cheats tab as you unlock them.":"Cheats open after you finish the story. Tick them on the Cheats tab as you unlock them."))}

/* ---------- Home: anime starting soon (from the Anime Radar list) ---------- */
function renderAnimeSoon(today){const box=$("h-anime");if(!box)return;
  if(typeof ANIME==="undefined"||!ANIME.soon){$("h-animec").hidden=true;return}
  ANIME.prep();box.textContent="";
  let list=ANIME.soon(45);const more=list.length;
  if(!list.length)list=ANIME.soon(120);
  const mine=list.filter(a=>ANIME.mine(a.id));const rest=list.filter(a=>!ANIME.mine(a.id));
  list=mine.concat(rest).slice(0,6).sort((a,b)=>ANIME.startDay(a).localeCompare(ANIME.startDay(b)));
  if(!list.length){box.append(el("div","hnone","No new anime starting in the next weeks."));return}
  box.append(el("p","hsum",more+" starting in the next 6 weeks"+(mine.length?" · "+mine.length+" on your lists":"")));
  const gr=el("div","hrg");
  list.forEach(a=>{const b=el("button","hr");b.type="button";const th=el("span","hth");th.style.background="#1a1030";
    const u=ANIME.pic(a.id);if(u){const im=el("img");im.src=u;im.alt="";im.loading="lazy";im.onerror=()=>im.remove();th.append(im)}
    const tx=el("span","htx");tx.append(el("b",null,a.title),el("span",null,[ANIME.mine(a.id)?"★ Your list":"",a.kind,a.stream].filter(Boolean).join(" · ")));
    const sd=ANIME.startDay(a),d=Math.round((parse(sd)-today)/864e5),exact=String(a.date).length===10;
    const pill=el("span","hdate",exact?(d<=1?"Tomorrow":d<=7?"In "+d+" days":fmtShort(parse(sd),false)):fmtShort(parse(sd),true).replace(/ \d+ /," "));
    if(exact&&d<=7)pill.classList.add("soon");
    b.append(th,tx,pill);b.onclick=()=>ANIME.open(a.id);gr.append(b)});
  box.append(gr)}

/* ---------- Home news feed (doc meta/news: gaming + anime) ---------- */
let NEWS=null,feedKind="gaming";try{feedKind=localStorage.getItem("hub_feed")||"gaming"}catch(e){}
function ago(iso){const m=Math.round((Date.now()-Date.parse(iso))/6e4);if(!(m>=0))return"";if(m<60)return m+" min ago";const h=Math.round(m/60);if(h<24)return h+" h ago";const d=Math.round(h/24);return d+(d===1?" day ago":" days ago")}
function renderFeed(){const c=$("h-feedc");if(!c)return;const has=NEWS&&((NEWS.gaming||[]).length||(NEWS.anime||[]).length);c.hidden=!has;if(!has)return;
  c.querySelectorAll("[data-hf]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.hf===feedKind)));
  const box=$("h-feed");box.textContent="";const list=(NEWS[feedKind]||[]).slice(0,8);
  if(!list.length)box.append(el("div","hnone","No "+feedKind+" news right now."));
  list.forEach(it=>{const a=el("a","hfi");a.href=it.url;a.target="_blank";a.rel="noopener";
    const th=el("span","hfimg");if(it.img&&/^https:\/\//.test(it.img)){const im=el("img");im.src=it.img;im.alt="";im.loading="lazy";im.onerror=()=>im.remove();th.append(im)}
    const tx=el("span","htx");tx.append(el("b",null,it.title),el("span",null,[it.src,ago(it.at)].filter(Boolean).join(" · ")));
    a.append(th,tx);if(it.mine)a.append(el("span","hfm","★ Your list"));box.append(a)});
  const u=$("h-feedu");if(u)u.textContent=NEWS.updated?"Updated "+ago(NEWS.updated):""}
document.addEventListener("click",e=>{const b=e.target.closest("[data-hf]");if(!b)return;feedKind=b.dataset.hf;try{localStorage.setItem("hub_feed",feedKind)}catch(x){}renderFeed()});
function setNews(n){NEWS=n;renderFeed()}

/* ---------- Release Radar refresh ---------- */
function radarStatus(){let box=$("st-radar");
  if(!box){box=document.createElement("div");box.id="st-radar";box.className="gst rst";document.querySelector("#v-radar .tools").prepend(box)}
  const b=G.busy(report);
  box.innerHTML='<span class="'+(b?"busy":"")+'">'+(b?"⏳ Refreshing — new data in a few minutes":"")+'</span><button type="button" class="rfb"'+(b?" disabled":"")+'><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/></svg>Refresh</button>';
  box.querySelector("button").onclick=refreshRadar}
async function refreshRadar(){
  if(!DB){toast("Open this page in Claude to refresh.");return}
  const now=new Date().toISOString();
  try{await DB.doc("meta/report").update({refreshRequested:now})}catch(e){try{await DB.doc("meta/report").set(Object.assign({},report||{},{refreshRequested:now}))}catch(x){}}
  report=Object.assign({},report||{},{refreshRequested:now});radarStatus();
  try{const mcp=await window.claude.use("mcp");if(!mcp)throw 0;
    await mcp.callTool("Claude Code Remote","fire_trigger",{trigger_id:RADAR_TASK,text:"Refresh radar"},{cache:false});
    toast("Refreshing the radar — new dates, news and games show up in a few minutes.")}
  catch(e){toast("Couldn't start the refresh. Try again in a moment.")}}

H.go=go;H.renderHome=renderHome;H.setNews=setNews;H.radarStatus=radarStatus;
return H;
})();
window.HUB=HUB;

/* ---------- start + database ---------- */
(async()=>{
  render();
  let v0="home";try{const s=localStorage.getItem("hub_view");if(s)v0=s}catch(e){}
  const h=location.hash.slice(1);if(h)v0=h;
  HUB.go(v0,{push:false});
  const timer=setTimeout(()=>{if(!loaded){document.getElementById("meta").textContent="Couldn't reach the watchlist. Reload the page to try again."}},10000);
  let db=null;try{db=window.claude&&await window.claude.use("db")}catch(e){}
  if(!db){clearTimeout(timer);document.getElementById("meta").textContent="Open this page in Claude to load the watchlist.";HUB.noDb=true;HUB.renderHome();return}
  DB=db;document.getElementById("addbtn").hidden=false;
  if(typeof ANIME!=="undefined"&&HUB.view==="anime")ANIME.render();
  const homeIfOpen=()=>{if(HUB.view==="home")HUB.renderHome()};
  /* database snapshots are read-only: work on copies so ticks, pins and edits can change them */
  const C=x=>x==null?x:JSON.parse(JSON.stringify(x));
  db.collection("games").onSnapshot(snap=>{clearTimeout(timer);games=snap.docs.filter(d=>d.exists).map(d=>({id:d.id,...C(d.data())}));loaded=true;render();renderBrief();homeIfOpen()},()=>{clearTimeout(timer);document.getElementById("meta").textContent="Couldn't load the watchlist. Reload to try again."});
  db.doc("meta/news").onSnapshot(s=>{HUB.setNews(s.exists?C(s.data()):null)},()=>{});
  db.doc("meta/report").onSnapshot(s=>{report=s.exists?C(s.data()):null;renderBrief();render();HUB.radarStatus();homeIfOpen()},()=>{});
  db.collection("guides").onSnapshot(snap=>{snap.docs.forEach(d=>{if(d.exists)G.apply(d.id,C(d.data()))});homeIfOpen()},()=>{});
  db.collection("imports").onSnapshot(snap=>{G.setImports(snap.docs.filter(d=>d.exists).map(d=>({id:d.id,...C(d.data())})));homeIfOpen()},()=>{});
  db.doc("progress/solo").onSnapshot(s=>{if(s.exists)G.setProgress(C(s.data()));homeIfOpen()},()=>{});
})();
