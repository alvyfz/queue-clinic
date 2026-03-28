import type { ReactNode } from 'react'

export const ScreenContainer = ({ children }: { children: ReactNode }) => {
  return <div className="my-6 flex flex-col gap-4">{children}</div>
}
