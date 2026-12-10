import { useEffect, useState } from 'react'
import { Icon } from '../../ui/Icon.tsx'
import s from './Download.module.css'

export function Checksum({ value, compact }: { value: string; compact?: boolean }) {
  const [copied, setCopied] = useState<boolean | null>(null)

  useEffect(() => {
    if (copied === null) return
    const id = setTimeout(() => setCopied(null), 2000)
    return () => clearTimeout(id)
  }, [copied])

  const copy = () =>
    navigator.clipboard.writeText(value).then(
      () => setCopied(true),
      () => setCopied(false),
    )

  return (
    <div className={s.checksum}>
      {!compact && <span className={s.label}>SHA-256</span>}
      <code title={value}>{compact ? `${value.slice(0, 12)}…${value.slice(-6)}` : value}</code>
      <button type="button" className={s.iconBtn} onClick={copy} aria-label="Скопировать SHA-256">
        <Icon name={copied ? 'check' : 'copy'} size={16} />
      </button>
      <span className="sr-only" aria-live="polite">
        {copied === true ? 'Скопировано' : copied === false ? 'Не удалось скопировать: выдели хеш и скопируй вручную' : ''}
      </span>
    </div>
  )
}
