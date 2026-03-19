---
title: Rust & tooling
description: Working with the Rust codebase and standard ecosystem tooling.
---

# Rust & tooling

Contributing to the node or future contract tooling typically requires a modern **Rust toolchain** (`rustup`), `cargo`, and platform build dependencies (see official build docs).

## Official references

- [Build from source code](https://docs.xelis.io/getting-started/build-from-source-code)

## Practices

- `cargo fmt` / `clippy` where applicable for upstream contributions.
- Prefer small, reviewable PRs with tests when the upstream project expects them.
