# Contributing to XOEI

Thank you for helping improve the **XELIS Open Education Initiative**.

## Project maintainer identity

- Maintainer: `hyperlander`
- Contact: `maiermarc75@gmail.com`
- Project repository name: `xelis-education`

## Principles

1. **Accuracy over hype** — cite official sources.
2. **Neutral tone** — no price predictions or investment advice.
3. **Inclusive & respectful** — follow `CODE_OF_CONDUCT.md`.

## Project layout

| Path | Purpose |
|------|---------|
| `docs/` | MkDocs content source |
| `mkdocs.yml` | Site/nav/theme configuration |
| `videos/metadata/catalog.json` | Learning-media metadata |
| `scripts/render-learning-media.mjs` | Generates `docs/learning-media.md` |
| `scripts/validate-videos.mjs` | Catalog validation |
| `scripts/verify-official-links.mjs` | External-link smoke checks |

## Local setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
node scripts/render-learning-media.mjs
mkdocs serve
```

Production build:

```bash
node scripts/render-learning-media.mjs
mkdocs build
```

## Link and content quality checks

```bash
node scripts/validate-videos.mjs
node scripts/verify-official-links.mjs
```

## Content guidelines

- Use Markdown in `docs/` with frontmatter `title` and `description`.
- Prefer relative links inside docs where possible.
- For XELIS references, use verified URLs from official docs, FAQ, development status, and repositories.
- Do not use `https://docs.xelis.io/features/smart-contracts` by itself (it may 404); use concrete subpaths like `/features/smart-contracts/silex`.

## Pull requests

- Keep changes focused and reviewable.
- If you edit `videos/metadata/catalog.json`, re-run `node scripts/render-learning-media.mjs`.

## Licensing

By contributing, you agree your contributions are licensed under the **MIT License** unless otherwise noted.
