/* Release Radar: watchlist rendering, filters, ratings, add/remove, lookup progress.
   Data comes from the page database (collection "games", doc "meta/report"); hub.js connects it. */
const CATS = {
  action:{label:"Action & Soulslike",c1:"#2a1418",c2:"#d2552e"},
  asian:{label:"Asian / Wuxia",c1:"#2b2008",c2:"#e0a72c"},
  anime:{label:"Anime & Gacha",c1:"#3a0f33",c2:"#ff5fb5"},
  jrpg:{label:"JRPG",c1:"#0f1d46",c2:"#4f8bff"},
  mmo:{label:"MMO & Online",c1:"#08302f",c2:"#2fd3c0"},
  shooter:{label:"Shooter / FPS",c1:"#2a1010",c2:"#ff4d4d"},
  aaa:{label:"AAA & Open World",c1:"#2a2410",c2:"#f2c14e"},
  survival:{label:"Survival & Sandbox",c1:"#13280f",c2:"#6fcf5b"}
};
const PLATS={
  switch2:{label:"Switch 2",col:"#e60012",re:/switch\s*2/i},
  ps5:{label:"PS5",col:"#2f6bff",re:/ps5|playstation|consoles/i},
  xbox:{label:"Xbox",col:"#22a447",re:/xbox|consoles/i},
  pc:{label:"PC",col:"#94a3b8",re:/\bpc\b|steam/i},
  mobile:{label:"Mobile",col:"#a78bfa",re:/mobile|ios|android/i}
};
const ICO={
 switch2:'<rect x="2" y="6" width="20" height="12" rx="3"/><rect x="7" y="8" width="10" height="8" rx="1"/><circle cx="4.6" cy="10" r=".9" fill="currentColor"/><circle cx="19.4" cy="14" r=".9" fill="currentColor"/>',
 ps5:'<path d="M6 9h12a3.5 3.5 0 0 1 3.4 4.3l-.9 3.6a2 2 0 0 1-3.4.9L15 15H9l-2.1 2.8a2 2 0 0 1-3.4-.9l-.9-3.6A3.5 3.5 0 0 1 6 9z"/><path d="M7.5 11.2v2.6M6.2 12.5h2.6"/><circle cx="16" cy="11.8" r=".8" fill="currentColor"/><circle cx="17.6" cy="13.4" r=".8" fill="currentColor"/>',
 xbox:'<path d="M6 9h12a3.5 3.5 0 0 1 3.4 4.3l-.9 3.6a2 2 0 0 1-3.4.9L15 15H9l-2.1 2.8a2 2 0 0 1-3.4-.9l-.9-3.6A3.5 3.5 0 0 1 6 9z"/><circle cx="8" cy="12.4" r="1.4"/><circle cx="16.8" cy="12.4" r="1.4"/>',
 pc:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 mobile:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 all:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 month:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><rect x="7.5" y="13" width="3.5" height="3.5" rx=".8" fill="currentColor"/>',
 soon:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 year:'<path d="M4 12h13M13 7l5 5-5 5"/>',
 tba:'<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5v.4"/><circle cx="12" cy="16.6" r=".9" fill="currentColor"/>',
 out:'<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.7 2.7L16.2 9.4"/>',
 action:'<path d="M14.5 4H20v5.5L10 19.5 4.5 14z"/><path d="M7 17l-3 3M13 9.5l1.5 1.5"/>',
 asian:'<path d="M3 7h18M5 7l1.5-3h11L19 7M6 7v13M18 7v13M4.5 11h15"/>',
 anime:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
 jrpg:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 mmo:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/>',
 aaa:'<path d="M3 20l6-10 4 6 3-4 5 8z"/><circle cx="16.5" cy="6.5" r="2"/>',
 survival:'<path d="M12 4L3 20h18z"/><path d="M12 11l-3 9M12 11l3 9"/>',
 shooter:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
 news:'<path d="M4 5h12v14H6a2 2 0 0 1-2-2z"/><path d="M16 9h4v8a2 2 0 0 1-2 2h-2"/><path d="M7.5 9h5M7.5 12.5h5M7.5 16h3"/>',
 changed:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/>',
 newr:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
 ext:'<path d="M14 5h5v5M19 5l-8 8M17 14v4a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V8.5A1.5 1.5 0 0 1 6.5 7H10"/>',
 gacha:'<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.1" fill="currentColor"/><circle cx="15" cy="15" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/>',
 loved:'<path d="M12 21c4.4-1.6 7-4.8 7-8.6 0-3.2-2-5.4-3.6-6.9.1 2.2-.8 3.6-2.1 4.2.3-3.3-1.4-6-4.3-7.7.4 3.3-1.6 5.3-3 7.1A7.6 7.6 0 0 0 5 12.4C5 16.2 7.6 19.4 12 21z"/>'
};
function ico(name,cls){const sp=document.createElement("span");sp.className="ico"+(cls?" "+cls:"");sp.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICO[name]||ICO.all)+'</svg>';return sp}
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
const MON3=MONTHS.map(m=>m.slice(0,3));
const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};

