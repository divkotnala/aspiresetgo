import { databases } from './appwriteConfig';
import { Query } from 'appwrite';

const DATABASE_ID = '68b4a6300014f4b15750'; 
const BOOKINGS_COLLECTION_ID = 'bookings';

export const bookingApi = {
  /**
   * Fetches all booking documents for a specific tutor.
   */
  getBookingsForTutor: async (tutorId) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        BOOKINGS_COLLECTION_ID,
        [
          Query.equal('tutorId', tutorId),
          Query.orderDesc('$createdAt')
        ]
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to fetch tutor bookings:', error);
      throw error;
    }
  },

  /**
   * Fetches all booking documents for a specific student.
   */
  getBookingsForStudent: async (studentId) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        BOOKINGS_COLLECTION_ID,
        [
          Query.equal('studentId', studentId),
          Query.orderDesc('$createdAt')
        ]
      );
      return response.documents;
    } catch (error) {
      console.error('Failed to fetch student bookings:', error);
      throw error;
    }
  },

  /**
   * Updates a specific booking document with new data.
   */
  updateBooking: async (bookingId, dataToUpdate) => {
    try {
      const response = await databases.updateDocument(
        DATABASE_ID,
        BOOKINGS_COLLECTION_ID,
        bookingId,
        dataToUpdate
      );
      return response;
    } catch (error) {
      console.error('Failed to update booking:', error);
      throw error;
    }
  },
};