import type { ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal.ts'
import s from './Section.module.css'

type Props = {
  id: string
  title: string
  lead?: ReactNode
  /** 'split': heading column on the left, content on the right (desktop). */
  layout?: 'stack' | 'split'
  children: ReactNode
}

export function Section({ id, title, lead, layout = 'stack', children }: Props) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={s.section}>
      <div ref={ref} className={`wrap ${s[layout]}`}>
        <header className={s.head}>
          <h2 id={`${id}-title`}>{title}</h2>
          {lead && <p className={s.lead}>{lead}</p>}
        </header>
        <div>{children}</div>
      </div>
    </section>
  )
}
