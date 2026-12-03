"""Gaming + anime news for the Home page (doc meta/news in hub-data.json).
Reads public RSS feeds, keeps the newest items, marks news about games/anime on Solo's lists."""
import json, os, re, html, datetime, urllib.request
from email.utils import parsedate_to_datetime
D = "" if os.path.exists("hub-data.json") else "solos-hub-data-upload/"
P = D + "hub-data.json"
FEEDS = {
    "gaming": [("Gematsu", "https://www.gematsu.com/feed"), ("VGC", "https://www.videogameschronicle.com/feed/"),
               ("Siliconera", "https://www.siliconera.com/feed/")],
    "anime": [("Anime News Network", "https://www.animenewsnetwork.com/all/rss.xml?ann-edition=w"),
              ("MyAnimeList", "https://myanimelist.net/rss/news.xml"),
              ("Crunchyroll", "https://cr-news-api-service.prd.crunchyrollsvc.com/v1/en-US/rss")],
}
def fetch(u):
    try:
        return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (SolosHub news)"}), timeout=25).read().decode("utf-8", "replace")
    except Exception as e:
        print("skip", u, e); return ""
def tag(block, name):
    m = re.search(r"<" + name + r"[^>]*>(.*?)</" + name + r">", block, re.S)
    if not m: return ""
    t = re.sub(r"<!\[CDATA\[(.*?)\]\]>", r"\1", m.group(1), flags=re.S)
    return html.unescape(re.sub(r"<[^>]+>", " ", t)).strip() if name != "content:encoded" else t
def image(block):
    for pat in (r'<media:thumbnail[^>]*url="([^"]+)"', r'<media:content[^>]*url="([^"]+)"', r'<enclosure[^>]*url="([^"]+\.(?:jpe?g|png|webp)[^"]*)"',
                r'<img[^>]*src="([^"]+)"', r'&lt;img[^&]*src=&quot;([^&]+)&quot;'):
        m = re.search(pat, block)
        if m and m.group(1).startswith("https://"): return html.unescape(m.group(1))
    return ""
data = json.load(open(P, encoding="utf-8"))
db = data["db"]
names = []
for g in db.get("games", {}).values():
    if not g.get("hidden"): names += [g.get("title"), g.get("short")]
names = [n.lower() for n in names if n and len(n) >= 5]
out = {}
cut = datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=4)
for kind, feeds in FEEDS.items():
    items = []
    for src, url in feeds:
        for block in re.findall(r"<item[ >].*?</item>", fetch(url), re.S)[:25]:
            title, link = tag(block, "title"), tag(block, "link") or tag(block, "guid")
            try: when = parsedate_to_datetime(tag(block, "pubDate"))
            except Exception: continue
            if not title or not link.startswith("http") or when < cut: continue
            low = title.lower()
            mine = kind == "gaming" and any(re.search(r"(?<![a-z0-9])" + re.escape(n) + r"(?![a-z0-9])", low) for n in names)
            items.append({"title": title[:160], "url": link, "src": src, "at": when.astimezone(datetime.timezone.utc).isoformat()[:19] + "Z",
                          "img": image(block), "mine": bool(mine)})
    seen, uniq = set(), []
    for it in sorted(items, key=lambda x: x["at"], reverse=True):
        k = re.sub(r"[^a-z0-9]", "", it["title"].lower())[:50]
        if k in seen: continue
        seen.add(k); uniq.append(it)
    out[kind] = uniq[:12]
old = (db.get("meta", {}).get("news") or {})
if out.get("gaming") or out.get("anime"):
    new = {"gaming": out.get("gaming") or old.get("gaming", []), "anime": out.get("anime") or old.get("anime", [])}
    if [i["url"] for i in new["gaming"] + new["anime"]] != [i["url"] for i in old.get("gaming", []) + old.get("anime", [])]:
        now = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
        new["updated"] = now
        db.setdefault("meta", {})["news"] = new
        data["at"] = now
        json.dump(data, open(P, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print("news updated:", len(new["gaming"]), "gaming,", len(new["anime"]), "anime")
        raise SystemExit
print("news unchanged")
