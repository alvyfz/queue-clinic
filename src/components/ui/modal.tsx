import { ModalBody, ModalFooter, ModalHeader } from '@heroui/react'
import type { ReactNode } from 'react'

const ModalContentCustom = ({
  body,
  footer,
  header,
  dividerHeader,
}: {
  body?: () => ReactNode
  footer?: () => ReactNode
  header?: () => ReactNode
  dividerHeader?: boolean
}) => (
  <>
    {header && (
      <ModalHeader className={dividerHeader ? 'border-b border-divider' : ''}>
        {header()}
      </ModalHeader>
    )}
    {body && <ModalBody>{body()}</ModalBody>}
    {footer && <ModalFooter>{footer()}</ModalFooter>}
  </>
)

export { ModalContentCustom }
