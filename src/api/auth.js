// src/api/auth.js

import { account, ID } from './appwriteConfig';

// We will also need to interact with the database for profiles
import { databases } from './appwriteConfig';

// TODO: Replace with your actual database and collection IDs
const DATABASE_ID = '68b4a6300014f4b15750'; // Replace with AspireSetGO_Main's ID
const PROFILES_COLLECTION_ID = 'profiles'; // The collection ID for profiles

export const api = {
  // === USER SIGNUP ===
  signup: async ({ email, password, name, role }) => {
    try {
      // 1. Create the user account in Appwrite Auth
      const userAccount = await account.create(ID.unique(), email, password, name);

      // 2. Create a corresponding profile document in the database
      const userProfile = await databases.createDocument(
        DATABASE_ID,
        PROFILES_COLLECTION_ID,
        userAccount.$id, // Use the user's ID as the document ID
        {
          userId: userAccount.$id,
          fullName: name,
          email: email,
          role: role,
        }
      );

      // 3. Automatically log the user in after successful signup
      await account.createEmailPasswordSession(email, password);

      return userProfile; // Return the profile data
    } catch (error) {
      console.error('Failed to sign up:', error);
      throw error;
    }
  },

  // === USER LOGIN ===
  login: async ({ email, password }) => {
    try {
      // Always try to delete the current session before logging in
      try {
        await account.deleteSession('current');
      } catch (e) {
        // Ignore if no session exists
      }
      await account.createEmailPasswordSession(email, password);
      // After login, get the user's profile data
      return await api.getCurrentUserProfile();
    } catch (error) {
      console.error('Failed to log in:', error);
      throw error;
    }
  },

  // === GET CURRENT USER PROFILE ===
  getCurrentUserProfile: async () => {
    try {
      // First, get the currently logged-in user's account info
      const userAccount = await account.get();
      // Then, use the user's ID to fetch their profile from the database
      return await databases.getDocument(
        DATABASE_ID,
        PROFILES_COLLECTION_ID,
        userAccount.$id
      );
    } catch (error) {
      // If there's an error (e.g., not logged in), return null
      return null;
    }
  },

  // === USER LOGOUT ===
  logout: async () => {
    try {
      await account.deleteSession('current');
    } catch (error) {
      console.error('Failed to log out:', error);
      throw error;
    }
  },
};