let DB=null, toastT=null, onlyLiked=false;
const RATES={3:{ico:"🔥",label:"Love it"},2:{ico:"👍",label:"It's OK"},1:{ico:"👎",label:"Not for me"}};
const rateOf=g=>g.rating||(g.liked?3:0);
async function setRating(g,n){try{await DB.doc("games/"+g.id).update(n?{rating:n,ratedAt:iso(new Date()),liked:n===3}:{rating:0,liked:false});toast(n?RATES[n].ico+" "+RATES[n].label+": "+(g.short||g.title):"Rating cleared")}catch(e){toast("Couldn't save that change. Try again.")}}
let when="all";
const WHENS={all:"All dates",month:"This month","3m":"Next 3 months",y0:"",y1:"",tba:"No date yet",out:"Already out"};
let games=[], report=null, filter="all", plat="all", hideGacha=false, loaded=false;
try{ filter=localStorage.getItem("rr_filter")||"all"; plat=localStorage.getItem("rr_plat")||"all"; if(filter==="switch2"){filter="all";plat="switch2"} if(!PLATS[plat])plat="all"; if(filter!=="all"&&!CATS[filter])filter="all"; hideGacha=localStorage.getItem("rr_gacha")==="1"; onlyLiked=localStorage.getItem("rr_liked")==="1"; when=localStorage.getItem("rr_when")||"all"; if(!(when in WHENS))when="all"; }catch(e){}

function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function parse(s){const [y,m,d]=String(s).split("-").map(Number);return new Date(y,(m||1)-1,d||1)}
function addDays(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x}
function fmtShort(d,withYear){return MON3[d.getMonth()]+" "+d.getDate()+(withYear?" '"+String(d.getFullYear()).slice(2):"")}

function passes(g,today,skip){
  return (skip==="genre"||filter==="all"||g.cat===filter)&&(skip==="plat"||plat==="all"||PLATS[plat].re.test(g.platforms||""))&&!(hideGacha&&(g.tags||[]).includes("gacha"))&&(!onlyLiked||rateOf(g)===3)&&(skip==="when"||whenOk(g,today))}
/* phones: three drop-downs + two small switches instead of four rows of chips */
function compactChips(box,today,count){
  const row=el("div","fselrow");box.append(row);
  const sel=(label,cur,opts,set)=>{const l=el("label","fsel"+(cur!=="all"?" on":""));l.append(el("span",null,label));const s=document.createElement("select");s.setAttribute("aria-label",label);
    opts.forEach(([k,t,n])=>{const o=document.createElement("option");o.value=k;o.textContent=t+(n!==""&&n!=null?" ("+n+")":"");if(k===cur)o.selected=true;s.append(o)});
    s.onchange=()=>{set(s.value);render()};l.append(s);row.append(l)};
  const setP=k=>{plat=k;try{localStorage.setItem("rr_plat",k)}catch(e){}};
  sel("Platform",plat,[["all","All",count("plat",()=>true)]].concat(Object.entries(PLATS).map(([k,c])=>[k,c.label,count("plat",g=>c.re.test(g.platforms||""))])),setP);
  const yr=today.getFullYear();WHENS.y0=String(yr);WHENS.y1=String(yr+1);
  const setW=k=>{when=k;try{localStorage.setItem("rr_when",k)}catch(e){}};
  const keep=when;const wo=Object.keys(WHENS).map(k=>{when=k;const n=count("",()=>true);when=keep;return [k,k==="all"?"All dates":WHENS[k],n]});
  sel("Release",when,wo,setW);
  const setG=k=>{filter=k;try{localStorage.setItem("rr_filter",k)}catch(e){}};
  sel("Genre",filter,[["all","All",count("genre",()=>true)]].concat(Object.entries(CATS).map(([k,c])=>[k,c.label,count("genre",g=>g.cat===k)])),setG);
  const r2=el("div","ftogrow");box.append(r2);
  const tog=(label,on,fn)=>{const b=el("button","ftog");b.type="button";b.setAttribute("aria-pressed",String(on));b.textContent=(on?"✓ ":"")+label;b.onclick=fn;r2.append(b)};
  tog("Hide gacha",hideGacha,()=>{hideGacha=!hideGacha;try{localStorage.setItem("rr_gacha",hideGacha?"1":"0")}catch(e){};render()});
  tog("Only loved",onlyLiked,()=>{onlyLiked=!onlyLiked;try{localStorage.setItem("rr_liked",onlyLiked?"1":"0")}catch(e){};render()});
  const active=(plat!=="all")+(filter!=="all")+(when!=="all")+hideGacha+onlyLiked;
  if(active){const rs=el("button","ftog reset","Reset ("+active+")");rs.type="button";rs.onclick=()=>{plat="all";filter="all";when="all";hideGacha=false;onlyLiked=false;try{["rr_plat","rr_filter","rr_when","rr_gacha","rr_liked"].forEach(k=>localStorage.removeItem(k))}catch(e){};render()};r2.append(rs)}}
