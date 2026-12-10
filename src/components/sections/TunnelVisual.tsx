import { useEffect, useState, type CSSProperties } from 'react'
import { Icon } from '../ui/Icon.tsx'
import s from './TunnelVisual.module.css'

// Readable request on the way in, ciphertext once inside the tunnel.
const PACKETS = [
  ['GET /', '9f3a'],
  ['DNS', 'c07e'],
  ['login', '5b1d'],
  ['img', 'e84f'],
  ['POST', '2a96'],
] as const

function useSessionClock() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setSeconds((n) => n + 1), 1000)
    return () => clearInterval(id)
  }, [])
  return [seconds / 3600, (seconds / 60) % 60, seconds % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':')
}

export function TunnelVisual() {
  const clock = useSessionClock()
  return (
    <figure className={s.panel}>
      <figcaption className="sr-only">
        Схема: устройство подключено к серверу через зашифрованный туннель. Данные внутри туннеля зашифрованы.
      </figcaption>
      <div aria-hidden="true">
        <div className={s.bar}>
          <span className={s.status}>
            <span className={s.dot} />
            Подключено
          </span>
          <span className={s.clock}>{clock}</span>
        </div>

        <div className={s.stage}>
          <div className={s.node}>
            <Icon name="laptop" size={26} />
            <span>Устройство</span>
          </div>
          <div className={s.lane}>
            <div className={s.tube}>
              <Icon name="shield" size={14} className={s.lock} />
            </div>
            {PACKETS.map(([plain, cipher], i) => (
              <span key={plain} className={s.packet} style={{ '--i': i } as CSSProperties}>
                <span className={s.plain}>{plain}</span>
                <span className={s.cipher}>{cipher}</span>
              </span>
            ))}
          </div>
          <div className={`${s.node} ${s.server}`}>
            <Icon name="server" size={26} />
            <span>VPN-сервер</span>
          </div>
        </div>

        <dl className={s.facts}>
          <div>
            <dt>Трафик</dt>
            <dd>Зашифрован</dd>
          </div>
          <div>
            <dt>Ваш IP</dt>
            <dd>Скрыт</dd>
          </div>
          <div>
            <dt>Туннель</dt>
            <dd>Активен</dd>
          </div>
        </dl>
      </div>
    </figure>
  )
}
