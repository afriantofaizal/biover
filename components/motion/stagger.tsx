import type { ReactNode } from 'react'

interface StaggerProps {
  children: ReactNode
  className?: string
  /** Seconds before the first item, then between items. */
  delay?: number
  stagger?: number
  /** For page heroes: plays on first paint, in CSS, without hiding content. */
  enter?: boolean
}

const Stagger = ({
  children,
  className,
  delay = 0,
  stagger = 0.1,
  enter = false,
}: StaggerProps) => (
  <div
    className={className}
    data-stagger={stagger}
    data-delay={delay}
    data-enter={enter || undefined}
  >
    {children}
  </div>
)

export { Stagger }
