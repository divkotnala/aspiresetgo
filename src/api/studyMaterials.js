import { databases, ID } from './appwriteConfig';
import { storageApi } from './storage'; // We'll reuse our storage API
import { Query, Permission, Role } from 'appwrite';

// TODO: Replace with your actual database ID
const DATABASE_ID = '68b4a6300014f4b15750';
const MATERIALS_COLLECTION_ID = 'study_materials';

export const studyMaterialApi = {
  /**
   * Creates a new study material. This involves two steps:
   * 1. Upload the file to Storage.
   * 2. Create a document in the Database with the file's ID.
   */
  createMaterial: async (materialData, file, userId) => {
    try {
      // Step 1: Upload the file to a 'study_materials' virtual folder
      const uploadedFile = await storageApi.uploadFile(file, 'study_materials', userId);
      const fileId = uploadedFile.$id;

      // Step 2: Create the database document with the file ID and other metadata
      const documentData = {
        ...materialData,
        fileId: fileId,
      };

      // Define permissions: Any user can read, but only counsellors can change it.
      const permissions = [
        Permission.read(Role.any()),
        Permission.update(Role.team('counsellors')),
        Permission.delete(Role.team('counsellors')),
      ];

      const document = await databases.createDocument(
        DATABASE_ID,
        MATERIALS_COLLECTION_ID,
        ID.unique(),
        documentData,
        permissions
      );
      return document;
    } catch (error) {
      console.error('Failed to create study material:', error);
      throw error;
    }
  },

  /**
   * Fetches all study material documents.
   */
  getMaterials: async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        MATERIALS_COLLECTION_ID,
        [Query.orderDesc('$createdAt')]
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to get study materials:', error);
      throw error;
    }
  },
  
  // Note: For simplicity, we are not implementing the 'delete' file from storage logic yet.
  // A complete implementation would also delete the associated file from the bucket.
  deleteMaterial: async (materialId) => {
      try {
          await databases.deleteDocument(
              DATABASE_ID,
              MATERIALS_COLLECTION_ID,
              materialId
          );
          return materialId;
      } catch (error) {
          console.error('Failed to delete study material:', error);
          throw error;
      }
  }
};