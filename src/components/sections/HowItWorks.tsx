import { Section } from '../ui/Section.tsx'
import s from './HowItWorks.module.css'

const steps = [
  { title: 'Скачай приложение', text: 'Выбери Android или Windows в разделе загрузки. Файл скачивается напрямую, без магазина приложений.' },
  { title: 'Установи и войди', text: 'Запусти установщик или APK, затем войди в свой аккаунт.' },
  { title: 'Подключись', text: 'Нажми кнопку подключения. Когда статус сменится на «Подключено», соединение защищено.' },
]

export function HowItWorks() {
  return (
    <Section id="how-it-works" title="Подключение за три шага">
      <ol className={s.steps}>
        {steps.map((step, i) => (
          <li key={step.title} className={s.step}>
            <span className={s.num} aria-hidden="true">
              {i + 1}
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
