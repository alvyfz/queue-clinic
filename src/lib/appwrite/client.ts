import { Account, Client, Databases, Storage, Users } from 'node-appwrite'

const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID
const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT
const apiKey = import.meta.env.VITE_APPWRITE_API_KEY
export const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID
export const bucketId = import.meta.env.VITE_APPWRITE_BUCKET_ID

// Admin client for backend tasks
export const client = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId)
  .setKey(apiKey)

export const clientGuest = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId)

export const accountGuest = new Account(clientGuest)

export const account = new Account(client)
export const databases = new Databases(client)
export const storage = new Storage(client)
export const users = new Users(client)

// Cache for user-specific clients to avoid overhead in the same execution context
const clientCache = new Map<string, Client>()

const getClient = (secret?: string) => {
  if (!secret) return client

  if (clientCache.has(secret)) {
    return clientCache.get(secret)!
  }

  const userClient = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setSession(secret)

  clientCache.set(secret, userClient)
  return userClient
}

export const getUserAccount = (secret?: string) =>
  new Account(getClient(secret))
export const getUserDatabases = (secret?: string) =>
  new Databases(getClient(secret))
export const getUserStorage = (secret?: string) =>
  new Storage(getClient(secret))

export const getFileUrl = (fileId: string) => {
  return import.meta.env.VITE_APPWRITE_FILE_URL.replace('BUCKET_ID', bucketId)
    .replace('FILE_ID', fileId)
    .replace('PROJECT_ID', projectId)
}

export const getOptimizedImageUrl = (
  fileId: string,
  options: { width?: number; height?: number; quality?: number } = {},
) => {
  const { width, height, quality = 80 } = options
  const baseUrl = `${endpoint}/storage/buckets/${bucketId}/files/${fileId}/view?project=${projectId}`

  let query = `&quality=${quality}`
  if (width) query += `&width=${width}`
  if (height) query += `&height=${height}`

  return `${baseUrl}${query}`
}
