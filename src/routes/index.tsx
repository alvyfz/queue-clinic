import { Link, createFileRoute } from '@tanstack/react-router'
import { Card } from '@heroui/react'
import { ClipboardList, LayoutDashboard, Tv2 } from 'lucide-react'

import type { Metadata } from '@/types/seo.type'
import { generateMetaTags, staticPageMetadata } from '@/lib/seo/meta'
import { Brand } from '@/components/ui/brand'
import { Button } from '@/components/ui/button'
import { ScreenContainer } from '@/components/ui/screen-container'

export const Route = createFileRoute('/')({
  head: () => {
    const homeMetadata = {
      ...staticPageMetadata['/'],
    }
    const meta = generateMetaTags(homeMetadata as Metadata)

    return {
      meta,
      links: [
        {
          rel: 'canonical',
          href: homeMetadata.url,
        },
      ],
    }
  },
  component: App,
})

function App() {
  return (
    <div className="layout-section">
      <ScreenContainer>
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Brand />
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Link to="/register">
                <Button fullWidth className="sm:w-auto" variant="primary">
                  Registrasi
                </Button>
              </Link>
              <Link to="/monitor">
                <Button fullWidth className="sm:w-auto" variant="secondary">
                  Monitor
                </Button>
              </Link>
              <Link to="/admin">
                <Button fullWidth className="sm:w-auto" variant="secondary">
                  Admin
                </Button>
              </Link>
            </div>
          </div>

          <Card variant="secondary">
            <Card.Header>
              <Card.Title>Navigasi Utama</Card.Title>
              <Card.Description>
                Pilih fitur yang ingin Anda akses.
              </Card.Description>
            </Card.Header>
            <Card.Content>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <Card className="h-full" variant="tertiary">
                  <Card.Header>
                    <div className="flex items-center gap-3">
                      <ClipboardList className="h-5 w-5 text-accent" />
                      <Card.Title className="text-base">Registrasi</Card.Title>
                    </div>
                    <Card.Description>
                      Daftarkan pasien dan ambil nomor antrian.
                    </Card.Description>
                  </Card.Header>
                  <Card.Footer>
                    <Link className="w-full" to="/register">
                      <Button fullWidth variant="primary">
                        Buka Registrasi
                      </Button>
                    </Link>
                  </Card.Footer>
                </Card>

                <Card className="h-full" variant="tertiary">
                  <Card.Header>
                    <div className="flex items-center gap-3">
                      <Tv2 className="h-5 w-5 text-accent" />
                      <Card.Title className="text-base">Monitor</Card.Title>
                    </div>
                    <Card.Description>
                      Tampilkan antrian yang sedang dipanggil secara realtime.
                    </Card.Description>
                  </Card.Header>
                  <Card.Footer>
                    <Link className="w-full" to="/monitor">
                      <Button fullWidth variant="secondary">
                        Buka Monitor
                      </Button>
                    </Link>
                  </Card.Footer>
                </Card>

                <Card className="h-full" variant="tertiary">
                  <Card.Header>
                    <div className="flex items-center gap-3">
                      <LayoutDashboard className="h-5 w-5 text-accent" />
                      <Card.Title className="text-base">Admin</Card.Title>
                    </div>
                    <Card.Description>
                      Kelola antrian, pemanggilan, dan reset data.
                    </Card.Description>
                  </Card.Header>
                  <Card.Footer>
                    <Link className="w-full" to="/admin">
                      <Button fullWidth variant="secondary">
                        Buka Admin
                      </Button>
                    </Link>
                  </Card.Footer>
                </Card>
              </div>
            </Card.Content>
          </Card>
        </div>
      </ScreenContainer>
    </div>
  )
}
