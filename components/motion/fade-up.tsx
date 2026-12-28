'use client'

import * as React from 'react'
import { reveal } from '@/src/lib/reveal'

interface FadeUpProps {
  children: React.ReactNode
  className?: string
  /** Seconds. Inside a Stagger, this adds to the group's own timing. */
  delay?: number
  duration?: number
  distance?: number
}

const FadeUp = ({
  children,
  className,
  delay = 0,
  duration = 0.8,
  distance = 36,
}: FadeUpProps) => {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => (ref.current ? reveal(ref.current) : undefined), [])

  return (
    <div
      ref={ref}
      className={className}
      data-delay={delay || undefined}
      style={
        {
          '--reveal-duration': `${duration}s`,
          '--reveal-distance': `${distance}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
}

export { FadeUp }
