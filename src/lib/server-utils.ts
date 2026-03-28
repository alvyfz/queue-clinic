import { getCookies } from '@tanstack/react-start/server'
import {
  getUserAccount,
  getUserDatabases,
  getUserStorage,
} from './appwrite/client'
import type { Models } from 'node-appwrite'

export interface AuthContext {
  secret: string
  databases: ReturnType<typeof getUserDatabases>
  account: ReturnType<typeof getUserAccount>
  storage: ReturnType<typeof getUserStorage>
  user: Models.User<Models.Preferences>
}

/**
 * Standardize server error handling and authorization check.
 */
export const withAuth = async <T>(
  callback: (context: AuthContext) => Promise<T>,
): Promise<T> => {
  const cookies = getCookies()
  const secret = cookies['Authorization']

  if (!secret) {
    throw new Error('Unauthorized: Session not found')
  }

  try {
    const account = getUserAccount(secret)
    const databases = getUserDatabases(secret)
    const storage = getUserStorage(secret)
    const user = await account.get()

    return await callback({ secret, databases, account, storage, user })
  } catch (error: any) {
    console.error('Auth server function error:', error)
    if (error.code === 401 || error.code === 403) {
      throw new Error('Sesi anda telah berakhir. Silakan login kembali.')
    }
    throw new Error(error.message || 'Terjadi kesalahan pada server.')
  }
}

/**
 * Standardize server error handling and authorization check.
 */
export const withAdminAuth = async <T>(
  callback: (context: AuthContext) => Promise<T>,
): Promise<T> => {
  const cookies = getCookies()
  const secret = cookies['Authorization']

  if (!secret) {
    throw new Error('Unauthorized: Session not found')
  }

  try {
    const account = getUserAccount(secret)
    const user = await account.get()

    if (!user.labels.includes('admin')) {
      const error: any = new Error('Anda tidak memiliki akses.')
      error.code = 403
      throw error
    }
    const storage = getUserStorage(secret)

    const databases = getUserDatabases(secret)

    return await callback({ secret, databases, account, storage, user })
  } catch (error: any) {
    console.error('Auth server function error:', error)
    if (error.code === 401 || error.code === 403) {
      throw new Error('Sesi anda telah berakhir. Silakan login kembali.')
    }
    throw new Error(error.message || 'Terjadi kesalahan pada server.')
  }
}

/**
 * Handle errors for public server functions.
 */
export const withPublic = async <T>(
  callback: (context: {
    secret?: string
    databases: ReturnType<typeof getUserDatabases>
    account: ReturnType<typeof getUserAccount>
    storage: ReturnType<typeof getUserStorage>
  }) => Promise<T>,
): Promise<T> => {
  const cookies = getCookies()
  const secret = cookies['Authorization']

  try {
    const context = {
      secret,
      databases: getUserDatabases(secret),
      account: getUserAccount(secret),
      storage: getUserStorage(secret),
    }
    return await callback(context)
  } catch (error: any) {
    console.error('Public server function error:', error)
    throw new Error(error.message || 'Terjadi kesalahan pada server.')
  }
}

/**
 * Handle errors for server functions.
 */
export const handleError = (
  error: any,
  defaultMessage = 'Terjadi kesalahan pada server.',
) => {
  console.error('Server function error:', error)
  throw new Error(error.message || defaultMessage)
}
