import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type {
  ICommonContext,
  TAlertModal,
  TModal,
} from '@/types/common-context.type'
import { showAlertModal } from '@/providers/modal-provider'

const CommonContext = createContext<ICommonContext | undefined>(undefined)

export const CommonProvider = ({ children }: { children: ReactNode }) => {
  const [modal, setModalState] = useState<TModal>({
    visible: false,
    component: () => null,
    size: 'md',
  })
  const [loading, setLoading] = useState(false)

  const setModal = (newModal: Partial<TModal>) => {
    setTimeout(() => {
      setModalState((prev) => ({ ...prev, ...newModal, visible: true }))
    }, 150)
  }

  const closeModal = () => {
    setModalState((prev) => ({
      ...prev,
      visible: false,
      hiddenClose: false,
      component: () => null,
    }))
  }

  const showAlert = (alert: TAlertModal) => {
    // This is a placeholder for the actual implementation from modal-provider
    showAlertModal(alert, value)
  }

  const value = {
    modal,
    loading,
    setModal,
    setLoading,
    closeModal,
    showAlert,
  }

  return (
    <CommonContext.Provider value={value}>{children}</CommonContext.Provider>
  )
}

export const useCommon = (): ICommonContext => {
  const context = useContext(CommonContext)
  if (context === undefined) {
    throw new Error('useCommon must be used within a CommonProvider')
  }
  return context
}
