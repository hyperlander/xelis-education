# Translations

## Goals

- Keep **English** (`docs/`) the default source of truth.
- Add locale folders such as `translations/fr/`, `translations/es/`, mirroring docs paths where possible.

## Workflow (recommended)

1. Open an issue: `Translation: <locale> <path>`.
2. Copy the source Markdown file from `docs/`, translate frontmatter `title` / `description`.
3. PR with a **native or fluent** reviewer noted in the description.
4. Link translated pages in MkDocs nav when locale builds are added (future enhancement).

## Status tracking

Maintain a `translations/STATUS.json` file (optional) listing completion per page.

```json
{
  "fr": { "docs/intro.md": "complete" }
}
```
