import { Button, Modal, useOverlayState } from '@heroui/react'
import { X } from 'lucide-react'
import type { ICommonContext, TAlertModal } from '@/types/common-context.type'
import { useCommon } from '@/context/common-context'
import { ModalContentCustom } from '@/components/ui/modal'

export default function ModalProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const common = useCommon()

  const modal = common.modal

  const onOpenChanges = () => {
    common.closeModal()

    if (modal.onClose) {
      modal.onClose()
    }
  }

  const overlayState = useOverlayState({
    isOpen: modal.visible,
    onOpenChange: (isOpen) => {
      if (!isOpen) {
        onOpenChanges()
      }
    },
  })

  const modalSize: 'xs' | 'sm' | 'md' | 'lg' | 'full' =
    modal.size === 'xs' ||
    modal.size === 'sm' ||
    modal.size === 'md' ||
    modal.size === 'lg' ||
    modal.size === 'full'
      ? modal.size
      : modal.size === 'xl' || modal.size === '2xl'
        ? 'lg'
        : 'full'

  const closeTriggerClassName = `mr-4 mt-1 ${modal.classNames?.closeButton || ''}`
  return (
    <>
      <Modal state={overlayState}>
        <Modal.Backdrop
          isDismissable={false}
          className={modal.classNames?.backdrop}
          variant="opaque"
        >
          <Modal.Container
            scroll="inside"
            size={modalSize}
            className={modal.classNames?.base}
          >
            <Modal.Dialog className={modal.classNames?.modal}>
              {!modal.hiddenClose ? (
                <Modal.CloseTrigger
                  aria-label="Close modal"
                  className={closeTriggerClassName}
                >
                  <X size={18} />
                </Modal.CloseTrigger>
              ) : null}
              <div className={modal.classNames?.header} />
              <div className={modal.classNames?.body}>
                {modal.component(() => overlayState.close())}
              </div>
              <div className={modal.classNames?.footer} />
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
      {children}
    </>
  )
}

export const showAlertModal = (alert: TAlertModal, common: ICommonContext) => {
  const confirmVariant: 'primary' | 'secondary' | 'danger' =
    alert.color === 'danger'
      ? 'danger'
      : alert.color === 'primary'
        ? 'primary'
        : 'secondary'

  common.setModal({
    visible: true,
    component: (onClose: () => void) => (
      <ModalContentCustom
        body={() => (
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold text-foreground">
              {alert.title}
            </h2>
            {alert.description && (
              <p
                className="text-sm text-muted mb-2"
                dangerouslySetInnerHTML={{ __html: alert.description }}
              />
            )}
          </div>
        )}
        footer={() => (
          <div className="flex flex-col-reverse lg:flex-row gap-1 lg:gap-2 w-full">
            <Button
              onPress={() => {
                common.closeModal()
                onClose()
                alert.onCancel?.()
              }}
              className="w-full"
              size="sm"
              variant="outline"
            >
              {alert.textCancel || 'Batal'}
            </Button>
            <Button
              className="w-full"
              onPress={() => {
                common.closeModal()
                alert.onConfirm()
              }}
              isPending={common.loading}
              size="sm"
              variant={confirmVariant}
            >
              {alert.textConfirm || 'Ya, Lanjutkan'}
            </Button>
          </div>
        )}
        header={
          alert.icon && alert.color
            ? () => <div className="w-fit">Header</div>
            : undefined
        }
      />
    ),

    onClose: alert.onClose,
    size: 'sm',
    hiddenClose: alert.hiddenClose,
  })
}
