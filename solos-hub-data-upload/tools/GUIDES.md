# Solo's own guides (custom:true docs in the artifact collection "guides", any id except poe2 / gta6)

Doc fields set by the page: title, platform, notes (Solo's wishes — follow them), sections (list of keys), createdAt, refreshRequested.
Research the game with WebSearch / WebFetch (game wikis such as Fextralife, IGN, Game8, GameRant, PowerPyramid; PSNProfiles /
TrueAchievements for trophies; official sites). Write in your own words, short, in English. Never invent anything: if the game is
not out yet or something is unknown, say so in one short item.

Fill `content` = {key: [{title, text, tag?, code?}]} for EVERY key in `sections` (and only those):
- walkthrough: 8–15 entries in story order (chapter/area as title; key tips + what not to miss as text)
- beginner: 8–12 practical tips
- builds: 6–12 best builds; tag = tier (S/A/B); text = class, key skills/gear, why it is good (follow his notes, e.g. his class)
- controls: 10–20 controls/moves; code = the input for his platform (PlayStation: Square/Cross/Circle/Triangle, L1/R1/L2/R2…); text = what it does
- cheats: all known cheats/codes; code = exact code; text = effect + how to enter it
- collectibles: 10–25 collectibles/secrets; text = where to find it
- bosses: each main boss; tag = area/chapter; text = weaknesses + strategy
- missables: missable items/quests/trophies in game order; text = when/where + point of no return
- trophies: the trophy/achievement list (only the important/hard ones if more than 60); tag = Bronze/Silver/Gold/Platinum or points; text = how to get it
- map: notable locations/spots; text = where + why to go there
Also set: intro (one line about the game), sources [{name, url}] (2–6), updated = ISO time now,
changes = up to 6 short sentences about what changed (first time: ["First version"]; nothing new: ["No changes — data is still current"]).

WRITE with ArtifactData action "set" on collection "guides", doc_id = the guide id, with the FULL document: keep title, custom:true,
platform, notes, sections, createdAt and add the fields above. Do NOT include refreshRequested (leaving it out marks the guide as done).
Pin if_version to the version you read; if it fails, re-read and redo.
