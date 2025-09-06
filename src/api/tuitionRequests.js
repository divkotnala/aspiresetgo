import { databases } from './appwriteConfig';
import { Query } from 'appwrite';

// TODO: Replace with your actual database ID
const DATABASE_ID = '68b4a6300014f4b15750';
const REQUESTS_COLLECTION_ID = 'home_tuition_requests';

export const tuitionRequestApi = {
  /**
   * Fetches all home tuition requests that have a status of 'open'.
   */
  getOpenTuitionRequests: async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        REQUESTS_COLLECTION_ID,
        [
          Query.equal('status', 'open'),
          Query.orderDesc('$createdAt') // Show the newest requests first
        ]
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to fetch open tuition requests:', error);
      throw error;
    }
  },
};