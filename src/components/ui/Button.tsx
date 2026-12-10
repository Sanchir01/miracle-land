import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import s from './Button.module.css'

type Look = { variant?: 'primary' | 'ghost'; size?: 'md' | 'lg' }

function cls({ variant = 'primary', size = 'md' }: Look, extra?: string) {
  return [s.btn, s[variant], s[size], extra].filter(Boolean).join(' ')
}

export function ButtonLink({ variant, size, className, ...rest }: Look & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cls({ variant, size }, className)} {...rest} />
}

export function Button({ variant, size, className, type = 'button', ...rest }: Look & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={cls({ variant, size }, className)} {...rest} />
}
