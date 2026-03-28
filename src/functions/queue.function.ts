import { createServerFn } from '@tanstack/react-start'
import { ID, Query } from 'node-appwrite'
import type { getUserDatabases } from '@/lib/appwrite/client'
import type { Poli } from '@/types/queue.type'
import { databaseId } from '@/lib/appwrite/client'
import { withPublic } from '@/lib/server-utils'
import {
  ConfigurationCollectionId,
  GetCallingQueueSchema,
  ListQueuesSchema,
  QueueCollectionId,
  QueueStatus,
  RegisterQueueSchema,
  ResetQueuesSchema,
  UpdateQueueStatusSchema,
} from '@/types/queue.type'

const formatQueueNumber = (poli: Poli, value: number) => {
  return `${poli}-${String(value).padStart(2, '0')}`
}

const getOrCreateConfiguration = async ({
  databases,
  poli,
}: {
  databases: ReturnType<typeof getUserDatabases>
  poli: Poli
}) => {
  try {
    const existing = await databases.getDocument(
      databaseId,
      ConfigurationCollectionId,
      poli,
    )
    return existing as unknown as {
      $id: string
      value: number
      poliId?: string
    }
  } catch (error: any) {
    if (error?.code !== 404) throw error

    const created = await databases.createDocument(
      databaseId,
      ConfigurationCollectionId,
      poli,
      {
        poliId: poli,
        value: 0,
      },
    )
    return created as unknown as { $id: string; value: number; poliId?: string }
  }
}

export const registerQueue = createServerFn({ method: 'POST' })
  .inputValidator(RegisterQueueSchema)
  .handler(async ({ data }) => {
    return await withPublic(async ({ databases }) => {
      const config = await getOrCreateConfiguration({
        databases,
        poli: data.poli,
      })

      const nextValue = config.value + 1

      await databases.updateDocument(
        databaseId,
        ConfigurationCollectionId,
        config.$id,
        {
          poliId: data.poli,
          value: nextValue,
        },
      )

      const queueNumber = formatQueueNumber(data.poli, nextValue)

      const created = await databases.createDocument(
        databaseId,
        QueueCollectionId,
        ID.unique(),
        {
          name: data.name.trim(),
          queueNumber,
          poli: data.poli,
          status: QueueStatus.waiting,
          sorting: nextValue,
        },
      )

      return created
    })
  })

export const getAdminMe = createServerFn({ method: 'GET' }).handler(
  async () => {
    return await withPublic(({ user }) => Promise.resolve(user))
  },
)

export const listQueues = createServerFn({ method: 'GET' })
  .inputValidator(ListQueuesSchema)
  .handler(async ({ data }) => {
    return await withPublic(async ({ databases }) => {
      const response = await databases.listDocuments({
        databaseId,
        collectionId: QueueCollectionId,
        total: true,
        queries: [
          ...(data.status ? [Query.equal('status', data.status)] : []),
          ...(data.poli ? [Query.equal('poli', data.poli)] : []),
          Query.orderAsc('sorting'),
          Query.orderAsc('$createdAt'),
          Query.limit(data.limit ?? 100),
        ],
      })

      return response
    })
  })

export const getCallingQueue = createServerFn({ method: 'GET' })
  .inputValidator(GetCallingQueueSchema)
  .handler(async ({ data }) => {
    return await withPublic(async ({ databases }) => {
      const response = await databases.listDocuments({
        databaseId,
        collectionId: QueueCollectionId,
        queries: [
          Query.equal('status', QueueStatus.calling),
          ...(data.poli ? [Query.equal('poli', data.poli)] : []),
          Query.orderDesc('$updatedAt'),
          Query.limit(1),
        ],
      })

      return (response.documents[0] ?? null) as unknown as object | null
    })
  })

export const updateQueueStatus = createServerFn({ method: 'POST' })
  .inputValidator(UpdateQueueStatusSchema)
  .handler(async ({ data }) => {
    return await withPublic(async ({ databases }) => {
      const updated = await databases.updateDocument(
        databaseId,
        QueueCollectionId,
        data.id,
        {
          status: data.status,
        },
      )
      return updated
    })
  })

export const resetQueues = createServerFn({ method: 'POST' })
  .inputValidator(ResetQueuesSchema)
  .handler(async ({ data }) => {
    return await withPublic(async ({ databases }) => {
      const deleteAllQueues = async (): Promise<number> => {
        const page = await databases.listDocuments({
          databaseId,
          collectionId: QueueCollectionId,
          queries: [Query.limit(100)],
        })

        if (page.documents.length === 0) return 0

        await Promise.all(
          page.documents.map((doc) =>
            databases.deleteDocument(databaseId, QueueCollectionId, doc.$id),
          ),
        )

        return page.documents.length + (await deleteAllQueues())
      }

      const deleted = await deleteAllQueues()

      const configList = await databases.listDocuments({
        databaseId,
        collectionId: ConfigurationCollectionId,
        queries: [Query.limit(100)],
      })

      const shouldResetPoli = data.poliIds?.length
        ? new Set<string>(data.poliIds)
        : null

      const configs = configList.documents
      const toReset = shouldResetPoli
        ? configs.filter((doc) =>
            shouldResetPoli.has(String((doc as any).poliId)),
          )
        : configs

      await Promise.all(
        toReset.map((doc) =>
          databases.updateDocument(
            databaseId,
            ConfigurationCollectionId,
            doc.$id,
            {
              poliId: (doc as any).poliId ?? doc.$id,
              value: 0,
            },
          ),
        ),
      )

      return {
        deletedQueueDocuments: deleted,
        resetConfigurationDocuments: toReset.length,
      }
    })
  })
