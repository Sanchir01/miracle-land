// Pure parsing/grouping: no browser or Vite APIs, so scripts/releases.test.ts can run it in Node.
import type { Platform, PlatformReleases, Release, ReleasesByPlatform } from './types.ts'

const SHA256 = /^[a-f0-9]{64}$/i
const DATE = /^\d{4}-\d{2}-\d{2}$/

function isPlatform(v: unknown): v is Platform {
  return v === 'android' || v === 'windows'
}

/** Only http(s) URLs or site-relative paths: the manifest must never inject javascript: or data: links. */
export function isSafeFileUrl(url: string): boolean {
  if (url.startsWith('/') && !url.startsWith('//')) return true
  try {
    const { protocol } = new URL(url)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}

export function isRelease(v: unknown): v is Release {
  if (typeof v !== 'object' || v === null) return false
  const r = v as Record<string, unknown>
  return (
    isPlatform(r.platform) &&
    typeof r.version === 'string' && r.version.length > 0 &&
    Number.isInteger(r.build_number) &&
    typeof r.file_name === 'string' && r.file_name.length > 0 &&
    typeof r.file_url === 'string' && isSafeFileUrl(r.file_url) &&
    typeof r.file_size === 'number' && r.file_size > 0 &&
    typeof r.sha256 === 'string' && SHA256.test(r.sha256) &&
    typeof r.release_date === 'string' && DATE.test(r.release_date) &&
    Array.isArray(r.changelog) && r.changelog.every((c) => typeof c === 'string') &&
    typeof r.is_latest === 'boolean'
  )
}

/** Accepts `{ releases: [...] }` or a bare array. Invalid entries are dropped, not fatal. */
export function parseManifest(json: unknown): { releases: Release[]; rejected: number } {
  const list = Array.isArray(json)
    ? json
    : typeof json === 'object' && json !== null && Array.isArray((json as { releases?: unknown }).releases)
      ? (json as { releases: unknown[] }).releases
      : null
  if (!list) throw new Error('Manifest must be an array or { "releases": [...] }')
  const releases = list.filter(isRelease)
  return { releases, rejected: list.length - releases.length }
}

function groupOne(releases: Release[]): PlatformReleases {
  const sorted = [...releases].sort((a, b) => b.build_number - a.build_number)
  // Prefer the explicit flag; fall back to the highest build if nobody is flagged.
  const latest = sorted.find((r) => r.is_latest) ?? sorted[0] ?? null
  return { latest, previous: sorted.filter((r) => r !== latest) }
}

export function groupByPlatform(releases: Release[]): ReleasesByPlatform {
  return {
    android: groupOne(releases.filter((r) => r.platform === 'android')),
    windows: groupOne(releases.filter((r) => r.platform === 'windows')),
  }
}
