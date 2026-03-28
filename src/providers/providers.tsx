import { Toast } from '@heroui/react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import ModalProvider from './modal-provider'
import { CommonProvider } from '@/context/common-context'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
    >
      <Toast.Provider placement="top end" />
      <CommonProvider>
        <ModalProvider>{children}</ModalProvider>
      </CommonProvider>
    </NextThemesProvider>
  )
}
