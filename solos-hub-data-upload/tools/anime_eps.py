import json, os, re, sys, datetime, urllib.request
T = os.environ["TMDB_TOKEN"].strip()
P = "hub-data.json" if os.path.exists("hub-data.json") else "solos-hub-data-upload/hub-data.json"
data = json.load(open(P, encoding="utf-8"))
info = data["db"]["animeinfo"]
today = datetime.date.today().isoformat()
def get(u):
    try:
        r = urllib.request.Request("https://api.themoviedb.org/3" + u, headers={"Authorization": "Bearer " + T, "accept": "application/json"})
        return json.load(urllib.request.urlopen(r, timeout=20))
    except Exception as e:
        print("skip", u, e); return {}
changed = 0
for aid, x in info.items():
    m = re.search(r"/tv/(\d+)", x.get("tmdb") or "")
    sn = x.get("season")
    if not m or not isinstance(sn, int): continue
    tid = m.group(1)
    se = get(f"/tv/{tid}/season/{sn}")
    eps = [[e.get("episode_number"), e.get("air_date") or "", (e.get("name") or "")[:80]] for e in se.get("episodes", []) if e.get("episode_number")]
    if not eps: continue
    old = x.get("eps") or []
    lo = min(e[0] for e in old) if old else None
    mine = aid.startswith("my-")  # anime you added yourself: always the whole season
    if mine: pass
    elif lo is not None: eps = [e for e in eps if e[0] >= lo]  # keep the same part/window as before
    else:  # no episodes known yet: ignore an older season that already finished
        cut = (datetime.date.today() - datetime.timedelta(days=60)).isoformat()
        eps = [e for e in eps if not e[1] or e[1] >= cut]
    if not eps: continue
    aired = [e for e in eps if e[1] and e[1] <= today]
    if len(eps) > (300 if mine else 60):  # long donghua: keep a window around the latest episode
        i = eps.index(aired[-1]) if aired else 0
        eps = eps[max(0, i - 45): i + 15]
    nxt = next((e for e in eps if e[1] and e[1] > today), None)
    if not nxt:
        tv = get(f"/tv/{tid}"); ne = tv.get("next_episode_to_air") or {}
        if ne.get("season_number") == sn and ne.get("air_date", "") > today: nxt = [ne.get("episode_number"), ne.get("air_date"), ""]
    new = dict(x)
    new.update({"eps": [[e[0], e[1]] for e in eps], "epsTotal": max(len(se.get("episodes", [])), x.get("epsTotal") or 0),
                "epsAired": len([e for e in se.get("episodes", []) if (e.get("air_date") or "9") <= today]),
                "lastEp": ({"n": aired[-1][0], "d": aired[-1][1], "t": aired[-1][2]} if aired else x.get("lastEp")),
                "nextEp": ({"n": nxt[0], "d": nxt[1]} if nxt else None), "epsAt": today})
    strip = lambda d: {k: v for k, v in d.items() if k != "epsAt"}
    if strip(new) != strip(x):
        info[aid] = new; changed += 1
        print(f"{aid}: last={new['lastEp'] and new['lastEp']['n']} next={new['nextEp'] and new['nextEp']['n']}")
if changed:
    data["at"] = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
    data["db"].setdefault("meta", {})["anime"] = {"updated": data["at"]}
    json.dump(data, open(P, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("changed:", changed)
# also refresh the Home page news (gaming + anime)
import subprocess
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "news.py")])
