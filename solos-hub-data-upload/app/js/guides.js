/* Game guides (GTA VI, Path of Exile 2): one shared layout — band, status + refresh, "what changed",
   tabs, sticky toolbar, body. Default data lives here; the "guides" collection in the database overrides it.
   Solo's own progress (ticked cheats, pinned build) lives in doc "progress/solo". */
const G=(()=>{
const hx=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const GUIDE_TASK="trig_019Me6QMguw28fEBYZcj2CBx";

/* ---------- default data ---------- */
const GTA_MOVES=[
["basics","B","Push / slap to start a fight","tap SQ","When someone gets in your face; buys space. Back off a step and wait for the talk prompt to vanish before blocking"],
["basics","B","Punch / attack","tap SQ","Close range; changes with spacing and stick"],
["basics","B","Grab / grapple","R2","Starts a clinch, throw or environment move"],
["basics","B","Lock on","hold L2","Add a stick direction + attack for kicks"],
["basics","B","Block","hold L2 + hold CR","Lock on first. Each hit drains stamina; empty bar means a heavy hit staggers you"],
["basics","B","Dodge","tap CR","Just before the punch lands; refills stamina"],
["basics","B","Counter strike","CR > SQ","Straight after a clean dodge"],
["basics","B","Counter grab","CR > R2","Straight after a clean dodge"],
["basics","B","Beat a melee weapon","tap SQ","Strike as they swing (wrench, bat) to cut the attack off"],
["basics","B","Run / sprint","hold L3 / tap L3","Hold to run, tap to sprint; sprint unlocks running attacks"],
["kicks","J","Side kick","hold L2 + S:←→ + hold SQ","From kicking range (one step back)"],
["kicks","J","Push kick","hold L2 + S:↓ + hold SQ","Folds the enemy over; grab at the prompt for a headlock"],
["kicks","L","High kick","hold SQ","From kicking range; heavy hook-style kick"],
["kicks","L","Jumping front kick","S:↑ + hold SQ","Step toward the enemy and she leaps into it"],
["kicks","L","Spinning back kick","CR > SQ / S:↓ + hold SQ","Counter kick after a dodge, or with the stick pulled back"],
["run","J","Spear tackle","sprint + tap SQ","Sprint straight at an enemy facing you"],
["run","J","Drop kick / flying side kick","hold L3 + SQ","Run, don't sprint; your approach angle changes the kick"],
["run","L","Flying front kick","sprint + tap SQ","Folds them over for the headlock prompt"],
["run","B","Chase tackle","sprint + tap SQ","From behind a fleeing target; leads into ground-and-pound"],
["grap","B","Clinch punch","R2 > tap SQ","Strike while holding a front grab"],
["grap","B","Throw / shove","R2 > S:✥ + R2","Press grab again in the clinch; throws toward the stick direction"],
["grap","B","Clinch into rear choke","R2 > hold SQ","Hold attack while clinching; they can fight out of it"],
["grap","B","Break free","mash SQ","When an enemy clinches you"],
["grap","B","Headlock: choke or knees","R2 > choke / tap SQ","At the R2 prompt after a Push Kick, Flying Front Kick or a body shot"],
["grap","J","Rear hold","R2 + hold SQ","Slips behind; act before they break free (Muscle helps)"],
["grap","J","Suplex","rear_hold > S:↓ + tap SQ","Camera must be behind Jason"],
["grap","L","Judo throw","R2 + S:✥ + hold SQ","Front grapple throw"],
["grap","L","Arm lock","downed > S:↓ + tap SQ","Camera behind Lucia, enemy on the ground"],
["grap","L","Flying triangle choke","R2 + hold S:↓ + SQ > mash SQ","Pull the stick toward you, attack, then mash to finish"],
["ground","B","Ground and pound","tap SQ","Enemy on the ground, e.g. knocked down by a counter"],
["ground","B","Stomp","hold SQ","Enemy on the ground"],
["ground","B","Loot","tap TR","Once they're knocked out"],
["ground","B","Stealth takedown","CI + R2 > mash SQ","Crouch behind a standing or seated target"],
["ground","B","Environment slam","R2 + walk_into_object","Wall, car or water"],
["ground","B","Disarm","mash SQ","Enemy holding a gun at close range"],
["ground","J","Body slam","context","Seen as a random low-health finisher; no reliable input yet",1]];
const GTA_COMBOS={J:[["Push kick into headlock","hold L2 + S:↓ + hold SQ > R2 > choke"],["Rear hold into suplex","R2 + hold SQ > S:↓ + tap SQ"],["Dodge and punish","tap CR > SQ"]],
 L:[["Flying kick into headlock","sprint + tap SQ > R2 > choke"],["Flying triangle choke","R2 + hold S:↓ + SQ > mash SQ"],["Dodge into spinning kick","tap CR > SQ"]]};
const GTA_CHEATS=[
["player","$250,000","↑→↓←↑←↓→","Finish the story"],["player","Drunk","↑←→↑↑←→↑←→","Spend $2,500 on alcohol"],["player","Raise heat level","←↓→↓↑↓↑","Lose a 3-star wanted level 25 times"],["player","Raise wanted level","←↓→↓↑→↑","Lose a 3-star wanted level 50 times"],["player","Unlimited Focus","↓↑↑↓↑↓↑↓↑→","Finish the story"],["player","No fall damage","↓↑↑↑↑↑↑↑↓","Survive a 40-foot freefall 20 times"],["player","Parachute","→↑←↑→↑←↑→","50 skydives or BASE jumps from 300+ ft"],["player","Body armor","↓↑←↑↑↑↑↑↓↓","Complete 100 workouts"],["player","Repair vehicle","→↓↓→↓→→↓","1st in 10 races at Gellhorn, Thrillbilly Mud Club and Boone Speedway"],["player","Unlimited nitrous","→↓↓→↓→→←","Complete 50 Stunt Jumps"],
["combat","Max ammo","↓↑→↓←←↑↑↓←","25 bronze+ medals at Shooting Ranges"],["combat","Infinite ammo","↓↑→↓←←↑↓↓↓","25 silver+ medals at Shooting Ranges"],["combat","No reload","↓↑→↓←←↑↓↓↑","25 gold medals at Shooting Ranges"],["combat","All explosive weapons","→↑←↑→↑←↑←","Throw 100 grenades"],["combat","Incendiary ammo","↓↑→↓←↓↑→↓↓","Burn 100 enemies with fire"],["combat","Exploding bottles","↓↑←←→↓↓↑←","Throw 100 Molotovs"],["combat","Explosive shotgun","↓↑→↓←↓↑→↓←","Hit 100 enemies with explosive damage"],["combat","Hauners H-AT","→↑←↑→↑←↑↑","Destroy 100 vehicles"],["combat","Attack force","↓↑←←→↓↓↑↓","Finish the story"],["combat","Exploding balls","↓↑←←→↓↓↑→","Hit 20 enemies with explosive damage"],["combat","Vehicle force","↓↑←←→↓←↑↓","Kill 25 enemies with a vehicle"],
["vehicle","Interstate Ambulance","←↑→↓←→→→","Discover it in the Progress menu"],["vehicle","Airboat 09","←↑→↓←↓↑→","5 Survival challenges"],["vehicle","Bravado Banshee","←↑→↓←→↑←","All Combat challenges"],["vehicle","Tuff BMX","←↑→↓←←↑→","5 Fitness challenges"],["vehicle","Maibatsu Boomazoom","←↑→↓←←↑←","5 Shopping challenges"],["vehicle","Nagasaki Carbon RS","←↑→↓←←↑↑","All Exploration challenges"],["vehicle","'65 Vapid Dominator","←↑→↓←→←→","All Fitness challenges"],["vehicle","Progen Emerus","←↑→↓←→↑→","All Vehicle challenges"],["vehicle","Inflatable Flamingo","←↑→↓←↓↑↓","Destroy 50 cocaine flamingos"],["vehicle","MTL Pumper","←↑→↓←→→↑","Discover it in the Progress menu"],["vehicle","Vapid Stanier G2 Taxi","←↑→↓←→→←","5 Sports challenges"],["vehicle","Hauners P-996 Lazer","←↑→↓←↑↑↓","All challenges"],["vehicle","HVY Bulldozer","←↑→↓←→→↓","Discover it in the Progress menu"],["vehicle","Lapwing Mallard","←↑→↓←↑↑↑","5 Vehicle challenges"],["vehicle","Brimstone Golfer","←↑→↓←→↑↓","All Sports challenges"],["vehicle","Hauners Rhino Tank","←↑→↓←→←↑","All Survival challenges"],["vehicle","Maibatsu Sanchez","←↑→↓←←→↑","5 Criminal challenges"],["vehicle","Nagasaki Sea Sparrow","←↑→↓←↑↑→","5 Exploration challenges"],["vehicle","Speeder 700 GT","←↑→↓←↓↑↑","5 Combat challenges"],["vehicle","Truffade Thrax","←↑→↓←→↑↑","All Shopping challenges"],["vehicle","Western Zombie Bobber","←↑→↓←←↑↓","All Criminal challenges"],
["env","Move time forward","↓→↑↓→↑↑","Find 10 collectible Watches"],["env","Pause time of day","↓→↑↓→↑←","Find 20 collectible Watches"],["env","Cycle weather","↓→↑↓→↑→","Finish the story"],
["filter","Golden Hour","↓↓↑→→↑←←↑↑","Spend 4 hours holding hands"],["filter","Powdered Sugar","↓↓↑→→↑←←↑→","Scan all space debris with WAiNK"],["filter","Pinhole","↓↓↑→→↑←←↑↓","Clear 25 gang operations with your partner"],["filter","Neon Jungle","↓↓↑→→↑←←↑←","Discover all 16 Girlypop Vehicles"],["filter","Yesteryear","↓↓↑→→↑←←→↑","Discover the Ridgeway"],["filter","Cataclysm","↓↓↑→→↑←←→→","Discover Martha's Vamos in the Progress menu"],["filter","Videotape","↓↓↑→→↑←←→↓","50 activities with your partner"],["filter","Dark Mirror","↓↓↑→→↑←←→←","Earn $500,000 selling vehicles"],["filter","Migraine","↓↓↑→→↑←←↓↑","Survive 6 minutes at 6 stars"],["filter","Dollhouse","↓↓↑→→↑←←↓→","Spend 8 hours with your partner"],["filter","Bubblegum","↓↓↑→→↑←←↓↓","Find all 24 Vice City Flamingos cards"],["filter","Fast Forward","↓↓↑→→↑←←↓←","Complete 50 meditations"],["filter","Fisheye","↓↓↑→→↑←←←↑","Catch 100 fish"],["filter","Faded Glory","↓↓↑→→↑←←←→","Rob 50 stores with your partner"],["filter","Pixel Art","↓↓↑→→↑←←←↓","Earn $250,000 selling collectibles"],["filter","Hellscape","↓↓↑→→↑←←←←","Steal 100 cop vehicles"]];
const POE_BUILDS=[
["S","Whirling Assault","Monk","Martial Artist","Whirling Assault, Falling Thunder","Strong at everything this patch. The campaign before about level 41 is rough."],
["S","Twister","Huntress","Spirit Walker / Deadeye","Twister, Whirling Slash, Fang of Frost","Fastest smooth start. The top versions need uniques."],
["S","Spark Cast-on-Crit Comet","Witch","Infernalist","Spark, Comet","Highest endgame damage. Slow, expensive start and little mobility."],
["S","Companion Monkey","Huntress","Spirit Walker","Silverback companion","Strong boss damage at low risk, but you are fragile."],
["S","Ice Shot","Ranger","Deadeye","Ice Shot","Safe and well documented. Single target is slow until Snipe or Tornado Shot."],
["S","ED Contagion Plants","Witch","Lich","Essence Drain, Contagion","Safest start with no must-have uniques. Mid-level ceiling."],
["S","Storm Blast Bolts","Mercenary","Tactician","Storm Blast, Galvanic Shards","Strong start and endgame. Costs 10–15 divines to get going; reload timing matters."],
["A","Sanded Fire / Frost Bolt","Sorceress","Disciple of Varashta","Sanded Fire, Frost Bolt","Very safe, no must-have uniques. Comfortable but not fast."],
["A","Falling Thunder","Monk","Martial Artist","Falling Thunder","Crushes pinnacle bosses. Area clear comes later."],
["A","Galvanic Shards Armor Break","Mercenary","Tactician","Galvanic Shards","Online at level 31 and a good farmer. Falls off at the very top."],
["A","Grenades","Mercenary","Gemling Legionnaire","Grenades","Dominant budget pick early in the league. Weaker at true endgame."],
["A","Wolf Druid","Druid","Shaman","Shred, Arctic Howl, Lunar Assault","Fluid freeze melee. Struggles with tanky rares and gets mana-hungry late."],
["A","Lightning Spear","Huntress","Huntress","Lightning Spear","Scales well with Storm's Rebuke. Frenzy charges are awkward early."],
["A","Poison Rapid Shot","Ranger","Pathfinder","Rapid Shot","Elite endgame with armor break and poison. Needs a physical crossbow."],
["A","Bleed Bow","Witch","Blood Mage","Bleed bow","Strong boss damage. You start as ED Contagion and switch over."],
["A","Shattering Palm","Monk","Martial Artist","Shattering Palm, Ice Lotus, Herald of Ice","Very cheap. Damage tops out before the hardest content."],
["A","Slams","Warrior","Titan","Bone Shatter, Rolling Slam","Excellent in Acts 1–2 and strong endgame. Defence while mapping mid-league is weak."]];
const DEF={
 gta6:{
  moves:GTA_MOVES.map(m=>({cat:m[0],who:m[1],name:m[2],input:m[3],note:m[4],unk:!!m[5]})),
  combos:{J:GTA_COMBOS.J.map(c=>({title:c[0],input:c[1]})),L:GTA_COMBOS.L.map(c=>({title:c[0],input:c[1]}))},
  cheats:GTA_CHEATS.map(c=>({cat:c[0],name:c[1],code:c[2],unlock:c[3]})),
  sources:[{name:"GTABase cheats",url:"https://www.gtabase.com/gta-6/gta-6-cheats-ps5-cheat-codes"}]},
 poe2:{
  patch:"0.5.5",
  builds:POE_BUILDS.map(b=>({tier:b[0],name:b[1],cls:b[2],asc:b[3],skills:b[4],note:b[5]})),
  picks:[{label:"Best overall",name:"Whirling Assault",sub:"Monk · Martial Artist"},{label:"Safest start",name:"ED Contagion Plants",sub:"Witch · Lich"},{label:"Fastest start",name:"Twister",sub:"Huntress"},{label:"Best endgame",name:"Spark Cast-on-Crit Comet",sub:"Witch · Infernalist"},{label:"Budget / SSF",name:"Sanded Fire / Frost Bolt",sub:"Sorceress · Disciple of Varashta"},{label:"Most played",name:"Gemling Legionnaire",sub:"Mercenary · 33.6% of the ladder"}],
  classes:["Monk","Huntress","Witch","Ranger","Mercenary","Sorceress","Druid","Warrior"],
  tips:[{title:"Roll through, not around",text:"Dodge has no cooldown. Roll through projectiles, but get out of area attacks."},{title:"Two trees in one",text:"Each weapon set keeps its own passive points, so a swap changes both."},{title:"Don't copy without the gear",text:"Top-ladder builds often rely on expensive uniques. Pick a starter that works without them."}],
  nextTitle:"Coming in 1.0 · December 11",
  next:[{title:"Free to play",text:"PoE 2 leaves Early Access on Dec 11, 2026, goes free to play and adds Acts 5 and 6."},{title:"The Shadow",text:"Daggers and Stealth: monsters can't see you until you get close. Shades copy your attacks to fool enemies."},{title:"Traps",text:"A new weapon type with eight traps that combine, for example fire traps that ignite gas traps."},{title:"Ascendancies",text:"The Shadow launches with Assassin and Infiltrator. The Duelist also arrives, built around sword Stances."}],
  foot:"Tiers for patch 0.5.5 (Forbidden Rites) from arpgmeta.com; ladder shares from LFCarry, Nov 21, 2026. 1.0 overhauls the passive tree, so expect the meta to shift."}
};
const data={gta6:DEF.gta6,poe2:DEF.poe2}, meta={gta6:{},poe2:{}};
let progress={cheats:{},build:""};
const st={gta:{tab:"moves",c:"J",p:"ps",cat:"all",q:"",cf:"all"},poe:{tab:"builds",cls:"all",q:""}};
try{const s=JSON.parse(localStorage.getItem("hub_guides")||"{}");if(s.gta)Object.assign(st.gta,s.gta,{q:""});if(st.gta.tab==="looks"||st.gta.tab==="codes"){st.gta.cv=st.gta.tab;st.gta.tab="cars";st.gta.cat="all"}if(s.poe)Object.assign(st.poe,s.poe,{q:""});const p=JSON.parse(localStorage.getItem("hub_progress")||"null");if(p)progress=Object.assign(progress,p)}catch(e){}
const save=()=>{try{localStorage.setItem("hub_guides",JSON.stringify({gta:{tab:st.gta.tab,c:st.gta.c,p:st.gta.p,cat:st.gta.cat,cf:st.gta.cf},poe:{tab:st.poe.tab,cls:st.poe.cls}}))}catch(e){}};

/* ---------- controller tokens ---------- */
const PSG={SQ:'<svg viewBox="0 0 20 20"><rect x="4" y="4" width="12" height="12" fill="none" stroke="#f18fc8" stroke-width="2.4"/></svg>',CR:'<svg viewBox="0 0 20 20"><path d="M4 4L16 16M16 4L4 16" stroke="#8cb4ff" stroke-width="2.6" stroke-linecap="round"/></svg>',CI:'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#ff6b6b" stroke-width="2.4"/></svg>',TR:'<svg viewBox="0 0 20 20"><path d="M10 3.5L17 16H3Z" fill="none" stroke="#4fd6a6" stroke-width="2.2" stroke-linejoin="round"/></svg>'};
const XBG={SQ:["X","#3d95ff"],CR:["A","#5dc21e"],CI:["B","#ff4d43"],TR:["Y","#f4c20d"]};
const TRG={L1:["L1","LB"],R1:["R1","RB"],L2:["L2","LT"],R2:["R2","RT"],L3:["L3","LS"]};
const tok=t=>{const ps=st.gta.p==="ps";
  if(PSG[t])return ps?'<span class="k">'+PSG[t]+'</span>':'<span class="k" style="color:'+XBG[t][1]+'">'+XBG[t][0]+'</span>';
  if(TRG[t])return '<span class="k trg">'+TRG[t][ps?0:1]+'</span>';
  if(t.startsWith("S:")){const d=t.slice(2);return '<span class="k stk" title="Left stick"><i></i>'+(d==="✥"?"any":hx(d))+'</span>'}
  if(t==="+")return '<span class="sep">+</span>';
  if(t===">")return '<span class="then" aria-label="then">→</span>';
  if(t==="/")return '<span class="sep">or</span>';
  if(t==="tap"||t==="hold"||t==="mash")return '<span class="w">'+t+'</span>';
  if(t==="context")return '<span class="k word">Context-dependent</span>';
  return '<span class="k word">'+hx(t.replace(/_/g," "))+'</span>'};
const inp=s=>'<div class="gin">'+String(s||"").split(" ").filter(Boolean).map(tok).join("")+'</div>';
const seg=(name,cur,opts)=>'<div class="seg" role="group">'+opts.map(o=>'<button type="button" data-set="'+name+'" data-v="'+o[0]+'" aria-pressed="'+(cur===o[0])+'">'+o[1]+'</button>').join("")+'</div>';
const chips=(name,cur,opts)=>'<div class="gchips" role="group">'+opts.map(o=>'<button type="button" data-set="'+name+'" data-v="'+hx(o[0])+'" aria-pressed="'+(cur===o[0])+'">'+hx(o[1])+'</button>').join("")+'</div>';
const search=(id,ph,val)=>'<input class="gq" id="'+id+'" type="search" placeholder="'+ph+'" aria-label="'+ph+'" value="'+hx(val)+'">';

/* ---------- status, refresh, what changed ---------- */
function fmtDate(s){const d=new Date(s);return isNaN(d)?"":d.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}
function busy(m){return !!(m&&m.refreshRequested&&(!m.updated||m.refreshRequested>m.updated))}
function status(id){const box=$("st-"+id);if(!box)return;const m=meta[id]||{};
  const b=busy(m);
  box.innerHTML='<span class="'+(b?"busy":"")+'">'+(b?"⏳ Refreshing — new data in a few minutes":(m.updated?"Updated "+hx(fmtDate(m.updated)):"Built-in data")+(m.patch?" · patch "+hx(m.patch):""))+'</span><button type="button" class="rfb"'+(b?" disabled":"")+'><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/></svg>Refresh</button>';
  box.querySelector("button").onclick=()=>refresh(id);
  const ch=$("chg-"+id);
  if(ch){const list=Array.isArray(m.changes)?m.changes.filter(Boolean).slice(0,6):[];
    if(list.length&&m.updated&&!b){ch.innerHTML='<b>What changed · '+hx(fmtDate(m.updated))+'</b><ul>'+list.map(x=>'<li>'+hx(x)+'</li>').join("")+'</ul>';ch.hidden=false}else ch.hidden=true}
  const up=$("gd-up-"+id);if(up)up.textContent=b?"Refreshing…":(m.updated?"Updated "+fmtDate(m.updated):"")}
async function refresh(id){
  if(typeof DB==="undefined"||!DB){toast("Open this page in Claude to refresh.");return}
  const now=new Date().toISOString();
  try{await DB.doc("guides/"+id).update({refreshRequested:now})}catch(e){try{await DB.doc("guides/"+id).set({refreshRequested:now})}catch(x){}}
  meta[id]=Object.assign({},meta[id],{refreshRequested:now});status(id);
  try{const mcp=await window.claude.use("mcp");if(!mcp)throw 0;
    await mcp.callTool("Claude Code Remote","fire_trigger",{trigger_id:GUIDE_TASK,text:"Refresh guide: "+id},{cache:false});
    toast("Refreshing — new data shows up here in a few minutes.")}
  catch(e){toast("Couldn't start the refresh. Try again in a moment.")}}

/* ---------- apply database data ---------- */
const arr=a=>Array.isArray(a)&&a.length?a:null;
function apply(id,d){if(!d||!data[id])return;meta[id]=d;
  const cur=data[id],nd=Object.assign({},cur);
  if(id==="gta6"){
    if(arr(d.moves))nd.moves=d.moves.map(m=>({cat:String(m.cat||""),who:String(m.who||"B"),name:String(m.name||""),input:String(m.input||""),note:String(m.note||""),unk:!!m.unk}));
    if(d.combos&&arr(d.combos.J)&&arr(d.combos.L))nd.combos={J:d.combos.J,L:d.combos.L};
    if(arr(d.codes))nd.codes=d.codes.filter(l=>Array.isArray(l)&&l.length>=3).map(l=>l.map(x=>String(x==null?"":x)));
    if(arr(d.cars))nd.cars=d.cars.filter(l=>Array.isArray(l)&&l.length>=3).map(l=>l.map(x=>String(x==null?"":x)));
    if(arr(d.looks))nd.looks=d.looks.filter(l=>Array.isArray(l)&&l.length>=2).map(l=>l.map(x=>String(x==null?"":x)));
    if(arr(d.cheats))nd.cheats=d.cheats.map(c=>({cat:String(c.cat||""),name:String(c.name||""),code:String(c.code||""),unlock:String(c.unlock||"")}));
  }else{
    ["builds","picks","classes","tips","next"].forEach(k=>{if(arr(d[k]))nd[k]=d[k]});
    ["nextTitle","foot","patch"].forEach(k=>{if(d[k])nd[k]=String(d[k])});
  }
  data[id]=nd;status(id);
  if(window.HUB&&HUB.view===(id==="gta6"?"gta":"poe"))render(HUB.view)}
function setProgress(p){progress=Object.assign({cheats:{},build:""},p||{});try{localStorage.setItem("hub_progress",JSON.stringify(progress))}catch(e){}
  if(window.HUB&&(HUB.view==="gta"||HUB.view==="poe"))render(HUB.view,true)}
async function saveProgress(){try{localStorage.setItem("hub_progress",JSON.stringify(progress))}catch(e){}
  if(typeof DB!=="undefined"&&DB){try{await DB.doc("progress/solo").set({cheats:progress.cheats,build:progress.build||""})}catch(e){toast("Couldn't save. Try again.")}}}

/* ---------- GTA VI ---------- */
const GTA_CATS=[["basics","Basics & defense","Basics"],["kicks","Kicks","Kicks"],["run","Running attacks","Running"],["grap","Grapples & submissions","Grapples"],["ground","Ground, stealth & environment","Ground"]];
const CH_CATS=[["player","Player"],["combat","Combat"],["vehicle","Vehicle spawns"],["env","Time & weather"],["filter","Screen filters"]];
const cheatDone=c=>!!progress.cheats[slug(c.name)];
function cheatCount(){const all=data.gta6.cheats;return [all.filter(cheatDone).length,all.length]}
function gtaTools(){const s=st.gta;
  if(s.tab==="codes"){const [n,t]=codeCount();return seg("cf",s.cf,[["all","All"],["todo","Not opened"],["done","Opened"]])+chips("cat",s.cat,[["all","All"],...CODE_SECS.map(c=>[c[0],c[1].split(" ")[0]==="Gang"?"Gang hideouts":c[1].split(" &")[0].split(",")[0]])])+search("gq-gta","Search code, place, area…",s.q)+'<div class="prog" title="Safes and doors you opened"><span><b>'+n+'</b> / '+t+' opened</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i></div>'}
  if(s.tab==="cars")s.cf="all";
  const cvCur=["list","looks","codes"].includes(s.cv)?s.cv:"map";const cvSeg='<select class="gsel" data-set="cv" aria-label="View">'+[["map","🗺 Map"],["list","☰ Car list"],["looks","☰ Looks list"],["codes","☰ Codes list"]].map(o=>'<option value="'+o[0]+'"'+(o[0]===cvCur?' selected':'')+'>'+o[1]+'</option>').join("")+'</select>';
  if(s.tab==="cars"&&s.cv==="codes"){const [n,t]=codeCount();return cvSeg+chips("cat",s.cat,[["all","All"],...CODE_SECS.map(c=>[c[0],c[1].split(" ")[0]==="Gang"?"Gang hideouts":c[1].split(" &")[0].split(",")[0]])])+search("gq-gta","Search code, place, area…",s.q)+'<div class="prog" title="Safes and doors you opened"><span><b>'+n+'</b> / '+t+' opened</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i></div>'}
  if(s.tab==="cars"&&s.cv==="looks"){const [n,t]=lookCount();return cvSeg+chips("cat",s.cat,[["all","All"],["hair","Hairstyles"],["makeup","Makeup"]])+search("gq-gta","Search styles or places…",s.q)+'<button type="button" class="addbtn" data-lkbulk>📷 Upload photos</button><span class="lkbulkst" id="lkbulkst" role="status"></span>'+'<div class="prog" title="Looks you ticked"><span><b>'+n+'</b> / '+t+' collected</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i></div>'}
  if(s.tab==="cars"){const [n,t]=carCount();const isMap=s.cv!=="list",ml=s.ml||"all";return cvSeg+(isMap?seg("ml",ml,[["all","All"],["cars","Cars"],["looks","Haircuts"],["mags","Magazines"],["clothes","Clothes"],["codes","Safe codes"],["meds","Meditation"]]):"")+(isMap&&ml!=="cars"?search("gq-gta","Search car, look, salon or area…",s.q):(isMap?'<select class="gsel" data-set="cat" aria-label="Car type">'+[["all","All car types"],["story","Rewards"],["gang","Hideouts"],["free","Parked"],["ue","Editions"],["unc","Unconfirmed"]].map(o=>'<option value="'+o[0]+'"'+(o[0]===s.cat?' selected':'')+'>'+o[1]+'</option>').join("")+'</select>':chips("cat",s.cat,[["all","All"],["story","Rewards"],["gang","Hideouts"],["free","Parked"],["ue","Editions"],["unc","Unconfirmed"]]))+search("gq-gta","Search car or area…",s.q)+'<div class="prog" title="Free cars you got"><span><b>'+n+'</b> / '+t+' collected</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i></div>')}
  if(s.tab==="looks"){const [n,t]=lookCount();return seg("cf",s.cf,[["all","All"],["todo","Missing"],["done","Got it"]])+chips("cat",s.cat,[["all","All"],["hair","Hairstyles"],["makeup","Makeup"]])+search("gq-gta","Search styles or places…",s.q)+'<button type="button" class="addbtn" data-lkbulk>📷 Upload photos</button><span class="lkbulkst" id="lkbulkst" role="status"></span>'+'<div class="prog" title="Looks you ticked"><span><b>'+n+'</b> / '+t+' collected</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i></div>'}
  if(s.tab==="tips"){const [n,t]=tipCount();return seg("cf",s.cf,[["all","All"],["todo","To do"],["done","Done"]])+chips("cat",s.cat,[["all","All"],...TIP_SECS.map(c=>[c[0],c[1].split(" (")[0].split(" &")[0]])])+search("gq-gta","Search tips…",s.q)+'<div class="prog" title="Tips you ticked as done"><span><b>'+n+'</b> / '+t+' done</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i></div>'}
  if(s.tab==="moves")return seg("c",s.c,[["J","Jason"],["L","Lucia"]])+seg("p",s.p,[["ps","PS5"],["xb","Xbox"]])+chips("cat",s.cat,[["all","All"],...GTA_CATS.map(c=>[c[0],c[2]])])+search("gq-gta","Search moves…",s.q);
  const [n,t]=cheatCount();
  return seg("p",s.p,[["ps","PS5"],["xb","Xbox"]])+seg("cf",s.cf,[["all","All"],["done","Unlocked"],["todo","Locked"]])+chips("cat",s.cat,[["all","All"],...CH_CATS])+search("gq-gta","Search cheats…",s.q)+'<div class="prog" title="Cheats you ticked as unlocked"><span><b>'+n+'</b> / '+t+' unlocked</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i></div>'}
function gtaBody(){const s=st.gta,d=data.gta6,q=s.q.toLowerCase();
  if(s.tab==="tips")return tipsBody();
  if(s.tab==="looks")return looksBody();
  if(s.tab==="codes")return codesBody();
  if(s.tab==="cars")return carsBody();
  if(s.tab==="moves"){
    const nm=s.c==="J"?"Jason":"Lucia";
    const combos='<div class="gcombos">'+((d.combos&&d.combos[s.c])||[]).map(c=>'<div class="gcb"><h4>'+hx(c.title)+'</h4>'+inp(c.input)+'</div>').join("")+'</div>';
    const secs=GTA_CATS.filter(c=>s.cat==="all"||s.cat===c[0]).map(c=>{
      const rows=d.moves.filter(m=>m.cat===c[0]&&(m.who==="B"||m.who===s.c)&&(!q||(m.name+" "+m.note).toLowerCase().includes(q)));
      if(!rows.length)return"";
      return '<div class="gsec"><h3>'+c[1]+'<small>'+rows.length+'</small></h3>'+rows.map(m=>'<div class="grow"><div class="gn"><b>'+hx(m.name)+'</b><span>'+(m.unk?'<i class="tg unk">Unconfirmed</i>':'')+(m.who==="B"?'<i class="tg">Shared</i>':'<i class="tg own">'+nm+' only</i>')+'</span></div>'+inp(m.input)+'<div class="gnote">'+hx(m.note)+'</div></div>').join("")+'</div>'}).join("");
    return combos+(secs||'<div class="empty">No moves match that search.</div>')+'<p class="gfoot">Stick directions are relative to the camera. Kicking range = one step back from the enemy.</p>'}
  const L=s.p==="ps"?"L1":"LB",R=s.p==="ps"?"R1":"RB";
  const how='<details class="ghowd"><summary>How to use cheats <span>3 steps</span></summary><div class="ghow"><div><b>1 · Unlock</b>Cheats open after you finish the story, plus each cheat\'s own challenge. See Progress → Cheats.</div><div><b>2 · Save first</b>No saving while a cheat is active, and trophies/achievements are off. Story mode only.</div><div><b>3 · Enter</b>Press <span class="ar">↑</span> for the phone, hold <span class="ar w">'+L+'</span>, press <span class="ar w">'+R+'</span>, then the D-pad code.</div></div></details>';
  const secs=CH_CATS.filter(c=>s.cat==="all"||s.cat===c[0]).map(c=>{
    const rows=d.cheats.filter(m=>m.cat===c[0]&&(s.cf==="all"||(s.cf==="done")===cheatDone(m))&&(!q||(m.name+" "+m.unlock).toLowerCase().includes(q)));
    if(!rows.length)return"";
    return '<div class="gsec"><h3>'+c[1]+'<small>'+rows.length+'</small></h3>'+rows.map(m=>{const on=cheatDone(m);return '<div class="grow ch'+(on?" on":"")+'"><button type="button" class="ck" data-ck="'+hx(slug(m.name))+'" aria-pressed="'+on+'" aria-label="Unlocked: '+hx(m.name)+'"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><div class="gn"><b>'+hx(m.name)+'</b></div><div class="gcode">'+Array.from(m.code).map(a=>'<span class="ar">'+hx(a)+'</span>').join("")+'</div><div class="gnote">'+hx(m.unlock)+'</div></div>'}).join("")+'</div>'}).join("");
  return how+(secs||'<div class="empty">No cheats match this filter.</div>')+'<p class="gfoot">Codes as reported by GTABase and players; Rockstar hasn\'t published an official list. Some cheats cancel each other, e.g. Attack Force and Unlimited Focus. Tick a cheat once you\'ve unlocked it in your game.</p>'}


/* ---------- GTA VI walkthrough tips (chapter checklists) ---------- */
const TIP_CH=[["ch3","Chapter 3 · Tits Ass Drug Money"]];
const TIP_SECS=[["apt","Bayside apartment (missable)"],["cars","Key Cloner & car money"],["loot","Mission loot you can miss"],["timed","Time-sensitive & side quests"],["end","Before the final bank job"]];
const GTA_TIPS=[
["ch3","apt","Unlock Vanessa's laptop","Password clues are in the apartment: Muffins (framed dog photo near the kitchen), Queen (dog-on-a-throne drawing by Lucia's side of the bed) and 15 (back of that drawing). Open the What Up message on the laptop.","Flo video",1],
["ch3","apt","Free pink Growler + garage (code 92665)","After reading the laptop message, enter 92665 on the keypad right of the garage door with a bow painted on it, next to Auntie's Place in La Pearl. Free Growler, weapon locker inside, stash storage in the trunk. Reportedly locks for good when Chapter 3 ends.","Flo video",1],
["ch3","apt","Grab both apartment magazines","One by the bathtub, one on the table in front of the TV. You can't go back once you move out.","Flo video",1],
["ch3","cars","Unlock the Key Cloner","Do Randy's mid-chapter Zeruso job. High-end cars are keyless, so smashing windows or hotwiring won't work on them.","Flo video · GTA guides",0],
["ch3","cars","Scan before you clone","Check the car for a tracker with the phone app first, then clone at the driver's door (hold the right stick until the bar fills). Advanced trackers call the cops if you slow down or stop, so drive straight to the drop-off. Moses buys untracked cars, Randy takes tracked ones.","Flo video",0],
["ch3","cars","Randy's wish list (~$30–35k each)","Zeruso pays $21,250 + $10,000 if undamaged. Wish-list cars pay about $30–35k in clean condition. One sits on the 7th level of a police station car park.","Flo video",0],
["ch3","cars","Y Hotel driveway, Vice Beach","Before Chapter 3 ends, clone the high-end cars parked there. Many sell for over $10,000.","Flo video",0],
["ch3","loot","The Missing Link: Monty's 1992 pistol","After the first enemy goes down, go back to the room with the photos and pick the pistol up off the floor before you leave.","Flo video",0],
["ch3","loot","Safe Word: finish the safecracking practice","Don't stop after the first drill practice. Finish it to get Gil's Kalinga .50 pistol and $1,500.","PowerPyx",0],
["ch3","loot","Bricked Up: the red bag","Take the red bag at the end of the table before leaving the first room: $3,500 and a Professional bonus.","Flo video",0],
["ch3","timed","Race Against Yago (hourglass!)","Shows up after Jason's street races. It's on a real timer and can be missed for good. Winning pays $3,800 and unlocks Yago's last mission. Can matter for the Strangers & Freaks trophy.","KeenGamer · GMTreks · Flo",0],
["ch3","timed","Dubious Provenance: give Halifax the statue","Giving it gets you a watch (equip it at a wardrobe) and keeps Parts 2–3 open. Choose to trust him in Part 2.","eGamers · PowerPyx",0],
["ch3","timed","Find Halifax: Room 111","Calling him won't move the quest on. Put Jason and Lucia in the same room so they figure out he ran off, then track him to Room 111 at the motel. Sparing him gives a Professional rating; the storage-unit loot is the same either way.","Flo video",0],
["ch3","end","Manual save in a separate slot","The final bank job ends Chapter 3 and there's no mission replay. Save to a new slot before you start it.","KeenGamer · Flo",0],
["ch3","end","What carries over to Chapter 4","Pocket cash, bank money, family savings, registered cars and weapons all carry over. Only the apartment is lost.","Flo video",0],
["ch3","end","Don't rush","Chapter 3 is roughly 10–15 hours of story. Explore Vice City and clear side content before the bank job.","Flo video",0]];
const MY_SETTINGS=[["Horizontal look sensitivity","8"],["Vertical look sensitivity","8"],["Horizontal aim sensitivity","6"],["Vertical aim sensitivity","6"],["Look acceleration","14"],["Aim acceleration","14"],["Aim response curve","Precision (3/4)"]];
let tipsDone={};try{tipsDone=JSON.parse(localStorage.getItem("hub_tips")||"{}")||{}}catch(e){}
const saveTips=()=>{try{localStorage.setItem("hub_tips",JSON.stringify(tipsDone))}catch(e){}};
const tipKey=t=>t[0]+"-"+slug(t[2]);
function tipCount(){return [GTA_TIPS.filter(t=>tipsDone[tipKey(t)]).length,GTA_TIPS.length]}
function tipsBody(){const s=st.gta,q=s.q.toLowerCase();
  const set='<details class="ghowd"><summary>My controller settings <span>Aim & look</span></summary><div class="mset">'+MY_SETTINGS.map(r=>'<div><span>'+hx(r[0])+'</span><b>'+hx(r[1])+'</b></div>').join("")+'</div></details>';
  const secs=TIP_SECS.filter(c=>s.cat==="all"||s.cat===c[0]).map(c=>{
    const rows=GTA_TIPS.filter(t=>t[1]===c[0]&&(s.cf==="all"||(s.cf==="done")===!!tipsDone[tipKey(t)])&&(!q||(t[2]+" "+t[3]).toLowerCase().includes(q)));
    if(!rows.length)return"";
    return '<div class="gsec"><h3>'+c[1]+'<small>'+rows.length+'</small></h3>'+rows.map(t=>{const k=tipKey(t),on=!!tipsDone[k];return '<div class="grow tip'+(on?" on":"")+'"><button type="button" class="ck" data-tk="'+hx(k)+'" aria-pressed="'+on+'" aria-label="Done: '+hx(t[2])+'"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><div class="gn"><b>'+hx(t[2])+'</b><span>'+(t[5]?'<i class="tg unk">Missable</i>':'')+'<i class="tg">'+hx(t[4])+'</i></span></div><div class="gnote">'+hx(t[3])+'</div></div>'}).join("")+'</div>'}).join("");
  return '<p class="tiphead">'+hx(TIP_CH[0][1])+'</p>'+set+(secs||'<div class="empty">Nothing matches this filter.</div>')+'<p class="gfoot">Sources: Flo, “HUGE Chapter 3 Mistakes Nobody Warned Me About”, plus PowerPyx, KeenGamer, GMTreks and eGamers. Items tagged only “Flo video” aren\'t confirmed by a written guide yet. Ticks are saved in this browser.</p>'}

/* ---------- GTA VI · Lucia looks (hairstyles & makeup) ---------- */
const SAL={cs:"Captain Starling's · Ambrosia",ct:"Crosstown Cutz · Crosstown",hc:"Hair by Clair · Capri",cf:"Clip & Fade · Stockyard",sp:"Salon Perez · Little Cuba",ac:"Au Courant · Peacock Bay",ph:"Pearl House · Port Gellhorn",bl:"Bellissima · Balsero",bb:"Barnacle Beauties · Key Lento",ls:"Lori Scott · Watson Bay",sa:"Sara's Unisex · Hamlet (Ultimate Ed.)",ku:"Kurt's Barber · Hamlet",oo:"Oomph! · Washington Beach",gw:"Gabriel Wexler · Ocean Beach",on:"Onyx · Decor District",fa:"Fabiola's · Rockridge",ab:"A Better You · Belville",sb:"Salon Belle · Rockridge"};
const PH_HAIR="https://howtovideogame.com/gta-6-lucia-hairstyles/";
const PH_SAL="https://www.keengamer.com/articles/guides/gta-6-all-18-hair-salon-locations-and-hairstyles/";
const PH_MAG="https://gameshorizon.com/guides/gta-6-all-lucias-magazine-styles-locations-guide/";
const GR="https://gamerant.com/gta-6-all-lucia-magazine-styles-locations-where-find/#lucia-";
const LOOK_SECS=[["std","Standard hairstyles","Every salon, Standard tab"],["sig","Signature hairstyles","Only at the salons listed"],["cre","Creative styles","Special colours and patterns"],["spc","Special tab","Bonus content"],["mag","Magazine hairstyles","Scan the Style Magazine with WAiNK, then buy at any salon"],["mmag","Magazine makeup","Scan the Style Magazine with WAiNK, then apply at a salon"],["msal","Salon makeup","Bought directly at salons with a makeup chair"]];
/* [section, name, price, where (salon keys "a,b" or text), photo url, note] */
const LOOKS=[
["std","Straight Bob","$75","","" ,"Some guides list $67"],["std","Short Straight Ponytail","$72"],["std","Wavy Topknot","$65"],["std","Wavy Ponytail","$52"],["std","Straight High Ponytail","$63"],["std","Long Straight Ponytail","$80"],["std","Sleek Bun","$77"],["std","Braided Cornrows","$95"],["std","Straight Classic","$69"],
["sig","Wavy Pixie Cut","$62","cs,ku"],["sig","Shoulder Length Swept Back","$63","cs,sp,ls"],["sig","Tousled Lob & Bangs","$70","cs,ku,sa"],["sig","Long Braided Cornrows","$130","cs,fa"],["sig","Dutch Braids","$98","cs,ct"],
["sig","Curly Pixie Cut","$68","ct,sp"],["sig","Goddess Box Braids","$210","ct"],["sig","High Top Ponytail & Baby Hair","$134","ct,gw"],["sig","Bun & Forehead Curl","$165","ct,on"],
["sig","Straight Middle Part Clipped","$68","hc,bb"],["sig","Long Wavy & Loose Bun","$125","hc,gw,on,sb"],["sig","Wavy High Ponytail & Braids","$175","hc,cf,ac"],["sig","Curly High Bun & Center Part","$146","hc,cf,ac"],["sig","Wavy High Ponytail","$55","hc,sa,oo"],["sig","High Loose Bun & Wavy Framing","$125","hc,ac"],["sig","Bun & Asymmetrical Side Fringe","$156","hc"],
["sig","Long Straight & Loose Bun","$191","cf"],["sig","Spiky Bun","$127","cf"],["sig","Spiky Twin Buns","$142","cf"],
["sig","Side Part Curly Bob","$132","sp,ab"],["sig","Wavy Side Part & Black Pin","$76","sp"],["sig","Straight Lob","$54","sp,ku"],
["sig","Shoulder Length Wavy Side Part","$140","ac"],["sig","Long High-Volume Center Part","$135","ac"],["sig","Straight Lob & Wide Headband","$62","ac","","Black, Cedar or Taupe headband"],["sig","Loose Bun & Stray Curls","$120","ac"],["sig","Straight Side Ponytail & Clip","$77","ac"],
["sig","Undercut Pixie Cut","$65","ph"],["sig","Short Undercut High Ponytail","$60","ph"],["sig","Shoulder Length Textured Bob","$78","ph"],["sig","Choppy Mullet","$55","ku","","One guide lists Pearl House"],["sig","Messy Ponytail & Bangs","$70","ls","","One guide lists Pearl House"],["sig","High Ponytail & Loose Strands","$65","ls","","One guide lists Pearl House"],
["sig","Long Bangs Pixie Cut","$72","bl"],["sig","Short Ponytail & Bangs","$52","ls","","One guide lists Bellissima"],
["sig","Flicked Bob & Top Braids","$72","bb"],["sig","Beachy Waves","$97","bb"],["sig","90s Beachy Waves","$90","bb"],["sig","Long Wavy & Side Braids","$105","bb"],["sig","Top Knot & Twist Framing","$89","bb"],["sig","French Braid Updo","$77","bb"],["sig","Twin Bun & Headband","$65","bb"],
["sig","Long Wavy Side Part","$89","ls"],
["sig","Buzz Cut","$45","sa"],["sig","Short Slick Back","$57","sa"],["sig","Shaggy Ear Tuck","$60","sa,ku"],["sig","Undercut Curly Bob","$62","sa"],["sig","Twin Bun & Tied Headband","$85","sa","","3 headband colours"],["sig","Dutch Braid Cornrows","$90","sa"],["sig","Sleek Braided Cornrows","$130","sa"],
["sig","Wavy Side Part & Gold Pin","$95","oo"],["sig","Long Wavy & Choppy Bangs","$140","oo"],["sig","Voluminous Curls","$195","oo"],
["sig","Clasped Bun & Wavy Bangs","$110","gw"],["sig","High Pinned Bun & Wavy Framing","$85","on"],
["sig","Long Curly Ponytail","$190","fa"],["sig","Thick Cornrows & Low Bun","$135","fa"],["sig","Dutch Braids & Tied Headband","$105","fa"],["sig","Top Knot & Hair Tie","$115","fa"],
["sig","Straight Side Ponytail & Pin","$77","ab"],["sig","High Top Knot & Bangs","$86","ab"],
["cre","Bleached Flames Buzz Cut","$80","sa"],["cre","Two Hearts Buzz Cut","$155","sa"],["cre","Blonde Leopard Buzz Cut","$175","sa"],["cre","Cheetah Hearts Buzz Cut","$190","sa"],["cre","Pink Tiger Buzz Cut","$215","sa"],["cre","Platinum-Pink Ombre Straight Lob","$190","ku",PH_SAL],
["spc","Voluminous Curly Lob","Free","sp,ac,ph,bl","","Needs the Vintage Vice City Pack; unlocks in Chapter 3"],
["mag","High Bun & Mymy Clip","$78","Magazine: Capri, house in the west (NW corner), top floor coffee table / ottoman",GR+"high-bun-amp-mymy-clip-hairstyle-location"],
["mag","Spiky Bun & Framing","$77","Magazine: Ocean Beach, high-rise above three boutiques, up on the roof past the pool",GR+"spiky-bun-amp-framing-hairstyle-location"],
["mag","Ear Web Buzz Cut","$55","Magazine: Hamlet, trailer/house west of Righto Cash & Carry, coffee table",GR+"ear-web-buzz-cut-hairstyle-location"],
["mag","Floral Bun With Wavy Framing","$95","Magazine: Decor District, garage by the stallion graffiti / InHouse, next to a lamp",GR+"floral-bun-with-wavy-framing-hairstyle-location"],
["mag","Pixie Cut","$62","Magazine: Albany Hotel, poolside bar roof, Washington Beach",PH_MAG],
["mag","Rose High Twin Buns","$143","Magazine: La Perle, room 05 (ground floor), on the bed",PH_MAG],
["mmag","Pop Star Makeup","$80","Magazine: Abismo Key, lifeguard office / west-side house, chair by the door",GR+"pop-star-makeup-location"],
["mmag","Sunset Blush Makeup","$60","Magazine: Key Lento, green beach house (4th after the Christmas House), on the bedroom bed",GR+"sunset-blush-makeup-location"],
["mmag","Gothic Garnet Makeup","$160","Magazine: Hamlet, building next to Marianne's Bakery / warehouse west of Nova Auto Junkyard",GR+"goth-garnet-makeup-location","Guides disagree on the exact building"],
["mmag","Tiger Eyes Makeup","$85","Magazine: Stockyard, behind Lot6, 3rd floor",GR+"tiger-eyes-makeup-location"],
["mmag","Diamond Adorned (Pink) Cat Eye Makeup","$155","Magazine: Belville, house with horse statues, NW of Peewees",GR+"diamond-adorned-pink-cat-eye-makeup-location"],
["mmag","Lilac-Brown 90s Beachy Waves Makeup","$156","Magazine: Kelly County, by a motel / abandoned park pool east of Port Gellhorn",GR+"lilac-brown-90s-beachy-waves-makeup-location","Guides disagree on the exact pool"],
["mmag","Orange-Purple Neon Cat Eye Makeup","$105","Magazine: hotel penthouse, dining table",PH_MAG],
["mmag","80s Pop Shimmer Makeup","$90","Magazine: west Vice City, office next to Ammu-Nation, NE of Salton",PH_MAG],
["mmag","Smoky Blue Makeup","$130","Magazine: Easy Inn motel pool, NE Port Gellhorn",PH_MAG],
["msal","Soft E-Girl Makeup","?","bb,ph",PH_SAL],
["msal","Other salon makeup","$40–68","hc,cf,sa,ac,ph,bb,ls,oo,gw,on,fa,ab,sb",PH_SAL,"Full list of names isn't published yet; check the makeup chair at any of these salons"]
];
let looksGot={};try{looksGot=JSON.parse(localStorage.getItem("hub_looks")||"{}")||{}}catch(e){}
const saveLooks=()=>{try{localStorage.setItem("hub_looks",JSON.stringify(looksGot))}catch(e){}};
const lookKey=l=>l[0]+"-"+slug(l[1]);
const lookList=()=>(Array.isArray(data.gta6.looks)&&data.gta6.looks.length)?data.gta6.looks:LOOKS;
let lookPhotos={},lookSub=false,lookUpKey=null;
function subLookPhotos(){if(lookSub||typeof DB==="undefined"||!DB)return;lookSub=true;
  DB.collection("lookphotos").onSnapshot(snap=>{const o={};snap.docs.forEach(d=>{if(d.exists){const x=d.data();if(x&&typeof x.img==="string"&&x.img.startsWith("/_blob/"))o[d.id]=x.img}});lookPhotos=o;if(window.HUB&&HUB.view==="gta"&&(st.gta.tab==="looks"||st.gta.tab==="cars"&&st.gta.cv==="looks"))$("gta-body").innerHTML=gtaBody()},()=>{})}
function pickLookPhoto(k){lookUpKey=k;let f=$("lkfile");if(!f){f=document.createElement("input");f.type="file";f.accept="image/*";f.id="lkfile";f.hidden=true;document.body.append(f);
  f.onchange=async()=>{const file=f.files&&f.files[0];f.value="";if(!file||!lookUpKey)return;const key=lookUpKey;
    if(file.size>15*1024*1024){toast("That picture is too big (max 15 MB).");return}
    try{const a=await window.claude.use("assets");if(!a)throw 0;toast("Uploading photo…");const r=await a.upload(file);
      await DB.doc("lookphotos/"+key).set({img:r.url,at:new Date().toISOString()});toast("Photo added")}
    catch(e){toast("Couldn't upload the photo. Try again.")}}}
  f.click()}
function showLookPhoto(k,name){const img=lookPhotos[k];if(!img)return;let d=$("lkdlg");
  if(!d){d=document.createElement("div");d.id="lkdlg";d.className="lkdlg";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.onclick=e=>{if(e.target===d)d.hidden=true};document.body.append(d)}
  d.innerHTML='<div class="lkbox"><div class="lkhd"><b>'+hx(name)+'</b><button type="button" aria-label="Close">✕</button></div><img src="'+hx(img)+'" alt="'+hx(name)+'"><div class="lkact"><button type="button" class="ghostbtn" data-lkrep="'+hx(k)+'">Replace photo</button><button type="button" class="ghostbtn" data-lkdel="'+hx(k)+'">Remove photo</button></div></div>';
  d.querySelector(".lkhd button").onclick=()=>{d.hidden=true};d.hidden=false}
let bulkBusy=false,bulkLeft=[];
async function bulkLookPhotos(){if(!DB){toast("Open this page in Claude to add photos.");return}let f=$("lkbulk");
  if(!f){f=document.createElement("input");f.type="file";f.accept="image/*";f.multiple=true;f.id="lkbulk";f.hidden=true;document.body.append(f);f.onchange=()=>{const fs=Array.from(f.files||[]);f.value="";if(fs.length)runBulk(fs)}}
  f.click()}
async function runBulk(files){if(bulkBusy)return;bulkBusy=true;const L=lookList();const names=L.map(l=>l[1]);const byName={};L.forEach(l=>byName[l[1].toLowerCase()]=lookKey(l));
  let sample=null,assets=null;try{sample=await window.claude.use("sample");assets=await window.claude.use("assets")}catch(e){}
  const caps=sample?await sample.limits().catch(()=>null):null;
  if(!assets){bulkBusy=false;toast("Photo upload isn't available here.");return}
  if(!caps||!caps.images){bulkBusy=false;toast("Auto-matching isn't available here — add photos one by one with 📷 Add.");return}
  let ok=0;bulkLeft=[];const st=$("lkbulkst");
  for(let i=0;i<files.length;i++){const file=files[i];if(st)st.textContent="🔎 Photo "+(i+1)+" / "+files.length+" — reading the style name…";
    let key=null,guess="";
    try{const r=await sample.json([{role:"user",content:"This is a screenshot from GTA VI, most likely Lucia in a hair salon or the makeup menu, or a Style Magazine page. Read the hairstyle or makeup NAME shown on screen (menu text) and match it to exactly one name from this list, or null if it is none of them / unreadable.\nList:\n"+names.join("\n")+"\n\nAnswer only JSON: {\"name\": \"<exact name from the list or null>\", \"seen\": \"<the text you read, max 60 chars>\"}"}],{images:[file],modelTier:"quick",cache:false});
      guess=String((r&&r.seen)||"").slice(0,60);if(r&&typeof r.name==="string")key=byName[r.name.toLowerCase()]||null}catch(e){if(e&&e.code==="not_granted"){break}}
    if(!key){bulkLeft.push({file,guess});continue}
    try{if(st)st.textContent="⬆️ Photo "+(i+1)+" / "+files.length+" — uploading…";const up=await assets.upload(file);await DB.doc("lookphotos/"+key).set({img:up.url,at:new Date().toISOString()});ok++}catch(e){bulkLeft.push({file,guess})}}
  bulkBusy=false;if(st)st.textContent="";
  toast("✓ "+ok+" photo"+(ok===1?"":"s")+" added"+(bulkLeft.length?" · "+bulkLeft.length+" need you to pick the look":""));
  if(bulkLeft.length)showBulkLeft()}
function showBulkLeft(){let d=$("lkdlg");if(!d){d=document.createElement("div");d.id="lkdlg";d.className="lkdlg";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.onclick=e=>{if(e.target===d)d.hidden=true};document.body.append(d)}
  const L=lookList();const opts='<option value="">Pick the look…</option>'+L.map(l=>'<option value="'+hx(lookKey(l))+'">'+hx(l[1])+'</option>').join("");
  d.innerHTML='<div class="lkbox"><div class="lkhd"><b>Which look is this?</b><button type="button" aria-label="Close">✕</button></div><div class="lkleft">'+bulkLeft.map((x,i)=>'<div class="lkl" data-i="'+i+'"><img alt=""><div><small>'+(x.guess?'Read: “'+hx(x.guess)+'”':'Couldn\'t read a name')+'</small><select data-lkpick="'+i+'">'+opts+'</select></div></div>').join("")+'</div></div>';
  d.querySelectorAll(".lkl").forEach(row=>{const x=bulkLeft[+row.dataset.i];row.querySelector("img").src=URL.createObjectURL(x.file)});
  d.querySelector(".lkhd button").onclick=()=>{d.hidden=true};
  d.querySelectorAll("select[data-lkpick]").forEach(sel=>sel.onchange=async()=>{const x=bulkLeft[+sel.dataset.lkpick];const key=sel.value;if(!key||!x)return;sel.disabled=true;
    try{const a=await window.claude.use("assets");const up=await a.upload(x.file);await DB.doc("lookphotos/"+key).set({img:up.url,at:new Date().toISOString()});sel.closest(".lkl").classList.add("done");toast("Photo added")}catch(e){sel.disabled=false;toast("Couldn't upload. Try again.")}});
  d.hidden=false}
function lookCount(){const L=lookList();return [L.filter(l=>looksGot[lookKey(l)]).length,L.length]}
function lookWhere(l){const w=l[3]||"";if(l[0]==="std")return "Any salon";if(!w)return "?";if(w.indexOf(":")>-1||w.indexOf(" ")>-1&&!/^[a-z,]+$/.test(w))return w;return w.split(",").map(k=>SAL[k]||k).join(" · ")}
function looksBody(){subLookPhotos();const s=st.gta,q=s.q.toLowerCase();
  const secs=LOOK_SECS.filter(c=>{const hair=["std","sig","cre","spc","mag"].includes(c[0]);return s.cat==="all"||(s.cat==="hair"&&hair)||(s.cat==="makeup"&&!hair)}).map(c=>{
    const rows=lookList().filter(l=>l[0]===c[0]&&(s.cf==="all"||(s.cf==="done")===!!looksGot[lookKey(l)])&&(!q||(l[1]+" "+lookWhere(l)+" "+(l[5]||"")).toLowerCase().includes(q)));
    if(!rows.length)return"";
    return '<div class="gsec"><h3>'+c[1]+'<small>'+rows.length+' · '+hx(c[2])+'</small></h3>'+rows.map(l=>{const k=lookKey(l),on=!!looksGot[k];const ph=l[4]||PH_HAIR;
      const pimg=lookPhotos[k];const thumb=pimg?'<button type="button" class="lthumb" data-lkshow="'+hx(k)+'" data-lkname="'+hx(l[1])+'" aria-label="Show photo of '+hx(l[1])+'"><img src="'+hx(pimg)+'" alt="" loading="lazy"></button>':'<button type="button" class="lthumb add" data-lkadd="'+hx(k)+'" aria-label="Add a photo of '+hx(l[1])+'"><span>📷</span>Add</button>';
      return '<div class="grow look'+(on?" on":"")+'"><button type="button" class="ck" data-lk="'+hx(k)+'" aria-pressed="'+on+'" aria-label="Got it: '+hx(l[1])+'"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>'+thumb+'<div class="gn"><b>'+hx(l[1])+'</b><span><i class="tg price">'+hx(l[2]||"?")+'</i>'+(c[0]==="mag"||c[0]==="mmag"?'<i class="tg own">Magazine</i>':'')+'</span></div><div class="gnote"><span class="lwhere">📍 '+hx(lookWhere(l))+'</span>'+(l[5]?'<br><small>'+hx(l[5])+'</small>':'')+'</div><a class="lph" href="'+hx(ph)+'" target="_blank" rel="noopener">Guide ↗</a></div>'}).join("")+'</div>'}).join("");
  return '<details class="ghowd"><summary>How Lucia\'s looks work <span>Salons & magazines</span></summary><div class="ghow"><div><b>Salons</b>Standard styles are at every salon. Signature styles only at the salons listed. Sara\'s needs the Ultimate Edition.</div><div><b>Magazines</b>Find the Style Magazine, scan it with the WAiNK app, then the style shows up in every salon.</div><div><b>Photos</b>Tap “📷 Upload photos” and pick many screenshots at once (salon menu with the name visible). Claude reads the name and puts each photo on the right look. Or use 📷 Add on one look.</div></div></details>'+(secs||'<div class="empty">Nothing matches this filter.</div>')+'<p class="gfoot">Sources: HowToVideoGame, KeenGamer, GamingBible, Game Rant and GamesHorizon (Nov 2026). Where guides disagree on a salon or spot, both are mentioned. Ticks are saved in this browser.</p>'}

/* ---------- GTA VI · safe & door codes, free cars ---------- */
const CODE_SECS=[["gang","Gang hideout safes","Fixed codes, same for everyone"],["hidden","Hidden & exploration safes","Off the beaten path"],["mission","Mission & jewelry safes","Fixed for the job; a repeat robbery rolls a new code"],["door","Doors, garages & keypads","Open the way to loot or cars"],["pass","Passwords","Laptops and PCs"]];
/* [sec, code, place, area, clue, reward, requirement, note, unconfirmed(1)] */
const CODES=[
["gang","6823","Brooks Boatworks, warehouse office","Port Gellhorn (Kolt & Associates)","Circled on the notepad; the upstairs wall map lists all three Kolt codes","Cash","",""],
["gang","6969","La Cascara Motel, lieutenant's room (gated top floor)","Port Gellhorn (Kolt)","Wall map at Brooks Boatworks","","",""],
["gang","0300","Kingpin Bowling, back office","Port Gellhorn (Kolt)","Wall map at Brooks Boatworks, bottom right","","",""],
["gang","6769","Sunrise RV Park dock warehouse, by the Live Bait & Tackle sign","Grassrivers (Kingfishers)","Notepad next to the safe","","",""],
["gang","7777","Nova Auto Junkyard garage, by the yellow school bus","Hamlet (M7)","Written on the wall facing the safe","Free car: Teniente Mañana","",""],
["gang","2121","Farm Fix meth lab, upstairs office","North of Belville","Circled on a notepad in the lab","","Final Chapter",""],
["gang","1982","Biker hideout clubhouse, behind The Thirsty Wolf","Belville","Year on the black gang flag by the back exit","","Final Chapter","One guide still lists it as unknown",1],
["gang","4444","Janjak's Garage, office","La Perle (San4San)","Sticky note on the office fridge","Free car: Pink Gin Tulip","",""],
["gang","4124","Illegal sneaker trade apartment (across the alley from Drip Drops)","La Perle (San4San)","Note in the small safe in Drip Drops' back room","","",""],
["gang","1965","Casa Guardia","Little Cuba (Guardia Brothers)","","","","One guide also lists 1965 for the Saber Shipping facility"],
["gang","8046","Saber Shipping Yard, office","Little Cuba (Guardia Brothers)","Map in the office","","",""],
["gang","1819","Watson Bay safehouse, under the microwave","Watson Bay (La Polilla Negra)","Last line of the email on the kitchen computer","","",""],
["gang","1887","Palmer Fishing warehouse","(La Polilla Negra)","","","","Only one guide lists it",1],
["gang","5800","Chatfield Storage & Logistics, site office","Waxman Island","Email on the laptop in a yard container","","","One guide still lists it as unknown",1],
["gang","9256","Leonida Carrier warehouse, back office","Balsero","","","",""],
["gang","031462","Black Eagle warehouse, office safe","Balsero","Office door code is 789987","","","Only one guide lists it",1],
["hidden","44017","Burned trailer, under the microwave","Cottonmouth Lake, Grassrivers","Photos and postcards on the bedroom wall","Laki Maivia collectible card","",""],
["hidden","0072","Crab Lab research outpost","Pelican Valley","Turn on the outside breaker, PC password CLEAVES, specimen 0036 doubled","Note with dock shack door code 0212","",""],
["hidden","62412","Abandoned laundromat, wall safe","Belville","Under the collectible card inside","","","Only one guide lists it",1],
["hidden","955214","Marbelle Hotel","Crosstown","Old note on the roof","","",""],
["hidden","2975","President Russo's bunker, desk safe","Sharktooth Island","Reorder phone code 5297 (Protocol #2)","Photo that leads to the IAA Black Site","Bunker side quest","Only one guide lists it",1],
["hidden","23554","Deserted house","Emerald Springs","","","","Only one guide lists it",1],
["mission","2008","Frankie's office, Delights Cabaret","Port Gellhorn","Vicki texts it to you","","Afternoon Delight (Ch 2)",""],
["mission","3718","Pete's hangar office, Sundown Private Airfield","Waning Sands","Back room through the red door","","The Last Mile (Ch 4)",""],
["mission","4207","Legendary Custom Jewelry","Ocean Beach mall","Given during the mission","","Mall Rats",""],
["mission","6815","Richardson Jewelry","Downtown Vice City","Yasmani's text / job card","Diamond ring","Yasmani's jewelry jobs (Ch 3)",""],
["mission","0104","Donovan Banks & Co.","Peacock Bay","Yasmani's text / job card","Amethyst necklace","Yasmani's jewelry jobs (Ch 3)",""],
["mission","1680","Casa de Empeño","Ocean Beach","Yasmani's text / job card","Buffalo skull chain","Yasmani's jewelry jobs (Ch 3)",""],
["door","92665","Garage with the painted bow, next to Auntie's Place (Del Rio Blvd)","La Perle","Message on Vanessa's laptop in the apartment","Free car: Vanessa's pink Growler + weapon locker","Ch 3 — missable",""],
["door","7700","Brian's lockup, blue door at the back","Trawls Deep, Key Lento (by boat)","Brian tells you on the phone","Stash storage — Brian pays out bags left here","Lab Fees (Ch 1)",""],
["door","0420","Lab door, back room of Moonstone Boutique","Key Lento","Given during the mission","","Lab Fees (Ch 1)",""],
["door","2727","'74 Vamos garage","Grayson","Plates/signs in the trailer next to the garage","Free car: '74 Vamos","Moses's car jobs (Ch 2)",""],
["door","2404","Raul's garage shutter","Waxman Island","Raul's message","","First Impressions (Ch 3)","",1],
["door","1999","Kitty Litter lab garage","Balsero","Billboard nearby","","Kitty Litter job (Ch 3)","",1],
["door","092319","Party house garage","Key Lento","","Free car: Spiderweb Coquette","","",1],
["door","360782","Red Apple Orchard garage","Manifest Canyon","Magazine issue and date","","","",1],
["door","789987","Black Eagle warehouse, office door","Balsero","","","","",1],
["door","1426","Cigar Import","Vice City","","","","Guides disagree: front or back door"],
["door","0212","Dock shack door","Pelican Valley","Note in the Crab Lab safe (0072)","","","",1],
["door","120113","Stallion garage door","Frogswater","","","","",1],
["door","691865","Watchtower","Mount Kalaga National Park","","","","",1],
["door","010317","Russo's bunker door","Sharktooth Island","Russo's birthday (MMDDYY)","Bunker — free tank inside","Bunker side quest","",1],
["door","085355","IAA Black Site hatch","Tola Bay","“OBSESS” typed on a calculator — photo in Russo's safe","","Bunker side quest","",1],
["door","090607","IAA Black Site reception door","Tola Bay","","","Bunker side quest","",1],
["door","random","South Point Airfield door","South Point","Different for every player","","UFO mission",""],
["pass","MuffinsQueen15","Laptop in Jason & Lucia's apartment, bedroom desk","Bayside apartment","Dog photo “Muffins” in the hall + dog-queen drawing (back says 15)","Message with garage code 92665","Ch 3 — missable",""],
["pass","CLEAVES","Crab Lab outpost PC","Pelican Valley","Researcher's note (turn on the breaker outside first)","Leads to safe code 0072","",""]];
const CAR_SECS=[["story","Story & mission rewards","Yours to keep after a job"],["gang","Gang hideouts","Clear the gang first"],["free","Parked around Leonida","Just take it — scan for a tracker first"],["ue","Edition & pre-order cars","Need the Ultimate Edition or a pre-order"],["unc","Unconfirmed","Only one shaky source so far"]];
/* [sec, name, place, how, extra] */
const CARS=[
["story","Vanessa's pink Pfister Growler","Garage next to Auntie's Place, La Perle","Laptop password MuffinsQueen15, then garage code 92665","Keepable · Ch 3, missable"],
["story","Moses' Emperor Sultan","Watkins Auto Parts, Port Gellhorn","Deliver all 7 cars Moses asks for (Ch 2)","Register for $1,600"],
["story","'32 Vapid Hustler (purple flames)","Halifax's storage container","End of Dubious Provenance part 3","Keep or sell"],
["story","Shirley's Maibatsu Penumbra","Shirley's house, Key Lento","Errands “Get Shirley's Rum” and “Steal the Scooter” (Ch 1)","Borrow only — not registered"],
["story","'74 Declasse Vamos","Garage in Grayson (code 2727)","Moses's car jobs (Ch 2)",""],
["story","Tank","Russo's bunker, Sharktooth Island","Bunker side quest (door 010317)",""],
["gang","Pink Gin Declasse Tulip","Janjak's Garage, La Perle","Clear San4San; safe 4444","Also a KZ-59 rifle"],
["gang","Charred Pegassi Toros","La Perle trap house, south of Zak's Liquor","Clear San4San","Also a Chromium W-10 SMG"],
["gang","Teniente Albany Mañana","Nova Auto Junkyard, Hamlet","Clear M7; safe 7777",""],
["gang","Devil's Rope Bravado Gauntlet","Hog Stars Garage, Ambrosia","Clear the bikers (Final Chapter)","Also a Shortstraw shotgun"],
["gang","Royal Ruby Progen Emerus","Small garage at the Vespucci Mansion entrance, Neptune Circle","Hop the hedge, avoid the front guards","Hypercar"],
["gang","Purple Drank Progen Emerus","Shipping container, Chatfield Storage, Waxman Island","Clear the yard guards","Hypercar"],
["free","'97 Maibatsu Penumbra FF (“Paul Walker's Eclipse”)","Villa garage, Vespucci Island (Rialto Islands)","Side door, alarm panel on the left wall, open the garage from inside","No tracker"],
["free","'96 Pegassi Infernus","Level 7, Crosstown police station car park (9th St)","Key Cloner (Ch 3), slip through the gate","Check for a tracker"],
["free","Gold Rush Pegassi Tempesta","Crimson Palms Condos, Washington Beach","Just take it","Gold supercar"],
["free","Gold SUV","Estate garage, Casanova Island","Open the garage door from outside",""],
["free","Grotti Itali RSX","House on the bend, Vespucci Island","Jump the fence, side door into the garage",""],
["free","Leopard-print supercar","Giant mansion, right-hand garage, Starfish Island","","Same house has more supercars"],
["free","Pfister Class Act Comet","Mansion driveway corner, Starfish Island","",""],
["free","Truffade Thrax (Andrew Node's)","Mansion garage off Sabal Circle, Starfish Island","",""],
["free","Red supercar","Vespucci Island","","No tracker"],
["free","Supercar","Peacock Estates","",""],
["free","Annis Elegy (drift)","Garage at Gellhorn International Raceway","",""],
["free","Nitrous Penumbra","Container at the raceway","",""],
["free","Vapid Firebug Dominator","Outside the abandoned La Cascara Motel, Port Gellhorn","","Supercharged / nitrous"],
["free","Declasse Fruit Outlet Walton","Leonida Fruit Outlet driveway, Port Gellhorn","",""],
["free","Rally car","Junkyard, Port Gellhorn","",""],
["free","Canis Black Moth Kamacho","Garage under the Watson Bay safehouse","",""],
["free","Western Magma Cliffhanger (bike)","Southern of two abandoned cabins off Sweetbay Rd, Watson Bay","",""],
["free","Armored Kamacho","Vice City","","Rips out ATMs · no tracker"],
["free","Buckingham Bourbon Windsor (pearl donk)","Photo studio, Sound4Sound, Stockyard","",""],
["free","Dundreary Cherry Bomb Chino","Inside the front gate, Saber Shipping Yard, Little Cuba","",""],
["free","Canis Gunrunner Kamacho","Southeast garage, Leonida Carrier warehouse, Balsero","",""],
["free","Imponte Bloodbath Phoenix","Under the awning, Slator Towing, Salton","",""],
["free","Ocelot Bloodless Jugular","Garage next to the white villa, Chastity Ave, Belville","",""],
["free","Pegassi Gold Rope Infernus","Porch overhang, Reservoir St, Ambrosia","",""],
["free","Bravado Copperheads Gauntlet","Riverside house garage, Reservoir St, Ambrosia","",""],
["free","Sirius Holdout Sungrazer","Garage outside the Anti Sugar house, Ambrosia","",""],
["free","Nitrous muscle car","Ambrosia","",""],
["free","Vapid Brimstone Golfer (hot-rod golf cart)","Mansion garage, Delamore Dr, Leaf Links","",""],
["free","Declasse Ghosts Exposed Parkland","Halloween House driveway, Capri","",""],
["free","Declasse Bugstars Burrito","Tented house (pest control), Capri","",""],
["free","Invetero Enforcer Coquette","Pedestal outside Capri police station","",""],
["free","Tuner in a container","Capri","",""],
["free","Declasse Cousin Carlo's Akane","Outside Cousin Carlo's Pizza, Key Lento","",""],
["free","Turbo Ruiner with nitrous","Key Lento","",""],
["free","Coquette behind a code","Party house garage, Key Lento (code 092319)","","Spiderweb Coquette"],
["free","Declasse Martha's Vamos","Abandoned shed off Rockledge Rd, Bonanza","",""],
["free","Del Perro Midsummer Erode (bicycle)","In the hand of the Bonanza Giant","",""],
["free","Bravado Gauntlet Custom '69 (“Dom's car”)","Open wooden shed behind Sid Thompson's house, Grayson","","One guide calls it a Charger"],
["free","BF Blood Moon Bandito","Under the tent outside Boone Speedway, Hamlet","",""],
["free","LCC Midnight Sun Avarus (bike)","Detached garage, Grisette Ave, Hamlet","",""],
["free","Declasse Beach Candy Bobcat","Lot beside Loggerhead Rd, Bobcat Key","",""],
["free","Vapid Beer Monster Marshall","Roof of the Thrillbilly Mud Club, Frogswater","",""],
["free","Monster truck","Barn in Lummox","",""],
["free","Declasse Caliente Picador","Yellow container, Breakwater Quarry","","Another guide has a Picador in a container in Grassrivers"],
["free","Brute Cherry Popper Boxville","Outside Cherry Popper Ice Cream, Grassrivers","",""],
["free","Vapid Finns Reclaimer","Finns Diner & Bait sign, Tallaloko Lake Rd, East Lummox","",""],
["free","Bravado Love Fist Youga '74","Hangar at the airport (VCIA)","",""],
["free","Black Widow Progen Emerus","Port Vice docks","Needs the Key Cloner (Ch 3)",""],
["free","Muscle car behind boxes","Forklift garage","",""],
["free","Car in a hidden bunker","Bunker","",""],
["free","Thrax scavenger hunt","Around Leonida","Follow the clues",""],
["free","Bonnie & Clyde car (+ guns)","","",""],
["free","'95 Grotti Cheetah (1010 finish)","Garage behind the mural","Snapmatic art puzzle","Also listed as an Ultimate Edition car"],
["ue","Jason's '55 Vapid Stanier","Kerb outside the Ocean View Hotel, Ocean Beach","Vintage Vice City pre-order pack","Promo ended Nov 20"],
["ue","Wyman's '67 Dominator Buggy","Paradise Garage, Grassrivers","Ultimate Edition",""],
["ue","'64 Declasse Mamba GT (Endurance)","Scan 4 spots in Kelly County & Moreau, then Wyman's scrapyard","Ultimate Edition",""],
["ue","'67 Sirius Transgressor (Axanthic)","Scan 3 wrecks in Port Gellhorn, then Wyman's scrapyard","Ultimate Edition",""],
["ue","'70 Riata","Scan 3 wrecks (Key Lento, Southwind, Shoeless Keys), then the scrapyard","Ultimate Edition",""],
["ue","Schyster Born Free Deviant","Wyman's scrapyard, after the other Wyman cars","Ultimate Edition",""],
["ue","Reynolds Revival kit car","Scan 5 spots statewide, then Wyman's scrapyard","Ultimate Edition",""],
["ue","Shitzu Squalo","","Ultimate Edition",""],
["unc","Sheriff truck","Millport","",""],["unc","Race cars","Dragway","",""],["unc","Annis Elegy in a driveway","Starfish Island","",""],["unc","Truffade Thrax on a trailer","Boone Speedway","",""],["unc","Scarface car (+ Tony's shirt)","","",""],["unc","Police supercar","Museum","",""],["unc","Floating van","Campsite","",""],["unc","Classic car","Docks","",""],["unc","'64 Coquette (no tracker)","Capri lot","",""],["unc","Gold Dubsta","Starfish Island","",""],["unc","Mañana at a spray shop","Stockyard","",""],["unc","Supercar spots","Capri","",""],["unc","Thrax garage glitch","Starfish Island","",""]];
let codesDone={},carsDone={};try{codesDone=JSON.parse(localStorage.getItem("hub_codes")||"{}")||{};carsDone=JSON.parse(localStorage.getItem("hub_cars")||"{}")||{}}catch(e){}
const saveCC=()=>{try{localStorage.setItem("hub_codes",JSON.stringify(codesDone));localStorage.setItem("hub_cars",JSON.stringify(carsDone))}catch(e){}};
const codeKey=c=>c[0]+"-"+slug(c[1]+"-"+c[2]),carKey=c=>c[0]+"-"+slug(c[1]+"-"+c[2]);
const codeList=()=>(Array.isArray(data.gta6.codes)&&data.gta6.codes.length)?data.gta6.codes:CODES;
const carList=()=>(Array.isArray(data.gta6.cars)&&data.gta6.cars.length)?data.gta6.cars:CARS;
function codeCount(){const L=codeList();return [L.filter(c=>codesDone[codeKey(c)]).length,L.length]}
function carCount(){const L=carList();return [L.filter(c=>carsDone[carKey(c)]).length,L.length]}
function codeRow(r){const k=codeKey(r),on=!!codesDone[k];
      const det=[r[4]?'🔎 '+hx(r[4]):'',r[5]?'🎁 '+hx(r[5]):'',r[6]?'🕑 '+hx(r[6]):'',r[7]?'<small>'+hx(r[7])+'</small>':''].filter(Boolean).join('<br>');
      return '<div class="grow cc'+(on?" on":"")+'"><button type="button" class="ck" data-cck="'+hx(k)+'" aria-pressed="'+on+'" aria-label="Opened: '+hx(r[2])+'"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><div class="ccode'+(/^\d+$/.test(r[1])?'':' txt')+'">'+hx(r[1])+'</div><div class="gn"><b>'+hx(r[2])+'</b><span><i class="tg">📍 '+hx(r[3])+'</i>'+(r[8]?'<i class="tg unk">Unconfirmed</i>':'')+'</span></div><div class="gnote">'+(det||'—')+'</div></div>'}
function codesBody(){const s=st.gta,q=s.q.toLowerCase();
  const secs=CODE_SECS.filter(c=>s.cat==="all"||s.cat===c[0]).map(c=>{
    const rows=codeList().filter(r=>r[0]===c[0]&&(s.cf==="all"||(s.cf==="done")===!!codesDone[codeKey(r)])&&(!q||r.slice(1).join(" ").toLowerCase().includes(q)));
    if(!rows.length)return"";
    return '<div class="gsec"><h3>'+c[1]+'<small>'+rows.length+' · '+hx(c[2])+'</small></h3>'+rows.map(codeRow).join("")+'</div>'}).join("");
  return '<details class="ghowd"><summary>How safes work <span>Fixed vs random</span></summary><div class="ghow"><div><b>Fixed codes</b>Gang hideouts, hidden safes and doors below always use the same code.</div><div><b>Random codes</b>Shops, gas stations, pawn shops, payday lenders and banks roll a new code every robbery — get it from staff (“Safe code?”), notes, screens or guards.</div><div><b>Jewelry jobs</b>Yasmani\'s codes work for the job; robbing the same store again later gives a new code.</div></div></details>'+(secs||'<div class="empty">Nothing matches this filter.</div>')+'<p class="gfoot">Sources: GTA Boss, Cultured Vultures, MetaForge, Timesaver (Nov 2026). “Unconfirmed” = only one guide lists it so far. Ticks are saved in this browser.</p>'}
/* ---------- GTA VI · free cars zone map (schematic, not to scale) ---------- */
const ZONES=[
 {id:"gell",name:"Port Gellhorn",x:120,y:120,re:/port gellhorn|gellhorn|raceway/i},
 {id:"inl",name:"Interior & Lummox",x:245,y:325,re:/lummox|bonanza|frogswater|breakwater|kelly county|moreau|millport|tallaloko/i},
 {id:"amb",name:"Ambrosia",x:300,y:215,re:/ambrosia/i},
 {id:"bel",name:"Belville",x:395,y:300,re:/belville/i},
 {id:"grass",name:"Grassrivers",x:300,y:450,re:/grassrivers|cottonmouth/i},
 {id:"vc",name:"Vice City",x:440,y:470,re:/vice city|little cuba|la perle|crosstown|stockyard|balsero|hamlet|downtown|salton|peacock|leaf links|waxman|boone speedway|vcia|airport|port vice|decor district|southside|tequesta/i},
 {id:"beach",name:"Beaches & islands",x:528,y:430,re:/ocean beach|washington beach|vice beach|starfish|vespucci|casanova|rialto|crimson palms/i},
 {id:"keys",name:"Leonida Keys",x:330,y:615,re:/key lento|capri|watson bay|bobcat key|shoeless|trawls deep/i}];
const zoneOf=r=>{const t=(r[2]||"")+" "+(r[3]||"");const z=ZONES.find(z=>z.re.test(t));return z?z.id:"other"};
function zoneMap(rows){const s=st.gta;const cnt={};rows.forEach(r=>{const z=zoneOf(r);cnt[z]=(cnt[z]||0)+1});
  const sel=s.zone||"";
  const pins=ZONES.map(z=>{const n=cnt[z.id]||0;const r=n?Math.min(34,14+Math.sqrt(n)*5):10;const on=sel===z.id;
    return '<g class="zpin'+(n?'':' zero')+(on?' on':'')+'" data-zone="'+z.id+'" tabindex="0" role="button" aria-label="'+hx(z.name)+': '+n+' cars"><circle cx="'+z.x+'" cy="'+z.y+'" r="'+r+'"/><text x="'+z.x+'" y="'+(z.y+5)+'" class="zn">'+n+'</text><text x="'+z.x+'" y="'+(z.y+r+16)+'" class="zl">'+hx(z.name)+'</text></g>'}).join("");
  const oth=cnt.other||0;
  const svg='<svg class="lmap" viewBox="0 0 620 700" aria-label="Schematic map of Leonida">'+
   '<path class="sea" d="M0 0H620V700H0Z"/>'+
   '<path class="land" d="M20 70 C120 40 260 60 360 90 C430 110 470 150 500 210 C540 290 560 360 560 420 C560 480 540 520 500 545 C470 565 430 560 405 540 C380 520 360 480 330 470 C290 455 250 470 230 440 C210 400 230 340 210 300 C190 260 150 240 110 200 C80 170 40 160 20 140 Z"/>'+
   '<path class="land isl" d="M540 380c10 0 16 12 14 30s-8 40-16 40-8-25-6-45 2-25 8-25z"/>'+
   '<path class="land isl" d="M470 585c30 5 20 15-10 20s-60 10-90 15-60 2-50-6 40-12 70-18 60-14 80-11z"/>'+
   '<text x="70" y="330" class="seal">Gulf</text><text x="575" y="250" class="seal">Atlantic</text>'+pins+
   '<g class="zpin'+(oth?'':' zero')+(sel==="other"?' on':'')+'" data-zone="other" tabindex="0" role="button" aria-label="Elsewhere: '+oth+' cars"><rect x="430" y="40" width="160" height="56" rx="12"/><text x="510" y="64" class="zn">'+oth+'</text><text x="510" y="84" class="zl2">Elsewhere / unplaced</text></g></svg>';
  const list=sel?rows.filter(r=>zoneOf(r)===sel):[];
  const zname=sel==="other"?"Elsewhere / unplaced":(ZONES.find(z=>z.id===sel)||{}).name;
  const panel=sel?'<div class="zpanel"><h3>'+hx(zname)+'<small>'+list.length+' cars</small></h3>'+(list.length?list.map(carRow).join(""):'<div class="empty">No cars here with these filters.</div>')+'</div>':'<div class="zpanel zhint">Tap an area on the map to see its free cars.</div>';
  return '<div class="zwrap"><div class="zmap">'+svg+'<p class="zfoot">Schematic map, not to scale — areas, not exact spots. Exact spot is in each car\'s details.</p></div>'+panel+'</div>'}
/* ---------- GTA VI · free cars on the player's own map screenshot ---------- */
const PLACES=["Vespucci Island","Starfish Island","Casanova Island","Rialto Islands","Waxman Island","Sharktooth Island","Washington Beach","Ocean Beach","Waning Sands","Goose Key","Catalan Key","Gloriana Key","Dalton Island","Gellhorn International Raceway","Thrillbilly Mud Club","Lake Leonida","Mount Kalaga","Vice Beach","Peacock Estates","Leaf Links","La Perle","Little Cuba","Crosstown","Stockyard","Balsero","Hamlet","Salton","Downtown","Port Vice","VCIA","Boone Speedway","Grassrivers","Port Gellhorn","Ambrosia","Belville","Bonanza","Grayson","Lummox","Frogswater","Breakwater Quarry","Millport","Moreau","Key Lento","Capri","Watson Bay","Bobcat Key","Shoeless Keys","Kelly County","Leonard County","Mariana County","Vice-Dale County","Vice City","Leonida Keys"];
const PLACE_ALIAS={"the raceway":"Gellhorn International Raceway","frogswater":"Thrillbilly Mud Club","airport":"VCIA","east lummox":"Lummox","tallaloko":"Lummox","neptune circle":"Vespucci Island","sabal circle":"Starfish Island"};
const placeOf=r=>{const t=((r[2]||"")+" | "+(r[3]||"")).toLowerCase();for(const p of PLACES)if(t.includes(p.toLowerCase()))return p;for(const a in PLACE_ALIAS)if(t.includes(a))return PLACE_ALIAS[a];return""};
let cmap=null,cmapSub=false,cmapBusy="",cmapZoom=1,cmapSel="",cmapPlacing="",cmapFull=false,cmapItems=[],cmapEdit=false;
function subCarMap(){if(cmapSub||!hasDB())return;cmapSub=true;
  DB.doc("carmap/solo").onSnapshot(d=>{const x=d.exists?d.data():null;cmap=(x&&typeof x.img==="string"&&x.img.startsWith("/_blob/"))?{img:x.img,places:x.places||{},zones:x.zones||{},pins:x.pins||{},ar:x.ar||0.75}:null;
    if(window.HUB&&HUB.view==="gta"&&st.gta.tab==="cars"&&st.gta.cv!=="list"&&!document.querySelector(".cpin.drag"))$("gta-body").innerHTML=gtaBody()},()=>{})}
const ok01=a=>Array.isArray(a)&&a.length===2&&a.every(n=>typeof n==="number"&&n>=0&&n<=1);
function carPos(r){if(!cmap)return null;const k=carKey(r);if(ok01(cmap.pins[k]))return{p:cmap.pins[k],exact:true};
  const pl=placeOf(r);let b=pl&&ok01(cmap.places[pl])?cmap.places[pl]:null;const z=zoneOf(r);if(!b&&z!=="other"&&ok01(cmap.zones[z]))b=cmap.zones[z];
  return b?{p:b,exact:false,base:(pl||z)}:null}
function saveCarMap(patch){if(!cmap||!hasDB())return Promise.reject();Object.assign(cmap,patch);
  return DB.doc("carmap/solo").set({img:cmap.img,places:cmap.places,zones:cmap.zones,pins:cmap.pins,ar:cmap.ar,at:new Date().toISOString()})}
async function shrink(file,max){try{const bm=await createImageBitmap(file);const sc=Math.min(1,max/Math.max(bm.width,bm.height));const c=document.createElement("canvas");c.width=Math.round(bm.width*sc);c.height=Math.round(bm.height*sc);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
  const b=await new Promise(res=>c.toBlob(res,"image/jpeg",.88));return{file:new File([b],"map.jpg",{type:"image/jpeg"}),ar:bm.height/bm.width}}catch(e){return{file,ar:0.75}}}
function pickCarMap(){if(!hasDB()){toast("Open this page in Claude to upload your map.");return}let f=$("cmfile");
  if(!f){f=document.createElement("input");f.type="file";f.accept="image/*";f.id="cmfile";f.hidden=true;document.body.append(f);
    f.onchange=async()=>{const file=f.files&&f.files[0];f.value="";if(!file)return;if(file.size>15*1024*1024){toast("That picture is too big (max 15 MB).");return}
      let assets=null;try{assets=await window.claude.use("assets")}catch(e){}if(!assets){toast("Upload isn't available here.");return}
      cmapBusy="⬆️ Uploading your map…";render("gta",true);
      try{const {ar}=await shrink(file,64);const up=await assets.upload(file);cmap={img:up.url,places:{},zones:{},pins:(cmap&&cmap.pins)||{},ar};await saveCarMap({});await autoPlace(file)}
      catch(e){cmapBusy="";render("gta",true);toast("Couldn't upload the map. Try again.")}}}
  f.click()}
async function autoPlace(file){let sample=null;try{sample=await window.claude.use("sample")}catch(e){}
  const caps=sample?await sample.limits().catch(()=>null):null;
  if(!caps||!caps.images){cmapBusy="";render("gta",true);toast("Map saved. Auto-placing isn't available here — place the areas yourself below.");return}
  if(!file){try{file=await fetch(cmap.img).then(r=>r.blob())}catch(e){}}
  cmapBusy="🔎 Finding the places on your map…";render("gta",true);
  try{const sm=(await shrink(file,2000)).file;
    const r=await sample.json([{role:"user",content:"This is the player's own screenshot of the GTA VI map of Leonida. Find each of these place names where it is LABELED on the map (read the map text). For each label you can actually read, give the centre of that label/area as fractions of the image width and height (x and y from 0 to 1, origin top-left). Skip names you cannot see — never guess.\nNames:\n"+PLACES.join("\n")+"\n\nAnswer only JSON: {\"places\": {\"<exact name from the list>\": [x, y]}}"}],{images:[sm],cache:false});
    const out={};const pl=(r&&r.places)||{};for(const k in pl){const n=PLACES.find(p=>p.toLowerCase()===String(k).toLowerCase());if(n&&ok01(pl[k]))out[n]=pl[k]}
    await saveCarMap({places:out});cmapBusy="";render("gta",true);
    const n=Object.keys(out).length;toast(n?"Found "+n+" places on your map — drag any pin to fix it.":"Couldn't read place names on this map — place the areas yourself below.")}
  catch(e){cmapBusy="";render("gta",true);toast(e&&e.code==="not_granted"?"Auto-placing wasn't allowed — place the areas yourself below.":"Couldn't read the map — place the areas yourself below.")}}
/* map items: free cars + Lucia's salons + magazine looks */
const SAL_SECS=["sig","cre","spc"];
/* clothing stores: [store, style, place (place name first), branch note] — KeenGamer, Leonida Interactive, gta-6-map.org, GTA6GPS (Dec 2026) */
const SHOPS=[["Slinger","Casual","Southside, Vice City",""],["Slinger","Casual","Peacock Bay, Vice City",""],["Slinger","Casual","Tequesta, Vice City",""],["Slinger","Casual","Downtown Vice City",""],["Slinger","Casual","Decor District, Vice City",""],["Slinger","Casual","Ocean Beach",""],
["MID","Casual","Ocean Beach","2 shops"],["MID","Casual","Waning Sands · ~300 m west of the police station",""],
["This / That","Casual","Decor District, Vice City",""],["This / That","Casual","Ocean Beach","2 shops"],["This / That","Casual","Waning Sands · ~350 m east of the Evergreen Mall sign",""],
["Nola","Clubwear","Capri",""],["Nola","Clubwear","Peacock Bay, Vice City",""],["Nola","Clubwear","Ocean Beach","2 shops"],["Nola","Clubwear","Decor District, Vice City",""],
["Ferruccio Tucci","Luxury / suits","Capri",""],["Ferruccio Tucci","Luxury / suits","Ocean Beach","2 shops"],["Ferruccio Tucci","Luxury / suits","Decor District, Vice City",""],["Ferruccio Tucci","Luxury / suits","Waning Sands",""],
["Stock 305","Street / designer","Stockyard, Vice City · NE 15th St","Ultimate Edition · opens in Chapter 1"],
["Hamlet Thrift","Thrift","Hamlet",""],["Aline's Thrift Store","Thrift","La Perle, Vice City",""],["Dr Froogal","Thrift","Stockyard, Vice City · next to Stock 305",""],
["Bargain World","Thrift","Port Gellhorn · ~100 m south-west of the “Welcome to Port Gellhorn” sign","Lucia shops here in the mission “How Do I Look?”"]];
/* what each brand sells (per guides) + named Lucia pieces where a guide lists them */
const BRAND={"Slinger":["Denim and everyday clothes, shoes"],"MID":["Everyday and lifestyle clothes, shoes"],"This / That":["Everyday boutique, shoes"],"Nola":["Clubwear and dresses, shoes"],"Ferruccio Tucci":["High-end clothes and suits, shoes"],
"Stock 305":["Street and designer pieces",["Cropped Faux Fur Jacket (leopard print)","Thin Stretch Bandeau (gold chain print)","Cargo Mini Skirt, black","Cut-Off Mini Skirt, black rhinestone","Leather Platform Boots (olive)"]],
"Dr Froogal":["Worn-look thrift: biker, racing and denim jackets, crop tops, cargo pants",["Lace-Up Leather Pants (distressed chestnut)","Short Work Boots, black leather"]],
"Hamlet Thrift":["Vintage clothes, shoes, accessories"],"Aline's Thrift Store":["Vintage clothes, '90s sportswear"],"Bargain World":["Cheap basics and vintage clothes"]};
const BLACK_FITS=[["Faux-fur cropped jacket","Halter / cross-front top · black leather pants","Fur jacket: Stock 305 (leopard version listed) · leather pants: Dr Froogal (chestnut listed)"],["Black strapless bandeau top","Loose jogger pants · heels","Bandeau: Stock 305 (gold chain print listed)"],["Graphic leather jacket “DON'T TRIP!”","Cap · mini skirt · tall boots","Black mini skirts: Stock 305 · boots: Stock 305 / Dr Froogal"]];
const shopKey=x=>slug(x[0]+"-"+x[2]);
function shopRow(x,full){const b=BRAND[x[0]]||[""];return '<div class="grow tip shoprow"><span class="salic shopic" aria-hidden="true">'+pinIco("shop")+'</span><div class="gn"><b>'+hx(x[0])+'</b><span><i class="tg">'+hx(x[1])+'</i>'+(x[3]?'<i class="tg">'+hx(x[3])+'</i>':'')+'</span></div><div class="gnote">📍 '+hx(x[2].replace(" · ",", "))+(full&&b[0]?'<br>👗 '+hx(b[0]):'')+'</div></div>'+(full&&b[1]?'<div class="fits"><b>Named Lucia pieces here</b>'+b[1].map(t=>'<div><span>• '+hx(t)+'</span></div>').join("")+'</div>':'')}
const fitsBox=()=>'<details class="ghowd fitsd"><summary>All-black outfit ideas for Lucia <span>where to look</span></summary><div class="fits">'+BLACK_FITS.map((f,i)=>'<div><i>'+(i+1)+'</i><span><b>'+hx(f[0])+'</b> · '+hx(f[1])+'<br><small>'+hx(f[2])+'</small></span></div>').join("")+'<small>Guides don\'t list the exact black pieces from the video yet — these are the closest named items. Clothes show for whoever you\'re playing, so switch to Lucia.</small></div></details>';
/* meditation spots: [name, where (place name first), note] — Powerpyx & GTABase, Nov 2026 */
const MEDS=[["Intro meditation","Jason's house, Lucia's balcony · or Port Gellhorn in Ch 2","Ch 1 after “Down to Earth” (Lucia invites you) · missed it? Lucia texts you again after “Coffee Break” in Ch 2 · counts once"],
["Smooth Sand","Capri · sandbar off the west coast","Jason + Lucia (2 meditations)"],
["Swamp","Kelly County · wooden dock by a lookout tower, Buckskin Swamp","Jason + Lucia"],
["Worn Stone","Kelly County · Emerald River bank at Camp Moonflower","Jason + Lucia"],
["Red Rocks","Kelly County · Manifest Canyon, where the rail line crosses the highway","Jason + Lucia"],
["Water Wheel","Moreau (south), Lummox County · old water wheel at the paper mill ruins","Jason + Lucia"],
["Jutting Cliff","Mount Kalaga · cliff by the tower above the mine","Jason + Lucia"],
["Waterfall","Lummox · northwest of Tallaloko, above the waterfall","Jason + Lucia"],
["Seaside","Waning Sands · rocks on the beach east of town","Jason + Lucia"],
["Ascent","Mount Kalaga · stone circle on the summit","Shows up after all other meditations · 1 meditation"]];
let medsDone={};try{medsDone=JSON.parse(localStorage.getItem("hub_meds")||"{}")||{}}catch(e){}
const saveMeds=()=>{try{localStorage.setItem("hub_meds",JSON.stringify(medsDone))}catch(e){}};
const medKey=m=>slug(m[0]);
function medRow(m){const k=medKey(m),on=!!medsDone[k];return '<div class="grow tip'+(on?" on":"")+'"><button type="button" class="ck" data-mdk="'+hx(k)+'" aria-pressed="'+on+'" aria-label="Meditated: '+hx(m[0])+'"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><div class="gn"><b>'+hx(m[0])+'</b><span><i class="tg">'+hx(m[2])+'</i></span></div><div class="gnote">📍 '+hx(m[1].replace(" · ",", "))+'</div></div>'}
function mapItems(rows){const s=st.gta,q=s.q.toLowerCase(),ml=s.ml||"all",out=[];
  if(ml==="all"||ml==="clothes")SHOPS.forEach(x=>{if(q&&!x.join(" ").toLowerCase().includes(q)&&!/black|outfit|cloth/.test(q))return;out.push({k:"shop:"+shopKey(x),kind:"shop",name:x[0],text:x[2],done:false,x})});
  if(ml==="all"||ml==="meds")MEDS.forEach(m=>{if(q&&!m.join(" ").toLowerCase().includes(q))return;out.push({k:"med:"+medKey(m),kind:"med",name:m[0],text:m[1],done:!!medsDone[medKey(m)],m})});
  if(ml==="all"||ml==="codes")codeList().forEach(r=>{const k=codeKey(r),got=!!codesDone[k];if(q&&!r.slice(1).join(" ").toLowerCase().includes(q))return;if(s.cf==="done"&&!got||s.cf==="todo"&&got)return;out.push({k:"code:"+k,kind:"code",name:r[2]+" — "+r[1],text:(r[2]||"")+" | "+(r[3]||""),done:got,r})});
  if(ml==="all"||ml==="cars")rows.forEach(r=>out.push({k:carKey(r),kind:"car",name:r[1],text:(r[2]||"")+" | "+(r[3]||""),done:!!carsDone[carKey(r)],r}));
  if(ml==="all"||ml==="looks"||ml==="mags"){const L=lookList();
    if(ml!=="mags")Object.keys(SAL).forEach(id=>{const looks=L.filter(l=>SAL_SECS.includes(l[0])&&String(l[3]||"").split(",").includes(id));const nm=SAL[id].split(" · ")[0];
      if(q&&!(SAL[id]+" "+looks.map(l=>l[1]).join(" ")).toLowerCase().includes(q))return;
      const allGot=looks.length&&looks.every(l=>looksGot[lookKey(l)]);if(s.cf==="done"&&!allGot||s.cf==="todo"&&allGot)return;
      out.push({k:"sal:"+id,kind:"sal",name:nm,text:SAL[id].split(" · ")[1]||"",done:!!allGot,looks})});
    if(ml!=="looks")L.filter(l=>(l[0]==="mag"||l[0]==="mmag")&&/magazine:/i.test(l[3]||"")).forEach(l=>{const k=lookKey(l),got=!!looksGot[k];
      if(q&&!(l[1]+" "+l[3]).toLowerCase().includes(q))return;if(s.cf==="done"&&!got||s.cf==="todo"&&got)return;
      out.push({k:"mag:"+k,kind:"mag",name:l[1],text:l[3],done:got,l})})}
  return out}
function itemPos(it){const k=it.k;if(ok01(cmap.pins[k]))return{p:cmap.pins[k],exact:true};
  /* the location part (before " | ") wins over notes, so a note like "Vintage Vice City pack" can't move a pin */
  for(const t of [it.text.split(" | ")[0],it.text]){const r=["","",t,""];
    const pl=placeOf(r);if(pl&&ok01(cmap.places[pl]))return{p:cmap.places[pl],base:pl};const z=zoneOf(r);if(z!=="other"&&ok01(cmap.zones[z]))return{p:cmap.zones[z],base:z}}
  return null}
function lookMini(l){const k=lookKey(l),on=!!looksGot[k];return '<div class="grow tip look2'+(on?" on":"")+'"><button type="button" class="ck" data-lk="'+hx(k)+'" aria-pressed="'+on+'" aria-label="Got it: '+hx(l[1])+'"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><div class="gn"><b>'+hx(l[1])+'</b><span><i class="tg price">'+hx(l[2]||"?")+'</i>'+(/^m/.test(l[0])?'<i class="tg">Makeup</i>':'')+'</span></div>'+(l[0]==="mag"||l[0]==="mmag"?'<div class="gnote">📍 '+hx(String(l[3]).replace(/^Magazine:\s*/i,""))+'</div>':'')+'</div>'}
function itemRow(it){if(it.kind==="car")return carRow(it.r);if(it.kind==="code")return codeRow(it.r);if(it.kind==="med")return medRow(it.m);if(it.kind==="shop")return shopRow(it.x,false);if(it.kind==="mag")return lookMini(it.l);
  return '<div class="grow tip salrow"><span class="salic" aria-hidden="true">'+pinIco("sal")+'</span><div class="gn"><b>'+hx(it.name)+'</b><span><i class="tg">Salon</i><i class="tg">'+it.looks.length+' special haircuts</i></span></div><div class="gnote">📍 '+hx(it.text)+'</div></div>'}
const MG_URL="https://mapgenie.io/grand-theft-auto-6/maps/leonida";
const PIN_SVG={
 car:'<path d="M5 15.5l1.4-4.2A2 2 0 0 1 8.3 10h7.4a2 2 0 0 1 1.9 1.3l1.4 4.2"/><path d="M4 15.5h16v3H4z"/><circle cx="7.5" cy="18.5" r="1.3"/><circle cx="16.5" cy="18.5" r="1.3"/>',
 sal:'<circle cx="6.5" cy="7" r="2.6"/><circle cx="6.5" cy="17" r="2.6"/><path d="M8.6 8.6L20 18M8.6 15.4L20 6"/>',
 mag:'<path d="M4 5.5c2.7-.8 5.3-.6 8 1v13c-2.7-1.6-5.3-1.8-8-1z"/><path d="M20 5.5c-2.7-.8-5.3-.6-8 1v13c2.7-1.6 5.3-1.8 8-1z"/>',
 code:'<rect x="4" y="4" width="16" height="16" rx="2.5"/><circle cx="12" cy="12" r="3.6"/><path d="M12 8.4V10M15.6 12H14M12 15.6V14M8.4 12H10"/>',
 shop:'<path d="M9 4.5L4.5 7l1.8 3.6 2-1V19.5h7.4V9.6l2 1L19.5 7 15 4.5c-.6 1.4-1.7 2.2-3 2.2s-2.4-.8-3-2.2z"/>',
 med:'<g class="fill"><circle cx="12" cy="5.2" r="2.4"/><path d="M9.2 8.6h5.6c.9 0 1.6.6 1.8 1.4l.9 3.6 2.6 1.1c.6.3.8 1 .4 1.5-.3.4-.8.5-1.2.3l-3.3-1.3-.4-1.6v1.9H8.4v-1.9l-.4 1.6-3.3 1.3c-.4.2-.9.1-1.2-.3-.4-.5-.2-1.2.4-1.5l2.6-1.1.9-3.6c.2-.8.9-1.4 1.8-1.4z"/><path d="M4.6 18.6c0-1.3 1.6-2.3 4.4-2.3h6c2.8 0 4.4 1 4.4 2.3 0 .7-.6 1.2-1.3 1.2H5.9c-.7 0-1.3-.5-1.3-1.2z"/></g>'};
const pinIco=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+PIN_SVG[k]+'</svg>';
const KIND_T={shop:"Clothing store",med:"Meditation spot",code:"Safe / door code",car:"Free car",sal:"Hair salon",mag:"Style Magazine"};
function photoMap(rows){const s=st.gta;const items=mapItems(rows);cmapItems=items;
  const placed=[],left=[],groups={};
  items.forEach(it=>{const c=itemPos(it);if(!c){left.push(it);return}if(c.exact){placed.push([it,c.p]);return}(groups[c.base]=groups[c.base]||[]).push([it,c.p])});
  Object.values(groups).forEach(g=>g.forEach(([it,p],i)=>{if(!i){placed.push([it,p]);return}const a=i*2.4,d=0.018*Math.sqrt(i);placed.push([it,[Math.min(1,Math.max(0,p[0]+Math.cos(a)*d)),Math.min(1,Math.max(0,p[1]+Math.sin(a)*d/(cmap.ar||1)))]])}));
  placed.sort((a,b)=>(a[0].kind==="sal")-(b[0].kind==="sal"));
  const pins=placed.map(([it,p])=>'<button type="button" class="cpin k-'+it.kind+(it.done?' done':'')+(cmapSel===it.k?' on':'')+(cmap.pins[it.k]?' exact':'')+'" data-cpin="'+hx(it.k)+'" style="left:'+(p[0]*100).toFixed(2)+'%;top:'+(p[1]*100).toFixed(2)+'%" title="'+hx(KIND_T[it.kind]+": "+it.name)+'" aria-label="'+hx(KIND_T[it.kind]+": "+it.name)+'">'+pinIco(it.kind)+'</button>').join("");
  const sel=cmapSel&&items.find(it=>it.k===cmapSel);
  const zl=ZONES.filter(z=>!ok01(cmap.zones[z.id]));
  const pname=cmapPlacing.startsWith("z:")?(ZONES.find(z=>"z:"+z.id===cmapPlacing)||{}).name:((items.find(it=>it.k===cmapPlacing)||{}).name||"");
  const place=cmapPlacing?'<div class="cmplace" role="status">📍 Tap the map where <b>'+hx(pname)+'</b> is <button type="button" class="ghostbtn" data-cmcancel>Cancel</button></div>':'';
  const cnt=k=>items.filter(it=>it.kind===k).length;
  const legend='<span class="cmleg"><i class="lg car">'+pinIco("car")+'</i>Cars '+cnt("car")+'<i class="lg sal">'+pinIco("sal")+'</i>Haircuts '+cnt("sal")+'<i class="lg mag">'+pinIco("mag")+'</i>Magazines '+cnt("mag")+'<i class="lg code">'+pinIco("code")+'</i>Codes '+cnt("code")+'<i class="lg med">'+pinIco("med")+'</i>Meditation '+cnt("med")+'<i class="lg shop">'+pinIco("shop")+'</i>Clothes '+cnt("shop")+'<i class="lg done"></i>Got it</span>';
  const bar='<div class="cmbar"><span class="cmst">'+(cmapBusy?hx(cmapBusy):placed.length+' of '+items.length+' on your map')+'</span>'+legend+'<a class="ghostbtn mglink" href="'+MG_URL+'" target="_blank" rel="noopener">Map Genie ↗</a>'+(cmapEdit?'<button type="button" class="ghostbtn" data-cmauto>Auto-place again</button><button type="button" class="ghostbtn" data-cmup>Replace map</button>':'')+'</div>';
  let body="";if(sel){body=sel.kind==="sal"?itemRow(sel)+'<p class="cmsub">Haircuts for Lucia. Standard hairstyles are at every salon — only here:</p>'+(sel.looks.length?sel.looks.map(lookMini).join(""):'<div class="empty">Only standard styles here.</div>'):(sel.kind==="shop"?shopRow(sel.x,true):itemRow(sel))+(sel.kind==="med"?'<p class="cmsub">18 meditations in total, 15 needed for 100%. Each spot counts once for Jason and once for Lucia. Unlocks in Chapter 1 (Lucia invites you after “Down to Earth”), or by text in Chapter 2.</p>':'')}
  const panel=sel?'<div class="cmsel"><h3>'+hx(KIND_T[sel.kind])+'</h3>'+body+'<p class="cmmg"><a class="ghostbtn mglink" href="'+MG_URL+'" target="_blank" rel="noopener">Auf Map Genie ansehen ↗</a><span>Öffnet die Leonida-Karte von Map Genie in voller Qualität. Den Ort dort selbst suchen: '+hx(sel.text.split(" | ")[0]||sel.name)+'</span></p>'+(cmapEdit?'<div class="cmact"><button type="button" class="ghostbtn" data-cmmove="'+hx(cmapSel)+'">📍 Move pin</button>'+(cmap.pins[cmapSel]?'<button type="button" class="ghostbtn" data-cmreset="'+hx(cmapSel)+'">Reset to area</button>':'')+'</div><p class="zfoot">Edit mode: drag the pin straight to the exact spot.</p>':'')+'</div>':'<div class="cmsel zhint">Tap a pin to see what\'s there — Orange car = free car, pink scissors = Lucia\'s haircuts, purple magazine = Style Magazine, yellow safe = safe or door code, green figure = meditation spot.</div>';
  const unpl=(zl.length?'<div class="gsec"><h3>Areas not on your map yet<small>'+''+'</small></h3><div class="cmzl">'+zl.filter(()=>cmapEdit).map(z=>'<button type="button" class="ghostbtn" data-cmplace="z:'+z.id+'">📍 '+hx(z.name)+'</button>').join("")+'</div></div>':'')
   +(left.length?'<div class="gsec"><h3>Not on the map yet<small>'+left.length+(cmapEdit?' · tap 📍 Place, then tap the map':' · exact spot is in each entry')+'</small></h3>'+left.map(it=>'<div class="cmleft">'+itemRow(it)+(cmapEdit?'<button type="button" class="ghostbtn" data-cmplace="'+hx(it.k)+'">📍 Place</button>':'')+'</div>').join("")+'</div>':'');
  return bar+place+((s.ml||"all")==="clothes"?fitsBox():"")+'<div class="zwrap"><div class="zmap cmwrap'+(cmapFull?' full':'')+(cmapEdit?' edit':'')+'"><div class="cmzoom"><button type="button" data-cmz="1" aria-label="Zoom in">+</button><span class="cmzl" id="cmzl">'+Math.round(cmapZoom*100)+'%</span><button type="button" data-cmz="-1" aria-label="Zoom out">−</button><button type="button" data-cmz="0" aria-label="Fit whole map" title="Fit whole map">⤢</button><button type="button" data-cmfull aria-label="'+(cmapFull?'Exit full screen':'Full screen')+'" title="Full screen">'+(cmapFull?'✕':'⛶')+'</button></div><div class="cmsc"><div class="cmin'+(cmapPlacing?' placing':'')+'" style="width:'+(cmapZoom*100)+'%"><img src="'+hx(cmap.img)+'" alt="Your GTA VI map" draggable="false">'+pins+'</div></div></div>'+panel+'</div>'+unpl}
function carsMap(rows){subCarMap();const osc=document.querySelector(".cmsc");if(osc){const l=osc.scrollLeft,t=osc.scrollTop;requestAnimationFrame(()=>{const n=document.querySelector(".cmsc");if(n){n.scrollLeft=l;n.scrollTop=t}})}
  if(cmap)return photoMap(rows);
  const up='<div class="imdrop cmup"><div><b>📷 Use your own map</b><span>Upload a screenshot or photo of the full in-game map. I put every car on it and you can drag pins to the exact spot.</span></div><button type="button" class="addbtn" data-cmup>Upload map</button></div>'+(cmapBusy?'<p class="cmst">'+hx(cmapBusy)+'</p>':'');
  return up+zoneMap(rows)}
const carImg=r=>"https://www.google.com/search?tbm=isch&q="+encodeURIComponent("GTA 6 "+(n=>/(car|truck|bike|bicycle|van|kart|cart|tank|buggy)\b/i.test(n)?n:n+" car")(String(r[1]).replace(/\s*\([^)]*\)/g,"")));
function carRow(r){const k=carKey(r),on=!!carsDone[k];
  return '<div class="grow tip'+(on?" on":"")+'"><button type="button" class="ck" data-crk="'+hx(k)+'" aria-pressed="'+on+'" aria-label="Got it: '+hx(r[1])+'"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><div class="gn"><b>'+hx(r[1])+'</b><span>'+(r[4]?'<i class="tg">'+hx(r[4])+'</i>':'')+(r[0]==="unc"?'<i class="tg unk">Unconfirmed</i>':'')+'</span></div><div class="gnote">📍 '+hx(r[2]||"?")+(r[3]?'<br>🔑 '+hx(r[3]):'')+'</div><a class="lph" href="'+carImg(r)+'" target="_blank" rel="noopener" aria-label="See what '+hx(r[1])+' looks like">🖼 Bild ↗</a></div>'}
function carsBody(){const s=st.gta,q=s.q.toLowerCase();if(s.cv==="looks")return looksBody();if(s.cv==="codes")return codesBody();
  if(s.cv!=="list"){const rows=carList().filter(r=>(s.cat==="all"||s.cat===r[0])&&(s.cf==="all"||(s.cf==="done")===!!carsDone[carKey(r)])&&(!q||r.slice(1).join(" ").toLowerCase().includes(q)));return carsMap(rows)}
  const secs=CAR_SECS.filter(c=>s.cat==="all"||s.cat===c[0]).map(c=>{
    const rows=carList().filter(r=>r[0]===c[0]&&(s.cf==="all"||(s.cf==="done")===!!carsDone[carKey(r)])&&(!q||r.slice(1).join(" ").toLowerCase().includes(q)));
    if(!rows.length)return"";
    return '<div class="gsec"><h3>'+c[1]+'<small>'+rows.length+' · '+hx(c[2])+'</small></h3>'+rows.map(carRow).join("")+'</div>'}).join("");
  return '<details class="ghowd"><summary>Keeping free cars <span>Tracker & registration</span></summary><div class="ghow"><div><b>Scan first</b>Check a car for a tracker with the phone app before driving off — tracked cars call the cops if you stop.</div><div><b>Register</b>Take it to Moses to register and keep it. Tracked cars can go to Randy instead.</div><div><b>Key Cloner</b>High-end cars are keyless; you need the Key Cloner from Randy\'s Chapter 3 job.</div></div></details>'+(secs||'<div class="empty">Nothing matches this filter.</div>')+'<p class="gfoot">Sources: Timesaver, Vice Hunters, All Things How, The Click, GTA Boss (Nov 2026). Some spots from social media turned out fake — “Unconfirmed” ones may not work. Ticks are saved in this browser.</p>'}

/* ---------- Path of Exile 2 ---------- */
const TIERS=["S","A","B","C"];
function bdet(b){const has=a=>Array.isArray(a)&&a.length;
  if(!(has(b.ascOrder)||has(b.keyNodes)||has(b.gems)||b.guide))return '<div class="bd"><p class="gnote">Ascendancy order, key passives, gems and the passive-tree link come with the next refresh — press Refresh at the top.</p></div>';
  const col=(h,a,ol)=>has(a)?'<div><h5>'+h+'</h5><'+(ol?'ol':'ul')+'>'+a.map(x=>'<li>'+hx(x)+'</li>').join("")+'</'+(ol?'ol':'ul')+'></div>':'';
  const url=/^https:\/\//.test(b.guide||"")?b.guide:"";
  return '<div class="bd"><div class="bdg">'+col("Ascendancy order",b.ascOrder,1)+col("Key passives to path to",b.keyNodes)+col("Skill gems & supports",b.gems)+'</div>'+(url?'<a class="blink" href="'+hx(url)+'" target="_blank" rel="noopener">Full guide & passive tree ↗</a>':'')+'</div>'}
function brow(b,open){const mine=progress.build===b.name;
  return '<details class="bb'+(mine?" mine":"")+'"'+(open?" open":"")+'><summary class="grow"><div class="gn"><b>'+hx(b.name)+'</b><span><i class="tg own">'+hx(b.cls)+'</i><i class="tg">'+hx(b.asc)+'</i></span></div><div class="gin">'+String(b.skills||"").split(",").map(x=>x.trim()).filter(Boolean).map(x=>'<span class="k word">'+hx(x)+'</span>').join("")+'</div><div class="gnote">'+hx(b.note)+'<span class="bmore">Build details ▾</span></div><button type="button" class="pin" data-pin="'+hx(b.name)+'" aria-pressed="'+mine+'" title="'+(mine?"Unpin my build":"Set as my build")+'">★</button></summary>'+bdet(b)+'</details>'}
function myBuild(){if(!progress.build)return null;const b=data.poe2.builds.find(x=>x.name===progress.build);if(b)return b;
  const im=imports.find(x=>pb(x).name===progress.build);if(!im)return null;const p=pb(im);
  const k=im.picks?cleanPicks(im.picks):null;return {tier:"★",name:p.name,cls:p.cls,asc:(k&&k.asc)||p.asc,skills:k&&k.skills.length?k.skills.slice(0,3).map(x=>x.name).join(", "):p.arch,note:p.sum,imported:im.id}}

/* ---------- Imported builds (Solo's own text files) — stored in db collection "imports" {name,file,raw,addedAt} ---------- */
let imports=[];try{const c=JSON.parse(localStorage.getItem("hub_imports")||"[]");if(Array.isArray(c))imports=c}catch(e){}
const cacheImports=()=>{try{localStorage.setItem("hub_imports",JSON.stringify(imports))}catch(e){}};
const hasDB=()=>typeof DB!=="undefined"&&!!DB;
const KNOWN_CLS=["Shadow","Duelist","Monk","Huntress","Witch","Ranger","Mercenary","Sorceress","Druid","Warrior","Templar","Marauder"];
const KNOWN_ASC=["Assassin","Infiltrator","Martial Artist","Invoker","Acolyte of Chayula","Amazon","Ritualist","Spirit Walker","Infernalist","Blood Mage","Lich","Abyssal Lich","Deadeye","Pathfinder","Tactician","Witchhunter","Gemling Legionnaire","Stormweaver","Chronomancer","Disciple of Varashta","Shaman","Oracle","Titan","Warbringer","Smith of Kitava"];
const RULE=/^\s*[-=_~*#]{5,}\s*$/;
const tcase=s=>String(s).toLowerCase().replace(/(^|[\s"(\/-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());
const firstHit=(list,text)=>{let best="",bi=1e9;list.forEach(w=>{const m=new RegExp("\\b"+w+"\\b","i").exec(text);if(m&&m.index<bi){bi=m.index;best=w}});return best};
const ytId=u=>{const m=String(u||"").match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:""};
function parseBuild(raw){
  const L=String(raw||"").replace(/\r\n?/g,"\n").split("\n");
  let i=0;while(i<L.length&&(!L[i].trim()||RULE.test(L[i])))i++;
  const title=(L[i]||"Imported build").trim().replace(/^#+\s*/,"");i++;
  const isHead=k=>{const t=(L[k]||"").trim();if(!t||RULE.test(t))return false;
    if(RULE.test(L[k+1]||""))return true;if(/^#{1,4}\s+\S/.test(t))return true;
    return t.length<=50&&t===t.toUpperCase()&&/[A-Z]{3}/.test(t)&&!/[.:]$/.test(t)&&!/^[\[*•\-–\d]/.test(t)};
  const fields=[],secs=[];let cur=null,last=null,m;
  for(;i<L.length;i++){const t=L[i].trim();
    if(RULE.test(t))continue;
    if(isHead(i)){cur={h:tcase(t.replace(/^#+\s*/,"")),b:[]};secs.push(cur);last=null;continue}
    if(!t){last=null;continue}
    if(!cur&&(m=t.match(/^([A-Za-z][A-Za-z0-9 \/&().'-]{0,30}):\s+(.+)$/))){fields.push([m[1].trim(),m[2].trim()]);continue}
    if(!cur){cur={h:"",b:[]};secs.push(cur)}
    if(m=t.match(/^\[(\d{1,2}(?::\d{2}){1,2})\]\s*(.*)$/)){last={t:"ts",time:m[1],title:m[2],text:""};cur.b.push(last);continue}
    if(m=t.match(/^(?:[*•\-–]|\d{1,2}[.)])\s+(.*)$/)){last={t:"li",text:m[1]};cur.b.push(last);continue}
    if(last){last.text+=(last.text?" ":"")+t;continue}
    last={t:"p",text:t};cur.b.push(last)}
  const f=k=>{const x=fields.find(p=>p[0].toLowerCase().includes(k));return x?x[1]:""};
  const q=title.match(/["“]([^"”]{2,60})["”]/);
  const name=q?tcase(q[1]):title.replace(/\s*(build\s*)?(summary|guide)$/i,"").trim()||"Imported build";
  const text=String(raw||"");
  const ov=secs.find(s=>/overview|summary|intro/i.test(s.h))||secs[0];const p0=ov&&ov.b.find(b=>b.t==="p");
  let sum=p0?p0.text:"";const sm=sum.match(/^(.{40,220}?[.!?])\s/);if(sm)sum=sm[1];else if(sum.length>220)sum=sum.slice(0,217)+"…";
  const video=(f("video").match(/https?:\/\/\S+/)||text.match(/https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/\S+/)||[""])[0];
  return {title,name,fields,secs,sum,video,
    cls:firstHit(KNOWN_CLS,title)||firstHit(KNOWN_CLS,text),asc:firstHit(KNOWN_ASC,text),
    creator:f("creator")||f("author"),patch:f("patch")||f("league")||f("version"),arch:f("archetype")||f("playstyle")}}
const PCACHE=new Map();
const pb=b=>{const k=b.id+"|"+(b.raw||"").length;if(!PCACHE.has(k))PCACHE.set(k,parseBuild(b.raw));return PCACHE.get(k)};
/* What to pick: picks = {asc, alt[], weapon, skills[{name,why}], supports[], passives[], items[], defence} — written by Claude on import */
const SKILLS=["Whirling Blades","Blade Vortex","Grim Bargain","Eclipse","Whirling Assault","Falling Thunder","Twister","Whirling Slash","Fang of Frost","Spark","Comet","Ice Shot","Snipe","Tornado Shot","Lightning Arrow","Rain of Arrows","Essence Drain","Contagion","Storm Blast","Galvanic Shards","Sanded Fire","Frost Bolt","Galvanic Shards","Grenade","Explosive Grenade","Shred","Arctic Howl","Lunar Assault","Lightning Spear","Rapid Shot","Shattering Palm","Ice Lotus","Herald of Ice","Herald of Thunder","Herald of Ash","Bone Shatter","Rolling Slam","Earthquake","Leap Slam","Shield Charge","Tempest Flurry","Ice Strike","Killing Palm","Flicker Strike","Bone Spear","Detonate Dead","Raise Zombie","Skeletal Warrior","Fireball","Flame Wall","Incinerate","Arc","Ball Lightning","Orb of Storms","Cold Snap","Frost Wall","Ember Fusillade","Wind Blast","Charge Infusion","Combat Frenzy","Grim Feast","Sacrifice","Archmage","Cast on Critical","Blink","Shadow Step","Smoke Bomb","Blood Hunt","Pounce","Tornado","Volcano","Wing Blast"];
const PICK_SPEC='{"asc":"best ascendancy","alt":["other ascendancies"],"weapon":"weapon setup","skills":[{"name":"skill gem","why":"2-6 word role"}],"supports":[{"name":"support gem","why":"what for"}],"passives":[{"name":"notable/keystone","why":"short"}],"items":[{"name":"key unique/item","why":"short"}],"defence":"one short line"}';
function fallbackPicks(raw,p){const t=String(raw||"");const sk=SKILLS.filter((s,i)=>SKILLS.indexOf(s)===i&&new RegExp("\\b"+s+"\\b","i").test(t)).slice(0,8);
  return {asc:p.asc||"",alt:[],weapon:"",skills:sk.map(n=>({name:n,why:""})),supports:[],passives:[],items:[],defence:""}}
const cleanList=a=>(Array.isArray(a)?a:[]).map(x=>typeof x==="string"?{name:x,why:""}:{name:String(x&&x.name||"").slice(0,60),why:String(x&&x.why||"").slice(0,80)}).filter(x=>x.name).slice(0,10);
function cleanPicks(o){o=o&&typeof o==="object"?o:{};return {asc:String(o.asc||"").slice(0,40),alt:(Array.isArray(o.alt)?o.alt:[]).map(String).filter(Boolean).slice(0,4),weapon:String(o.weapon||"").slice(0,80),
  skills:cleanList(o.skills),supports:cleanList(o.supports),passives:cleanList(o.passives),items:cleanList(o.items),defence:String(o.defence||"").slice(0,140)}}
async function readPicks(raw,p){
  try{const sample=window.claude&&await window.claude.use("sample");if(!sample)throw 0;
    const o=await sample.json("You read a Path of Exile 2 build summary and list ONLY what the player has to select in game. Use only names that appear in the text; never invent gems, passives or items; leave a list empty if the text names none. Keep each 'why' to 2-6 words. Answer with JSON only, exactly this shape: "+PICK_SPEC+"\n\nBUILD TEXT:\n"+String(raw).slice(0,20000));
    const c=cleanPicks(o);if(c.skills.length||c.asc)return c}catch(e){}
  return fallbackPicks(raw,p)}
function irow(b,open){const p=pb(b),mine=progress.build===p.name,vid=ytId(p.video);
  const k=b.picks?cleanPicks(b.picks):fallbackPicks(b.raw,p);
  const asc=k.asc||p.asc;
  const chipsH=(k.skills.length?k.skills.slice(0,4).map(x=>x.name):String(p.arch||"").split(/\s*[\/,]\s*/).filter(Boolean).slice(0,4)).map(x=>'<span class="k word">'+hx(x)+'</span>').join("");
  const li=x=>'<li><b>'+hx(x.name)+'</b>'+(x.why?' <span>— '+hx(x.why)+'</span>':'')+'</li>';
  const col=(h,a,ol)=>a.length?'<div><h5>'+h+'</h5><'+(ol?'ol':'ul')+' class="ipk">'+a.map(li).join("")+'</'+(ol?'ol':'ul')+'></div>':'';
  const ascCol=asc?'<div><h5>Ascendancy</h5><ul class="ipk"><li><b>'+hx(asc)+'</b></li>'+(k.alt.length?'<li><span>Also works: '+hx(k.alt.join(", "))+'</span></li>':'')+(k.weapon?'<li><span>Weapons: </span><b>'+hx(k.weapon)+'</b></li>':'')+'</ul></div>':'';
  const def=k.defence?'<div><h5>Defence</h5><p class="ipd">'+hx(k.defence)+'</p></div>':'';
  const grid=ascCol+col("Skill gems",k.skills,1)+col("Support gems",k.supports)+col("Key passives",k.passives)+col("Key gear",k.items)+def;
  const by=[p.creator&&("by "+p.creator),p.patch].filter(Boolean).join(" · ");
  return '<details class="bb imp'+(mine?" mine":"")+'"'+(open?" open":"")+'><summary class="grow"><div class="gn"><b>'+hx(p.name)+'</b><span>'+(p.cls?'<i class="tg own">'+hx(p.cls)+'</i>':'')+(asc?'<i class="tg">'+hx(asc)+'</i>':'')+'<i class="tg">Imported</i></span></div><div class="gin">'+chipsH+'</div><div class="gnote">'+hx(by||"Your imported build")+'<span class="bmore">What to pick ▾</span></div><button type="button" class="pin" data-pin="'+hx(p.name)+'" aria-pressed="'+mine+'" title="'+(mine?"Unpin my build":"Set as my build")+'">★</button></summary>'
    +'<div class="bd"><div class="bdg">'+(grid||'<p class="gnote">No skills found in this file.</p>')+'</div>'
    +'<div class="iacts">'+(vid?'<a class="blink" href="https://www.youtube.com/watch?v='+vid+'" target="_blank" rel="noopener">▶ Video ↗</a>':(/^https:\/\//.test(p.video)?'<a class="blink" href="'+hx(p.video)+'" target="_blank" rel="noopener">Source ↗</a>':''))
    +'<details class="iraw"><summary>Original text</summary><pre>'+hx(b.raw)+'</pre></details>'
    +'<button type="button" class="ghostbtn idel" data-idel="'+hx(b.id)+'">Remove</button></div></div></details>'}
function setImports(list){imports=list.filter(x=>x&&x.raw).sort((a,b)=>String(b.addedAt||"").localeCompare(String(a.addedAt||"")));cacheImports();
  if(window.HUB&&HUB.view==="poe")render("poe",true)}
async function importFiles(files){let n=0;
  for(const f of Array.from(files||[])){
    if(!/\.(txt|md|markdown|text)$/i.test(f.name)&&f.type&&!/^text\//.test(f.type)){toast(f.name+": only text files (.txt, .md) can be imported.");continue}
    if(f.size>300000){toast(f.name+" is too big (max 300 KB).");continue}
    let raw="";try{raw=await f.text()}catch(e){toast("Couldn't read "+f.name+".");continue}
    if(!raw.trim()){toast(f.name+" is empty.");continue}
    const p=parseBuild(raw),id=((slug(p.name)||"build").slice(0,40)+"-"+Date.now().toString(36));
    toast("Reading "+p.name+" — picking out the skills…");
    const picks=await readPicks(raw,p);
    const doc={name:p.name,file:f.name.slice(0,120),raw,picks,addedAt:new Date().toISOString()};
    if(hasDB()){try{await DB.doc("imports/"+id).set(doc)}catch(e){toast("Couldn't save "+f.name+". Try again.");continue}}
    if(!imports.some(x=>x.id===id))imports.unshift(Object.assign({id},doc));n++}
  cacheImports();
  if(n){st.poe.tab="imports";st.poe.q="";save();render("poe");toast(n===1?"Build imported":n+" builds imported")}}
async function removeImport(id){const b=imports.find(x=>x.id===id);if(!b)return;const name=pb(b).name;
  imports=imports.filter(x=>x.id!==id);cacheImports();render("poe",true);
  if(hasDB()){try{await DB.doc("imports/"+id).delete()}catch(e){imports.unshift(b);render("poe",true);toast("Couldn't remove it. Try again.");return}}
  toast("Removed “"+name+"”",async()=>{const {id:_x,...doc}=b;
    if(hasDB()){try{await DB.doc("imports/"+id).set(doc)}catch(e){toast("Couldn't restore it.");return}}
    if(!imports.some(x=>x.id===id))imports.unshift(b);setImports(imports.slice())})}
const pickFile=()=>{const i=$("imfile");if(i){i.value="";i.click()}};
function impBody(){const q=st.poe.q.toLowerCase();
  const rows=imports.filter(b=>{if(!q)return true;const p=pb(b);return [p.name,p.cls,p.asc,p.arch,p.creator,JSON.stringify(b.picks||{})].join(" ").toLowerCase().includes(q)});
  const drop='<div class="imdrop" id="imdrop"><div><b>Import a build from a text file</b><span>Pick a .txt or .md file with build notes, or drop it on this page. The page picks out the ascendancy, skill gems, passives and gear to select.</span></div><button type="button" class="addbtn" data-imp="1">Import file</button></div>';
  if(!imports.length)return drop;
  return '<div class="gsec"><h3>Imported builds<small>'+rows.length+'</small></h3>'+(rows.length?rows.map(b=>irow(b,rows.length===1)).join(""):'<div class="empty">No imported builds match that search.</div>')+'</div>'}

function poeTools(){const s=st.poe;
  if(s.tab==="imports")return '<button type="button" class="addbtn" data-imp="1">+ Import file</button>'+search("gq-poe","Search imported builds…",s.q);
  if(s.tab!=="builds")return"";
  return chips("cls",s.cls,[["all","All classes"],...(data.poe2.classes||[]).map(c=>[c,c])])+search("gq-poe","Search builds or skills…",s.q)}
function poeBody(){const s=st.poe,d=data.poe2,q=s.q.toLowerCase();
  if(s.tab==="imports")return impBody();
  if(s.tab==="tips")return '<div class="gcombos">'+(d.tips||[]).map(t=>'<div class="gcb"><h4>'+hx(t.title)+'</h4><p>'+hx(t.text)+'</p></div>').join("")+'</div><div class="gsec"><h3>'+hx(d.nextTitle||"What's next")+'</h3><div class="gcombos two">'+(d.next||[]).map(t=>'<div class="gcb"><h4>'+hx(t.title)+'</h4><p>'+hx(t.text)+'</p></div>').join("")+'</div></div>';
  const mb=myBuild();
  const mi=mb&&mb.imported?imports.find(x=>x.id===mb.imported):null;
  const mine=mb?'<div class="gsec"><h3>My build</h3>'+(mi?irow(mi,false):brow(mb,true))+'</div>':'<div class="mbhint">Tap ★ on a build to make it <b>My build</b>. It stays on top here and on Home.</div>';
  const picks='<div class="picks">'+(d.picks||[]).map(p=>'<div class="pk"><span>'+hx(p.label)+'</span><b>'+hx(p.name)+'</b><em>'+hx(p.sub)+'</em></div>').join("")+'</div>';
  const secs=TIERS.map(t=>{const rows=d.builds.filter(b=>b.tier===t&&(s.cls==="all"||b.cls===s.cls)&&(!q||[b.name,b.cls,b.asc,b.skills,b.note].join(" ").toLowerCase().includes(q)));
    if(!rows.length)return"";return '<div class="gsec"><h3>'+t+' tier<small>'+rows.length+'</small></h3>'+rows.map(b=>brow(b)).join("")+'</div>'}).join("");
  return mine+picks+(secs||'<div class="empty">No builds match that filter.</div>')+'<p class="gfoot">'+hx(d.foot||"")+'</p>'}

/* ---------- render + events ---------- */
const CRUMB={gta:{moves:"Combat moves",cheats:"Cheats",tips:"Walkthrough tips",looks:"Lucia's looks",codes:"Safe & door codes",cars:"Interactive Map"},poe:{builds:"Builds",imports:"Imported builds",tips:"Tips & 1.0"}};
function render(v,bodyOnly){
  if(v!=="gta"&&v!=="poe")return;
  const s=st[v];
  document.querySelectorAll('.gt[data-gt="'+v+'"]').forEach(b=>b.setAttribute("aria-selected",String(b.dataset.t===s.tab)));
  $(v+"-crumb").textContent=CRUMB[v][s.tab];
  if(!bodyOnly){const t=$(v+"-tools");const html=v==="gta"?gtaTools():poeTools();t.innerHTML=html;t.hidden=!html}
  else if(v==="gta"&&(st.gta.tab==="codes"||st.gta.tab==="cars")){const p=document.querySelector("#gta-tools .prog");const isC=st.gta.tab==="codes"||st.gta.cv==="codes";if(p){const [n,t]=isC?codeCount():st.gta.cv==="looks"?lookCount():carCount();p.innerHTML='<span><b>'+n+'</b> / '+t+(isC?' opened':' collected')+'</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i>'}}
  else if(v==="gta"&&(st.gta.tab==="looks"||st.gta.tab==="cars"&&st.gta.cv==="looks")){const p=document.querySelector("#gta-tools .prog");if(p){const [n,t]=lookCount();p.innerHTML='<span><b>'+n+'</b> / '+t+' collected</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i>'}}
  else if(v==="gta"&&st.gta.tab==="tips"){const p=document.querySelector("#gta-tools .prog");if(p){const [n,t]=tipCount();p.innerHTML='<span><b>'+n+'</b> / '+t+' done</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i>'}}
  else if(v==="gta"&&st.gta.tab==="cheats"){const p=document.querySelector("#gta-tools .prog");if(p){const [n,t]=cheatCount();p.innerHTML='<span><b>'+n+'</b> / '+t+' unlocked</span><i><em style="width:'+(t?Math.round(n/t*100):0)+'%"></em></i>'}}
  $(v+"-body").innerHTML=v==="gta"?gtaBody():poeBody();
  status(v==="gta"?"gta6":"poe2")}
function setTab(v,t){if(!st[v]||!CRUMB[v][t])return;st[v].tab=t;st[v].cat="all";st[v].q="";save();render(v)}
document.addEventListener("click",e=>{
  const tb=e.target.closest(".gt[data-gt]");if(tb){setTab(tb.dataset.gt,tb.dataset.t);return}
  const sb=e.target.closest("[data-set]");
  if(sb&&sb.closest(".gtools")){const v=sb.closest("#gta-tools")?"gta":"poe";if(v==="gta"&&sb.dataset.set==="cv"&&st.gta.cv!==sb.dataset.v)st.gta.cat="all";st[v][sb.dataset.set]=sb.dataset.v;save();render(v);return}
  if(e.target.closest("[data-lkbulk]")){bulkLookPhotos();return}
  const la=e.target.closest("[data-lkadd],[data-lkrep]");if(la){if(!DB){toast("Open this page in Claude to add photos.");return}const dd=$("lkdlg");if(dd)dd.hidden=true;pickLookPhoto(la.dataset.lkadd||la.dataset.lkrep);return}
  const ls=e.target.closest("[data-lkshow]");if(ls){showLookPhoto(ls.dataset.lkshow,ls.dataset.lkname);return}
  const ldel=e.target.closest("[data-lkdel]");if(ldel){const k=ldel.dataset.lkdel;$("lkdlg").hidden=true;DB.doc("lookphotos/"+k).delete().then(()=>toast("Photo removed")).catch(()=>toast("Couldn't remove it. Try again."));return}
  if(e.target.closest("[data-cmedit]")){cmapEdit=!cmapEdit;cmapPlacing="";$("gta-body").innerHTML=gtaBody();toast(cmapEdit?"Edit mode: drag pins to move them":"Pins locked");return}
  if(e.target.closest("[data-cmup]")){pickCarMap();return}
  if(e.target.closest("[data-cmauto]")){autoPlace(null);return}
  const cmz=e.target.closest("[data-cmz]");if(cmz){const v=+cmz.dataset.cmz;cmapSetZoom(v===0?1:cmapZoom*(v>0?1.5:1/1.5));return}
  if(e.target.closest("[data-cmfull]")){cmapFull=!cmapFull;document.body.classList.toggle("cmfull",cmapFull);$("gta-body").innerHTML=gtaBody();return}
  if(e.target.closest("[data-cmcancel]")){cmapPlacing="";$("gta-body").innerHTML=gtaBody();return}
  const cpl=e.target.closest("[data-cmplace],[data-cmmove]");if(cpl){cmapPlacing=cpl.dataset.cmplace||cpl.dataset.cmmove;$("gta-body").innerHTML=gtaBody();const w=document.querySelector(".cmwrap");if(w)w.scrollIntoView({behavior:"smooth",block:"center"});return}
  const crs=e.target.closest("[data-cmreset]");if(crs){const k=crs.dataset.cmreset;const pins={...cmap.pins};delete pins[k];saveCarMap({pins}).catch(()=>toast("Couldn't save. Try again."));$("gta-body").innerHTML=gtaBody();return}
  const cmi=e.target.closest(".cmin");if(cmi&&cmapPanned){cmapPanned=false;return}if(cmi&&cmapPlacing&&!e.target.closest(".cpin")){const b=cmi.getBoundingClientRect();const p=[Math.min(1,Math.max(0,(e.clientX-b.left)/b.width)),Math.min(1,Math.max(0,(e.clientY-b.top)/b.height))].map(n=>Math.round(n*10000)/10000);
    const k=cmapPlacing;cmapPlacing="";if(k.startsWith("z:"))saveCarMap({zones:{...cmap.zones,[k.slice(2)]:p}}).catch(()=>toast("Couldn't save. Try again."));else{cmapSel=k;saveCarMap({pins:{...cmap.pins,[k]:p}}).catch(()=>toast("Couldn't save. Try again."))}
    $("gta-body").innerHTML=gtaBody();toast("Saved");return}
  const zp=e.target.closest("[data-zone]");if(zp&&zp.closest("#gta-body")){st.gta.zone=st.gta.zone===zp.dataset.zone?"":zp.dataset.zone;$("gta-body").innerHTML=gtaBody();const pn=document.querySelector(".zpanel");if(pn&&window.innerWidth<900&&st.gta.zone)pn.scrollIntoView({behavior:"smooth",block:"start"});return}
  const mdk=e.target.closest(".ck[data-mdk]");if(mdk){const k=mdk.dataset.mdk;if(medsDone[k])delete medsDone[k];else medsDone[k]=true;saveMeds();render("gta",true);return}
  const cck=e.target.closest(".ck[data-cck]");if(cck){const k=cck.dataset.cck;if(codesDone[k])delete codesDone[k];else codesDone[k]=true;saveCC();render("gta",true);return}
  const crk=e.target.closest(".ck[data-crk]");if(crk){const k=crk.dataset.crk;if(carsDone[k])delete carsDone[k];else carsDone[k]=true;saveCC();render("gta",true);return}
  const lk=e.target.closest(".ck[data-lk]");
  if(lk){const k=lk.dataset.lk;if(looksGot[k])delete looksGot[k];else looksGot[k]=true;saveLooks();render("gta",true);return}
  const tk=e.target.closest(".ck[data-tk]");
  if(tk){const k=tk.dataset.tk;if(tipsDone[k])delete tipsDone[k];else tipsDone[k]=true;saveTips();render("gta",true);return}
  const ck=e.target.closest(".ck[data-ck]");
  if(ck){const k=ck.dataset.ck;if(progress.cheats[k])delete progress.cheats[k];else progress.cheats[k]=true;saveProgress();render("gta",true);if(window.HUB)HUB.renderHome();return}
  if(e.target.closest("[data-imp]")){pickFile();return}
  const dl=e.target.closest("[data-idel]");if(dl){removeImport(dl.dataset.idel);return}
  const pin=e.target.closest(".pin[data-pin]");
  if(pin){e.preventDefault();e.stopPropagation();const n=pin.dataset.pin;progress.build=progress.build===n?"":n;saveProgress();render("poe",true);if(window.HUB)HUB.renderHome();toast(progress.build?"★ "+n+" is now your build":"Build unpinned");return}
});
document.addEventListener("input",e=>{
  if(e.target.id==="gq-gta"){st.gta.q=e.target.value;$("gta-body").innerHTML=gtaBody()}
  if(e.target.id==="gq-poe"){st.poe.q=e.target.value;$("poe-body").innerHTML=poeBody()}
});
document.addEventListener("change",e=>{const gs=e.target.closest&&e.target.closest("select.gsel[data-set]");if(gs){if(gs.dataset.set==="cv"&&st.gta.cv!==gs.value)st.gta.cat="all";st.gta[gs.dataset.set]=gs.value;save();render("gta");return}if(e.target.id==="imfile"&&e.target.files&&e.target.files.length)importFiles(e.target.files)});
const dz=e=>(window.HUB&&HUB.view==="poe"&&st.poe.tab==="imports"&&e.target.closest)?(e.target.closest("#imdrop")||(e.target.closest("#poe-body")?$("poe-body"):null)):null;
document.addEventListener("dragover",e=>{const z=dz(e);if(z){e.preventDefault();z.classList.add("over")}});
document.addEventListener("dragleave",e=>{const z=dz(e);if(z)z.classList.remove("over")});
document.addEventListener("drop",e=>{const z=dz(e);if(z){e.preventDefault();z.classList.remove("over");importFiles(e.dataTransfer&&e.dataTransfer.files)}});

/* zoom & pan the player's map: buttons, mouse wheel, double-click, pinch, drag to pan */
let cmapPanned=false;
function cmapSetZoom(z,cx,cy){const sc=document.querySelector(".cmsc"),inn=document.querySelector(".cmin");if(!sc||!inn)return;
  z=Math.max(1,Math.min(8,z));const r=sc.getBoundingClientRect();if(cx==null){cx=r.left+r.width/2;cy=r.top+r.height/2}
  const fx=(sc.scrollLeft+cx-r.left)/sc.scrollWidth,fy=(sc.scrollTop+cy-r.top)/sc.scrollHeight;
  cmapZoom=z;inn.style.width=(z*100)+"%";sc.scrollLeft=fx*sc.scrollWidth-(cx-r.left);sc.scrollTop=fy*sc.scrollHeight-(cy-r.top);
  const l=$("cmzl");if(l)l.textContent=Math.round(z*100)+"%"}
document.addEventListener("wheel",e=>{const sc=e.target.closest&&e.target.closest(".cmsc");if(!sc)return;e.preventDefault();cmapSetZoom(cmapZoom*Math.exp(-e.deltaY*(e.deltaMode?0.05:0.0018)),e.clientX,e.clientY)},{passive:false});
document.addEventListener("dblclick",e=>{const sc=e.target.closest&&e.target.closest(".cmsc");if(!sc||e.target.closest(".cpin"))return;e.preventDefault();cmapSetZoom(cmapZoom>=6?1:cmapZoom*2,e.clientX,e.clientY)});
(function(){let pinch=null,pan=null;
  document.addEventListener("touchstart",e=>{const sc=e.target.closest&&e.target.closest(".cmsc");if(!sc||e.touches.length!==2)return;const[a,b]=e.touches;pinch={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),z:cmapZoom}},{passive:true});
  document.addEventListener("touchmove",e=>{if(!pinch||e.touches.length!==2)return;e.preventDefault();const[a,b]=e.touches;const d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);cmapSetZoom(pinch.z*d/pinch.d,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2)},{passive:false});
  document.addEventListener("touchend",e=>{if(e.touches.length<2)pinch=null});
  document.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0||e.target.closest(".cpin"))return;const sc=e.target.closest&&e.target.closest(".cmsc");if(!sc)return;pan={sc,x:e.clientX,y:e.clientY,l:sc.scrollLeft,t:sc.scrollTop,moved:false};e.preventDefault()});
  document.addEventListener("pointermove",e=>{if(!pan)return;const dx=e.clientX-pan.x,dy=e.clientY-pan.y;if(!pan.moved&&Math.hypot(dx,dy)<5)return;pan.moved=true;pan.sc.classList.add("panning");pan.sc.scrollLeft=pan.l-dx;pan.sc.scrollTop=pan.t-dy});
  document.addEventListener("pointerup",()=>{if(!pan)return;if(pan.moved){cmapPanned=true;setTimeout(()=>{cmapPanned=false},0)}pan.sc.classList.remove("panning");pan=null});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&cmapFull){cmapFull=false;document.body.classList.remove("cmfull");if(window.HUB&&HUB.view==="gta")$("gta-body").innerHTML=gtaBody()}})})();
/* drag car pins on the player's map */
(function(){let drag=null;
  document.addEventListener("pointerdown",e=>{const pin=e.target.closest(".cpin");if(!pin||!cmap)return;const box=pin.closest(".cmin").getBoundingClientRect();drag={pin,box,x:e.clientX,y:e.clientY,moved:false};pin.setPointerCapture(e.pointerId);e.preventDefault()});
  document.addEventListener("pointermove",e=>{if(!drag||!cmapEdit)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;drag.moved=true;drag.pin.classList.add("drag");
    const b=drag.box;drag.pin.style.left=(Math.min(1,Math.max(0,(e.clientX-b.left)/b.width))*100)+"%";drag.pin.style.top=(Math.min(1,Math.max(0,(e.clientY-b.top)/b.height))*100)+"%"});
  const end=e=>{if(!drag)return;const d=drag;drag=null;const k=d.pin.dataset.cpin;
    if(!d.moved){cmapSel=cmapSel===k?"":k;$("gta-body").innerHTML=gtaBody();if(cmapSel&&window.innerWidth<900){const c=document.querySelector(".cmsel");if(c)c.scrollIntoView({behavior:"smooth",block:"nearest"})}return}
    const p=[parseFloat(d.pin.style.left)/100,parseFloat(d.pin.style.top)/100].map(n=>Math.round(n*10000)/10000);cmapSel=k;
    saveCarMap({pins:{...cmap.pins,[k]:p}}).then(()=>toast("Pin saved")).catch(()=>toast("Couldn't save. Try again."));$("gta-body").innerHTML=gtaBody()};
  document.addEventListener("pointerup",end);document.addEventListener("pointercancel",e=>{if(drag){drag.pin.classList.remove("drag");drag=null;$("gta-body").innerHTML=gtaBody()}})})();
return {render,setTab,apply,setProgress,setImports,parseBuild,status,refresh,meta,data,myBuild,cheatCount,fmtDate,busy,hx};
})();

