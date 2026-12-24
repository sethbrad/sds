#!/usr/bin/env node
// @ts-check
/**
 * Build & copy Seth Design System (SDS) assets into a target consumer directory.
 *
 * By default, bundles CSS (tokens + base) into a single `sds.css` and Lit components
 * (with Lit bundled in) into a single tree-shaken `sds.js` via esbuild—so consumers
 * only receive two clean files stamped with the exact SDS version and commit SHA.
 *
 * Usage:
 *   node copy-sds.mjs <target-dir> [options]
 *
 * Options:
 *   --components=a,b   Only bundle listed components (e.g. nav,panel,button,badge,stat)
 *   --external-lit     Keep `lit` external (for Vite/npm consumers that bundle Lit themselves)
 *   --styles-only      Only build/copy CSS (skip JS)
 *   --no-minify        Emit unminified readable bundles
 *   --sourcemap        Emit `.map` files alongside bundles
 *   --source           Copy raw unbundled source files instead of building bundles
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILL_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(SKILL_ROOT, '..', '..');
const RESOURCES_DIR = path.join(SKILL_ROOT, 'resources');
const SRC_STYLES = path.join(RESOURCES_DIR, 'styles');
const SRC_COMPONENTS = path.join(RESOURCES_DIR, 'components');

const args = process.argv.slice(2);
const targetArg = args.find((a) => !a.startsWith('--'));
const stylesOnly = args.includes('--styles-only');
const externalLit = args.includes('--external-lit');
const noMinify = args.includes('--no-minify');
const sourcemap = args.includes('--sourcemap');
const rawSource = args.includes('--source');
const compArg = args.find((a) => a.startsWith('--components='));

if (!targetArg || args.includes('--help') || args.includes('-h')) {
  console.log(
    [
      'Usage: node copy-sds.mjs <target-dir> [options]',
      '',
      'Options:',
      '  --components=a,b   Only include listed components (e.g. nav,panel,button)',
      '  --external-lit     Leave `lit` as an external import',
      '  --styles-only      Only emit CSS',
      '  --no-minify        Disable minification',
      '  --sourcemap        Emit source maps',
      '  --source           Copy raw unbundled source files instead of building',
    ].join('\n')
  );
  process.exit(targetArg ? 0 : 1);
}

const targetDir = path.resolve(process.cwd(), targetArg);

/**
 * Reads SDS SemVer version from repo package.json and optional short git SHA.
 * @returns {{ version: string, sha: string }}
 */
