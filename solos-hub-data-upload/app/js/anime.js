/* Anime Radar: airing now + upcoming seasons, picked for Solo's taste (isekai, shonen action, fantasy).
   Data: LiveChart & anime.digital season charts, checked Dec 2026. Covers are drawn title cards (no artwork copied);
   "Info & poster" opens the show's LiveChart page. My list + ratings are saved in the database (doc animeprefs/solo). */
const ANIME=(()=>{
const $=id=>document.getElementById(id);
const hx=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LC="https://www.livechart.me/anime/";
const SEAS={now:"Airing now",w27:"Winter 2027",s27:"Spring 2027",su27:"Summer 2027"};
/* [id, title, season, start (YYYY-MM-DD or YYYY-MM), kind, studio, premise, genres, streaming, livechart id, in your library] */
const L=[
["bclover","Black Clover Second Season","now","2026-10-03","Season 2","Pierrot","Asta and the Magic Knights storm the Spade Kingdom to rescue the captains.",["Action","Fantasy","Magic"],"Crunchyroll",13232,1],
["overgeared","Overgeared","now","2026-09-27","New","J.C.STAFF","A broke gamer becomes heir to a legendary VR blacksmith class.",["Action","Fantasy","Game world"],"Crunchyroll",13655,1],
["returner","A Returner's Magic Should Be Special S2","now","2026-10-07","Season 2","ARVO Animation","Desir fights a foretold death as a new Shadow World opens.",["Action","Fantasy","Magic"],"Crunchyroll",12474,1],
["laidoff","The Laid-Off Cheat-Granting Mage Enjoys a Second Lease on Life","now","2026-10-06","New","P.A. Works","An expelled enchanter turns a random sword into a monster weapon.",["Fantasy","Comedy","OP hero"],"Crunchyroll",13514,1],
["lastboss","A Wild Last Boss Appeared! Season 2","now","2026-09-26","Season 2","Wao World","Humanity summons a hero and gets the Black-Winged Conqueror instead.",["Isekai","Action","OP hero"],"Crunchyroll",13442,1],
["iceblade","The Iceblade Sorcerer Shall Rule the World II","now","2026-10-08","Season 2","ZERO-G","Ray White enters a magic war between rival schools.",["Action","Fantasy","Magic"],"Crunchyroll",13639,1],
["repo","Magic Repo Man","now","2026-10-03","New","SynergySP","A dumped support mage takes back all the magic he lent his party.",["Fantasy","Comedy","OP hero"],"Crunchyroll",13386,1],
["fullclear","Full Clearing Another World under a Goddess with Zero Believers","now","2026-10-11","New","HORNETS","A gamer reincarnated with a goddess nobody worships clears her world.",["Isekai","Fantasy","Game world"],"Crunchyroll",13477,1],
["heavyknight","The Exiled Heavy Knight Knows How to Game the System","now","2026-07","New (2 cours)","GoHands","An exiled knight uses past-life game knowledge to win.",["Isekai","Action","Game world"],"Crunchyroll",12823,1],
["psyren","PSYREN","now","2026-10-05","New","Satelight","A student is pulled into a deadly game after a friend vanishes.",["Action","Supernatural"],"Crunchyroll",13426,1],
["dbsbeerus","Dragon Ball Super: Beerus","now","2026-10-11","Remaster","Toei Animation","Enhanced edition: Beerus wakes up and Goku has to face a god.",["Action","Martial arts"],"Crunchyroll",13497,1],
["suikoden","Suikoden: The Anime","now","2026-10-03","New","KONAMI animation","Two boys from a northern military nation are dragged into war.",["Fantasy","Adventure","War"],"Crunchyroll",13068,1],
["vermilion","The Vermilion Mask","now","2026-10-10","New (2 cours)","100studio","Cursed by a mask, Peru sets out to destroy his master's masks.",["Action","Dark fantasy"],"Crunchyroll",13231,1],
["devilscrest","Devils' Crest","now","2026-11-06","New (2 cours)","Production I.G","Twins' VR game fuses with reality and a classmate turns monster.",["Action","Sci-fi","Game world"],"Prime Video",13412,1],
["ranma","Ranma ½ Season 3","now","2026-10-03","Season 3","MAPPA","Martial-arts chaos with a curse that flips Ranma's body.",["Comedy","Martial arts"],"Netflix",13571,1],
["yozakura","Mission: Yozakura Family S2 Part 2","now","2026-10-11","Season 2","SILVER LINK.","Spy-family action comedy continues.",["Action","Comedy"],"",13700,1],
["sword2","Reincarnated as a Sword II","now","2026-09-30","Season 2","C2C","Fran and her talking sword keep leveling up together.",["Isekai","Action","Fantasy"],"HIDIVE",11748,0],
["appraisal3","Reincarnated Aristocrat: Appraisal Skill S3","now","2026-09-27","Season 3","GeyeG Pictures","The reincarnated appraiser, now a lord, faces a huge army.",["Isekai","Fantasy","War"],"Crunchyroll",12991,0],
["spacemerc","Reborn as a Space Mercenary","now","2026-10-04","New","A-CAT","An office worker wakes up in a sci-fi game with the best starship.",["Isekai","Sci-fi","OP hero"],"Crunchyroll",13033,0],
["goblin","So What's Wrong with Getting Reborn as a Goblin?","now","2026-10-05","New","BAKKKA","A reincarnated goblin makes beaten enemies loyal to him.",["Isekai","Fantasy"],"",13548,0],
["sasaki","Sasaki and Peeps Season 2","now","2026-10-07","Season 2","SILVER LINK.","An office worker and his bird-sage jump between worlds.",["Isekai","Comedy","Fantasy"],"Crunchyroll",12611,0],
["witch","The World's Strongest Witch","now","2026-10-07","New","Bridge, AISLE","A cast-out witch's cheat skill unlocks all knowledge.",["Fantasy","OP hero"],"Crunchyroll",13623,0],
["tougen","TOUGEN ANKI: Nikko Kegon Falls Arc","now","2026-10-02","New arc","Studio HIBARI","Oni vs. Momotaro feud heats up with a strong newcomer.",["Action","Supernatural"],"Crunchyroll",13454,0],
["jojo","JoJo's Bizarre Adventure: Steel Ball Run","now","2026-04","Part 7","David Production","A paralyzed ex-jockey joins a race across America.",["Action","Adventure"],"Netflix",13139,0],

["assassin2","The World's Finest Assassin Gets Reincarnated as an Aristocrat S2","w27","2027-01","Season 2","SILVER LINK.","The reincarnated assassin keeps living as a noble.",["Isekai","Action","Fantasy"],"Crunchyroll",12346,1],
["mashle3","MASHLE: Divine Visionary Final Exam Arc","w27","2027-01-09","Season 3","A-1 Pictures","Mash punches his way through the final exam.",["Action","Comedy","Magic"],"Crunchyroll",12680,1],
["opm3b","One-Punch Man Season 3 Part 2","w27","2027-01-09","Season 3","J.C.STAFF","Saitama vs. the Monster Association continues.",["Action","Comedy","OP hero"],"Netflix",13463,1],
["sakamoto2","SAKAMOTO DAYS Season 2","w27","2027-01-19","Season 2","TMS Entertainment","The retired hitman keeps the shop and fights assassins.",["Action","Comedy"],"Netflix",13441,1],
["cheatskill2","I Got a Cheat Skill in Another World… Season 2","w27","2027-01","Season 2","Millepensee","The cheat-skill hero dominates both worlds again.",["Isekai","Action","OP hero"],"Crunchyroll",13582,1],
["onepiecew","THE ONE PIECE","w27","2027-02-04","Remake (7 eps)","WIT STUDIO","New remake of the start of Luffy's journey.",["Adventure","Action"],"Netflix",12460,1],
["shangrila3","Shangri-La Frontier Season 3","w27","2027-01-10","Season 3","C2C","A crappy-game hunter tackles a god-tier VR game, two cours.",["Action","Game world","Adventure"],"Crunchyroll",13126,0],
["munchkin","Otherworldly Munchkin: Speedrun the Dungeon with 1 HP","w27","2027-01-07","New","Durandal","Reborn with 1 HP, a teen dives a dungeon to save his sister.",["Isekai","Action"],"Crunchyroll",12907,0],
["sss","SSS-Class Revival Hunter","w27","2027-01","New","STUDIO fu","A weak hunter gets a skill that only works when he dies.",["Action","Fantasy","Time loop"],"Crunchyroll",13796,0],
["buffs","Magical Buffs: The Support Caster is Stronger Than He Realized","w27","2027-01-04","New","J.C.STAFF","A kicked-out support mage turns out to be elite.",["Fantasy","OP hero"],"Crunchyroll",13561,0],
["keptman","The Kept Man of the Princess Knight","w27","2027-01-03","New","BLADE","A 'weakling' secretly hides huge power beside a princess knight.",["Fantasy","Action","Comedy"],"",13042,0],
["elf","The Reincarnated Elf Who Became a Living Legend","w27","2026-12-30","New","studio palette","A reincarnated elf leaves home to master magic.",["Isekai","Fantasy","Magic"],"",13396,0],
["gacha","Gacha Girls Corps","w27","2027-01-07","New","ZERO-G","A gacha addict summons his units in another world.",["Isekai","Comedy"],"",13175,0],
["mercedes","Mercedes and the Waning Moon","w27","2027-01-10","New","Teddy","A reincarnated vampire child trains as a dungeon crawler.",["Isekai","Dark fantasy"],"",13268,0],
["multimind","Multi-mind Mayhem","w27","2027-01-06","New","Studio DEEN","A noble heir shares his body with a samurai and an otaku.",["Isekai","Fantasy","Comedy"],"",13551,0],
["dankatsu","Reincarnation in the Game World Dankatsu","w27","2027-01-09","New","STUDIO MASSKET","A gamer reborn in his favorite game chases the Hero class.",["Isekai","Game world"],"",13547,0],
["sage","The Diary of a Middle-Aged Sage's Carefree Life","w27","2027-01","New","YANCHESTER","Reborn as his maxed-out game character, he wants a quiet life.",["Isekai","OP hero"],"",13609,0],
["license","I Lost My Adventurer's License, but I Have an Adorable Daughter Now","w27","2027-01-07","New","studio palette","A legendary caster travels with a cursed girl.",["Fantasy","Adventure"],"",13470,0],
["demonshop","The Fledgling Demon Lord's Starter Shop","w27","2027-01","New","project No.9","A village item shop struggles after the demon lord falls.",["Fantasy","Comedy"],"",13686,0],
["zombies","In a World Full of Zombies I'm the Only One Not Attacked","w27","2027-01-01","New","Acca effe","An antisocial guy is immune in the zombie apocalypse.",["Action","Survival"],"",12518,0],
["sekiro","Sekiro: No Defeat","w27","2027-01","New (8 eps)","Qzil.la","Samurai action based on the game.",["Action","Dark fantasy"],"Crunchyroll",13819,0],
["iruma","Iruma-kun: IruMafia Edition","w27","2027-01-04","Spin-off","Tatsunoko Production","Iruma raised as the heir of a demon mafia boss.",["Fantasy","Comedy"],"",13512,0],
["spice2","Spice and Wolf: Merchant Meets the Wise Wolf S2","w27","2027-01-13","Season 2","Passione","The merchant and the wolf goddess travel on.",["Fantasy","Adventure"],"Crunchyroll",12848,0],

["berserkg2","Berserk of Gluttony Season 2","s27","2027-04","Season 2","ACGT","Fate's hunger skill keeps devouring stronger foes.",["Action","Dark fantasy"],"",13616,1],
["slimeclay","That Time I Got Reincarnated as a Slime: Clayman's Revenge","s27","2027-04","Spin-off","eightbit","Clayman's story gets one last act after Walpurgis.",["Isekai","Fantasy"],"",13823,1],
["onepiece","One Piece (ongoing)","s27","2027","Ongoing","Toei Animation","Luffy's crew keeps sailing toward the One Piece.",["Adventure","Action"],"Crunchyroll",321,1],
["vermilion2","The Vermilion Mask Cour 2","s27","2027-04","Part 2","100studio","Second half of the masked battle fantasy.",["Action","Dark fantasy"],"",13574,1],
["kagura","KAGURABACHI","s27","2027-04","New","Cypic","A swordsmith's son hunts the sorcerers who stole enchanted blades.",["Action","Supernatural","Swords"],"Crunchyroll",13617,0],
["eleceed","ELECEED","s27","2027-04","New","DandeLion","A lazy teen teams up with a super-powered cat.",["Action","Comedy","Super power"],"",13218,0],
["witchmerc","Witch and Mercenary","s27","2027-04","New","eightbit","A hunted witch and a mercenary look for peace.",["Fantasy","Adventure"],"",13602,0],
["tougen2","TOUGEN ANKI: Nikko Kegon Falls Arc Part 2","s27","2027-04","Part 2","Studio HIBARI","The Nikko arc continues.",["Action","Supernatural"],"",13814,0],
["tenkaichi","Tenkaichi: The Greatest Warrior Under the Rising Sun","s27","2027-04","New","Fugaku","Champions fight to succeed Nobunaga in 1600 Japan.",["Action","Martial arts"],"",13138,0],
["freefire","Free Fire: Daybreak","s27","2027-04","New","studio CANDYBOX","A teen wakes a sealed power in a corporate-run city.",["Action","Sci-fi"],"",12657,0],

["slime4c","That Time I Got Reincarnated as a Slime S4 Part 3","su27","2027-07","Season 4","eightbit","Rimuru's nation story continues.",["Isekai","Fantasy","OP hero"],"",13822,1],
["nue","Nue's Exorcist","su27","2027-07","New","Studio HIBARI","A boy who sees spirits becomes an exorcist with Nue.",["Action","Supernatural"],"",13862,0],
["isedoc","THE ISEKAI DOCTOR","su27","2027-07","New","domerica","A doctor struck by lightning lands in a beast-folk world.",["Isekai","Fantasy"],"",13963,0],
["dh-renegade","Renegade Immortal","now","2023-09-25","Ongoing","Original Force","Wang Lin, an ordinary youth, fights his way up the path to immortality.",["Donghua","Action","Fantasy"],"Tencent Video",0,1],
["dh-atg","Against the Gods","now","2023-09-23","Ongoing","—","Yun Che, betrayed and reborn, climbs back with a mysterious power.",["Donghua","Action","Fantasy"],"iQiyi",0,1],
["dh-beyond","Beyond Time's Gaze","now","2025-12-28","Ongoing","—","Cultivation epic of fate, war and gods.",["Donghua","Action","Fantasy"],"Youku",0,1],
["dh-goodday","A Good Day to Ascend","now","2026-07-18","Ongoing","—","A young cultivator's rise in a dangerous martial world.",["Donghua","Action","Fantasy"],"iQiyi",0,1],
["dh-spirit","Spiritual Realm Walker","now","2026-09-03","Ongoing","—","A man walks between the living world and a realm of spirits.",["Donghua","Fantasy","Comedy"],"Tencent Video",0,1],
["dh-guan","GuAn","now","2026-07-28","Ongoing","—","A puppet-master hero fights through a dark martial world.",["Donghua","Action","Dark fantasy"],"Youku",0,1],
["dh-oriental","Oriental Martial Academy","now","2026-07-16","Ongoing","—","Rival students battle at an academy of martial cultivators.",["Donghua","Action","Fantasy"],"Youku",0,1],
["dh-slay","Slay the Gods","now","2024-07-31","Season 2","—","Modern-day agents hunt gods and monsters threatening the city.",["Donghua","Action","Supernatural"],"Tencent Video",0,1],
["dh-walking","Walking the Way All Alone","now","2026-04-06","Finished","—","A lone swordsman's journey through a world of sects and dragons.",["Donghua","Fantasy","Adventure"],"bilibili",0,1],
["dh-evernight","Ever Night","now","2026-04-23","Finished","—","A soldier and his maid enter a world of cultivators and fate.",["Donghua","Fantasy","Adventure"],"bilibili",0,1],
["dh-choices","Way of Choices","now","2026-01-31","Finished","—","An orphan travels to the capital to defy his fate.",["Donghua","Fantasy","Adventure"],"iQiyi",0,1],
["dh-tgcf","Heaven Official's Blessing","now","2020-10-31","Season 2","—","A fallen god-prince ascends to heaven for the third time.",["Donghua","Fantasy","Supernatural"],"bilibili",0,1],
["dh-dragon","A Herbivorous Dragon of 5,000 Years Gets Unfairly Villainized","now","2022-07-30","Season 2","—","A gentle vegetarian dragon keeps getting mistaken for a villain.",["Donghua","Fantasy","Comedy"],"bilibili",0,1]
].map(a=>({id:a[0],title:a[1],sea:a[2],date:a[3],kind:a[4],studio:a[5],premise:a[6],genres:a[7],stream:a[8],lc:a[9],lib:!!a[10]}));

/* ---------- prefs: my list + 👍/👎 (database, fallback browser) ---------- */
/* watch: {id: episode number}, wat: {id: last-touched ISO time} — flat maps, because nested objects inside a map are not stored */
let P={list:{},rate:{},watch:{},wat:{},done:{},later:{}},sub=false;
const LA=id=>Object.prototype.hasOwnProperty.call(P.later,id);
const D=id=>Object.prototype.hasOwnProperty.call(P.done,id);
const W=id=>Object.prototype.hasOwnProperty.call(P.watch,id);
const epOf=id=>+P.watch[id]||0;
function fixWatch(){for(const k in P.watch){const v=P.watch[k];if(v&&typeof v==="object"){P.wat[k]=P.wat[k]||v.at||"";P.watch[k]=+v.ep||0}else P.watch[k]=+v||0}}
try{const x=JSON.parse(localStorage.getItem("hub_anime")||"null");if(x)P=Object.assign(P,x);P.wat=P.wat||{};P.watch=P.watch||{};P.done=P.done||{};P.later=P.later||{};fixWatch()}catch(e){}
const hasDB=()=>typeof DB!=="undefined"&&!!DB;
let lastSave="";
function savePrefs(){const at=new Date().toISOString();lastSave=at;try{localStorage.setItem("hub_anime",JSON.stringify(P))}catch(e){}
  if(hasDB())DB.doc("animeprefs/solo").set(JSON.parse(JSON.stringify({list:P.list,rate:P.rate,watch:P.watch,wat:P.wat,done:P.done,later:P.later,at}))).catch(()=>toastA("Couldn't save that — try again."))}
/* a snapshot older than our last local save is ignored, so a tap never flips back */
function subPrefs(){if(sub||!hasDB())return;sub=true;DB.doc("animeprefs/solo").onSnapshot(d=>{if(!d.exists)return;/* snapshot data is read-only: copy it, or later taps silently do nothing */const x=JSON.parse(JSON.stringify(d.data()||{}));
  if(lastSave&&(!x.at||String(x.at)<lastSave))return;
  P.list=x.list||{};P.rate=x.rate||{};P.watch=x.watch||{};P.wat=x.wat||{};P.done=x.done||{};P.later=x.later||{};fixWatch();if(window.HUB&&HUB.view==="anime"){render();if(S.open)detail(S.open)}homeRefresh()},()=>{})}

/* ---------- posters: your own uploads (doc animeposters/<id> {img}) ---------- */
let POST={},psub=false,bulk=false;
function subPosters(){if(psub||!hasDB())return;psub=true;DB.collection("animeposters").onSnapshot(snap=>{const o={};snap.docs.forEach(d=>{if(d.exists){const x=d.data();if(x&&typeof x.img==="string"&&x.img.startsWith("/_blob/"))o[d.id]=x.img}});POST=o;if(window.HUB&&HUB.view==="anime"){render();if(S.open)detail(S.open)}homeRefresh()},()=>{})}
async function upOne(id,file){const a=await window.claude.use("assets");if(!a)throw 0;const r=await a.upload(file);await DB.doc("animeposters/"+id).set({img:r.url,at:new Date().toISOString()})}
function pickPoster(id){if(!hasDB()){toastA("Open this page in Claude to add posters.");return}const f=document.createElement("input");f.type="file";f.accept="image/*";
  f.onchange=async()=>{const file=f.files&&f.files[0];if(!file)return;if(file.size>15e6){toastA("Picture too big (max 15 MB).");return}toastA("Uploading poster…");try{await upOne(id,file);toastA("Poster added")}catch(e){toastA("Couldn't upload. Try again.")}};f.click()}
function bulkPosters(){if(!hasDB()){toastA("Open this page in Claude to add posters.");return}const f=document.createElement("input");f.type="file";f.accept="image/*";f.multiple=true;f.onchange=()=>{const fs=Array.from(f.files||[]);if(fs.length)runBulk(fs)};f.click()}
async function runBulk(files){if(bulk)return;bulk=true;let sample=null;try{sample=await window.claude.use("sample")}catch(e){}
  const caps=sample?await sample.limits().catch(()=>null):null;const st=$("an-bulk");let ok=0,miss=[];
  const names=L.map(a=>a.id+" = "+a.title);
  for(let i=0;i<files.length;i++){const file=files[i];let id=null;
    if(st)st.textContent="🔎 Poster "+(i+1)+" / "+files.length+" — reading the title…";
    if(caps&&caps.images){try{const r=await sample.json([{role:"user",content:"This picture is an anime poster or key visual. Read the series title on it and match it to exactly one entry in this list (id = title). Answer only JSON {\"id\": \"<id from the list or null>\"}.\nList:\n"+names.join("\n")}],{images:[file],modelTier:"quick",cache:false});if(r&&L.some(a=>a.id===r.id))id=r.id}catch(e){}}
    if(!id){miss.push(file.name);continue}
    try{if(st)st.textContent="⬆️ Poster "+(i+1)+" / "+files.length+" — uploading…";await upOne(id,file);ok++}catch(e){miss.push(file.name)}}
  bulk=false;if(st)st.textContent="";toastA(ok+" poster"+(ok===1?"":"s")+" added"+(miss.length?" · couldn't match "+miss.length+" — add those from the anime's details":""))}
/* ---------- your own anime (added by hand): collection animecustom/<id> ---------- */
let csub=false;
function subCustom(){if(csub||!hasDB())return;csub=true;DB.collection("animecustom").onSnapshot(snap=>{
  for(let i=L.length-1;i>=0;i--)if(L[i].custom)L.splice(i,1);
  snap.docs.forEach(d=>{if(!d.exists)return;const x=JSON.parse(JSON.stringify(d.data()||{}));if(!x.title)return;
    L.push({id:d.id,title:String(x.title),sea:SEAS[x.sea]?x.sea:"now",date:x.date||new Date().toISOString().slice(0,7),kind:x.kind||"Added by me",studio:x.studio||"",premise:x.premise||"",genres:Array.isArray(x.genres)&&x.genres.length?x.genres:["Anime"],stream:x.stream||"",lc:0,lib:true,custom:true})});
  if(window.HUB&&HUB.view==="anime"){keepRender();if(S.open)detail(S.open)}homeRefresh()},()=>{})}
const GEN=["Isekai","Action","Fantasy","Comedy","Dark fantasy","Magic","Game world","OP hero","Adventure","Supernatural","Martial arts","Romance","Sci-fi","Donghua"];
function addForm(id){if(!hasDB()){toastA("Not ready yet — try again in a second.");return}
  const a=id?L.find(x=>x.id===id&&x.custom):null;let d=$("an-add");
  if(!d){d=document.createElement("div");d.id="an-add";d.className="adlg";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","Add anime");d.onclick=e=>{if(e.target===d)d.hidden=true};document.body.append(d)}
  const g=a?a.genres:[];
  d.innerHTML='<form class="adbox aform"><button type="button" class="ad-x" data-aaddx aria-label="Close">✕</button><h2>'+(a?'Edit anime':'Add an anime')+'</h2>'
   +'<label>Title *<input name="title" required maxlength="120" value="'+hx(a?a.title:"")+'" placeholder="e.g. Solo Leveling Season 3"></label>'
   +'<div class="af2"><label>When<select name="sea">'+Object.keys(SEAS).map(k=>'<option value="'+k+'"'+((a?a.sea:"now")===k?' selected':'')+'>'+SEAS[k]+'</option>').join("")+'</select></label>'
   +'<label>Start date<input name="date" type="date" value="'+hx(a&&/^\d{4}-\d{2}-\d{2}$/.test(a.date)?a.date:"")+'"></label></div>'
   +'<div class="af2"><label>Type<input name="kind" maxlength="40" value="'+hx(a?a.kind:"")+'" placeholder="New / Season 2…"></label>'
   +'<label>Where to watch<input name="stream" maxlength="40" value="'+hx(a?a.stream:"")+'" placeholder="Crunchyroll, Netflix…"></label></div>'
   +'<label>Studio<input name="studio" maxlength="60" value="'+hx(a?a.studio:"")+'"></label>'
   +'<label>Short description<textarea name="premise" rows="2" maxlength="300">'+hx(a?a.premise:"")+'</textarea></label>'
   +'<fieldset><legend>Genres</legend><div class="achips">'+GEN.map(x=>'<label class="agc"><input type="checkbox" name="g" value="'+hx(x)+'"'+(g.includes(x)?' checked':'')+'><span>'+hx(x)+'</span></label>').join("")+'</div></fieldset>'
   +(a?'':'<fieldset><legend>Put it in</legend><div class="achips"><label class="agc"><input type="radio" name="put" value="watch" checked><span>▶ Watching now</span></label><label class="agc"><input type="radio" name="put" value="later"><span>🕒 Will watch</span></label><label class="agc"><input type="radio" name="put" value="list"><span>♥ My list</span></label><label class="agc"><input type="radio" name="put" value=""><span>Nothing</span></label></div></fieldset>')
   +'<label>Poster (optional)<input name="poster" type="file" accept="image/*"></label>'
   +'<div class="ad-act">'+(a?'<button type="button" class="abtn" data-adel="'+a.id+'">🗑 Delete</button>':'')+'<button type="submit" class="abtn pri">'+(a?'Save':'+ Add anime')+'</button></div></form>';
  const f=d.querySelector("form");
  d.querySelector("[data-aaddx]").onclick=()=>{d.hidden=true};
  const del=d.querySelector("[data-adel]");if(del)del.onclick=async()=>{if(!confirm("Delete "+a.title+"?"))return;try{await DB.doc("animecustom/"+a.id).delete();["watch","wat","later","done","list","rate"].forEach(k=>delete P[k][a.id]);savePrefs();d.hidden=true;close();toastA("Deleted: "+a.title)}catch(e){toastA("Couldn't delete. Try again.")}};
  f.onsubmit=async ev=>{ev.preventDefault();const fd=new FormData(f);const title=String(fd.get("title")||"").trim();if(!title)return;
    const nid=a?a.id:"my-"+(title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"anime")+"-"+Date.now().toString(36);
    const date=String(fd.get("date")||"");
    const doc={title,sea:String(fd.get("sea")||"now"),date:date||(a?a.date:new Date().toISOString().slice(0,7)),kind:String(fd.get("kind")||"").trim()||"Added by me",stream:String(fd.get("stream")||"").trim(),studio:String(fd.get("studio")||"").trim(),premise:String(fd.get("premise")||"").trim(),genres:fd.getAll("g").map(String),at:new Date().toISOString()};
    const btn=f.querySelector("[type=submit]");btn.disabled=true;
    try{await DB.doc("animecustom/"+nid).set(doc);
      const pf=fd.get("poster");if(pf&&pf.size){if(pf.size>15e6)toastA("Poster too big (max 15 MB) — skipped.");else{try{await upOne(nid,pf)}catch(e){toastA("Saved, but the poster didn't upload.")}}}
      if(!a){const put=String(fd.get("put")||""),now=new Date().toISOString();if(put==="watch"){P.watch[nid]=0;P.wat[nid]=now}else if(put==="later")P.later[nid]=now;else if(put==="list")P.list[nid]=true;if(put)savePrefs()}
      d.hidden=true;if(a&&S.open===a.id)detail(a.id);toastA((a?"Saved: ":"Added: ")+title)}
    catch(e){toastA("Couldn't save. Try again.");btn.disabled=false}};
  d.hidden=false;setTimeout(()=>{const t=f.querySelector("[name=title]");if(t)t.focus()},50)}

/* when the episode data was last updated (doc meta/anime, written by the app's GitHub automation) */
let AMETA=null,msub=false;
function subMeta(){if(msub||!hasDB())return;msub=true;DB.doc("meta/anime").onSnapshot(d=>{AMETA=d.exists?JSON.parse(JSON.stringify(d.data()||{})):null;showUpd()},()=>{})}
function showUpd(){const h=document.querySelector("#v-anime .an-head");if(!h)return;let s=h.querySelector(".an-upd");
  const u=AMETA&&AMETA.updated?new Date(AMETA.updated):null;
  if(!u||isNaN(u)){if(s)s.remove();return}
  if(!s){s=document.createElement("span");s.className="an-upd";h.append(s)}
  s.textContent="Episodes updated "+u.getDate()+" "+MON[u.getMonth()]+", "+String(u.getHours()).padStart(2,"0")+":"+String(u.getMinutes()).padStart(2,"0")}
let INFO={},isub=false;
function subInfo(){if(isub||!hasDB())return;isub=true;DB.collection("animeinfo").onSnapshot(snap=>{const o={};snap.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()||{}});INFO=o;if(window.HUB&&HUB.view==="anime")render();if(S.open)detail(S.open);homeRefresh()},()=>{})}
let hrT=null;function homeRefresh(){if(!window.HUB||HUB.view!=="home")return;clearTimeout(hrT);hrT=setTimeout(()=>HUB.renderHome(),150)}
function toastA(m){if(typeof toast==="function")toast(m);else console.log(m)}

/* ---------- state ---------- */
const S={sea:"all",g:"all",q:"",only:"all",open:"",sel:null,page:null};
try{const x=JSON.parse(localStorage.getItem("hub_anime_ui")||"null");if(x){S.sea=x.sea||"all";S.g=x.g||"all"}}catch(e){}
const saveUi=()=>{try{localStorage.setItem("hub_anime_ui",JSON.stringify({sea:S.sea,g:S.g}))}catch(e){}};

/* ---------- helpers ---------- */
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function fmt(d){const p=d.split("-");if(p.length===1)return p[0];if(p.length===2)return MON[+p[1]-1]+" "+p[0];return (+p[2])+" "+MON[+p[1]-1]+" "+p[0]}
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
const PAL=[["#ff6a00","#2a0d00"],["#e4335a","#1c0610"],["#7b5cff","#0f0a26"],["#00b3a4","#021b1a"],["#ffb300","#241500"],["#3f8cff","#04122b"],["#c13cff","#1a0626"],["#ff4d2e","#1f0703"]];
function score(a){if(P.rate[a.id]===-1)return 0;let s=60;const g=a.genres.join(" ").toLowerCase();
  if(a.lib)s+=30;if(/isekai/.test(g))s+=12;if(/action/.test(g))s+=8;if(/fantasy|magic/.test(g))s+=7;if(/op hero|game world/.test(g))s+=6;if(/comedy/.test(g))s+=3;if(P.rate[a.id]===1)s+=10;return Math.min(99,s)}
function cover(a){const c=PAL[hash(a.id)%PAL.length];const pic=POST[a.id]||(INFO[a.id]&&/^https:\/\/image\.tmdb\.org\//.test(INFO[a.id].poster||"")?INFO[a.id].poster:"");if(pic)return '<div class="ac-art has-img"><img src="'+hx(pic)+'" alt="" loading="lazy"><span class="ac-kind">'+hx(a.kind)+'</span>'+(a.lib?'<span class="ac-lib">In your library</span>':'')+'</div>';const short=a.title.replace(/\s*[:(].*$/,"");
  return '<div class="ac-art" style="--c1:'+c[0]+';--c2:'+c[1]+'"><span class="ac-kind">'+hx(a.kind)+'</span><b>'+hx(short)+'</b>'+(a.lib?'<span class="ac-lib">In your library</span>':'')+'</div>'}
function visible(){const q=S.q.toLowerCase();return L.filter(a=>(S.sea==="all"||a.sea===S.sea)&&(S.g==="all"||a.genres.some(x=>x.toLowerCase().includes(S.g)))&&(S.only!=="list"||P.list[a.id])&&(S.only!=="watch"||W(a.id))&&(S.only!=="done"||D(a.id))&&(S.only!=="later"||LA(a.id))&&(S.only!=="lib"||a.lib)&&(!q||(a.title+" "+a.premise+" "+a.studio+" "+a.genres.join(" ")).toLowerCase().includes(q))&&(S.only==="hidden"?P.rate[a.id]===-1:P.rate[a.id]!==-1))}
/* episodes (TMDB): lastEp {n,d}, nextEp {n,d}, eps [[n,date]], epsTotal */
const TODAY=()=>new Date().toISOString().slice(0,10);
const daysAgo=d=>Math.round((Date.parse(TODAY())-Date.parse(d))/864e5);
const short=d=>{const p=String(d||"").split("-");return p.length===3?(+p[2])+" "+MON[+p[1]-1]:fmt(d||"")};
function epInfo(id){const i=INFO[id]||{};const today=TODAY();let last=i.lastEp||null,next=i.nextEp||null;
  if(Array.isArray(i.eps)&&i.eps.length){const aired=i.eps.filter(e=>e[1]&&e[1]<=today);if(aired.length){const e=aired[aired.length-1];if(!last||e[0]>=last.n)last={n:e[0],d:e[1]}}const up=i.eps.find(e=>e[1]&&e[1]>today);next=up?{n:up[0],d:up[1]}:(next&&next.d>today?next:null)}
  return {last,next,total:i.epsTotal||0,eps:Array.isArray(i.eps)?i.eps:[]}}
const QI={watch:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',later:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',list:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>'};
const QL={watch:"Watching now",later:"Will watch",list:"My list"};
function qOn(k,id){return k==="watch"?W(id):k==="later"?LA(id):!!P.list[id]}
function qbtns(a){const hid=P.rate[a.id]===-1;if(hid)return '<div class="ac-qs"><button type="button" class="ac-q q-back" data-aqhide="'+a.id+'" title="Bring back" aria-label="Bring back: '+hx(a.title)+'">↺</button></div>';return '<div class="ac-qs">'+["watch","later","list"].map(k=>{const on=qOn(k,a.id);return '<button type="button" class="ac-q q-'+k+(on?' on':'')+'" data-aq="'+k+'" data-id="'+a.id+'" aria-pressed="'+on+'" title="'+(on?'In '+QL[k]+' — tap to remove':'Add to '+QL[k])+'" aria-label="'+(on?'Remove from ':'Add to ')+QL[k]+': '+hx(a.title)+'">'+QI[k]+'</button>'}).join("")+'<button type="button" class="ac-q q-hide" data-aqhide="'+a.id+'" title="Remove — I don\'t watch this" aria-label="Remove: '+hx(a.title)+'">✕</button></div>'}
function card(a){const on=!!P.list[a.id];const pick=S.sel&&S.sel[a.id];const w=W(a.id);const e=epInfo(a.id);
  const fresh=e.last&&e.last.d&&daysAgo(e.last.d)<=7;const behind=w&&e.last&&e.last.n>epOf(a.id)?e.last.n-epOf(a.id):0;
  const meta=D(a.id)&&!w?'<b class="ac-done">✓ Watched '+hx(short(String(P.done[a.id]).slice(0,10)))+'</b>':w?'<b class="ac-ep">▶ Ep '+epOf(a.id)+(e.last?' / '+e.last.n:'')+'</b>'+(behind?' · <b class="ac-new">'+behind+' new</b>':'')
    :e.last?'<b class="'+(fresh?'ac-new':'ac-ep2')+'">Ep '+e.last.n+' out '+hx(short(e.last.d))+'</b>':e.next?'Ep '+e.next.n+' on '+hx(short(e.next.d)):hx(fmt(a.date))+(a.stream?' · '+hx(a.stream):'');
  return '<div class="acw"><button type="button" class="acard'+(S.sel?' selmode':'')+(pick?' picked':'')+'" data-an="'+a.id+'" aria-label="'+hx(a.title)+'"'+(S.sel?' aria-pressed="'+!!pick+'"':'')+'>'+(S.sel?'<span class="ac-pick" aria-hidden="true">'+(pick?'✓':'')+'</span>':'')+cover(a)+(fresh&&!S.sel?'<span class="ac-flag">NEW EP</span>':'')+'<span class="ac-t">'+(on?'<i class="ac-hrt" aria-label="In my list">♥</i> ':'')+hx(a.title)+'</span><span class="ac-m">'+meta+'</span></button>'+(w&&!S.sel?'<div class="ac-epc"><button type="button" data-aepq="'+a.id+'" data-d="-1" aria-label="One episode back">−</button><select data-aeps="'+a.id+'" aria-label="Episode you watched up to: '+hx(a.title)+'">'+epOptions(a,true)+'</select><button type="button" data-aepq="'+a.id+'" data-d="1" aria-label="Next episode">+</button></div>':'')+(S.sel?'':qbtns(a))+'</div>'}
function row(title,list,sub){if(!list.length)return"";return '<section class="arow"><h2>'+hx(title)+(sub?'<small>'+hx(sub)+'</small>':'')+'</h2><div class="arail">'+list.map(card).join("")+'</div></section>'}

/* ---------- list pages (own page per list, with back) ---------- */
const PG={watch:{t:"Watching now",i:"▶",sub:"Shows you're watching right now",e:'You\'re not watching anything yet. Open an anime and tap <b>▶ I\'m watching this</b>.'},
  later:{t:"Will watch",i:"🕒",sub:"Saved for later",e:"Nothing saved for later yet. Tap the clock on any poster."},
  list:{t:"My list",i:"♥",sub:"Your favourites",e:"Your list is empty. Tap ♡ on any anime to add it."},
  done:{t:"Watched",i:"✓",sub:"Shows you finished",e:'Nothing marked as watched yet. Open a show and tap <b>✓ Finished</b>.'}};
function inPage(k,a){return P.rate[a.id]!==-1&&(k==="watch"?W(a.id):k==="later"?LA(a.id):k==="done"?D(a.id)&&!W(a.id):!!P.list[a.id])}
function pageList(k){const v=L.filter(a=>inPage(k,a));const t=o=>String(o||"");
  if(k==="watch")return v.sort((a,b)=>t(P.wat[b.id]).localeCompare(t(P.wat[a.id])));
  if(k==="later")return v.sort((a,b)=>t(P.later[b.id]).localeCompare(t(P.later[a.id])));
  if(k==="done")return v.sort((a,b)=>t(P.done[b.id]).localeCompare(t(P.done[a.id])));
  return v.sort((a,b)=>a.date.localeCompare(b.date))}
function pageTiles(){return '<nav class="apg-tiles" aria-label="My anime lists">'+Object.keys(PG).map(k=>{const n=pageList(k).length;
  return '<button type="button" class="apg-tile t-'+k+'" data-apage="'+k+'"><i aria-hidden="true">'+PG[k].i+'</i><b>'+PG[k].t+'</b><span>'+n+' show'+(n===1?'':'s')+'</span></button>'}).join("")+'</nav>'}
function renderPage(){const k=S.page,pg=PG[k],v=pageList(k);$("an-tools").innerHTML="";
  $("an-body").innerHTML='<div class="apg"><button type="button" class="apg-back" data-aback>‹ Anime Radar</button>'
   +'<header class="apg-head t-'+k+'"><i aria-hidden="true">'+pg.i+'</i><div><h2>'+pg.t+'</h2><p>'+v.length+' show'+(v.length===1?'':'s')+' · '+pg.sub+'</p></div></header>'
   +(v.length?'<div class="agrid apg-grid">'+v.map(card).join("")+'</div>':'<div class="aempty">'+pg.e+'</div>')+'</div>'}
function openPage(k){if(!PG[k])return;const was=S.page;S.page=k;S.sel=null;
  try{if(!was)history.pushState({ap:k},"",location.hash||"#anime");else history.replaceState({ap:k},"",location.hash||"#anime")}catch(e){}
  render();window.scrollTo(0,0)}
function closePage(){if(!S.page)return;S.page=null;render();window.scrollTo(0,0)}
window.addEventListener("popstate",()=>{if(S.page&&!(history.state&&history.state.ap)){S.page=null;render();window.scrollTo(0,0)}});
document.addEventListener("click",e=>{if(S.page&&e.target.closest("[data-go]"))S.page=null},true);

/* ---------- render ---------- */
function render(){subPrefs();subPosters();subInfo();subCustom();subMeta();showUpd();
  if(["watch","later","done","list"].includes(S.only))S.only="all";
  if(S.page){renderPage();return}
  const v=visible();
  const tools=$("an-tools");
  /* phones: compact drop-downs instead of three rows of chips */
  const compact=window.matchMedia&&matchMedia("(max-width:760px)").matches;
  const chip=(k,cur,opts,lbl)=>compact?'<label class="asel'+(cur!=="all"?' on':'')+'"><span>'+lbl+'</span><select data-afs="'+k+'" aria-label="'+lbl+'">'+opts.map(o=>'<option value="'+o[0]+'"'+(cur===o[0]?' selected':'')+'>'+o[1]+'</option>').join("")+'</select></label>'
    :'<div class="achips">'+opts.map(o=>'<button type="button" data-af="'+k+'" data-v="'+o[0]+'" aria-pressed="'+(cur===o[0])+'">'+o[1]+'</button>').join("")+'</div>';
  tools.innerHTML=(compact?'<div class="aselrow">':'')+chip("sea",S.sea,[["all","All"],["now","Airing now"],["w27","Winter 2027"],["s27","Spring 2027"],["su27","Summer 2027"]],"Season")
   +chip("g",S.g,[["all","All genres"],["isekai","Isekai"],["action","Action"],["fantasy","Fantasy"],["comedy","Comedy"],["dark","Dark fantasy"],["donghua","Donghua"]],"Genre")
   +chip("only",S.only,[["all","Everything"],["lib","My shows' new seasons"],["hidden","✕ Removed"+(Object.keys(P.rate).filter(k=>P.rate[k]===-1).length?" ("+Object.keys(P.rate).filter(k=>P.rate[k]===-1).length+")":"")]],"Show")+(compact?'</div>':'')
   +'<button type="button" class="abtn sm" data-aadd>'+(compact?'+ Add':'+ Add anime')+'</button>'+'<button type="button" class="abtn sm'+(S.sel?' on':'')+'" data-asel>'+(S.sel?'✕ Cancel':(compact?'☑ Select':'☑ Select shows to watch'))+'</button><button type="button" class="abtn sm" data-abulk>📷 Upload posters</button><span id="an-bulk" class="abulk" role="status"></span>'+'<input class="aq" id="an-q" type="search" placeholder="Search anime, studio, genre…" value="'+hx(S.q)+'" aria-label="Search anime">';
  const body=$("an-body");
  if(!v.length){body.innerHTML=pageTiles()+'<div class="aempty">'+(S.only==="hidden"?'Nothing removed. Tap ✕ on a poster to remove a show you don\'t watch.':S.only==="later"?'Nothing saved for later yet. Tap the clock on any poster.':S.only==="done"?'Nothing marked as watched yet. Open a show and tap <b>✓ Finished</b>.':S.only==="watch"?'You\'re not watching anything yet. Open an anime and tap <b>▶ I\'m watching this</b>.':'Nothing matches — try another filter.')+'</div>';return}
  const top=v.slice().sort((a,b)=>score(b)-score(a))[0];
  const hero='<div class="ahero" style="--c1:'+PAL[hash(top.id)%PAL.length][0]+'"><div class="ah-txt"><span class="ah-tag">Top pick for you · '+score(top)+'% match</span><h2>'+hx(top.title)+'</h2><p>'+hx(top.premise)+'</p><p class="ah-meta">'+hx(SEAS[top.sea])+' · '+hx(fmt(top.date))+' · '+hx(top.kind)+(top.stream?' · '+hx(top.stream):'')+'</p><div class="ah-act"><button type="button" class="abtn pri" data-an="'+top.id+'">▶ Details</button><button type="button" class="abtn" data-alist="'+top.id+'">'+(P.list[top.id]?'♥ In my list':'♡ Add to my list')+'</button></div></div>'+cover(top)+'</div>';
  let rows="";
  if(S.sea==="all"&&S.only==="all"&&!S.q){
    rows+=row("Continue watching",v.filter(a=>W(a.id)).sort((a,b)=>String(P.wat[b.id]||"").localeCompare(String(P.wat[a.id]||""))),"your shows right now");
    rows+=row("New episodes this week",v.filter(a=>{const e=epInfo(a.id);return e.last&&e.last.d&&daysAgo(e.last.d)<=7}).sort((a,b)=>epInfo(b.id).last.d.localeCompare(epInfo(a.id).last.d)),"just came out");
    rows+=row("New seasons of shows you watch",v.filter(a=>a.lib).sort((a,b)=>a.date.localeCompare(b.date)),"from your library");
    rows+=row("Recommended for you",v.filter(a=>!a.lib).sort((a,b)=>score(b)-score(a)).slice(0,14),"isekai, action & fantasy picks");
    for(const k of ["now","w27","s27","su27"])rows+=row(SEAS[k],v.filter(a=>a.sea===k).sort((a,b)=>a.date.localeCompare(b.date)))}
  else rows='<section class="arow"><h2>'+v.length+' anime</h2><div class="agrid">'+v.sort((a,b)=>a.date.localeCompare(b.date)).map(card).join("")+'</div></section>';
  const n=S.sel?Object.keys(S.sel).length:0;
  const selbar=S.sel?'<div class="aselbar" role="status"><b>'+n+' selected</b><span>Tap the shows you\'re watching</span><button type="button" class="abtn pri" data-aselgo'+(n?'':' disabled')+'>▶ Add to Watching now</button><button type="button" class="abtn" data-asel>Cancel</button></div>':'';
  body.innerHTML=selbar+(S.sel?'':pageTiles()+hero)+rows+'<p class="afoot">Lists from LiveChart and anime.digital season charts (Dec 2026). Picked for isekai, shonen action & fantasy. 👎 hides a show. Posters from TMDB; add or replace any with 📷.</p><p class="afoot tmdb">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>'}
function detail(id){const a=L.find(x=>x.id===id);if(!a)return;subInfo();subPosters();let d=$("an-dlg");
  if(!d){d=document.createElement("div");d.id="an-dlg";d.className="adlg";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.onclick=e=>{if(e.target===d)close()};document.body.append(d)}
  const r=P.rate[a.id]||0;
  const inf=INFO[a.id]||{};const desc=(inf.overview||"").trim();const tr=/^[\w-]{6,20}$/.test(inf.trailer||"")?"https://www.youtube.com/watch?v="+inf.trailer:"https://www.youtube.com/results?search_query="+encodeURIComponent(a.title.replace(/[:…]/g," ")+" anime trailer");
  d.innerHTML='<div class="adbox">'+cover(a)+'<div class="ad-txt"><button type="button" class="ad-x" aria-label="Close">✕</button><span class="ah-tag">'+score(a)+'% match'+(a.lib?' · in your library':'')+(inf.rating?' · ★ '+(+inf.rating).toFixed(1)+' on TMDB':'')+'</span><h2>'+hx(a.title)+'</h2><p class="ah-meta">'+hx(SEAS[a.sea])+' · starts '+hx(fmt(a.date))+' · '+hx(a.kind)+(a.studio?' · '+hx(a.studio):'')+'</p><a class="abtn pri ad-tr" href="'+hx(tr)+'" target="_blank" rel="noopener">▶ '+(inf.trailer?'Watch trailer':'Find trailer')+'</a>'+(inf.trailerName?'<small class="ad-trn">'+hx(inf.trailerName)+' · opens YouTube</small>':'')+''+((desc||a.premise)?'<h3 class="ad-h">Story</h3><p class="ad-desc">'+hx(desc||a.premise)+'</p>':'')+(desc?'<small class="ad-src">Description: TMDB</small>':'')+'<div class="ad-g">'+a.genres.map(g=>'<span>'+hx(g)+'</span>').join("")+'</div><p class="ah-meta">Where to watch: <b>'+hx(a.stream||"not announced yet")+'</b></p>'+epBlock(a)+'<div class="ah-act">'+(W(a.id)?'<span class="ad-ep"><button type="button" class="abtn sq" data-aep="'+a.id+'" data-d="-1" aria-label="Previous episode">−</button><b>Episode '+epOf(a.id)+'</b><button type="button" class="abtn sq" data-aep="'+a.id+'" data-d="1" aria-label="Next episode">+</button></span><button type="button" class="abtn pri" data-adone="'+a.id+'">✓ Finished</button><button type="button" class="abtn" data-awatch="'+a.id+'">Stop watching</button>':D(a.id)?'<span class="ac-done ad-done">✓ Watched '+hx(short(String(P.done[a.id]).slice(0,10)))+'</span><button type="button" class="abtn" data-aundone="'+a.id+'">Watch again</button>':'<button type="button" class="abtn pri" data-awatch="'+a.id+'">▶ I\'m watching this</button><button type="button" class="abtn" data-adone="'+a.id+'">✓ Already watched</button>')+'</div><div class="ah-act"><button type="button" class="abtn'+(LA(a.id)?' on':'')+'" data-aq="later" data-id="'+a.id+'">🕒 '+(LA(a.id)?'In Will watch':'Will watch')+'</button><button type="button" class="abtn" data-alist="'+a.id+'">'+(P.list[a.id]?'♥ In my list':'♡ Add to my list')+'</button><button type="button" class="abtn'+(r===1?' on':'')+'" data-arate="'+a.id+'" data-r="1" aria-pressed="'+(r===1)+'">👍</button><button type="button" class="abtn'+(r===-1?' on':'')+'" data-arate="'+a.id+'" data-r="-1" aria-pressed="'+(r===-1)+'" title="Not for me — hides it">👎</button></div><div class="ah-act"><button type="button" class="abtn" data-apost="'+a.id+'">📷 '+(POST[a.id]?'Replace poster':'Add poster')+'</button>'+(a.custom?'<button type="button" class="abtn" data-aedit="'+a.id+'">✏ Edit</button>':'')+''+(inf.tmdb?'<a class="abtn" href="'+hx(inf.tmdb)+'" target="_blank" rel="noopener">TMDB ↗</a>':'')+(a.lc?'<a class="abtn" href="'+LC+a.lc+'" target="_blank" rel="noopener">Info ↗</a>':'')+'</div></div></div>';
  d.querySelector(".ad-x").onclick=close;d.hidden=false;S.open=id;document.body.classList.add("adlg-open")}
function epOptions(a,compact){const e=epInfo(a.id);const aired=e.last?e.last.n:0;const first=e.eps.length?e.eps[0][0]:1;const max=Math.max(e.eps.length?e.eps[e.eps.length-1][0]:0,aired,epOf(a.id),first+11);
  let o='<option value="0"'+(epOf(a.id)===0?' selected':'')+'>'+(compact?'Not started':'Not started')+'</option>';
  for(let n=first;n<=max;n++){const d=(e.eps.find(x=>x[0]===n)||[])[1]||"";o+='<option value="'+n+'"'+(n===epOf(a.id)?' selected':'')+'>'+(compact?'Ep '+n+(n>aired&&d?' (soon)':''):'Watched up to episode '+n+(d?' ('+short(d)+(n>aired?', not out yet':'')+')':''))+'</option>'}
  return o}
function epBlock(a){const e=epInfo(a.id);const w=W(a.id);let h='<div class="ad-eps">';
  h+='<div class="ad-epl">'+(e.last?'<span><b>Latest:</b> Episode '+e.last.n+' · '+hx(short(e.last.d))+(daysAgo(e.last.d)<=7?' <i class="ac-new">NEW</i>':'')+'</span>':'<span><b>Latest:</b> not out yet</span>')+(e.next?'<span><b>Next:</b> Episode '+e.next.n+' · '+hx(short(e.next.d))+'</span>':'')+(e.total>1?'<span>'+e.total+' episodes this season</span>':'')+'</div>';
  if(w){const o=epOptions(a,false);
    h+='<label class="ad-pick"><span>Where are you?</span><select data-aeps="'+a.id+'">'+o+'</select></label>'}
  return h+'</div>'}
function keepRender(){const y=window.scrollY,rails=[...document.querySelectorAll(".arail")].map(r=>r.scrollLeft);render();window.scrollTo(0,y);document.querySelectorAll(".arail").forEach((r,i)=>{r.scrollLeft=rails[i]||0})}
function close(){const d=$("an-dlg");if(d)d.hidden=true;S.open="";document.body.classList.remove("adlg-open")}
document.addEventListener("click",e=>{
  const pgb=e.target.closest("[data-apage]");if(pgb){openPage(pgb.dataset.apage);return}
  if(e.target.closest("[data-aback]")){if(history.state&&history.state.ap)history.back();else closePage();return}
  if(e.target.closest("[data-abulk]")){bulkPosters();return}
  if(e.target.closest("[data-aadd]")){addForm(null);return}
  const ed=e.target.closest("[data-aedit]");if(ed){addForm(ed.dataset.aedit);return}
  const ap=e.target.closest("[data-apost]");if(ap){pickPoster(ap.dataset.apost);return}
  const f=e.target.closest("[data-af]");if(f){S[f.dataset.af]=f.dataset.v;saveUi();render();return}
  const wa=e.target.closest("[data-awatch]");if(wa){const id=wa.dataset.awatch,t=(L.find(x=>x.id===id)||{}).title||"";
    if(W(id)){delete P.watch[id];delete P.wat[id];savePrefs();detail(id);render();toastA("Removed from Watching now");return}
    P.watch[id]=0;P.wat[id]=new Date().toISOString();delete P.later[id];savePrefs();close();openPage("watch");toastA("▶ "+t+" added to Watching now");return}
  const dn=e.target.closest("[data-adone]");if(dn){const id=dn.dataset.adone,t=(L.find(x=>x.id===id)||{}).title||"";P.done[id]=new Date().toISOString();delete P.watch[id];delete P.wat[id];savePrefs();close();keepRender();toastA("✓ "+t+" moved to Watched");return}
  const ud=e.target.closest("[data-aundone]");if(ud){const id=ud.dataset.aundone;delete P.done[id];P.watch[id]=0;P.wat[id]=new Date().toISOString();savePrefs();detail(id);keepRender();toastA("Back in Watching now");return}
  const eq=e.target.closest("[data-aepq]");if(eq){const id=eq.dataset.aepq;if(W(id)){P.watch[id]=Math.max(0,epOf(id)+(+eq.dataset.d));P.wat[id]=new Date().toISOString();savePrefs();keepRender();toastA("Episode "+epOf(id)+" saved")}return}
  const qh=e.target.closest("[data-aqhide]");if(qh){const id=qh.dataset.aqhide,t=(L.find(x=>x.id===id)||{}).title||"";
    if(P.rate[id]===-1){delete P.rate[id];savePrefs();keepRender();toastA("Back: "+t);return}
    const was={w:W(id)?P.watch[id]:undefined,wat:P.wat[id],la:P.later[id],li:P.list[id],r:P.rate[id]};
    P.rate[id]=-1;delete P.watch[id];delete P.wat[id];delete P.later[id];delete P.list[id];savePrefs();keepRender();
    const undo=()=>{delete P.rate[id];if(was.r!==undefined)P.rate[id]=was.r;if(was.w!==undefined){P.watch[id]=was.w;P.wat[id]=was.wat}if(was.la)P.later[id]=was.la;if(was.li)P.list[id]=was.li;savePrefs();keepRender()};
    if(typeof toast==="function")toast("Removed: "+t,undo);else toastA("Removed: "+t);return}
  const qq=e.target.closest("[data-aq]");if(qq){const k=qq.dataset.aq,id=qq.dataset.id,t=(L.find(x=>x.id===id)||{}).title||"",on=qOn(k,id),now=new Date().toISOString();
    if(k==="watch"){if(on){delete P.watch[id];delete P.wat[id]}else{P.watch[id]=0;P.wat[id]=now;delete P.later[id];delete P.done[id]}}
    else if(k==="later"){if(on)delete P.later[id];else{P.later[id]=now;delete P.watch[id];delete P.wat[id]}}
    else{if(on)delete P.list[id];else P.list[id]=true}
    savePrefs();if(S.open===id)detail(id);keepRender();toastA((on?"Removed from ":"Added to ")+QL[k]+(t?": "+t:""));return}
  const q=e.target.closest("[data-awq]");if(q){const id=q.dataset.awq,t=(L.find(x=>x.id===id)||{}).title||"";if(W(id)){delete P.watch[id];delete P.wat[id];toastA("Removed from Watching now")}else{P.watch[id]=0;P.wat[id]=new Date().toISOString();toastA("▶ "+t+" added to Watching now")}savePrefs();const y=window.scrollY,rails=[...document.querySelectorAll(".arail")].map(r=>r.scrollLeft);render();window.scrollTo(0,y);document.querySelectorAll(".arail").forEach((r,i)=>{r.scrollLeft=rails[i]||0});return}
  const ep=e.target.closest("[data-aep]");if(ep){const id=ep.dataset.aep;if(W(id)){P.watch[id]=Math.max(0,epOf(id)+(+ep.dataset.d));P.wat[id]=new Date().toISOString();savePrefs();detail(id);render()}return}
  const li=e.target.closest("[data-alist]");if(li){const id=li.dataset.alist;if(P.list[id])delete P.list[id];else P.list[id]=true;savePrefs();if(S.open)detail(S.open);render();return}
  const rt=e.target.closest("[data-arate]");if(rt){const id=rt.dataset.arate,v=+rt.dataset.r;if(P.rate[id]===v)delete P.rate[id];else P.rate[id]=v;savePrefs();if(v===-1&&P.rate[id]===-1)close();else detail(id);render();return}
  if(e.target.closest("[data-asel]")){S.sel=S.sel?null:{};render();return}
  if(e.target.closest("[data-aselgo]")){const ids=Object.keys(S.sel||{});if(!ids.length)return;const now=new Date().toISOString();ids.forEach(id=>{if(!W(id)){P.watch[id]=0;P.wat[id]=now}});savePrefs();S.sel=null;openPage("watch");toastA(ids.length+" show"+(ids.length===1?"":"s")+" added to Watching now");return}
  const c=e.target.closest("[data-an]");if(c&&c.closest("#v-anime")){if(S.sel&&c.classList.contains("acard")){const id=c.dataset.an;if(S.sel[id])delete S.sel[id];else S.sel[id]=true;const y=window.scrollY,rails=[...document.querySelectorAll(".arail")].map(r=>r.scrollLeft);render();window.scrollTo(0,y);document.querySelectorAll(".arail").forEach((r,i)=>{r.scrollLeft=rails[i]||0});return}detail(c.dataset.an);return}
});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const ad=$("an-add");if(ad&&!ad.hidden){ad.hidden=true;return}if(S.open)close()});
document.addEventListener("change",e=>{const fs=e.target.closest&&e.target.closest("select[data-afs]");if(fs){S[fs.dataset.afs]=fs.value;saveUi();render();return}});
if(window.matchMedia){const mq=matchMedia("(max-width:760px)");const re=()=>{if(window.HUB&&HUB.view==="anime")keepRender()};mq.addEventListener?mq.addEventListener("change",re):mq.addListener(re)}
document.addEventListener("change",e=>{const sel=e.target.closest&&e.target.closest("select[data-aeps]");if(!sel)return;const id=sel.dataset.aeps;if(!W(id))return;P.watch[id]=+sel.value||0;P.wat[id]=new Date().toISOString();savePrefs();if(S.open===id)detail(id);keepRender();toastA(+sel.value?"Saved: watched up to episode "+sel.value:"Saved: not started")});
document.addEventListener("input",e=>{if(e.target.id==="an-q"){S.q=e.target.value;const pos=e.target.selectionStart;render();const q=$("an-q");if(q){q.focus();q.setSelectionRange(pos,pos)}}});
/* ---------- for the Home page: anime starting soon ---------- */
function prep(){subPrefs();subPosters();subInfo();subCustom()}
function startDay(a){const d=String(a.date||"");return d.length===4?d+"-01-01":d.length===7?d+"-01":d}
function soon(days){const t=TODAY(),lim=new Date(Date.now()+days*864e5).toISOString().slice(0,10);
  return L.filter(a=>P.rate[a.id]!==-1&&startDay(a)>t&&startDay(a)<=lim).sort((a,b)=>startDay(a).localeCompare(startDay(b))||score(b)-score(a))}
function pic(id){return POST[id]||(INFO[id]&&/^https:\/\/image\.tmdb\.org\//.test(INFO[id].poster||"")?INFO[id].poster:"")}
function open(id){if(window.HUB)HUB.go("anime");setTimeout(()=>detail(id),50)}
return {render,openPage,list:L,prep,soon,pic,open,startDay,mine:id=>W(id)||LA(id)||!!P.list[id]};
})();
