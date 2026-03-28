import { Accordion as AccordionHero } from '@heroui/react'
import { ChevronDown } from 'lucide-react'
import type {
  AccordionItemProps as AccordionItemHeroProps,
  AccordionRootProps,
} from '@heroui/react'
import type { ReactNode } from 'react'

interface AccordionItemProps extends AccordionItemHeroProps {
  title: string | ReactNode
  children: ReactNode
  noSpace?: boolean
}

export const Accordion = (props: AccordionRootProps) => {
  return <AccordionHero {...props}>{props.children}</AccordionHero>
}

export const AccordionItem = (props: AccordionItemProps) => {
  return (
    <AccordionHero.Item {...props}>
      <AccordionHero.Heading>
        <AccordionHero.Trigger className={props.noSpace ? 'px-0' : ''}>
          {props.title}
          <AccordionHero.Indicator>
            <ChevronDown />
          </AccordionHero.Indicator>
        </AccordionHero.Trigger>
      </AccordionHero.Heading>
      <AccordionHero.Panel>
        <AccordionHero.Body className={props.noSpace ? 'px-0' : ''}>
          {props.children}
        </AccordionHero.Body>
      </AccordionHero.Panel>
    </AccordionHero.Item>
  )
}