function readVersionInfo() {
  let version = '0.0.0';
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'));
    if (pkg.version) version = String(pkg.version);
  } catch {
    // fallback if run outside repo
  }
  let sha = '';
  try {
    sha = execFileSync('git', ['-C', REPO_ROOT, 'rev-parse', '--short', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    // non-git environment
  }
  return { version, sha };
}

/**
 * Parse and validate requested component names from `--components=...`.
 * @returns {string[] | null}
 */
function parseRequestedComponents() {
  if (!compArg) return null;
  const list = compArg
    .replace('--components=', '')
    .split(',')
    .map((s) => s.trim().replace(/^sds-/, '').replace(/\.js$/, ''))
    .filter(Boolean);

  for (const name of list) {
    const filename = `sds-${name}.js`;
    if (!fs.existsSync(path.join(SRC_COMPONENTS, filename))) {
      console.error(`Unknown SDS component: "${name}" (expected ${filename})`);
      process.exit(1);
    }
  }
  return list;
}

/** @param {string} src @param {string} dst */
function copyFile(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

/** @param {string} filePath */
function formatSize(filePath) {
  const bytes = fs.statSync(filePath).size;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

/**
 * Raw unbundled copy fallback (`--source`).
 * @param {string[] | null} requested
 */
function copyRawSource(requested) {
  const dstStyles = path.join(targetDir, 'styles');
  const dstComponents = path.join(targetDir, 'components');
  const copied = [];

  for (const file of fs.readdirSync(SRC_STYLES)) {
    copyFile(path.join(SRC_STYLES, file), path.join(dstStyles, file));
    copied.push(`styles/${file}`);
  }

  if (!stylesOnly) {
    if (!requested) {
      for (const file of fs.readdirSync(SRC_COMPONENTS)) {
        copyFile(path.join(SRC_COMPONENTS, file), path.join(dstComponents, file));
        copied.push(`components/${file}`);
      }
    } else {
      copyFile(path.join(SRC_COMPONENTS, 'sds-shared.js'), path.join(dstComponents, 'sds-shared.js'));
      copied.push('components/sds-shared.js');

      const exportsLines = [
        '// @ts-check',
        "export { sdsSharedStyles, sdsLedStyles, defineElement } from './sds-shared.js';",
      ];
      for (const name of requested) {
        const filename = `sds-${name}.js`;
        copyFile(path.join(SRC_COMPONENTS, filename), path.join(dstComponents, filename));
        copied.push(`components/${filename}`);
        exportsLines.push(`export * from './${filename}';`);
      }
      fs.writeFileSync(path.join(dstComponents, 'index.js'), `${exportsLines.join('\n')}\n`, 'utf8');
      copied.push('components/index.js (subset)');
    }
  }

  console.log(`Copied raw SDS source into ${targetDir}:`);
  for (const rel of copied) console.log(`  - ${rel}`);
}

/**
 * Bundled build & copy using esbuild (`sds.css` + `sds.js`).
 * @param {string[] | null} requested
 */
async function buildAndCopy(requested) {
  let esbuild;
  try {
    const req = createRequire(path.join(REPO_ROOT, 'package.json'));
    esbuild = req('esbuild');
  } catch {
    console.error(
      `esbuild is not installed in ${REPO_ROOT}.\n` +
        `Run "pnpm install" inside ${REPO_ROOT} once to enable bundled builds, or pass --source to copy raw files.`
    );
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });
  const { version, sha } = readVersionInfo();
  const verStamp = sha ? `SDS v${version} (${sha})` : `SDS v${version}`;
  const minify = !noMinify;
  const outputs = [];

  // 1. Build single sds.css (tokens + base)
  const cssOut = path.join(targetDir, 'sds.css');
  await esbuild.build({
    stdin: {
      contents: "@import './sds-tokens.css';\n@import './sds-base.css';\n",
      resolveDir: SRC_STYLES,
      sourcefile: 'sds.css',
      loader: 'css',
    },
    bundle: true,
    minify,
    sourcemap,
    legalComments: 'none',
    banner: { css: `/* ${verStamp} */` },
    outfile: cssOut,
  });
  outputs.push(`sds.css (${formatSize(cssOut)})`);
  if (sourcemap) outputs.push('sds.css.map');

  // 2. Build single tree-shaken sds.js
  if (!stylesOnly) {
    const jsOut = path.join(targetDir, 'sds.js');
    const modeLabel = externalLit ? 'lit external' : 'lit bundled';
    const scopeLabel = requested ? requested.join(',') : 'all';
    const entryContents = requested
      ? [
          `export const SDS_VERSION = ${JSON.stringify(version)};`,
          "export { sdsSharedStyles, sdsLedStyles, defineElement } from './sds-shared.js';",
          ...requested.map((name) => `export * from './sds-${name}.js';`),
        ].join('\n')
      : `export const SDS_VERSION = ${JSON.stringify(version)};\nexport * from './index.js';\n`;

    await esbuild.build({
      stdin: {
        contents: entryContents,
        resolveDir: SRC_COMPONENTS,
        sourcefile: 'sds-entry.js',
        loader: 'js',
      },
      bundle: true,
      format: 'esm',
      platform: 'browser',
      target: ['es2022'],
      minify,
      sourcemap,
      legalComments: 'none',
      banner: { js: `/* ${verStamp} · ${scopeLabel} · ${modeLabel} */` },
      nodePaths: [path.join(REPO_ROOT, 'node_modules')],
      external: externalLit ? ['lit', 'lit/*'] : [],
      outfile: jsOut,
    });
    const scopeSummary = requested ? `${requested.length} components` : 'all components';
    outputs.push(`sds.js (${formatSize(jsOut)} · ${scopeSummary}, ${modeLabel})`);
    if (sourcemap) outputs.push('sds.js.map');
  }

  console.log(`Built ${verStamp} assets into ${targetDir}:`);
  for (const line of outputs) console.log(`  - ${line}`);
}

const requested = parseRequestedComponents();
if (rawSource) {
  copyRawSource(requested);
} else {
  await buildAndCopy(requested);
}
