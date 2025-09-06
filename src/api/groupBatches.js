import { databases, ID } from './appwriteConfig';
import { Query, Permission, Role } from 'appwrite';

// TODO: Replace with your actual database ID
const DATABASE_ID = '68b4a6300014f4b15750';
const GROUP_BATCHES_COLLECTION_ID = 'group_batches';

export const groupBatchApi = {
  /**
   * Creates a new group batch document for a tutor.
   */
  createBatch: async (batchData) => {
    try {
      const tutorId = batchData.tutorId;
      // Define permissions: Anyone can read, but only the tutor who created it can modify.
      const permissions = [
        Permission.read(Role.any()),
        Permission.update(Role.user(tutorId)),
        Permission.delete(Role.user(tutorId)),
      ];

      const response = await databases.createDocument(
        DATABASE_ID,
        GROUP_BATCHES_COLLECTION_ID,
        ID.unique(),
        batchData,
        permissions
      );
      return response;
    } catch (error) {
      console.error('Failed to create group batch:', error);
      throw error;
    }
  },

  /**
   * Fetches all group batches created by a specific tutor.
   */
  getBatchesForTutor: async (tutorId) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        GROUP_BATCHES_COLLECTION_ID,
        [
          Query.equal('tutorId', tutorId),
          Query.orderDesc('$createdAt')
        ]
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to fetch tutor batches:', error);
      throw error;
    }
  },

  /**
   * Deletes a specific group batch document.
   */
  deleteBatch: async (batchId) => {
    try {
      await databases.deleteDocument(
        DATABASE_ID,
        GROUP_BATCHES_COLLECTION_ID,
        batchId
      );
      return batchId; // Return the ID for removal from state
    } catch (error) {
      console.error('Failed to delete group batch:', error);
      throw error;
    }
  },
};