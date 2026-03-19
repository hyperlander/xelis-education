# Video & learning media metadata

`catalog.json` drives the **`/videos`** page (labeled “Learning media” in the UI). Each **track** must include:

- `id` — stable slug (unique)
- `title`, `description`
- `level` — `beginner` | `intermediate` | `advanced` | `developer`
- `status` — `planned` | `recorded` | `published`
- optional `duration_minutes`, `links[]` (**every `href` must be HTTPS and verified**)

Validate after edits:

```bash
node scripts/validate-videos.mjs
```

Store scripts, thumbnails, or redistributable media under `videos/<level>/`.
