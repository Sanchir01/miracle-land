import { useCallback, useEffect, useState } from 'react'
import { checkFile, fetchReleases, type FileStatus } from './source.ts'
import type { ReleasesByPlatform } from './types.ts'

export type ReleasesState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: ReleasesByPlatform }

export function useReleases(): ReleasesState & { retry: () => void } {
  const [state, setState] = useState<ReleasesState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const ctrl = new AbortController()
    fetchReleases(ctrl.signal)
      .then((data) => setState({ status: 'ready', data }))
      .catch((e: Error) => {
        if (e.name !== 'AbortError') setState({ status: 'error' })
      })
    return () => ctrl.abort()
  }, [attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  return { ...state, retry }
}

export function useFileStatus(url: string | undefined): FileStatus {
  const [result, setResult] = useState<{ url: string; status: FileStatus } | null>(null)

  useEffect(() => {
    if (!url) return
    let live = true
    checkFile(url).then((status) => live && setResult({ url, status }))
    return () => {
      live = false
    }
  }, [url])

  if (!url) return 'missing'
  return result?.url === url ? result.status : 'checking'
}
