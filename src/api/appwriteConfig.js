import { Client, Account, Databases, Storage, Functions, ID } from 'appwrite'; // 1. Import Functions

// Initialize the Appwrite Client
const client = new Client();

client
    .setEndpoint(import.meta.env.VITE_APPWRITE_API_ENDPOINT)
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

// Export Appwrite services and ID generator
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const functions = new Functions(client); // 2. Export Functions
export { ID };