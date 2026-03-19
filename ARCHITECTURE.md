# Architecture

XOEI uses a **documentation-first MkDocs architecture** with lightweight generation scripts.

## Layers

### 1. Content layer (source of truth)

| Area | Location | Notes |
|------|----------|-------|
| Site docs | `docs/` | Markdown pages served by MkDocs |
| Learning media catalog | `videos/metadata/catalog.json` | Structured source for generated media page |
| Tutorials mirror | `tutorials/` | Top-level copies for project structure compatibility |
| Developer mirror | `developer/` | Top-level copies for project structure compatibility |
| Research mirror | `research/` | Notes/analysis source files |

### 2. Presentation layer

- `mkdocs.yml` controls navigation, theme, search, and markdown extensions.
- Theme: **MkDocs Material**.
- Output: static site in `site/`.

### 3. Build / automation layer

- `scripts/render-learning-media.mjs` generates `docs/learning-media.md` from catalog JSON.
- `scripts/validate-videos.mjs` validates catalog structure.
- `scripts/verify-official-links.mjs` checks official external URLs.
- GitHub Actions run markdown linting, validation, link checks, and `mkdocs build`.

## Dependency direction

```text
videos/metadata/catalog.json
        ↓
scripts/render-learning-media.mjs
        ↓
docs/learning-media.md
        ↓
mkdocs build
        ↓
site/
```

Generation is one-way: source metadata updates docs pages, never the reverse.

## Extension points

1. Add pages under `docs/` and register in `mkdocs.yml` nav.
2. Add media tracks to `videos/metadata/catalog.json`, then run render script.
3. Add CI checks in `.github/workflows/ci.yml` for additional quality gates.
