import { site } from '../../config/site.ts'
import { Icon, type IconName } from '../ui/Icon.tsx'
import { Section } from '../ui/Section.tsx'
import s from './Features.module.css'

const devices = site.deviceLimit
  ? `Один аккаунт работает на ${site.deviceLimit} устройствах одновременно: телефоне на Android и компьютере с Windows.`
  : 'Один аккаунт для телефона на Android и компьютера с Windows. Сколько устройств подключать одновременно, зависит от тарифа.'

const protocols = site.protocols.length
  ? `Подключение идёт по ${site.protocols.join(' и ')}.`
  : 'Подключение использует современные протоколы шифрования.'

const features: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'shield',
    title: 'Защищённое соединение',
    text: 'Весь трафик между устройством и сервером идёт по зашифрованному туннелю. Даже в открытом Wi‑Fi его нельзя прочитать или подменить.',
  },
  {
    icon: 'eyeOff',
    title: 'Приватность в интернете',
    text: 'Провайдер и владелец сети не видят, какие сайты ты открываешь. Сайты видят адрес VPN-сервера, а не твой.',
  },
  { icon: 'devices', title: 'Несколько устройств', text: devices },
  {
    icon: 'bolt',
    title: 'Быстрое подключение',
    text: 'Войди один раз, а дальше подключайся одним нажатием.',
  },
  {
    icon: 'sliders',
    title: 'Простое управление',
    text: 'VPN включается и выключается в приложении. Настраивать вручную ничего не нужно.',
  },
  { icon: 'key', title: 'Современное шифрование', text: protocols },
]

export function Features() {
  return (
    <Section
      id="features"
      layout="split"
      title="Защита, которую не нужно настраивать"
      lead={`${site.name} работает в фоне. Ты пользуешься интернетом как обычно, а соединение остаётся закрытым.`}
    >
      <ul className={s.list}>
        {features.map((f) => (
          <li key={f.title} className={s.item}>
            <Icon name={f.icon} size={22} className={s.icon} />
            <div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
