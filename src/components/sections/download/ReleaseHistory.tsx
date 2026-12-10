import { useState } from 'react'
import { formatDate, formatSize } from '../../../releases/format.ts'
import type { Release } from '../../../releases/types.ts'
import { useFileStatus } from '../../../releases/useReleases.ts'
import { Icon } from '../../ui/Icon.tsx'
import { Checksum } from './Checksum.tsx'
import s from './Download.module.css'

function HistoryRow({ release }: { release: Release }) {
  const status = useFileStatus(release.file_url)
  return (
    <li className={s.historyRow}>
      <div>
        <strong>{release.version}</strong>
        <span className={s.meta}>
          {formatDate(release.release_date)}, {formatSize(release.file_size)}
        </span>
      </div>
      <Checksum value={release.sha256} compact />
      {status === 'missing' ? (
        <span className={s.meta}>Файл недоступен</span>
      ) : (
        <a className={s.historyLink} href={release.file_url} download={release.file_name} aria-label={`Скачать версию ${release.version}`}>
          <Icon name="download" size={16} />
          Скачать
        </a>
      )}
    </li>
  )
}

export function ReleaseHistory({ releases }: { releases: Release[] }) {
  // Rows (and their availability checks) mount only once the list is opened.
  const [open, setOpen] = useState(false)
  if (releases.length === 0) return null
  return (
    <details className={s.history} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        Предыдущие версии ({releases.length})
        <Icon name="chevron" size={18} className={s.chevron} />
      </summary>
      {open && (
        <ul>
          {releases.map((r) => (
            <HistoryRow key={r.build_number} release={r} />
          ))}
        </ul>
      )}
    </details>
  )
}
