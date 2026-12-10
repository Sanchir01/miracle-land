import { PLATFORMS } from '../../../releases/types.ts'
import type { ReleasesState } from '../../../releases/useReleases.ts'
import { Button } from '../../ui/Button.tsx'
import { Section } from '../../ui/Section.tsx'
import s from './Download.module.css'
import { PlatformCard } from './PlatformCard.tsx'

export function Download({ releases }: { releases: ReleasesState & { retry: () => void } }) {
  return (
    <Section
      id="download"
      title="Скачать приложение"
      lead="Последние версии для Android и Windows. Сверь SHA-256 скачанного файла с указанным здесь, чтобы убедиться, что он не изменён."
    >
      {releases.status === 'loading' && (
        <div className={s.grid} aria-busy="true" aria-label="Загружаем список версий">
          <div className={`${s.card} ${s.skeleton}`} />
          <div className={`${s.card} ${s.skeleton}`} />
        </div>
      )}
      {releases.status === 'error' && (
        <div className={s.error} role="alert">
          <p>Не удалось загрузить список версий. Проверь подключение и попробуй ещё раз.</p>
          <Button variant="ghost" onClick={releases.retry}>
            Повторить
          </Button>
        </div>
      )}
      {releases.status === 'ready' && (
        <div className={s.grid}>
          {PLATFORMS.map((p) => (
            <PlatformCard key={p} platform={p} releases={releases.data[p]} />
          ))}
        </div>
      )}
    </Section>
  )
}
