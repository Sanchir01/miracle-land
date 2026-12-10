import { nav, site } from '../../config/site.ts'
import { Logo } from '../ui/Logo.tsx'
import s from './Footer.module.css'

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.brand}>
          <Logo />
          <p>Безопасное и приватное подключение на Android и Windows.</p>
        </div>

        <nav aria-label="Разделы">
          <h2 className={s.heading}>Разделы</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Ресурсы">
          <h2 className={s.heading}>Ресурсы</h2>
          <ul>
            <li>
              <a href="#download">Скачать для Android</a>
            </li>
            <li>
              <a href="#download">Скачать для Windows</a>
            </li>
            {site.docsUrl && (
              <li>
                <a href={site.docsUrl}>Документация</a>
              </li>
            )}
            {site.privacyUrl && (
              <li>
                <a href={site.privacyUrl}>Политика конфиденциальности</a>
              </li>
            )}
          </ul>
        </nav>

        <div>
          <h2 className={s.heading}>Поддержка</h2>
          <ul>
            <li>
              <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={`wrap ${s.bottom}`}>
        © {new Date().getFullYear()} {site.name}
      </div>
    </footer>
  )
}
