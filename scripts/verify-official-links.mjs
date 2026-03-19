#!/usr/bin/env node
/**
 * HEAD-checks a curated list of official URLs used across XOEI.
 * Run: node scripts/verify-official-links.mjs
 * Requires network.
 */
const URLS = [
  "https://docs.xelis.io/",
  "https://docs.xelis.io/faq",
  "https://docs.xelis.io/development-status",
  "https://docs.xelis.io/network-upgrades",
  "https://docs.xelis.io/features/smart-contracts/silex",
  "https://docs.xelis.io/features/smart-contracts/opcodes",
  "https://docs.xelis.io/features/transaction-fees",
  "https://explorer.xelis.io/",
  "https://testnet-explorer.xelis.io/",
  "https://whitepaper.xelis.io/",
  "https://xelis.io/",
  "https://xelis.io/roadmap",
  "https://playground.xelis.io/",
  "https://github.com/xelis-project/xelis-blockchain",
  "https://github.com/xelis-project/xelis-vm",
  "https://discord.gg/xelis",
];

async function check(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url, {
      method: "HEAD",
      signal: ctrl.signal,
      redirect: "follow",
    });
    clearTimeout(t);
    if (res.ok || res.status === 405 || res.status === 403) {
      // 405/403: some hosts disallow HEAD but resource exists
      return { url, ok: true, status: res.status };
    }
    const getRes = await fetch(url, { method: "GET", redirect: "follow" });
    return { url, ok: getRes.ok, status: getRes.status };
  } catch (e) {
    clearTimeout(t);
    return { url, ok: false, error: String(e) };
  }
}

async function main() {
  const results = [];
  for (const u of URLS) {
    results.push(await check(u));
  }
  const bad = results.filter((r) => !r.ok);
  for (const r of results) {
    console.log(
      r.ok ? "OK" : "FAIL",
      r.url,
      r.status != null ? r.status : "",
      r.error || "",
    );
  }
  if (bad.length) {
    console.error(`\nverify-official-links: ${bad.length} URL(s) failed.`);
    process.exit(1);
  }
  console.log(`\nAll ${URLS.length} URLs passed.`);
}

main();
