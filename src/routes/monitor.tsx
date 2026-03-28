import { createFileRoute } from '@tanstack/react-router'
import { Card } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { RealtimeResponseEvent } from 'appwrite'
import type { QueueItem } from '@/types/queue.type'
import { ScreenContainer } from '@/components/ui/screen-container'
import { Poli, QueueCollectionId, QueueStatus } from '@/types/queue.type'
import { appwriteClient, databaseId } from '@/lib/appwrite/browser'
import { getCallingQueue } from '@/functions/queue.function'

export const Route = createFileRoute('/monitor')({
  component: MonitorPage,
})

const speak = (text: string) => {
  if (typeof window === 'undefined') return
  if (!('speechSynthesis' in window)) return

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'id-ID'
  window.speechSynthesis.speak(utterance)
}

function MonitorPage() {
  const [current, setCurrent] = useState<QueueItem | null>(null)
  const lastSpokenKeyRef = useRef<string | null>(null)

  const channel = useMemo(
    () => `databases.${databaseId}.collections.${QueueCollectionId}.documents`,
    [],
  )

  const callingQuery = useQuery({
    queryKey: ['queue', 'calling'],
    queryFn: async () => {
      return (await getCallingQueue({
        data: {},
      })) as unknown as QueueItem | null
    },
  })

  useEffect(() => {
    if (callingQuery.data) {
      setCurrent(callingQuery.data)
    }
  }, [callingQuery.data])

  useEffect(() => {
    const unsubscribe = appwriteClient.subscribe(
      channel,
      (event: RealtimeResponseEvent<any>) => {
        const payload = event.payload as QueueItem | undefined
        if (!payload?.$id) return

        if (payload.status === QueueStatus.calling) {
          setCurrent(payload)
          return
        }

        setCurrent((prev) => {
          if (!prev) return prev
          if (prev.$id !== payload.$id) return prev
          if (payload.status === QueueStatus.calling) return payload
          return null
        })
      },
    )

    return () => {
      unsubscribe()
    }
  }, [channel])

  useEffect(() => {
    if (!current) return
    const key = `${current.$id}:${current.queueNumber}:${current.status}`
    if (lastSpokenKeyRef.current === key) return
    lastSpokenKeyRef.current = key

    const poliLabel = current.poli === Poli.UMUM ? 'Poli Umum' : 'Poli Gigi'

    speak(
      `Nomor antrian ${current.queueNumber}. ${poliLabel}. Silakan menuju loket.`,
    )
  }, [current])

  return (
    <div className="layout-section">
      <ScreenContainer>
        <div className="mx-auto w-full max-w-3xl">
          <Card className="w-full" variant="secondary">
            <Card.Header className="text-center">
              <div className="mx-auto flex flex-col gap-1">
                <Card.Title className="text-2xl sm:text-3xl">
                  Layar Monitor Antrian
                </Card.Title>
                <Card.Description>
                  Nomor yang sedang dipanggil akan muncul otomatis.
                </Card.Description>
              </div>
            </Card.Header>
            <Card.Content>
              <div className="rounded-3xl bg-surface p-6 sm:p-10 text-center">
                <div className="text-sm text-muted-600">Sedang Dipanggil</div>
                <div className="mt-3 text-6xl sm:text-7xl font-semibold tracking-tight text-accent">
                  {current?.queueNumber ?? '—'}
                </div>
                <div className="mt-4 text-base sm:text-lg text-muted-600">
                  {current
                    ? `${current.poli === Poli.UMUM ? 'Poli Umum' : 'Poli Gigi'} • ${current.name}`
                    : 'Belum ada panggilan'}
                </div>
              </div>

              {callingQuery.isLoading ? (
                <div className="mt-4 text-center text-sm text-muted-500">
                  Memuat...
                </div>
              ) : null}
            </Card.Content>
          </Card>
        </div>
      </ScreenContainer>
    </div>
  )
}
