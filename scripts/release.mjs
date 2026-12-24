#!/usr/bin/env node
// @ts-check
/**
 * Cut a new SemVer release of SDS (Seth Design System).
 *
 * Usage:
 *   pnpm run release <patch|minor|major|X.Y.Z> [--dry-run] [--allow-dirty]
 *
 * Steps performed:
 *   1. Validates working tree is clean (unless --allow-dirty)
 *   2. Bumps `version` in package.json
 *   3. Promotes `## [Unreleased]` in CHANGELOG.md to `## [X.Y.Z] - YYYY-MM-DD`
 *   4. Verifies `pnpm run build:site` succeeds
 *   5. Commits `chore(release): vX.Y.Z` and creates annotated tag `vX.Y.Z`
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const PKG_PATH = path.join(REPO_ROOT, 'package.json');
const CHANGELOG_PATH = path.join(REPO_ROOT, 'CHANGELOG.md');

const args = process.argv.slice(2);
const bumpArg = args.find((a) => !a.startsWith('--'));
const dryRun = args.includes('--dry-run');
const allowDirty = args.includes('--allow-dirty');

if (!bumpArg || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: pnpm run release <patch|minor|major|X.Y.Z> [--dry-run] [--allow-dirty]');
  process.exit(bumpArg ? 0 : 1);
}

/** @param {string[]} gitArgs */
function git(gitArgs) {
  return execFileSync('git', ['-C', REPO_ROOT, ...gitArgs], { encoding: 'utf8' }).trim();
}

/**
 * Compute next SemVer string.
 * @param {string} current
 * @param {string} bump
 */
function nextVersion(current, bump) {
  const match = current.match(/^(\d+)\.(\d+)\.(\d+)$/);
  if (!match) throw new Error(`Invalid current package.json version: "${current}"`);
  let [major, minor, patch] = match.slice(1).map(Number);

  if (bump === 'major') return `${major + 1}.0.0`;
  if (bump === 'minor') return `${major}.${minor + 1}.0`;
  if (bump === 'patch') return `${major}.${minor}.${patch + 1}`;
  if (/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(bump)) return bump;

  throw new Error(`Invalid version bump "${bump}". Use patch, minor, major, or X.Y.Z.`);
}

if (!allowDirty && !dryRun) {
  const status = git(['status', '--porcelain']);
  if (status) {
    console.error('Working tree is not clean. Commit or stash changes first (or pass --allow-dirty).');
    process.exit(1);
  }
}

const pkg = JSON.parse(fs.readFileSync(PKG_PATH, 'utf8'));
const current = pkg.version;
const next = nextVersion(current, bumpArg);
const tag = `v${next}`;

const existingTag = git(['tag', '-l', tag]);
if (existingTag === tag) {
  console.error(`Tag "${tag}" already exists.`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);

if (dryRun) {
  console.log(`[dry-run] Would bump ${current} -> ${next} (${tag}) on ${today}`);
  process.exit(0);
}

// 1. Update package.json
pkg.version = next;
fs.writeFileSync(PKG_PATH, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');

// 2. Promote [Unreleased] in CHANGELOG.md if present
if (fs.existsSync(CHANGELOG_PATH)) {
  const raw = fs.readFileSync(CHANGELOG_PATH, 'utf8');
  if (raw.includes('## [Unreleased]')) {
    const updated = raw.replace(
      /## \[Unreleased\]\r?\n/,
      `## [Unreleased]\n\n## [${next}] - ${today}\n`
    );
    fs.writeFileSync(CHANGELOG_PATH, updated, 'utf8');
  }
}

// 3. Verify site build cleanly
execFileSync(process.execPath, [path.join(REPO_ROOT, 'scripts', 'build-site.mjs')], { stdio: 'inherit' });
fs.rmSync(path.join(REPO_ROOT, 'dist-site'), { recursive: true, force: true });

// 4. Commit and create annotated tag
const filesToStage = ['package.json'];
if (fs.existsSync(CHANGELOG_PATH)) filesToStage.push('CHANGELOG.md');
git(['add', ...filesToStage]);
git(['commit', '-m', `chore(release): ${tag}`]);
git(['tag', '-a', tag, '-m', `Release ${tag}`]);

console.log(`\nCreated release ${tag} (${current} -> ${next}).`);
console.log(`Push with: git push origin main --follow-tags`);
