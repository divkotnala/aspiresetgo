// src/api/storage.js

import { storage, ID } from './appwriteConfig';
import { Permission, Role } from 'appwrite';

// The single bucket ID for all user uploads
const USER_UPLOADS_BUCKET_ID = '68badd210007a2cc2991'; // Make sure this matches your bucket name

export const storageApi = {
  // The function now accepts a 'path' to create virtual folders
  uploadFile: async (file, path, userId) => {
    try {
      // Define who can do what with this specific file
      const filePermissions = [
        Permission.read(Role.any()), // Anyone can view the file
        Permission.update(Role.user(userId)), // Only the owner can update
        Permission.delete(Role.user(userId)), // Only the owner can delete
      ];

      // We create a unique ID and prepend the path to it
      // This results in a file name like "profile_pictures/asdf12345"
      const fileId = `${path}/${ID.unique()}`;

      const response = await storage.createFile(
        USER_UPLOADS_BUCKET_ID,
        fileId, // Use the new ID with the path
        file,
        filePermissions
      );
      return response; // Returns the file object with its full ID
    } catch (error) {
      console.error('Failed to upload file:', error);
      throw error;
    }
  },

  getFilePreview: (fileId) => {
    // No change needed here, as the full fileId includes the path
    try {
      return storage.getFilePreview(USER_UPLOADS_BUCKET_ID, fileId).href;
    } catch (error) {
      console.error('Failed to get file preview:', error);
      return null;
    }
  },
};