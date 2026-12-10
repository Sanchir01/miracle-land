import type { ReactNode } from 'react'
import { site } from '../../config/site.ts'
import { Icon } from '../ui/Icon.tsx'
import { Section } from '../ui/Section.tsx'
import s from './Faq.module.css'

const items: { q: string; a: ReactNode }[] = [
  {
    q: 'Как установить VPN на Android?',
    a: (
      <ol>
        <li>
          Скачай APK в разделе <a href="#download">«Скачать»</a>.
        </li>
        <li>Открой файл. Если Android попросит, разреши установку из этого источника.</li>
        <li>Нажми «Установить», затем открой приложение и войди в аккаунт.</li>
      </ol>
    ),
  },
  {
    q: 'Как установить VPN на Windows?',
    a: (
      <ol>
        <li>
          Скачай установщик в разделе <a href="#download">«Скачать»</a>.
        </li>
        <li>Запусти файл и следуй шагам мастера установки.</li>
        <li>Если Windows покажет предупреждение SmartScreen, сверь SHA-256 файла с указанным на сайте и только потом продолжай.</li>
      </ol>
    ),
  },
  {
    q: 'Как подключиться к серверу?',
    a: 'Открой приложение, войди в аккаунт и нажми кнопку подключения. Когда статус сменится на «Подключено», весь трафик идёт через VPN.',
  },
  {
    q: 'На скольких устройствах можно использовать VPN?',
    a: site.deviceLimit
      ? `Один аккаунт можно использовать на ${site.deviceLimit} устройствах одновременно.`
      : 'Это зависит от тарифа. Если не уверен, уточни в поддержке.',
  },
  {
    q: 'Что делать, если подключение не работает?',
    a: (
      <ol>
        <li>Проверь, что интернет работает без VPN.</li>
        <li>Отключись и подключись заново, либо выбери другой сервер.</li>
        <li>Обнови приложение до последней версии.</li>
        <li>
          Если не помогло, напиши в поддержку: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. Укажи устройство и версию приложения.
        </li>
      </ol>
    ),
  },
  {
    q: 'Как обновить приложение?',
    a: (
      <>
        Скачай новую версию в разделе <a href="#download">«Скачать»</a> и установи её поверх старой. Удалять предыдущую версию не нужно.
      </>
    ),
  },
]

export function Faq() {
  return (
    <Section id="faq" layout="split" title="Частые вопросы" lead={<>Не нашёл ответ? Напиши на <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</>}>
      <div className={s.list}>
        {items.map((item) => (
          <details key={item.q} className={s.item}>
            <summary>
              {item.q}
              <Icon name="chevron" size={20} className={s.chevron} />
            </summary>
            <div className={s.answer}>{item.a}</div>
          </details>
        ))}
      </div>
    </Section>
  )
}