if(window.matchMedia){const mq=matchMedia("(max-width:760px)");const re=()=>{try{chips()}catch(e){}};mq.addEventListener?mq.addEventListener("change",re):mq.addListener(re)}
function chips(){
  const box=document.getElementById("chips"); box.textContent="";
  const today=new Date();today.setHours(0,0,0,0);
  const vis=games.filter(g=>!g.hidden);
  const live=(g,today)=>!(g.status==="released"||(g.date&&parse(g.date)<today))||!g.date||(today-parse(g.date))/864e5<=30;
  const count=(dim,test)=>loaded?vis.filter(g=>live(g,today)&&passes(g,today,dim)&&test(g)).length:"";
  if(window.matchMedia&&matchMedia("(max-width:760px)").matches){compactChips(box,today,count);return}
  const mkRow=(label)=>{const r=el("div","chiprow");r.append(el("span","chiplbl",label));box.append(r);return r};
  const add=(row,cur,key,label,icon,set,n,col)=>{const b=el("button","chip");b.type="button";b.setAttribute("aria-pressed",String(cur===key));
    const ic=ico(icon);if(col)ic.style.setProperty("--pc",col),ic.classList.add("tint");b.append(ic,el("span","lbl",label));if(n!==""&&n!=null)b.append(el("span","n",String(n)));
    if(n===0&&cur!==key)b.classList.add("zero");b.onclick=()=>{set(key);render()};row.append(b)};
  const r1=mkRow("Platform"), setP=k=>{plat=k;try{localStorage.setItem("rr_plat",k)}catch(e){}};
  add(r1,plat,"all","All platforms","all",setP,count("plat",()=>true));
  for(const [k,c] of Object.entries(PLATS)) add(r1,plat,k,c.label,k,setP,count("plat",g=>c.re.test(g.platforms||"")),c.col);
  const yr=today.getFullYear();WHENS.y0=String(yr);WHENS.y1=String(yr+1);
  const WI={all:"cal",month:"month","3m":"soon",y0:"year",y1:"year",tba:"tba",out:"out"};
  const r0=mkRow("Release"), setW=k=>{when=k;try{localStorage.setItem("rr_when",k)}catch(e){}};
  const keep=when;for(const k of Object.keys(WHENS)){when=k;const n=count("",()=>true);when=keep;add(r0,when,k,WHENS[k],WI[k],setW,n)}
  const r2=mkRow("Genre"), setG=k=>{filter=k;try{localStorage.setItem("rr_filter",k)}catch(e){}};
  add(r2,filter,"all","All genres","all",setG,count("genre",()=>true));
  for(const [k,c] of Object.entries(CATS)) add(r2,filter,k,c.label,k,setG,count("genre",g=>g.cat===k),c.c2);
  const r3=mkRow("Show");
  const tog=(label,icon,on,fn)=>{const b=el("button","chip toggle sw");b.type="button";b.setAttribute("aria-pressed",String(on));b.append(ico(icon),el("span","lbl",label),el("span","knob"));b.onclick=fn;r3.append(b)};
  tog("Hide gacha","gacha",hideGacha,()=>{hideGacha=!hideGacha;try{localStorage.setItem("rr_gacha",hideGacha?"1":"0")}catch(e){};render()});
  tog("Only loved","loved",onlyLiked,()=>{onlyLiked=!onlyLiked;try{localStorage.setItem("rr_liked",onlyLiked?"1":"0")}catch(e){};render()});
  const active=(plat!=="all")+(filter!=="all")+(when!=="all")+hideGacha+onlyLiked;
  if(active){const rs=el("button","resetf","Reset filters ("+active+")");rs.type="button";rs.onclick=()=>{plat="all";filter="all";when="all";hideGacha=false;onlyLiked=false;try{["rr_plat","rr_filter","rr_when","rr_gacha","rr_liked"].forEach(k=>localStorage.removeItem(k))}catch(e){};render()};box.append(rs)}
}

