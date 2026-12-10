import { site } from '../../../config/site.ts'
import { formatDate, formatSize } from '../../../releases/format.ts'
import { platformInfo } from '../../../releases/platforms.ts'
import type { Platform, PlatformReleases } from '../../../releases/types.ts'
import { useFileStatus } from '../../../releases/useReleases.ts'
import { Button, ButtonLink } from '../../ui/Button.tsx'
import { Icon } from '../../ui/Icon.tsx'
import { Checksum } from './Checksum.tsx'
import s from './Download.module.css'
import { ReleaseHistory } from './ReleaseHistory.tsx'

const support = <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>

export function PlatformCard({ platform, releases }: { platform: Platform; releases: PlatformReleases }) {
  const info = platformInfo[platform]
  const { latest, previous } = releases
  const status = useFileStatus(latest?.file_url)
  const title = `${site.name} для ${info.name}`
  const canDownload = latest !== null && status !== 'missing'

  return (
    <article className={s.card} aria-labelledby={`dl-${platform}`}>
      <div className={s.cardHead}>
        {/* The platform logo is itself a download link. */}
        {canDownload ? (
          <a className={s.logo} href={latest.file_url} download={latest.file_name} aria-label={`Скачать ${title}`}>
            <Icon name={info.icon} size={30} />
          </a>
        ) : (
          <span className={s.logo}>
            <Icon name={info.icon} size={30} />
          </span>
        )}
        <div>
          <h3 id={`dl-${platform}`}>{title}</h3>
          <p className={s.meta}>{latest ? `${info.fileKind}, сборка ${latest.build_number}` : info.fileKind}</p>
        </div>
      </div>

      {latest === null ? (
        <p className={s.notice}>
          <span>
            Сборка для {info.name} ещё не опубликована. Загляни позже или напиши в поддержку: {support}
          </span>
        </p>
      ) : (
        <>
          <dl className={s.specs}>
            <div>
              <dt>Версия</dt>
              <dd>{latest.version}</dd>
            </div>
            <div>
              <dt>Размер</dt>
              <dd>{formatSize(latest.file_size)}</dd>
            </div>
            <div>
              <dt>Обновлено</dt>
              <dd>
                <time dateTime={latest.release_date}>{formatDate(latest.release_date)}</time>
              </dd>
            </div>
          </dl>

          {canDownload ? (
            <ButtonLink size="lg" href={latest.file_url} download={latest.file_name} className={s.cta}>
              <Icon name="download" size={18} />
              {info.cta}
            </ButtonLink>
          ) : (
            <>
              <Button size="lg" disabled className={s.cta}>
                <Icon name="download" size={18} />
                {info.cta}
              </Button>
              <p className={s.notice} role="status">
                <Icon name="alert" size={16} />
                <span>
                  Файл версии {latest.version} сейчас недоступен. Попробуй позже или напиши в поддержку: {support}
                </span>
              </p>
            </>
          )}

          <Checksum value={latest.sha256} />

          {latest.changelog.length > 0 && (
            <div className={s.changelog}>
              <h4>Что нового в {latest.version}</h4>
              <ul>
                {latest.changelog.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      <ReleaseHistory releases={previous} />
    </article>
  )
}
