import { Button } from '@heroui/react'
import { Link } from '@tanstack/react-router'
import { Section } from '../ui/section'

export function GlobalNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Section className="p-8 max-w-xl w-full text-center">
        <h1 className="text-9xl font-bold">404</h1>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight">
          Halaman Tidak Ditemukan
        </h2>
        <p className="mt-2 text-muted">
          Maaf, kami tidak dapat menemukan halaman yang Anda cari. Mungkin link
          tersebut salah atau sudah dipindahkan.
        </p>
        <div className="mt-6">
          <Link to="/">
            <Button variant="secondary">Kembali ke Beranda</Button>
          </Link>
        </div>
      </Section>
    </div>
  )
}
