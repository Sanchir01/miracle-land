#!/usr/bin/env node
// Publish a build: copy the file into the releases folder, compute SHA-256 and size,
// append it to manifest.json and mark it as the latest for its platform.
//
//   node scripts/add-release.mjs <file> --platform android|windows --version 1.4.0 --build 140 \
//        [--changelog "Fix A" --changelog "Fix B"] [--dir public/releases] [--base-url /releases]
//
// --dir      releases folder on disk (on a live server: the deployed folder, e.g. /var/www/miracle-vpn/releases)
// --base-url URL prefix the files are served from (a CDN URL if files live there)
import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { copyFile, mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    platform: { type: 'string' },
    version: { type: 'string' },
    build: { type: 'string' },
    changelog: { type: 'string', multiple: true, default: [] },
    dir: { type: 'string', default: 'public/releases' },
    'base-url': { type: 'string', default: '/releases' },
  },
})

function fail(msg) {
  console.error(`add-release: ${msg}`)
  process.exit(1)
}

const [source] = positionals
const { platform, version } = values
const build = Number(values.build)
if (!source) fail('pass the build file as the first argument')
if (platform !== 'android' && platform !== 'windows') fail('--platform must be android or windows')
if (!version) fail('--version is required')
if (!Number.isInteger(build) || build < 0) fail('--build must be a non-negative integer')

const srcStat = await stat(source).catch(() => fail(`file not found: ${source}`))
if (!srcStat.isFile() || srcStat.size === 0) fail(`not a non-empty file: ${source}`)

const dir = resolve(values.dir)
const manifestPath = join(dir, 'manifest.json')
const manifest = JSON.parse(await readFile(manifestPath, 'utf8').catch(() => '{"releases":[]}'))
if (!Array.isArray(manifest.releases)) fail(`${manifestPath} has no "releases" array`)

const same = manifest.releases.filter((r) => r.platform === platform)
if (same.some((r) => r.version === version || r.build_number === build)) {
  fail(`${platform} ${version} (build ${build}) is already in the manifest`)
}

const fileName = basename(source)
const target = join(dir, platform, fileName)
if (same.some((r) => r.file_name === fileName)) fail(`${fileName} is already used by another ${platform} release`)

const sha256 = await new Promise((ok, err) => {
  const h = createHash('sha256')
  createReadStream(source).on('data', (c) => h.update(c)).on('end', () => ok(h.digest('hex'))).on('error', err)
})

await mkdir(join(dir, platform), { recursive: true })
if (resolve(source) !== target) await copyFile(source, target)

for (const r of same) r.is_latest = false
manifest.releases.push({
  platform,
  version,
  build_number: build,
  file_name: fileName,
  file_url: `${values['base-url'].replace(/\/$/, '')}/${platform}/${encodeURIComponent(fileName)}`,
  file_size: srcStat.size,
  sha256,
  release_date: new Date().toISOString().slice(0, 10),
  changelog: values.changelog,
  is_latest: true,
})

// Write-then-rename so a crash never leaves a half-written manifest behind.
await writeFile(`${manifestPath}.tmp`, JSON.stringify(manifest, null, 2) + '\n')
await rename(`${manifestPath}.tmp`, manifestPath)
console.log(`Published ${platform} ${version} (build ${build})\n  ${target}\n  sha256 ${sha256}`)
