# XELIS Open Education Initiative (XOEI)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![CI: GitHub Actions](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?logo=githubactions&logoColor=white)](.github/workflows/ci.yml)

**XOEI** is an open-source education project for the [XELIS](https://xelis.io/) ecosystem, published as a **MkDocs Material** site.

## Maintainer

- GitHub user: `hyperlander`
- Contact email: `maiermarc75@gmail.com`
- Repository: `xelis-education`

## Repository layout

```text
xelis-education/
├── docs/                   # MkDocs site content
├── tutorials/              # Top-level mirrored tutorial sources
├── developer/              # Top-level mirrored developer sources
├── research/               # Notes/analysis sources
├── videos/                 # Learning-media catalog + tier folders
├── scripts/                # Validation and generation scripts
├── mkdocs.yml              # MkDocs configuration
├── requirements.txt        # MkDocs Python dependencies
├── .github/workflows/      # CI + pages deploy
├── README.md
├── CONTRIBUTING.md
└── LICENSE
```

## Local development (MkDocs)

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
node scripts/render-learning-media.mjs
mkdocs serve
```

Build static site:

```bash
node scripts/render-learning-media.mjs
mkdocs build
```

Output is generated in `site/`.

## Validation scripts

- `node scripts/validate-videos.mjs` validates `videos/metadata/catalog.json`
- `node scripts/verify-official-links.mjs` checks official external links
- `node scripts/render-learning-media.mjs` generates `docs/learning-media.md`

## Deployment (GitHub Pages)

1. Repo **Settings → Pages → Build and deployment**: set **Source** to **GitHub Actions** (not “Deploy from a branch”).
2. Ensure `mkdocs.yml` **`site_url`** matches your live URL, e.g. `https://<user>.github.io/<repo>/` — wrong or missing values cause **404** or broken CSS on project pages.
3. Push to `main` / `master` runs **Deploy website**, or run it manually under **Actions**.

Published site (this fork): [hyperlander.github.io/xelis-education](https://hyperlander.github.io/xelis-education/)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

MIT — see [LICENSE](LICENSE).
