import { createFileRoute } from '@tanstack/react-router'
import { Card } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import type { QueueItem, TRegisterQueueSchema } from '@/types/queue.type'
import { Poli, RegisterQueueSchema } from '@/types/queue.type'
import toast from '@/lib/toast'
import { registerQueue } from '@/functions/queue.function'
import { InputController } from '@/components/forms/input-controller'
import { SelectController } from '@/components/forms/select-controller'
import { Button } from '@/components/ui/button'
import { ScreenContainer } from '@/components/ui/screen-container'

export const Route = createFileRoute('/register')({
  component: RegisterPage,
})

function RegisterPage() {
  const [latest, setLatest] = useState<QueueItem | null>(null)

  const poliOptions = useMemo(
    () => [
      { key: Poli.UMUM, label: 'Poli Umum' },
      { key: Poli.GIGI, label: 'Poli Gigi' },
    ],
    [],
  )

  const form = useForm<TRegisterQueueSchema>({
    resolver: zodResolver(RegisterQueueSchema),
    defaultValues: {
      name: '',
      poli: Poli.UMUM,
    },
  })

  const submitMutation = useMutation({
    mutationFn: async (values: TRegisterQueueSchema) => {
      return (await registerQueue({
        data: values,
      })) as unknown as QueueItem
    },
    onSuccess: (doc) => {
      setLatest(doc)
      toast.success('Berhasil daftar', `Nomor antrian: ${doc.queueNumber}`)
      form.reset({
        name: '',
        poli: doc.poli,
      })
    },
    onError: (error: any) => {
      toast.error(error?.message ?? 'Gagal mendaftar. Coba lagi.')
    },
  })

  return (
    <div className="layout-section">
      <ScreenContainer>
        <div className="mx-auto w-full max-w-xl">
          <Card className="w-full" variant="secondary">
            <Card.Header>
              <Card.Title>Pendaftaran Antrian</Card.Title>
              <Card.Description>
                Masukkan nama pasien dan pilih poli.
              </Card.Description>
            </Card.Header>

            <Card.Content>
              <form
                className="flex flex-col gap-4"
                onSubmit={form.handleSubmit((values) =>
                  submitMutation.mutate(values),
                )}
              >
                <InputController
                  control={form.control}
                  name="name"
                  label="Nama"
                  placeholder="Contoh: Budi Santoso"
                  autoComplete="off"
                />

                <SelectController
                  control={form.control}
                  name="poli"
                  label="Poli"
                  placeholder="Pilih poli"
                  options={poliOptions}
                />

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  isPending={submitMutation.isPending}
                >
                  Ambil Nomor
                </Button>
              </form>
            </Card.Content>
          </Card>

          {latest ? (
            <Card className="mt-6 w-full" variant="tertiary">
              <Card.Header>
                <Card.Title>Nomor Antrian Anda</Card.Title>
                <Card.Description>
                  Silakan menunggu panggilan di layar monitor.
                </Card.Description>
              </Card.Header>
              <Card.Content>
                <div className="flex flex-col gap-2 rounded-2xl bg-accent/10 p-6 text-center">
                  <div className="text-sm text-muted-600">
                    {latest.poli === Poli.UMUM ? 'Poli Umum' : 'Poli Gigi'}
                  </div>
                  <div className="text-5xl font-semibold tracking-tight text-accent">
                    {latest.queueNumber}
                  </div>
                  <div className="text-sm text-muted-600">{latest.name}</div>
                </div>
              </Card.Content>
            </Card>
          ) : null}
        </div>
      </ScreenContainer>
    </div>
  )
}