function buyRow(g,w){
  if(!g.buy||!g.buy.length) return;
  const r=el("div","buy");
  r.append(el("span","price"+(/TBA/.test(g.price||"TBA")?" tba":/free/i.test(g.price)?" free":""),"🏷 "+(g.price||"Price TBA")));
  g.buy.forEach(b=>{if(!/^https:\/\//.test(b.url))return;const a=el("a","shop",b.store+(b.price&&b.store!=="Compare"&&b.price!==g.price?" · "+b.price:""));a.href=b.url;a.target="_blank";a.rel="noopener";a.title="Buy / view on "+b.store;r.append(a)});
  w.append(r);
}
function guideBtn(label,icon,view){const b=el("button","trailer guide");b.type="button";b.append(el("span","play",icon),document.createTextNode(" "+label));b.onclick=e=>{e.preventDefault();e.stopPropagation();window.HUB&&HUB.go(view)};return b}
function card(g,today,mode){
  const c=CATS[g.cat]||CATS.aaa;
  const a=el(g.src?"a":"div","card"); if(g.src&&/^https?:\/\//.test(g.src)){a.href=g.src;a.target="_blank";a.rel="noopener"}
  a.style.setProperty("--c1",c.c1);a.style.setProperty("--c2",c.c2);
  const cov=el("div","cover");
  if(g.img){
    if(g.fit==="contain"){const bg=el("img","art blur");bg.src=g.img;bg.alt="";bg.loading="lazy";cov.append(bg)}
    const im=el("img","art"+(g.fit==="contain"?" contain":""));im.src=g.img;im.alt="";im.loading="lazy";im.onerror=()=>{cov.querySelectorAll(".art").forEach(x=>x.remove());cov.classList.remove("has-art")};cov.append(im);cov.classList.add("has-art")}
  cov.append(ico(g.cat&&CATS[g.cat]?g.cat:"all","glyph")); cov.append(el("div","ttl",g.short||g.title));
  const bd=el("div","badges"); const tags=g.tags||[];
  if(g.date){const d=parse(g.date),diff=Math.round((d-today)/864e5); if(diff>=0&&diff<=7&&g.status!=="released")bd.append(el("span","badge soon",diff===0?"Today":diff===1?"Tomorrow":"In "+diff+" days"))}
  if(tags.includes("new"))bd.append(el("span","badge new","New"));
  if(g.addedBy==="solo")bd.append(el("span","badge mine","★ Yours"));
  if(tags.includes("gacha"))bd.append(el("span","badge gacha","⚠️ Gacha"));
  if(tags.includes("asia"))bd.append(el("span","badge","🌏 Asia"));
  if(tags.includes("ea"))bd.append(el("span","badge","EA"));
  if(tags.includes("rumor"))bd.append(el("span","badge rumor","rumor"));
  cov.append(bd); a.append(cov);
  const info=el("div","info"); info.append(el("div","name",g.title));
  if(g.platforms) info.append(el("div","plat",g.platforms));
  if(g.genre) info.append(el("div","plat",g.genre));
  const row=el("div","row");
  const whenTxt=g.date?fmtShort(parse(g.date),parse(g.date).getFullYear()!==today.getFullYear()):(g.window||"TBA");
  if(mode!=="tba") row.append(el("span","pill date",whenTxt));
  if(g.lookup==="pending"&&!g.genre){row.append(el("span","cat lookup","⏳ Looking up genre & release…"))}else{const ct=el("span","cat");const ci=ico(g.cat&&CATS[g.cat]?g.cat:"all");ci.style.color=c.c2;ct.append(ci,document.createTextNode(c.label));row.append(ct)}
  info.append(row);
  if(g.note) info.append(el("div","note",g.note));
  if(mode==="feat"&&g.news) info.append(el("div","note","📰 "+g.news));
  a.append(info); a.title=g.title+(g.note?" — "+g.note:"");
  const w=el("div","cardwrap"); w.dataset.id=g.id; w.append(a);
  const tt=(g.title||"")+" "+(g.short||"");
  if(/grand theft auto (vi|6)\b|\bgta ?(vi|6)\b/i.test(tt))w.append(guideBtn("Moves & cheats","🥊","gta"));
  if(/path of exile 2|\bpoe ?2\b/i.test(tt))w.append(guideBtn("Builds guide","📖","poe"));
  if(DB){const x=el("button","rm","✕");x.type="button";x.title="Remove "+g.title+" from the radar";x.setAttribute("aria-label",x.title);x.onclick=e=>{e.preventDefault();e.stopPropagation();removeGame(g)};w.append(x);
    const rv=rateOf(g);const rb=el("div","rbar");rb.setAttribute("role","group");rb.setAttribute("aria-label","Rate "+g.title);
    [3,2,1].forEach(n=>{const b=el("button","rb r"+n+(rv===n?" cur":""),RATES[n].ico);b.type="button";b.title=RATES[n].label;b.setAttribute("aria-label",RATES[n].label);b.setAttribute("aria-pressed",String(rv===n));b.onclick=e=>{e.preventDefault();e.stopPropagation();setRating(g,rv===n?0:n)};rb.append(b)});
    w.append(rb);if(rv)w.classList.add("r"+rv)}
  const yt=g.video&&/^https:\/\//.test(g.video)?g.video:("https://www.youtube.com/results?search_query="+encodeURIComponent(g.title+" official trailer"));
  const t=el("a","trailer"); t.href=yt; t.target="_blank"; t.rel="noopener";
  t.append(el("span","play","▶"),document.createTextNode(g.video?" Watch trailer":" Find trailer"));
  if(g.trailer){t.removeAttribute("target");t.href="#";t.lastChild.textContent=" Play trailer";t.onclick=e=>{e.preventDefault();openVideo(g)};const y=el("a","trailer ghost","YouTube");y.href=yt;y.target="_blank";y.rel="noopener";const r=el("div","trow");r.append(t,y);w.append(r);buyRow(g,w);return w}
  w.append(t); buyRow(g,w); return w;
}

function openVideo(g){
  const dlg=document.getElementById("vdlg"),v=document.getElementById("vplayer");
  document.getElementById("vtitle").textContent=g.title;
  v.poster=g.trailerPoster||"";v.src=g.trailer;dlg.hidden=false;document.body.style.overflow="hidden";
  v.play().catch(()=>{});document.getElementById("vclose").focus();
}
function closeVideo(){const dlg=document.getElementById("vdlg"),v=document.getElementById("vplayer");v.pause();v.removeAttribute("src");v.load();dlg.hidden=true;document.body.style.overflow=""}

function section(title,sub,cls,count){
  const s=el("section","sec "+(cls||"")); const h=el("div","sec-h");
  h.append(el("h2",null,title)); if(sub)h.append(el("span","sub",sub)); h.append(el("span","rule")); if(count!=null)h.append(el("span","count",count+(count===1?" game":" games")));
  s.append(h); return s;
}
function whenOk(g,today){
  if(when==="all")return true;
  const out=g.status==="released"||(g.date&&parse(g.date)<today);
  if(when==="out")return out; if(out)return false;
  const key=g.date||(g.window&&g.sort&&g.sort!=="9999"?g.sort:null);
  if(when==="tba")return !g.date&&!g.window;
  if(!key)return false;const d=parse(key);
  if(when==="month")return d.getFullYear()===today.getFullYear()&&d.getMonth()===today.getMonth();
  if(when==="3m")return d<=addDays(today,92);
  if(when==="y0")return d.getFullYear()===today.getFullYear();
  if(when==="y1")return d.getFullYear()===today.getFullYear()+1;
  return true}
function renderJump(){const nav=document.getElementById("jump");nav.textContent="";const secs=[...document.querySelectorAll("#cal .sec")];if(!secs.length)return;
  nav.append(el("span","chiplbl","Jump to"));
  secs.forEach((s,i)=>{s.id="sec-"+i;const h=s.querySelector("h2").textContent;const n=(s.querySelector(".count")||{}).textContent||"";const a=el("a");a.href="#sec-"+i;a.append(el("b",null,h),el("span",null,n.replace(/ games?/,"")));a.onclick=e=>{e.preventDefault();s.scrollIntoView({behavior:"smooth",block:"start"})};nav.append(a)})}
function render(){
  chips();
  const cal=document.getElementById("cal"); cal.textContent="";
  const today=new Date(); today.setHours(0,0,0,0);
  const meta=document.getElementById("meta");
  if(!loaded){return}
  renderLookup();
  const vis=games.filter(g=>!g.hidden);
  const myb=document.getElementById("mybtn"),mine=games.filter(g=>g.addedBy==="solo");myb.hidden=!DB||!mine.length;myb.textContent="★ Added by me ("+mine.length+")";
  const rmb=document.getElementById("rmbtn"),hid=games.filter(g=>g.hidden);rmb.hidden=!DB||!hid.length;rmb.textContent="Removed ("+hid.length+")";
  const list=vis.filter(g=>passes(g,today,""));
  const upcoming=list.filter(g=>g.status!=="released"&&!(g.date&&parse(g.date)<today));
  const released=list.filter(g=>g.status==="released"||(g.date&&parse(g.date)<today)).filter(g=>!g.date||(today-parse(g.date))/864e5<=30).sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  const upd=report&&report.updated?new Date(report.updated):null;
  meta.textContent=""; meta.append(el("b",null,String(vis.filter(g=>g.status!=="released").length))," games tracked"+(upd?" · updated "+upd.toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"})+" "+upd.toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit"}):""));
  const dow=(today.getDay()+6)%7, wkStart=addDays(today,-dow), wkEnd=addDays(wkStart,6), nwStart=addDays(wkStart,7), nwEnd=addDays(wkStart,13);
  const dated=upcoming.filter(g=>g.date).sort((a,b)=>a.date.localeCompare(b.date));
  const thisWeek=dated.filter(g=>parse(g.date)<=wkEnd);
  const nextWeek=dated.filter(g=>parse(g.date)>=nwStart&&parse(g.date)<=nwEnd);
  const later=dated.filter(g=>parse(g.date)>nwEnd);
  const monthWin=/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{4})$/;
  const windows=upcoming.filter(g=>!g.date&&g.window);
  const tba=upcoming.filter(g=>!g.date&&!g.window).sort((a,b)=>a.title.localeCompare(b.title));
  const blocks=[];
  if(thisWeek.length){const s=section("This week",fmtShort(wkStart)+" – "+fmtShort(wkEnd),"now",thisWeek.length);const gr=el("div","grid feat");thisWeek.forEach(g=>gr.append(card(g,today,"feat")));s.append(gr);blocks.push({k:"0",s})}
  if(nextWeek.length){const s=section("Next week",fmtShort(nwStart)+" – "+fmtShort(nwEnd),"now",nextWeek.length);const gr=el("div","grid");nextWeek.forEach(g=>gr.append(card(g,today)));s.append(gr);blocks.push({k:"1",s})}
  const months=new Map();
  for(const g of later){const d=parse(g.date),k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");if(!months.has(k))months.set(k,{days:new Map(),tba:[]});const m=months.get(k);(m.days.get(g.date)||m.days.set(g.date,[]).get(g.date)).push(g)}
  const otherWin=[];
  for(const g of windows){const m=g.window.match(monthWin);if(m){const mi=MON3.indexOf(m[1].slice(0,3));const k=m[2]+"-"+String(mi+1).padStart(2,"0");if(!months.has(k))months.set(k,{days:new Map(),tba:[]});months.get(k).tba.push(g)}else otherWin.push(g)}
  for(const [k,m] of months){
    const [y,mo]=k.split("-").map(Number); const n=[...m.days.values()].flat().length+m.tba.length;
    const s=section(MONTHS[mo-1]+(y!==today.getFullYear()?" "+y:""),null,"month",n);
    const gr=el("div","grid small");
    [...m.days].sort((a,b)=>a[0].localeCompare(b[0])).forEach(([dk,gs])=>gs.forEach(g=>gr.append(card(g,today))));
    m.tba.forEach(g=>gr.append(card(g,today)));
    s.append(gr); blocks.push({k:"2-"+k,s});
  }
  const wmap=new Map(); otherWin.sort((a,b)=>(a.sort||"").localeCompare(b.sort||"")||a.title.localeCompare(b.title)).forEach(g=>{(wmap.get(g.window)||wmap.set(g.window,[]).get(g.window)).push(g)});
  for(const [w,gs] of wmap){const s=section(w,"no exact date yet","",gs.length);const gr=el("div","grid");gs.forEach(g=>gr.append(card(g,today)));s.append(gr);const sk=gs[0].sort||"9999";blocks.push({k:"2-"+sk.slice(0,7)+"~",s})}
  const byNew=(a,b)=>(b.date||b.sort||"").localeCompare(a.date||a.sort||"");
  const recent=released.filter(g=>g.date&&(today-parse(g.date))/864e5<=7).sort(byNew);
  const olderOut=released.filter(g=>!recent.includes(g)).sort(byNew);
  if(recent.length){const s=section("Recently out","last 7 days · newest first","",recent.length);const gr=el("div","grid small");recent.forEach(g=>gr.append(card(g,today)));s.append(gr);cal.append(s)}
  blocks.sort((a,b)=>a.k.localeCompare(b.k)).forEach(b=>cal.append(b.s));
  if(tba.length){const s=section("TBA","announced, no date","",tba.length);const gr=el("div","grid small");tba.forEach(g=>gr.append(card(g,today,"tba")));s.append(gr);cal.append(s)}
  if(olderOut.length){const s=section("Released","out for more than a week","",olderOut.length);const gr=el("div","grid small");olderOut.forEach(g=>gr.append(card(g,today)));s.append(gr);cal.append(s)}
  if(!upcoming.length&&!released.length){cal.append(el("div","empty",(filter==="all"&&plat==="all"&&when==="all")?"No games on the watchlist yet. The daily check fills this page every morning.":"No games match these filters."))}
  document.getElementById("legend").hidden=false;
  renderJump();
}

function findGame(name){if(!name)return null;const n=name.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  return games.find(g=>!g.hidden&&[g.title,g.short].some(t=>t&&t.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()===n))||games.find(g=>!g.hidden&&g.title&&(g.title.toLowerCase().replace(/[^a-z0-9]+/g," ").includes(n)||n.includes(g.title.toLowerCase().replace(/[^a-z0-9]+/g," ").trim())))}
function jumpTo(g){filter="all";plat="all";when="all";onlyLiked=false;hideGacha=false;render();setTimeout(()=>{const t=[...document.querySelectorAll(".cardwrap")].find(w=>w.dataset.id===g.id);if(t){t.scrollIntoView({behavior:"smooth",block:"center"});t.classList.add("flash");setTimeout(()=>t.classList.remove("flash"),1800)}},60)}
function renderBrief(){
  const box=document.getElementById("brief"); box.textContent="";
  if(!report){box.hidden=true;return}
  const mk=(key,title,icon,items,empty)=>{
    const s=el("section","bp bp-"+key);const h=el("div","bp-h");h.append(ico(icon,"bp-ic"),el("h3",null,title));
    const n=(items||[]).length;h.append(el("span","bp-n",n?String(n):"—"));s.append(h);
    if(!n){s.append(el("div","bp-none",empty));return s}
    const ul=el("ul","bp-list");
    items.forEach((it,idx)=>{const g=findGame(it.game);const li=el("li","bp-item"+(idx>=3?" more":""));
      const th=el("div","bp-th");if(g&&g.img){const im=el("img");im.src=g.img;im.alt="";im.loading="lazy";im.onerror=()=>{im.remove();th.append(ico(g.cat&&CATS[g.cat]?g.cat:icon))};th.append(im)}else{const c=g&&CATS[g.cat];const ic=ico(g&&g.cat&&CATS[g.cat]?g.cat:icon);if(c)ic.style.color=c.c2;th.append(ic)}
      const tx=el("div","bp-tx");const nm=el(g?"button":"span","bp-name",it.game||"");if(g){nm.type="button";nm.title="Show "+g.title+" on the radar";nm.onclick=()=>jumpTo(g)}
      tx.append(nm,el("div","bp-text",it.text||""));li.append(th,tx);
      if(it.url&&/^https?:\/\//.test(it.url)){const a=el("a","bp-src");a.href=it.url;a.target="_blank";a.rel="noopener";a.title="Source";a.setAttribute("aria-label","Source for "+(it.game||""));a.append(ico("ext"));li.append(a)}
      ul.append(li)});
    s.append(ul);
    if(n>3){const more=el("button","bp-more","Show "+(n-3)+" more");more.type="button";more.onclick=()=>{s.classList.toggle("open");more.textContent=s.classList.contains("open")?"Show less":"Show "+(n-3)+" more"};s.append(more)}
    return s};
  box.append(mk("news","News today","news",report.news,"No news today."));
  box.append(mk("chg","Changed today","changed",report.changes,"No changes today."));
  box.append(mk("new","New on the radar","newr",report.radar,"Nothing new today."));
  box.hidden=false;
}

function slugify(t){return t.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,80)||"game"}
function toast(msg,undo){const t=document.getElementById("toast");document.getElementById("toastmsg").textContent=msg;const u=document.getElementById("toastundo");u.hidden=!undo;u.onclick=()=>{t.hidden=true;undo&&undo()};t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true},6000)}
async function setHidden(g,h){try{await DB.doc("games/"+g.id).update(h?{hidden:true,removedAt:iso(new Date())}:{hidden:false})}catch(e){toast("Couldn't save that change. Try again.");throw e}}
async function removeGame(g){await setHidden(g,true);toast("Removed "+(g.short||g.title),()=>setHidden(g,false))}
function openRemoved(){const ul=document.getElementById("rmlist");ul.textContent="";games.filter(g=>g.hidden).sort((a,b)=>a.title.localeCompare(b.title)).forEach(g=>{const li=el("li");li.append(el("span",null,g.title));const b=el("button","ghostbtn","Restore");b.type="button";b.onclick=async()=>{await setHidden(g,false);li.remove();if(!ul.children.length)document.getElementById("rdlg").hidden=true};li.append(b);ul.append(li)});document.getElementById("rdlg").hidden=false}
function openAdd(){document.getElementById("aform").reset();document.getElementById("f_err").hidden=true;document.getElementById("adlg").hidden=false;setTimeout(()=>document.getElementById("f_title").focus(),30)}
const LK_STEPS={1:[12,"Searching for the game…"],2:[40,"Genre & release date found — getting the cover…"],3:[60,"Cover added — finding trailer & prices…"],4:[85,"Trailer & prices added — finishing up…"],5:[92,"Almost done…"]};
const LK_EST=240000; const lkDone=new Map(); let lkTimer=null;
function renderLookup(){
  const bar=document.getElementById("lkbar");const now=Date.now();
  const pend=games.filter(g=>g.addedBy==="solo"&&!g.hidden&&g.lookup==="pending");
  pend.forEach(g=>lkDone.set(g.id,{seen:true}));
  const fin=games.filter(g=>lkDone.has(g.id)&&g.lookup!=="pending");
  fin.forEach(g=>{const r=lkDone.get(g.id);if(r.seen&&!r.at){r.at=now}});
  const showFin=fin.filter(g=>now-lkDone.get(g.id).at<8000);
  if(!pend.length&&!showFin.length){bar.hidden=true;clearInterval(lkTimer);lkTimer=null;return}
  bar.textContent="";
  for(const g of pend){
    const st=LK_STEPS[g.lookupStep]||[5,"Starting the lookup…"];
    const t0=g.addedTs||now;const timePct=Math.min(95,(now-t0)/LK_EST*100);
    const pct=Math.round(Math.max(st[0],Math.min(timePct,(LK_STEPS[(g.lookupStep||0)+1]||[95])[0]-2)));
    const r=el("div","lkrow");const h=el("div","lkhead");h.append(el("b",null,"🔎 "+g.title),el("span",null,pct+"%"));
    const tr=el("div","lktrack"),f=el("div","lkfill");f.style.width=pct+"%";tr.append(f);
    const secs=Math.round((now-t0)/1000);r.append(h,tr,el("div","lkmsg",(g.lookupMsg||st[1])+(g.addedTs?" · "+(secs<60?secs+"s":Math.floor(secs/60)+"m "+String(secs%60).padStart(2,"0")+"s"):"")));bar.append(r)}
  for(const g of showFin){
    const ok=g.lookup==="done";const r=el("div","lkrow "+(ok?"done":"fail"));const h=el("div","lkhead");h.append(el("b",null,(ok?"✓ ":"⚠️ ")+g.title),el("span",null,ok?"100%":""));
    const tr=el("div","lktrack"),f=el("div","lkfill");f.style.width="100%";tr.append(f);
    const c=CATS[g.cat];r.append(h,tr,el("div","lkmsg",ok?"Ready: "+[c?c.label:null,g.platforms,g.date?fmtShort(parse(g.date),true):(g.window||"TBA")].filter(Boolean).join(" · "):"Couldn't find this game — check the name"));bar.append(r)}
  bar.hidden=false;
  if(!lkTimer)lkTimer=setInterval(renderLookup,1000);
}
const LOOKUP_TASK="trig_01KQG9B6KMJKf4qhTogHbg9A";
async function startLookup(title){
  try{const mcp=await window.claude.use("mcp");if(!mcp)throw 0;
    await mcp.callTool("Claude Code Remote","fire_trigger",{trigger_id:LOOKUP_TASK,text:"Solo just added: "+title},{cache:false});
    toast("🔎 Looking up "+title+" — genre, release date, cover & price appear in a few minutes.")}
  catch(e){toast("Saved. Genre and release date will be filled in at the next daily update.")}}
