"""Merge a fresh export of the Claude artifact's database into hub-data.json, keeping what the
GitHub automations added (your own anime/games from the app, newer anime episodes).
usage: python3 sync_from_artifact.py <export_dir>     (run from the repository root)"""
import json, os, sys, subprocess, tempfile, datetime, shutil
exp = sys.argv[1]
D = "" if os.path.exists("hub-data.json") else "solos-hub-data-upload/"
P = D + "hub-data.json"; TOOLS = os.path.dirname(os.path.abspath(__file__))
old = json.load(open(P, encoding="utf-8")) if os.path.exists(P) else {"db": {}, "blobmap": {}}
tmp = tempfile.mkdtemp(); os.makedirs(D + "img", exist_ok=True); os.symlink(os.path.abspath(D + "img"), os.path.join(tmp, "img"))
out = subprocess.run([sys.executable, os.path.join(TOOLS, "build.py"), exp, os.path.join(TOOLS, "base-blobmap.json"), tmp], capture_output=True, text=True)
print(out.stdout, out.stderr)
new = json.load(open(os.path.join(tmp, "hub-data.json"), encoding="utf-8"))
og, ng = old["db"].get("games", {}), new["db"]["games"]
for k, g in og.items():
    if g.get("fromApp") and k not in ng: ng[k] = g            # games you added in the app
oi, ni = old["db"].get("animeinfo", {}), new["db"]["animeinfo"]
EP = ("eps", "lastEp", "nextEp", "epsAired", "epsTotal", "epsAt", "season")
for k, x in oi.items():
    if k not in ni: ni[k] = x; continue                         # your own anime (my-...)
    if (x.get("epsAt") or "") >= (ni[k].get("epsAt") or ""):  # GitHub's episode data is newer
        for f in EP:
            if f in x: ni[k][f] = x[f]
om = old["db"].get("meta", {})
for k in ("anime", "news"):   # keep "episodes updated" time and the Home news
    if k in om: new["db"].setdefault("meta", {})[k] = om[k]
bm = dict(old.get("blobmap") or {}); bm.update(new.get("blobmap") or {}); new["blobmap"] = bm
new["at"] = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
json.dump(new, open(P, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
shutil.rmtree(tmp, ignore_errors=True)
print("synced:", {c: len(v) for c, v in new["db"].items()}, "blobs:", len(bm))
