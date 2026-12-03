import json, os, re, time, datetime, urllib.request, urllib.parse, html
P = "hub-data.json" if os.path.exists("hub-data.json") else "solos-hub-data-upload/hub-data.json"
data = json.load(open(P, encoding="utf-8"))
games = data["db"]["games"]
today = datetime.date.today()
T = today.isoformat()
UA = {"User-Agent": "Mozilla/5.0 (SolosHub data bot)"}
def fetch(u):
    try:
        return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25).read().decode("utf-8", "replace")
    except Exception as e:
        print("skip", u, e); return ""
MON = {m: i + 1 for i, m in enumerate(["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"])}
def last_day(y, m):
    return (datetime.date(y + (m == 12), m % 12 + 1, 1) - datetime.timedelta(days=1)).isoformat()
def parse(s):
    """Steam date text -> (exact date | None, window | None, sort)"""
    s = (s or "").strip(); t = s.lower().replace(".", "")
    m = re.match(r"^(\d{1,2}) ([a-z]{3})[a-z]*,? (\d{4})$", t) or re.match(r"^([a-z]{3})[a-z]* (\d{1,2}),? (\d{4})$", t)
    if m:
        g = m.groups()
        d, mo, y = (g[0], g[1], g[2]) if g[0].isdigit() else (g[1], g[0], g[2])
        if mo[:3] in MON:
            iso = datetime.date(int(y), MON[mo[:3]], int(d)).isoformat(); return iso, None, iso
    m = re.match(r"^([a-z]{3})[a-z]* (\d{4})$", t)
    if m and m.group(1) in MON:
        y, mo = int(m.group(2)), MON[m.group(1)]; return None, s.title(), last_day(y, mo)
    m = re.match(r"^q([1-4]) (\d{4})$", t)
    if m:
        y, q = int(m.group(2)), int(m.group(1)); return None, "Q%d %d" % (q, y), last_day(y, q * 3)
    m = re.match(r"^(\d{4})$", t)
    if m: return None, m.group(1), m.group(1) + "-12-31"
    return None, None, None
changed = []
# games you added yourself in the app (custom.json, written by the app) -> look them up on Steam
C = os.path.join(os.path.dirname(P), "custom.json")
mine = (json.load(open(C, encoding="utf-8")).get("games") or []) if os.path.exists(C) else []
CAT = [("Massively Multiplayer", "mmo"), ("Survival", "survival"), ("Sandbox", "survival"), ("Shooter", "shooter"), ("Anime", "anime"), ("RPG", "jrpg"), ("Action", "action"), ("Adventure", "aaa")]
def norm(s): return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()
for c in mine:
    gid, title = c.get("id"), (c.get("title") or "").strip()
    if not gid or not title or not re.match(r"^[a-z0-9-]+$", gid): continue
    if gid in games and games[gid].get("lookup") != "pending": continue
    g = games.get(gid) or {"title": title, "short": title if len(title) <= 24 else title[:22] + "…", "status": "upcoming", "tags": [], "sort": "9999", "price": "Price TBA"}
    g.update({"addedBy": "solo", "fromApp": True})
    for k in ("note", "video"):
        if c.get(k): g[k] = c[k]
    try: items = json.loads(fetch("https://store.steampowered.com/api/storesearch/?cc=fr&l=english&term=" + urllib.parse.quote(title))).get("items") or []
    except Exception: items = []
    time.sleep(1.5)
    hit = next((i for i in items if norm(i.get("name")) == norm(title)), None) or (items[0] if items and norm(title) in norm(items[0].get("name")) else None)
    if hit:
        app = str(hit["id"])
        try: x = json.loads(fetch(f"https://store.steampowered.com/api/appdetails?appids={app}&cc=fr&l=english"))[app]["data"]
        except Exception: x = {}
        time.sleep(1.5)
        gen = [d.get("description", "") for d in x.get("genres") or []]
        g["title"] = x.get("name") or g["title"]
        g["genre"] = " / ".join([d for d in gen if d not in ("Indie", "Early Access", "Free To Play")][:2]) or g.get("genre", "")
        g["cat"] = next((v for k, v in CAT if k in gen), "action")
        g["platforms"] = g.get("platforms") or "PC"
        g["buy"] = [{"store": "Steam", "url": f"https://store.steampowered.com/app/{app}/"}]
        g["img"] = f"https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/{app}/library_600x900.jpg"
        rd = x.get("release_date") or {}; date, window, sort = parse(rd.get("date"))
        if date: g["date"] = date; g["sort"] = date; g.pop("window", None)
        elif window: g["window"] = window; g["sort"] = sort
        g["status"] = "upcoming" if rd.get("coming_soon") else "released"
        po = x.get("price_overview") or {}
        g["price"] = "Free-to-play" if x.get("is_free") else ((po.get("initial_formatted") or po.get("final_formatted") or "").replace(" ", "") or g["price"])
        g["src"] = f"https://store.steampowered.com/app/{app}/"
        g["lookup"] = "done"
    else:
        g["lookup"] = "notfound"
    games[gid] = g; changed.append(title + " (added)")
