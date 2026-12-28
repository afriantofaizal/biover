import type { ComponentProps } from 'react'
import { FadeUp } from './fade-up'

const FadeIn = ({
  duration = 0.6,
  ...props
}: Omit<ComponentProps<typeof FadeUp>, 'distance'>) => (
  <FadeUp duration={duration} distance={0} {...props} />
)

export { FadeIn }
