import { databases } from './appwriteConfig';
import { Query } from 'appwrite';

const DATABASE_ID = '68b4a6300014f4b15750'; 

// All the collection IDs we'll need for tutor operations
const TUTOR_DETAILS_COLLECTION_ID = 'tutor_details';
const PROFILES_COLLECTION_ID = 'profiles';
const REVIEWS_COLLECTION_ID = 'reviews';

export const tutorApi = {
  /**
   * Fetches a list of tutors based on provided queries.
   * Used for the "Find a Tutor" page.
   */
  listTutors: async (queries = []) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        TUTOR_DETAILS_COLLECTION_ID,
        queries
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to fetch tutors:', error);
      throw error;
    }
  },

  /**
   * Gets a single tutor's full profile by merging their professional
   * and personal data from two separate collections.
   */
  getTutorById: async (tutorId) => {
    try {
      const tutorDetails = await databases.getDocument(
        DATABASE_ID,
        TUTOR_DETAILS_COLLECTION_ID,
        tutorId
      );
      const tutorProfile = await databases.getDocument(
        DATABASE_ID,
        PROFILES_COLLECTION_ID,
        tutorId
      );
      return { ...tutorDetails, ...tutorProfile };
    } catch (error) {
      console.error('Failed to fetch tutor by ID:', error);
      throw error;
    }
  },

  /**
   * Gets all reviews for a specific tutor, ordered by most recent.
   */
  getTutorReviews: async (tutorId) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        REVIEWS_COLLECTION_ID,
        [Query.equal('tutorId', tutorId), Query.orderDesc('$createdAt')]
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to fetch tutor reviews:', error);
      throw error;
    }
  },
  
  /**
   * Updates a document in the 'tutor_details' collection with new data.
   * Used by the "Edit Profile" page.
   */
  updateTutorDetails: async (tutorId, dataToUpdate) => {
    try {
      const response = await databases.updateDocument(
        DATABASE_ID,
        TUTOR_DETAILS_COLLECTION_ID,
        tutorId,
        dataToUpdate 
      );
      return response;
    } catch (error) {
      console.error('Failed to update tutor details:', error);
      throw error;
    }
  },

  // --- NEW ADMIN-FACING FUNCTIONS ---

  /**
   * [ADMIN] Fetches ALL documents from the tutor_details collection.
   */
  adminGetAllTutorDetails: async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        TUTOR_DETAILS_COLLECTION_ID
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to fetch all tutor details for admin:', error);
      throw error;
    }
  },

  /**
   * [ADMIN] Fetches ALL documents from the profiles collection for users with the 'tutor' role.
   */
  adminGetAllTutorProfiles: async () => {
    try {
        const response = await databases.listDocuments(
            DATABASE_ID,
            PROFILES_COLLECTION_ID,
            [Query.equal('role', 'tutor')]
        );
        return response.documents;
    } catch (error) {
        console.error('Failed to fetch all tutor profiles for admin:', error);
        throw error;
    }
  },
};