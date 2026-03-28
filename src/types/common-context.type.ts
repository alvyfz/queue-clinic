import z from 'zod'
import type { ReactNode } from 'react'

export type TModal = {
  visible: boolean
  component: (onClose: () => void) => ReactNode | null
  onClose?: () => void
  hiddenClose?: boolean
  size:
    | 'xs'
    | 'sm'
    | 'md'
    | 'lg'
    | 'xl'
    | '2xl'
    | '3xl'
    | '4xl'
    | '5xl'
    | 'full'
  classNames?: {
    modal?: string
    header?: string
    body?: string
    footer?: string
    backdrop?: string
    base?: string
    closeButton?: string
  }
}

export type TAlertModal = {
  icon?: string
  title: string
  description?: string
  textConfirm?: string
  color?: 'primary' | 'warning' | 'default' | 'secondary' | 'success' | 'danger'
  onConfirm: () => void
  onClose?: () => void
  textCancel?: string
  onCancel?: () => void
  hiddenClose?: boolean
}

export interface IAuth {
  accessToken: string
  refreshToken: string
  user: any | null
  isAuthenticated: boolean
}

export interface ICommonContext {
  modal: TModal
  loading: boolean
  setModal: (modal: Partial<TModal>) => void
  setLoading: (loading: boolean) => void
  closeModal: () => void
  showAlert: (alert: TAlertModal) => void
}

export const CommonListSchema = z.object({
  search: z.string().optional(),
  size: z.number().min(5).optional(),
  page: z.number().min(1).optional(),
})
