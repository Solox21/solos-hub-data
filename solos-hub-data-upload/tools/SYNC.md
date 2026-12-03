# Solo's Hub – App Sync (instructions for the daily scheduled task)

Goal: copy the current data of the Claude artifact "Solo's Gaming Hub"
(https://claude.ai/artifact/DrrFNp8HWa2iL7ALpp6F6j) into this repository, so Solo's Android app
(which reads `solos-hub-data-upload/hub-data.json` from GitHub) has the same games, anime and guides.
Do NOT send any Slack message, email or other message. Never change the artifact itself (read only).

1. Get today's date: `TZ=Europe/Zurich date`.
2. Load tools: ToolSearch `select:ArtifactData,Artifact`.
   If ArtifactData cannot be loaded or a read fails, stop and reply "SYNC FAILED: <reason>" (change nothing).
3. Export these collections with ArtifactData action "list", url above, query {"limit": 1000},
   out_dir "/tmp/export": `games`, `guides`, `animeinfo`, `animeposters`, `meta`, `carmap`.
   (Files land in /tmp/export/<collection>/<doc_id>.json.)
4. From the repository root run:
   `python3 solos-hub-data-upload/tools/sync_from_artifact.py /tmp/export`
   It prints a line `MISSING: <ids>` (blob images with no public URL yet).
5. For each id in MISSING (max 30 per run): read it with the Artifact tool, action "read",
   url above, path "<id>" (one call per id). It saves an image file; copy it to
   `solos-hub-data-upload/img/<id>.jpg` (keep .png if it is a png). Then run step 4 again once.
6. `git add -A`, commit "App sync <date>" and push to main. If the push is rejected, `git pull --rebase` and push again.
7. Reply with one short line: number of games / anime / guides synced and images added.