ids = {c.get("id") for c in mine}
for gid in [k for k, g in games.items() if g.get("fromApp") and k not in ids]:
    games.pop(gid); changed.append(gid + " (removed)")
for gid, g in games.items():
    if g.get("hidden"): continue
    app = None
    for b in g.get("buy") or []:
        a = re.search(r"store\.steampowered\.com/app/(\d+)", b.get("url", ""))
        if a: app = a.group(1); break
    if not app: continue
    raw = fetch(f"https://store.steampowered.com/api/appdetails?appids={app}&cc=fr&l=english")
    time.sleep(1.5)
    try: x = json.loads(raw)[app]["data"]
    except Exception: continue
    old = json.dumps(g, sort_keys=True)
    rd = x.get("release_date") or {}
    date, window, sort = parse(rd.get("date"))
    pc_only = (g.get("platforms") or "").strip() in ("PC", "")
    soon = bool(rd.get("coming_soon"))
    def far(a, b):
        try: return abs((datetime.date.fromisoformat(a) - datetime.date.fromisoformat(b)).days) > 2
        except Exception: return True
    # only future dates from Steam, so a PC release never overwrites a console date you track
    if soon and date and date > T and (not g.get("date") or (pc_only and far(date, g["date"]))):
        g["date"] = date; g["sort"] = date; g.pop("window", None)
        g["src"] = f"https://store.steampowered.com/app/{app}/"
    elif soon and window and not g.get("date") and not g.get("window"):
        g["window"] = window; g["sort"] = sort
    # fill a missing price (normal price, not a sale price)
    if (g.get("price") or "Price TBA") in ("Price TBA", "Pre-orders open", "TBA"):
        po = x.get("price_overview") or {}
        if x.get("is_free"): g["price"] = "Free-to-play"
        elif po: g["price"] = (po.get("initial_formatted") or po.get("final_formatted") or "").replace(" ", "") or g.get("price")
    if json.dumps(g, sort_keys=True) != old: changed.append(g.get("title", gid))
# released: date passed
for g in games.values():
    if g.get("status") == "upcoming" and g.get("date") and g["date"] <= T:
        g["status"] = "released"; changed.append(g.get("title", "") + " (released)")
# news from Gematsu (last 3 days)
feed = fetch("https://www.gematsu.com/feed")
items = re.findall(r"<item>.*?<title>(.*?)</title>.*?<link>(.*?)</link>.*?<pubDate>(.*?)</pubDate>", feed, re.S)
news = []
cut = today - datetime.timedelta(days=3)
for title, link, pub in items:
    title = html.unescape(re.sub(r"<!\[CDATA\[|\]\]>", "", title)).strip()
    try: d = datetime.datetime.strptime(pub.strip()[:16], "%a, %d %b %Y").date()
    except Exception: continue
    if d < cut: continue
    low = title.lower()
    for g in games.values():
        if g.get("hidden"): continue
        names = {n.lower() for n in (g.get("title"), g.get("short")) if n and len(n) >= 4}
        if any(re.search(r"(?<![a-z0-9])" + re.escape(n) + r"(?![a-z0-9])", low) for n in names):
            if g.get("news") != title:
                g["news"] = title; changed.append(g.get("title", "") + " (news)")
            news.append({"game": g.get("title", ""), "text": title, "url": link.strip()})
            break
if news:
    rep = data["db"].setdefault("meta", {}).setdefault("report", {})
    seen = set(); merged = []
    for n in news + (rep.get("news") or []):
        if n.get("url") in seen: continue
        seen.add(n.get("url")); merged.append(n)
    if merged[:5] != (rep.get("news") or [])[:5]:
        rep["news"] = merged[:5]; changed.append("news list")
if changed:
    now = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
    data["db"].setdefault("meta", {}).setdefault("report", {})["updated"] = now
    data["at"] = now
    json.dump(data, open(P, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("changed:", len(changed)); [print(" -", c) for c in changed[:40]]
