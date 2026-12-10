import { site } from '../../config/site.ts'

/** Mark: a tunnel mouth — two nested arches. Same drawing as public/favicon.svg. */
export function Logo() {
  return (
    <a href="#top" aria-label={`${site.name}, наверх`} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#6a5cff" />
        <path d="M8 24V15a8 8 0 0 1 16 0v9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M12.5 24v-8.5a3.5 3.5 0 0 1 7 0V24" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em' }}>{site.name}</span>
    </a>
  )
}
