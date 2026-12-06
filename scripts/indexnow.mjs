#!/usr/bin/env node
/**
 * Submits all Kvaornux sitemap URLs to IndexNow (Bing, ChatGPT Search, Yandex, Seznam).
 * Run after deploying changes: `node scripts/indexnow.mjs`
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'kvaornux.com';
const KEY = '8f4e2c1a9b7d4e6f8a3c5b2d1e9f7a4c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), 'app/sitemap.ts');

const sitemapSource = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlMatches = sitemapSource.match(/https:\/\/kvaornux\.com[^"'\s]*/g) ?? [];
const urlList = [...new Set(urlMatches)];

if (urlList.length === 0) {
  console.error('No URLs found in app/sitemap.ts');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow status: ${response.status} (${urlList.length} URLs submitted)`);
if (!response.ok) {
  const body = await response.text();
  console.error(body);
  process.exit(1);
}
