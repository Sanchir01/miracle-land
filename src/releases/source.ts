// Data adapter. Today: a static manifest. Later: point VITE_RELEASES_URL at the API, same JSON shape.
import { groupByPlatform, parseManifest } from './parse.ts'
import type { ReleasesByPlatform } from './types.ts'

const RELEASES_URL: string = import.meta.env.VITE_RELEASES_URL || '/releases/manifest.json'

export async function fetchReleases(signal?: AbortSignal): Promise<ReleasesByPlatform> {
  // no-cache: a freshly uploaded build must show up without a frontend redeploy.
  const res = await fetch(RELEASES_URL, { cache: 'no-cache', signal })
  if (!res.ok) throw new Error(`Releases manifest: HTTP ${res.status}`)
  const { releases, rejected } = parseManifest(await res.json())
  if (rejected > 0) console.warn(`Releases manifest: ${rejected} invalid entries skipped`)
  return groupByPlatform(releases)
}

export type FileStatus = 'checking' | 'available' | 'missing' | 'unknown'

const checks = new Map<string, Promise<FileStatus>>()

/** HEAD the file once per page load (hero and download cards share the result).
 *  'unknown' when the check itself is impossible (CORS, offline): the link stays usable. */
export function checkFile(url: string): Promise<FileStatus> {
  let p = checks.get(url)
  if (!p) {
    p = headFile(url)
    checks.set(url, p)
  }
  return p
}

async function headFile(url: string): Promise<FileStatus> {
  try {
    const res = await fetch(url, { method: 'HEAD', cache: 'no-cache' })
    if (!res.ok) return 'missing'
    // SPA hosts (and the Vite dev server) answer unknown paths with index.html and 200.
    if (res.headers.get('content-type')?.includes('text/html')) return 'missing'
    return 'available'
  } catch {
    return 'unknown'
  }
}
