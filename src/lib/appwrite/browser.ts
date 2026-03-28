import { Client, Databases } from 'appwrite'

const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID
const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT
export const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID

export const appwriteClient = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId)

export const databases = new Databases(appwriteClient)

