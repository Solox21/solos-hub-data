# Solo's Hub – App Sync (instructions for the daily scheduled task)

Goal: copy the current data of the Claude artifact "Solo's Gaming Hub"
(https://claude.ai/artifact/DrrFNp8HWa2iL7ALpp6F6j) into this repository, so Solo's Android app
(which reads `solos-hub-data-upload/hub-data.json` from GitHub) has the same games, anime and guides.
Do NOT send any Slack message, email or other message. Never change the artifact itself (read only) — the only allowed writes are the Home news doc (step 6b) and guides Solo asked for (step 3b).

1. Get today's date: `TZ=Europe/Zurich date`.
2. Load tools: ToolSearch `select:ArtifactData,Artifact`.
   If ArtifactData cannot be loaded or a read fails, stop and reply "SYNC FAILED: <reason>" (change nothing).
3. App & tool updates prepared by Claude: read the artifact's published file `appkit/manifest.json`
   (Artifact tool, action "read", url above, path "appkit/manifest.json"). It looks like
   {"v": <number>, "files": ["solos-hub-data-upload/…", …]}. If it does not exist, skip this step.
   If its "v" is greater than the number in `solos-hub-data-upload/tools/appkit-version.txt` (missing file = 0):
   read every listed file from the artifact at path "appkit/files/<file>" (action "read" with `paths`, up to 50 per call)
   and copy each saved file into the repository at <file> (create folders, overwrite).
   Only accept files whose path starts with "solos-hub-data-upload/" and contains no "..".
   Then write the new number into `solos-hub-data-upload/tools/appkit-version.txt`.
   If any file in this step was solos-hub-data-upload/tools/SYNC.md, re-read SYNC.md and continue with its steps 4–8.
3b. Guides Solo asked for in the app: read `solos-hub-data-upload/custom.json` (key "guides": [{id, title, platform, notes, sections, requested}]).
   For each one whose artifact doc guides/<id> does not exist, or whose "requested" is newer than that doc's "updated":
   research and write it into the artifact exactly as described in `solos-hub-data-upload/tools/GUIDES.md`
   (set custom:true, title, platform, notes, sections from custom.json). Max 2 guides per run.
4. Export these collections with ArtifactData action "list", url above, query {"limit": 1000},
   out_dir "/tmp/export": `games`, `guides`, `animeinfo`, `animeposters`, `meta`, `carmap`.
   (Files land in /tmp/export/<collection>/<doc_id>.json.)
5. From the repository root run:
   `python3 solos-hub-data-upload/tools/sync_from_artifact.py /tmp/export`
   It prints a line `MISSING: <ids>` (cover images with no working public URL yet).
6. For each id in MISSING (max 70 per run): read it with the Artifact tool, action "read",
   url above, path "<id>" (one call per id). It saves an image file; copy it to
   `solos-hub-data-upload/img/<id>.jpg` (keep .png if it is a png). Then run step 5 again once.
6b. Home news for the artifact: if `solos-hub-data-upload/hub-data.json` has db.meta.news, write it into the artifact with
   ArtifactData action "set", collection "meta", doc_id "news", data = that object (use file_path with a JSON file holding it;
   if the doc already exists, "get" it first and pass its version as if_version).
7. `git add -A`, commit "App sync <date>" and push to main. If the push is rejected, `git pull --rebase` and push again.
8. Reply with one short line: number of games / anime / guides synced, images added, appkit version.
