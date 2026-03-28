import { Surface } from '@heroui/react'
import type { SurfaceRootProps } from '@heroui/react'

export const Section = (props: SurfaceRootProps) => {
  return (
    <Surface
      className={`w-full rounded-2xl p-3 ${props.className ?? ''}`}
      variant={props.variant ?? 'default'}
    >
      {props.children}
    </Surface>
  )
}
