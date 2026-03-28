import { Button } from '@heroui/react'
import { Link } from '@tanstack/react-router'
import { Section } from '../ui/section'

interface GlobalErrorProps {
  error?: Error
  reset?: () => void
}

export function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Section className="p-8 max-w-xl w-full text-center">
        <h1 className="text-9xl font-bold text-muted">
          {error?.message.includes('404') ? '404' : 'Error'}
        </h1>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight">
          {error?.message.includes('404')
            ? 'Halaman Tidak Ditemukan'
            : 'Terjadi Kesalahan'}
        </h2>
        <p className="mt-2">
          {error?.message.includes('404')
            ? 'Maaf, kami tidak dapat menemukan halaman yang Anda cari. Mungkin link tersebut salah atau sudah dipindahkan.'
            : error?.message ||
              'Maaf, terjadi kesalahan yang tidak terduga. Silakan coba lagi.'}
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link to="/">
            <Button variant="outline">Kembali ke Beranda</Button>
          </Link>
          {reset && (
            <Button variant="primary" onPress={reset}>
              Coba Lagi
            </Button>
          )}
        </div>
      </Section>
    </div>
  )
}
