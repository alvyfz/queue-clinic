import { createFileRoute } from '@tanstack/react-router'
import { Card } from '@heroui/react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { QueueItem } from '@/types/queue.type'
import { QueueStatus } from '@/types/queue.type'
import toast from '@/lib/toast'
import {
  getAdminMe,
  listQueues,
  resetQueues,
  updateQueueStatus,
} from '@/functions/queue.function'
import { Button } from '@/components/ui/button'
import { ScreenContainer } from '@/components/ui/screen-container'
import { Table } from '@/components/ui/table'

export const Route = createFileRoute('/admin')({
  loader: async () => {
    const user = await getAdminMe()
    return { user }
  },
  component: AdminPage,
})

function AdminPage() {
  const queryClient = useQueryClient()
  const { user } = Route.useLoaderData()

  const waitingQuery = useQuery({
    queryKey: ['queue', 'waiting'],
    queryFn: async () => {
      const response = await listQueues({
        data: { status: QueueStatus.waiting, limit: 100 },
      })
      return response as unknown as { documents: Array<QueueItem> }
    },
  })

  const callMutation = useMutation({
    mutationFn: async (id: string) => {
      return await updateQueueStatus({
        data: { id, status: QueueStatus.calling },
      })
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['queue', 'waiting'] })
      toast.success('Berhasil', 'Status diubah menjadi calling')
    },
    onError: (error: any) => {
      toast.error(error?.message ?? 'Gagal memanggil antrian.')
    },
  })

  const doneMutation = useMutation({
    mutationFn: async (id: string) => {
      return await updateQueueStatus({
        data: { id, status: QueueStatus.done },
      })
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['queue', 'waiting'] })
      toast.success('Berhasil', 'Status diubah menjadi done')
    },
    onError: (error: any) => {
      toast.error(error?.message ?? 'Gagal menyelesaikan antrian.')
    },
  })

  const resetMutation = useMutation({
    mutationFn: async () => {
      return await resetQueues({ data: {} })
    },
    onSuccess: async (result: any) => {
      await queryClient.invalidateQueries({ queryKey: ['queue', 'waiting'] })
      toast.success(
        'Reset berhasil',
        `Hapus: ${result.deletedQueueDocuments}, reset counter: ${result.resetConfigurationDocuments}`,
      )
    },
    onError: (error: any) => {
      toast.error(error?.message ?? 'Gagal reset data.')
    },
  })

  const rows = waitingQuery.data?.documents ?? []

  return (
    <div className="layout-section">
      <ScreenContainer>
        <div className="flex flex-col gap-4">
          <Card variant="secondary">
            <Card.Header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <Card.Title>Dashboard Admin</Card.Title>
                <Card.Description>
                  Caller & Reset • Login sebagai admin
                  {/* ({user.email}) */}
                </Card.Description>
              </div>
              <Button
                variant="danger"
                isPending={resetMutation.isPending}
                onPress={() => resetMutation.mutate()}
              >
                Reset Semua Antrian
              </Button>
            </Card.Header>
          </Card>

          <Card variant="secondary">
            <Card.Header>
              <Card.Title>Daftar Antrian (Waiting)</Card.Title>
              <Card.Description>
                Klik “Panggil” untuk mengubah status menjadi calling.
              </Card.Description>
            </Card.Header>
            <Card.Content>
              <Table
                ariaLabel="Queue Waiting Table"
                columns={[
                  { key: 'queueNumber', label: 'Nomor' },
                  { key: 'name', label: 'Nama' },
                  { key: 'poli', label: 'Poli' },
                  { key: 'actions', label: 'Aksi' },
                ]}
                rows={rows}
                isLoading={waitingQuery.isLoading}
                NumberOfRows={8}
              >
                {(row) => (
                  <Table.Row key={row.$id} id={row.$id}>
                    <Table.Cell>{row.queueNumber}</Table.Cell>
                    <Table.Cell>{row.name}</Table.Cell>
                    <Table.Cell>{row.poli}</Table.Cell>
                    <Table.Cell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="primary"
                          isPending={callMutation.isPending}
                          onPress={() => callMutation.mutate(row.$id)}
                        >
                          Panggil
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          isPending={doneMutation.isPending}
                          onPress={() => doneMutation.mutate(row.$id)}
                        >
                          Selesai
                        </Button>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                )}
              </Table>
            </Card.Content>
          </Card>
        </div>
      </ScreenContainer>
    </div>
  )
}
