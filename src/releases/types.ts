export type Platform = 'android' | 'windows'

export const PLATFORMS: readonly Platform[] = ['android', 'windows']

/** One published build. Field names match the manifest JSON / future API. */
export interface Release {
  platform: Platform
  version: string
  build_number: number
  file_name: string
  /** Absolute URL or a site-relative path such as /releases/android/app.apk */
  file_url: string
  /** Bytes */
  file_size: number
  sha256: string
  /** ISO date, e.g. 2026-12-10 */
  release_date: string
  changelog: string[]
  is_latest: boolean
}

export interface PlatformReleases {
  latest: Release | null
  previous: Release[]
}

export type ReleasesByPlatform = Record<Platform, PlatformReleases>
