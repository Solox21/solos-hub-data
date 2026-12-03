#!/usr/bin/env python3
"""Build hub-data.json for the Solo's Hub app from an ArtifactData export.
usage: build.py <export_dir> <base_blobmap.json> <repo_dir>
Catalog collections only (no personal data). Prints blob ids that still need an image file
in <repo_dir>/img/<id>.<ext> (download those from the artifact asset store, then run again)."""
import json, os, re, sys, glob, datetime
exp, basemap, repo = sys.argv[1:4]
RAW = "https://raw.githubusercontent.com/Solox21/solos-hub-data/main/"
COLS = ["games", "guides", "animeinfo", "animeposters", "meta", "carmap"]
db = {}
for c in COLS:
    db[c] = {}
    for f in glob.glob(os.path.join(exp, c, "*")):
        name = os.path.basename(f).split(",")[0]
        if name.startswith("."): name = name[1:]
        if not name.endswith(".json"): continue
        db[c][name[:-5]] = json.load(open(f))
for g in db["games"].values():
    g.pop("trailer", None); g.pop("trailerPoster", None)  # big videos stay in the Claude version
bm = json.load(open(basemap))
need = set()
def scan(x):
    if isinstance(x, str):
        for m in re.findall(r"/_blob/([0-9a-zA-Z]+)", x): need.add(m)
    elif isinstance(x, dict):
        for v in x.values(): scan(v)
    elif isinstance(x, list):
        for v in x: scan(v)
scan(db)
out, missing = {}, []
imgs = {os.path.basename(p).split(".")[0]: os.path.basename(p) for p in glob.glob(os.path.join(repo, "img", "*"))}
steam = {}
for g in db["games"].values():
    m = re.search(r"/_blob/([0-9a-f]+)", g.get("img") or "")
    for b in g.get("buy") or []:
        a = re.search(r"store\.steampowered\.com/app/(\d+)", b.get("url", ""))
        if m and a: steam[m.group(1)] = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/%s/library_600x900.jpg" % a.group(1)
import urllib.request
def alive(u):
    try:
        return urllib.request.urlopen(urllib.request.Request(u, method="HEAD", headers={"User-Agent": "Mozilla/5.0"}), timeout=15).status == 200
    except Exception:
        return False
for i in sorted(need):
    if i in imgs: out[i] = RAW + "img/" + imgs[i]                      # real cover copied from the artifact
    elif i in bm and bm[i].startswith("img/"): out[i] = bm[i]
    elif i in bm and bm[i].startswith("http") and ("steamstatic" not in bm[i] or alive(bm[i])): out[i] = bm[i]
    else: missing.append(i)                                            # download it from the artifact (SYNC.md step 5)
data = {"app": "solos-hub", "v": 1, "at": datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).replace(microsecond=0).isoformat() + "Z", "db": db, "blobmap": out}
json.dump(data, open(os.path.join(repo, "hub-data.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print("docs:", {c: len(v) for c, v in db.items()}, "blobs:", len(out))
print("MISSING:", " ".join(missing) if missing else "none")
