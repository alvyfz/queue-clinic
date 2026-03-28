import { Button as ButtonHero, Spinner } from '@heroui/react'
import type { ReactNode } from 'react'
import type { ButtonProps } from '@heroui/react'

export const Button = (props: ButtonProps) => {
  return (
    <ButtonHero {...props}>
      {props.isPending ? <Spinner color="current" size="sm" /> : null}
      {props.children as ReactNode}
    </ButtonHero>
  )
}
