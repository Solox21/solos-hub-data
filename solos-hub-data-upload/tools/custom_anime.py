"""Anime you added yourself in the app (custom.json, written by the app) -> find them on TMDB
and add poster, description, rating, trailer and season info to hub-data.json.
The episode script (anime_eps.py) then keeps their episodes up to date like all the others."""
import json, os, re, urllib.request, urllib.parse
T = os.environ["TMDB_TOKEN"].strip()
D = "" if os.path.exists("hub-data.json") else "solos-hub-data-upload/"
P, C = D + "hub-data.json", D + "custom.json"
if not os.path.exists(C):
    print("no custom.json"); raise SystemExit
data = json.load(open(P, encoding="utf-8")); info = data["db"]["animeinfo"]
custom = json.load(open(C, encoding="utf-8")).get("anime") or []
def get(u):
    try:
        r = urllib.request.Request("https://api.themoviedb.org/3" + u, headers={"Authorization": "Bearer " + T, "accept": "application/json"})
        return json.load(urllib.request.urlopen(r, timeout=20))
    except Exception as e:
        print("skip", u, e); return {}
def norm(s): return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()
changed = 0
for a in custom:
    aid, title = a.get("id"), (a.get("title") or "").strip()
    if not aid or not title or not re.match(r"^my-[a-z0-9-]+$", aid): continue
    if (info.get(aid) or {}).get("tmdb") and (info[aid].get("q") == title): continue  # already found
    # "Solo Leveling Season 3" -> search "Solo Leveling", season 3
    sm = re.search(r"\b(?:season|s)\s*(\d+)\b", title, re.I)
    want_season = int(sm.group(1)) if sm else None
    q = re.sub(r"\b(?:season|s)\s*\d+\b|\bpart\s*\d+\b|\bcour\s*\d+\b", "", title, flags=re.I).strip(" :-")
    res = (get("/search/tv?query=" + urllib.parse.quote(q) + "&include_adult=false").get("results") or [])
    if not res: print("not found:", title); continue
    best = next((r for r in res if norm(r.get("name")) == norm(q) or norm(r.get("original_name")) == norm(q)), None)
    best = best or next((r for r in res if 16 in (r.get("genre_ids") or [])), res[0])  # 16 = Animation
    tid = best["id"]; tv = get(f"/tv/{tid}")
    seasons = [s["season_number"] for s in tv.get("seasons", []) if s.get("season_number", 0) > 0]
    le = (tv.get("last_episode_to_air") or {}).get("season_number"); ne = (tv.get("next_episode_to_air") or {}).get("season_number")
    sn = want_season if want_season in seasons else (ne or le or (seasons[-1] if seasons else 1))
    vids = get(f"/tv/{tid}/videos").get("results") or []
    tr = next((v for v in vids if v.get("site") == "YouTube" and v.get("type") == "Trailer"), None) or next((v for v in vids if v.get("site") == "YouTube"), None)
    se = get(f"/tv/{tid}/season/{sn}")
    old = info.get(aid) or {}
    info[aid] = {**old, "q": title if (not want_season or want_season in seasons) else "", "tmdb": f"https://www.themoviedb.org/tv/{tid}" + (f"/season/{sn}" if sn else ""), "season": sn,
                 "overview": (se.get("overview") or tv.get("overview") or "")[:600], "rating": tv.get("vote_average") or 0,
                 "poster": ("https://image.tmdb.org/t/p/w342" + (se.get("poster_path") or tv.get("poster_path"))) if (se.get("poster_path") or tv.get("poster_path")) else "",
                 "trailer": tr.get("key") if tr else "", "trailerName": (tr.get("name") or "")[:80] if tr else "",
                 "eps": old.get("eps") or [], "lastEp": old.get("lastEp"), "nextEp": old.get("nextEp")}
    changed += 1; print("found:", title, "->", tv.get("name"), "season", sn)
if changed:
    import datetime
    data["at"] = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
    data["db"].setdefault("meta", {})["anime"] = {"updated": data["at"]}
    json.dump(data, open(P, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("custom anime updated:", changed)