function closeAdd(){document.getElementById("adlg").hidden=true}
function openMine(){const ul=document.getElementById("mylist");ul.textContent="";
  games.filter(g=>g.addedBy==="solo").sort((a,b)=>(b.addedAt||"").localeCompare(a.addedAt||"")||a.title.localeCompare(b.title)).forEach(g=>{
    const li=el("li");const left=el("div","myl");const nm=el("button","mylink",g.title);nm.type="button";
    const c=CATS[g.cat];const rel=g.date?fmtShort(parse(g.date),true):(g.window||"TBA");
    const sub=g.hidden?"Removed":g.lookup==="pending"&&!g.genre?"⏳ Looking up…":g.lookup==="notfound"?"⚠️ Couldn't find this game":[c?c.label:null,g.platforms,rel].filter(Boolean).join(" · ");
    left.append(nm,el("div","mysub",sub+(g.addedAt?" · added "+fmtShort(parse(g.addedAt),true):"")));
    nm.onclick=()=>{document.getElementById("mdlg").hidden=true;if(g.hidden){openRemoved();return}jumpTo(g)};
    li.append(left);const rv=rateOf(g);if(rv)li.append(el("span",null,RATES[rv].ico));ul.append(li)});
  document.getElementById("mdlg").hidden=false}
document.getElementById("addbtn").onclick=openAdd;
document.getElementById("rmbtn").onclick=openRemoved;
document.getElementById("mybtn").onclick=openMine;
document.getElementById("aform").onsubmit=async e=>{e.preventDefault();const v=id=>document.getElementById(id).value.trim();const err=document.getElementById("f_err");
  const title=v("f_title");if(!title)return;const id=slugify(title);const ex=games.find(g=>g.id===id);
  const video=v("f_video");if(video&&!/^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(video)){err.textContent="The trailer link must be a YouTube link.";err.hidden=false;return}
  try{
    if(ex){await DB.doc("games/"+id).update({hidden:false});closeAdd();toast(ex.hidden?"Restored "+ex.title:ex.title+" is already on the radar");return}
    const d={title,short:title.length>24?title.slice(0,22)+"…":title,status:"upcoming",tags:[],addedBy:"solo",addedAt:iso(new Date()),addedTs:Date.now(),sort:"9999",lookup:"pending",lookupStep:0};
    if(v("f_note"))d.note=v("f_note");if(video)d.video=video;
    await DB.doc("games/"+id).set(d);closeAdd();toast("Added "+title+" — Claude is looking it up…");startLookup(title)
  }catch(x){err.textContent="Couldn't save. Try again.";err.hidden=false}};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeAdd();document.getElementById("rdlg").hidden=true;document.getElementById("mdlg").hidden=true;if(!document.getElementById("vdlg").hidden)closeVideo()}});
