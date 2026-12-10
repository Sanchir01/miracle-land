import { platformInfo } from '../../releases/platforms.ts'
import type { Platform } from '../../releases/types.ts'
import type { ReleasesState } from '../../releases/useReleases.ts'
import { useFileStatus } from '../../releases/useReleases.ts'
import { ButtonLink } from '../ui/Button.tsx'
import { Icon } from '../ui/Icon.tsx'
import s from './Hero.module.css'
import { TunnelVisual } from './TunnelVisual.tsx'

function HeroDownload({ platform, releases, primary }: { platform: Platform; releases: ReleasesState; primary?: boolean }) {
  const info = platformInfo[platform]
  const latest = releases.status === 'ready' ? releases.data[platform].latest : null
  const status = useFileStatus(latest?.file_url)
  // Direct download when the file is there; otherwise jump to the download section, which explains why.
  const direct = latest && status !== 'missing'
  return (
    <ButtonLink
      size="lg"
      variant={primary ? 'primary' : 'ghost'}
      href={direct ? latest.file_url : '#download'}
      download={direct ? latest.file_name : undefined}
    >
      <Icon name={info.icon} size={20} />
      {info.heroCta}
    </ButtonLink>
  )
}

export function Hero({ releases }: { releases: ReleasesState }) {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={`wrap ${s.grid}`}>
        <div className={s.copy}>
          <h1 id="hero-title" className={s.title}>
            Твой интернет.
            <br />
            Твои правила.
          </h1>
          <p className={s.sub}>Безопасное и приватное подключение к интернету на всех твоих устройствах.</p>
          <div className={s.ctas}>
            <HeroDownload platform="windows" releases={releases} primary />
            <HeroDownload platform="android" releases={releases} />
          </div>
        </div>
        <TunnelVisual />
      </div>
    </section>
  )
}
