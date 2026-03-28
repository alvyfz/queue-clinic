import z from 'zod'
import { validationMessages } from '@/lib/validation-messages'

export const QueueCollectionId = 'queue'
export const ConfigurationCollectionId = 'configuration'

export enum Poli {
  UMUM = 'UMUM',
  GIGI = 'GIGI',
}

export enum QueueStatus {
  waiting = 'waiting',
  calling = 'calling',
  done = 'done',
  skip = 'skip',
}

export interface QueueItem {
  $id: string
  name: string
  queueNumber: string
  poli: Poli
  status: QueueStatus
  sorting: number
  $createdAt: string
  $updatedAt: string
}

export interface ConfigurationItem {
  $id: string
  poliId: string
  value: number
  $createdAt: string
  $updatedAt: string
}

export const RegisterQueueSchema = z.object({
  name: z
    .string({ message: validationMessages.required })
    .min(2, validationMessages.min_length(2))
    .max(80, validationMessages.max_length(80)),
  poli: z.nativeEnum(Poli, { message: validationMessages.select_option }),
})

export const ListQueuesSchema = z.object({
  status: z.nativeEnum(QueueStatus).optional(),
  poli: z.nativeEnum(Poli).optional(),
  limit: z.number().min(1).max(100).optional(),
})

export const GetCallingQueueSchema = z.object({
  poli: z.nativeEnum(Poli).optional(),
})

export const UpdateQueueStatusSchema = z.object({
  id: z.string().min(1, validationMessages.required),
  status: z.nativeEnum(QueueStatus),
})

export const ResetQueuesSchema = z.object({
  poliIds: z.array(z.nativeEnum(Poli)).optional(),
})

export type TRegisterQueueSchema = z.infer<typeof RegisterQueueSchema>
export type TListQueuesSchema = z.infer<typeof ListQueuesSchema>
export type TGetCallingQueueSchema = z.infer<typeof GetCallingQueueSchema>
export type TUpdateQueueStatusSchema = z.infer<typeof UpdateQueueStatusSchema>
export type TResetQueuesSchema = z.infer<typeof ResetQueuesSchema>

