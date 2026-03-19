---
title: Privacy stack
description: Homomorphic encryption, ZK proofs, and confidential assets at a high level.
---

# Privacy stack

XELIS aims to hide **amounts** and **balances** while still allowing the network to validate correctness. The public documentation highlights:

- **Homomorphic encryption** (ElGamal-based) for encrypted amounts and balances — the [FAQ](https://docs.xelis.io/faq) specifies **Ristretto255 points on Curve25519** (~128-bit security) for this usage.
- **Zero-knowledge proofs** — the project documents use **Bulletproofs** for efficient range proofs (see roadmap / feature history on [docs.xelis.io](https://docs.xelis.io/) and related feature pages).
- **Confidential assets** for native-style tokens with compatible privacy properties.

## Official deep dives

- [Homomorphic encryption](https://docs.xelis.io/features/privacy/homomorphic-encryption)
- [Zero-knowledge proof](https://docs.xelis.io/features/privacy/zero-knowledge-proof)
- [Confidential assets](https://docs.xelis.io/features/privacy/confidential-assets)

## Compliance note

Educational materials here are **not legal advice**. Privacy technologies interact with regulations differently in each jurisdiction.
