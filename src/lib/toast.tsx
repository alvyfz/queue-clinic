import { toast as herouiToast } from '@heroui/react'

type ToastVariant = 'default' | 'accent' | 'success' | 'warning' | 'danger'

const handleToast = (
  title?: string,
  description?: string,
  variant?: ToastVariant,
) => {
  const message = title ?? description ?? ''
  const options = title ? { description } : undefined

  if (variant === 'success') return herouiToast.success(message, options)
  if (variant === 'danger') return herouiToast.danger(message, options)
  if (variant === 'warning') return herouiToast.warning(message, options)
  if (variant === 'accent') return herouiToast.info(message, options)

  return herouiToast(message, options)
}

const toast = {
  success: (title: string, description?: string) =>
    handleToast(title, description, 'success'),
  error: (description: string) => handleToast(description, undefined, 'danger'),
  info: (title: string, description?: string) =>
    handleToast(title, description, 'accent'),
  handleToast,
  promise: <T,>(
    loading: string,
    success: string,
    promise: Promise<T>,
    error: string,
  ) =>
    herouiToast.promise(promise, {
      loading,
      success,
      error,
    }),
}

export default toast
