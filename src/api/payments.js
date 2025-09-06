import { databases } from './appwriteConfig';
import { Query } from 'appwrite';

// TODO: Replace with your actual database ID
const DATABASE_ID = 'YOUR_DATABASE_ID';
const PAYMENTS_COLLECTION_ID = 'payments';

export const paymentApi = {
  /**
   * [ADMIN] Fetches all payment documents from the database.
   */
  adminGetAllPayments: async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        PAYMENTS_COLLECTION_ID,
        [Query.orderDesc('$createdAt')] // Show the most recent payments first
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to fetch payments:', error);
      throw error;
    }
  },
};