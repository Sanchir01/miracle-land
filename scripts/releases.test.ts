// Run: node scripts/releases.test.ts
import assert from 'node:assert/strict'
import { groupByPlatform, isSafeFileUrl, parseManifest } from '../src/releases/parse.ts'
import type { Release } from '../src/releases/types.ts'

const base: Release = {
  platform: 'android',
  version: '1.0.0',
  build_number: 100,
  file_name: 'a.apk',
  file_url: '/releases/android/a.apk',
  file_size: 1000,
  sha256: 'a'.repeat(64),
  release_date: '2026-12-01',
  changelog: [],
  is_latest: false,
}

// Validation drops bad entries instead of failing the whole page.
const { releases, rejected } = parseManifest({
  releases: [
    base,
    { ...base, version: '1.1.0', build_number: 110, is_latest: true },
    { ...base, version: '1.2.0', build_number: 120 }, // newer but not flagged latest
    { ...base, platform: 'windows', file_url: 'javascript:alert(1)' },
    { ...base, platform: 'ios' },
    { ...base, sha256: 'xyz' },
  ],
})
assert.equal(releases.length, 3)
assert.equal(rejected, 3)

const g = groupByPlatform(releases)
assert.equal(g.android.latest?.version, '1.1.0', 'explicit is_latest wins')
assert.deepEqual(g.android.previous.map((r) => r.version), ['1.2.0', '1.0.0'])
assert.equal(g.windows.latest, null)

// No flag at all: highest build wins.
assert.equal(groupByPlatform([base, { ...base, build_number: 5 }]).android.latest?.build_number, 100)

assert.ok(isSafeFileUrl('https://cdn.example.com/a.exe'))
assert.ok(!isSafeFileUrl('//evil.example/a.exe'))
assert.ok(!isSafeFileUrl('data:text/html,hi'))
assert.throws(() => parseManifest({ nope: 1 }))
assert.deepEqual(parseManifest([]).releases, [])

console.log('releases.test: ok')
