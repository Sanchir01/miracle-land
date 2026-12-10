import { nav } from '../../config/site.ts'
import { ButtonLink } from '../ui/Button.tsx'
import { Logo } from '../ui/Logo.tsx'
import s from './Header.module.css'

export function Header() {
  return (
    <header className={s.header}>
      <div className={`wrap ${s.row}`}>
        <Logo />
        <nav aria-label="Основная навигация" className={s.nav}>
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <ButtonLink href="#download">Скачать</ButtonLink>
      </div>
    </header>
  )
}
