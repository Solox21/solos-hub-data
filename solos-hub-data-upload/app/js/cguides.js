/* Your own guides: add any game, pick what the guide should cover, Claude researches and fills it.
   Data: doc guides/<id> {title, custom:true, platform, notes, sections:[keys], content:{key:[{title,text,tag,code}]},
   intro, sources:[{name,url}], updated, changes, refreshRequested}. */
const CG=(()=>{
const $=id=>document.getElementById(id);
const hx=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const GUIDE_TASK="trig_019Me6QMguw28fEBYZcj2CBx";
const SECS=[["walkthrough","Walkthrough & story tips"],["beginner","Beginner tips"],["builds","Best builds / tier list"],["controls","Controls & combat moves"],
  ["cheats","Cheats & codes"],["collectibles","Collectibles & secrets"],["bosses","Boss guides"],["missables","Missables checklist"],["trophies","Trophies / achievements"],["map","Locations & map spots"]];
const SNAME=Object.fromEntries(SECS);
const COLORS=["#ff7a59","#7b5cff","#2fd3c0","#ffb547","#ff4f8b","#3f8cff","#9be15d","#c13cff"];
let G={},sub=false,cur="",tab="";
const isApp=()=>document.documentElement.classList.contains("standalone");
const hasDB=()=>typeof DB!=="undefined"&&!!DB;
function hash(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
function slug(t){return String(t).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"guide"}
function fmt(s){const d=new Date(s);return isNaN(d)?"":d.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}
function busy(g){return !!(g&&g.refreshRequested&&(!g.updated||g.refreshRequested>g.updated))}
function toastC(m){if(typeof toast==="function")toast(m);else console.log(m)}
function subscribe(){if(sub||!hasDB())return;sub=true;
  DB.collection("guides").onSnapshot(snap=>{const o={};snap.docs.forEach(d=>{if(d.exists){const x=JSON.parse(JSON.stringify(d.data()||{}));if(x.custom)o[d.id]=x}});G=o;
    if(window.HUB&&HUB.view==="guides")cards();if(window.HUB&&HUB.view==="cguide")view()},()=>{})}

/* ---------- cards on the Gaming Guides page ---------- */
function cards(){subscribe();const grid=document.querySelector("#v-guides .gd-grid");if(!grid)return;
  grid.querySelectorAll(".cg-card").forEach(x=>x.remove());
  Object.keys(G).sort((a,b)=>String(G[a].title).localeCompare(String(G[b].title))).forEach(id=>{const g=G[id];
    const b=document.createElement("button");b.type="button";b.className="gd-card cg-card";b.dataset.cg=id;
    const c=COLORS[hash(id)%COLORS.length];const secs=(g.sections||[]).map(k=>SNAME[k]).filter(Boolean);
    b.innerHTML='<div class="gd-art cg-art" style="--c:'+c+'" aria-hidden="true"><b>'+hx(g.title)+'</b></div><div class="gd-tx"><strong>'+hx(g.title)+'</strong><span>'+hx(secs.slice(0,3).join(" · ")+(secs.length>3?" · +"+(secs.length-3):""))+'</span><em>'+(busy(g)?(isApp()?"⏳ Claude writes it — ready after the next daily sync":"⏳ Researching…"):g.updated?"Updated "+hx(fmt(g.updated)):"")+'</em></div>';
    grid.append(b)});
  const add=document.createElement("button");add.type="button";add.className="gd-card cg-card cg-add";add.dataset.cgadd="1";
  add.innerHTML='<div class="gd-art cg-art plus" aria-hidden="true"><b>+</b></div><div class="gd-tx"><strong>Add a guide</strong><span>Any game — you choose what the guide covers, Claude researches it.</span><em></em></div>';
  grid.append(add)}

/* ---------- add / edit form ---------- */
function form(id){const g=id?G[id]:null;let d=$("cg-dlg");
  if(!d){d=document.createElement("div");d.id="cg-dlg";d.className="cg-dlg";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","Add a guide");
    d.addEventListener("click",e=>{if(e.target===d)d.hidden=true});document.body.append(d)}
  const sel=g?g.sections||[]:["walkthrough","beginner"];
  d.innerHTML='<form class="cg-box"><button type="button" class="cg-x" aria-label="Close">✕</button><h2>'+(g?"Edit guide":"Add a guide")+'</h2>'
   +'<label>Game *<input name="title" required maxlength="80" placeholder="e.g. Elden Ring Nightreign" value="'+hx(g?g.title:"")+'"'+(g?' readonly':'')+'></label>'
   +'<label>Platform you play on<input name="platform" maxlength="40" placeholder="PS5, PC, Switch 2…" value="'+hx(g?g.platform:"")+'"></label>'
   +'<fieldset><legend>What should the guide cover?</legend><div class="cg-opts">'+SECS.map(s=>'<label class="cg-opt"><input type="checkbox" name="s" value="'+s[0]+'"'+(sel.includes(s[0])?' checked':'')+'><span>'+hx(s[1])+'</span></label>').join("")+'</div></fieldset>'
   +'<label>Anything special? (optional)<textarea name="notes" rows="2" maxlength="300" placeholder="e.g. I play a mage, I want the platinum trophy, no spoilers">'+hx(g?g.notes:"")+'</textarea></label>'
   +'<p class="cg-err" hidden></p><div class="cg-act">'+(g?'<button type="button" class="cg-b warn" data-cgdel="'+id+'">Delete guide</button>':'')+'<button type="submit" class="cg-b pri">'+(g?"Save & refresh":"Create guide")+'</button></div></form>';
  d.querySelector(".cg-x").onclick=()=>{d.hidden=true};
  const del=d.querySelector("[data-cgdel]");if(del)del.onclick=async()=>{if(!confirm("Delete the guide for "+g.title+"?"))return;try{await DB.doc("guides/"+id).delete();d.hidden=true;if(window.HUB)HUB.go("guides");toastC("Guide deleted")}catch(e){toastC("Couldn't delete. Try again.")}};
  const f=d.querySelector("form");
  f.onsubmit=async ev=>{ev.preventDefault();const fd=new FormData(f);const title=String(fd.get("title")||"").trim();const secs=fd.getAll("s").map(String);
    const err=f.querySelector(".cg-err");if(!secs.length){err.textContent="Pick at least one thing the guide should cover.";err.hidden=false;return}
    if(!hasDB()){err.textContent="Not ready yet — try again in a second.";err.hidden=false;return}
    const nid=id||slug(title);
    if(!id&&(nid==="gta6"||nid==="poe2"||G[nid])){err.textContent="There is already a guide for this game.";err.hidden=false;return}
    const now=new Date().toISOString();
    const doc=Object.assign({},g||{},{title,custom:true,platform:String(fd.get("platform")||"").trim(),notes:String(fd.get("notes")||"").trim(),sections:secs,refreshRequested:now});
    if(!g)doc.createdAt=now;
    try{await DB.doc("guides/"+nid).set(doc);d.hidden=true;await ask(nid,g?"Refresh guide: ":"New guide: ");open(nid)}
    catch(e){err.textContent="Couldn't save. Try again.";err.hidden=false}};
  d.hidden=false;setTimeout(()=>{const t=f.querySelector("[name=title]");if(t&&!g)t.focus()},50)}
/* start Claude's research (Claude version); in the app the daily sync picks it up */
async function ask(id,prefix){
  if(isApp()){toastC("Saved — Claude writes this guide during the next daily sync (9:20).");return}
  try{const mcp=await window.claude.use("mcp");if(!mcp)throw 0;
    await mcp.callTool("Claude Code Remote","fire_trigger",{trigger_id:GUIDE_TASK,text:prefix+id},{cache:false});
    toastC("Claude is researching the guide — it appears here in a few minutes.")}
  catch(e){toastC("Saved. Claude fills it during the next guide refresh.")}}
async function refresh(id){if(!hasDB())return;const now=new Date().toISOString();
  try{await DB.doc("guides/"+id).update({refreshRequested:now})}catch(e){}G[id]=Object.assign({},G[id],{refreshRequested:now});view();ask(id,"Refresh guide: ")}

/* ---------- guide page ---------- */
let ticks={};try{ticks=JSON.parse(localStorage.getItem("hub_cg_ticks")||"{}")}catch(e){}
function saveTicks(){try{localStorage.setItem("hub_cg_ticks",JSON.stringify(ticks))}catch(e){}}
function open(id){cur=id;tab="";if(window.HUB)HUB.go("cguide")}
function view(){subscribe();const box=$("cg-body");if(!box)return;const g=G[cur];
  if(!g){box.innerHTML='<nav class="crumb"><button type="button" data-go="guides">Guides</button></nav><p class="cg-empty">'+(hasDB()?"This guide doesn't exist anymore.":"Loading…")+'</p>';return}
  const c=COLORS[hash(cur)%COLORS.length];const secs=(g.sections||[]).filter(k=>SNAME[k]);
  if(!tab||!secs.includes(tab))tab=secs[0]||"";
  const content=g.content||{};const b=busy(g);
  let h='<nav class="crumb" aria-label="Breadcrumb"><button type="button" data-go="guides">Guides</button><span>›</span><b>'+hx(g.title)+'</b></nav>'
   +'<div class="cg-band" style="--c:'+c+'"><h1>'+hx(g.title)+'</h1><p>'+hx(g.intro||(g.platform?"Your guide · "+g.platform:"Your guide"))+'</p></div>'
   +'<div class="gst cg-st"><span class="'+(b?"busy":"")+'">'+(b?(isApp()?"⏳ Claude writes this guide during the next daily sync (9:20)":"⏳ Researching — new data in a few minutes"):(g.updated?"Updated "+hx(fmt(g.updated)):"Not researched yet"))+'</span>'
   +'<button type="button" class="rfb" data-cgref="'+cur+'"'+(b?" disabled":"")+'>↻ Refresh</button><button type="button" class="cg-b cg-edb" data-cgedit="'+cur+'">✎ Edit</button></div>';
  if(Array.isArray(g.changes)&&g.changes.length&&g.updated&&!b)h+='<div class="gchg"><b>What changed · '+hx(fmt(g.updated))+'</b><ul>'+g.changes.slice(0,6).map(x=>'<li>'+hx(x)+'</li>').join("")+'</ul></div>';
  h+='<div class="cg-tabs" role="tablist">'+secs.map(k=>'<button type="button" role="tab" data-cgtab="'+k+'" aria-selected="'+(k===tab)+'">'+hx(SNAME[k])+((content[k]||[]).length?' <i>'+content[k].length+'</i>':'')+'</button>').join("")+'</div>';
  const items=content[tab]||[];
  if(!items.length)h+='<p class="cg-empty">'+(b?"Claude is still working on this part.":"Nothing here yet — tap ↻ Refresh to have Claude research it.")+'</p>';
  else{const chk=tab==="missables"||tab==="collectibles"||tab==="trophies";const tk=ticks[cur]||{};
    if(chk){const n=items.filter(it=>tk[it.title]).length;h+='<p class="cg-prog"><b>'+n+' / '+items.length+'</b> done</p>'}
    h+='<div class="cg-list">'+items.map(it=>'<div class="cg-item'+(chk&&tk[it.title]?' done':'')+'">'+(chk?'<button type="button" class="cg-tick" data-cgtick="'+hx(it.title)+'" aria-pressed="'+!!tk[it.title]+'" aria-label="Done: '+hx(it.title)+'">'+(tk[it.title]?'✓':'')+'</button>':'')
      +'<div><b>'+(it.tag?'<span class="cg-tag">'+hx(it.tag)+'</span>':'')+hx(it.title)+'</b>'+(it.code?'<code>'+hx(it.code)+'</code>':'')+(it.text?'<p>'+hx(it.text)+'</p>':'')+'</div></div>').join("")+'</div>'}
  if(Array.isArray(g.sources)&&g.sources.length)h+='<p class="cg-src">Sources: '+g.sources.slice(0,6).map(s=>'<a href="'+hx(s.url)+'" target="_blank" rel="noopener">'+hx(s.name||s.url)+'</a>').join(" · ")+'</p>';
  if(g.notes)h+='<p class="cg-src">Your wishes: '+hx(g.notes)+'</p>';
  box.innerHTML=h;
  const lg=$("logo");if(lg)lg.innerHTML="Solo's <span>Gaming Guides</span>";document.title=g.title+" · Gaming Guides"}
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-cg]");if(c){open(c.dataset.cg);return}
  if(e.target.closest("[data-cgadd]")){form(null);return}
  const ed=e.target.closest("[data-cgedit]");if(ed){form(ed.dataset.cgedit);return}
  const rf=e.target.closest("[data-cgref]");if(rf){refresh(rf.dataset.cgref);return}
  const tb=e.target.closest("[data-cgtab]");if(tb){tab=tb.dataset.cgtab;view();return}
  const tk=e.target.closest("[data-cgtick]");if(tk){const t=tk.dataset.cgtick;ticks[cur]=ticks[cur]||{};if(ticks[cur][t])delete ticks[cur][t];else ticks[cur][t]=1;saveTicks();view();return}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const d=$("cg-dlg");if(d&&!d.hidden)d.hidden=true}});
return {cards,view,open,list:()=>G};
})();
