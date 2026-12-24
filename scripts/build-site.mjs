#!/usr/bin/env node
// @ts-check
/**
 * Builds the static GitHub Pages showcase site into ./dist-site
 * using the real bundled SDS assets (sds.css + sds.js) with zero external CDN dependencies.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(REPO_ROOT, 'dist-site');
const COPY_SCRIPT = path.join(REPO_ROOT, 'skills', 'sds', 'scripts', 'copy-sds.mjs');
const SHOWCASE_SRC = path.join(REPO_ROOT, 'skills', 'sds', 'examples', 'showcase.html');
const PKG_PATH = path.join(REPO_ROOT, 'package.json');

const pkg = JSON.parse(fs.readFileSync(PKG_PATH, 'utf8'));
const version = pkg.version || '1.0.0';

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

// 1. Build bundled sds.css + sds.js (Lit included, zero CDN)
execFileSync(process.execPath, [COPY_SCRIPT, path.join(OUT_DIR, 'sds')], { stdio: 'inherit' });

// 2. Transform showcase.html into dist-site/index.html pointing at bundled ./sds/* + current version
const rawHtml = fs.readFileSync(SHOWCASE_SRC, 'utf8');
const bundledTags = [
  '  <link rel="stylesheet" href="./sds/sds.css" />',
  '  <script type="module" src="./sds/sds.js"></script>',
].join('\n');

let html = rawHtml.replace(
  /<!-- sds:assets:start -->[\s\S]*?<!-- sds:assets:end -->/,
  bundledTags
);

if (html === rawHtml) {
  throw new Error('Failed to locate <!-- sds:assets:start --> ... <!-- sds:assets:end --> markers in showcase.html');
}

// Stamp current package.json SemVer into showcase status bar & version badge
html = html
  .replace(/status-label="v[0-9.]+(\s*·)/g, `status-label="v${version}$1`)
  .replace(/(<sds-badge[^>]*bracketed[^>]*>)v[0-9.]+(<\/sds-badge>)/g, `$1v${version}$2`);

fs.writeFileSync(path.join(OUT_DIR, 'index.html'), html, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '', 'utf8');

console.log(`Built GitHub Pages showcase (v${version}) in ${OUT_DIR}`);
