import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { tutorApi } from '../../api/tutors';
import { functionsApi } from '../../api/functions';
import { Query } from 'appwrite';

// --- THUNK 1: Fetch the list of public tutors with filters and sorting ---
export const fetchTutors = createAsyncThunk(
  'tutors/fetchTutors',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const queries = [
        Query.equal('status', 'verified'),
        // Performance Optimization: Select only the fields needed for the TutorCard component
        Query.select([
            'tutorId',
            'headline',
            'subjects',
            'rating',
            'hourlyRateOnline',
            'reviewCount',
        ])
      ];

      if (filters.subject) queries.push(Query.search('subjects', filters.subject));
      if (filters.board) queries.push(Query.search('boards', filters.board));
      if (filters.tier && filters.tier !== 'all') queries.push(Query.equal('tier', filters.tier));
      if (filters.maxPrice) queries.push(Query.lessThanEqual('hourlyRateOnline', parseInt(filters.maxPrice, 10)));
      
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'rating_desc': queries.push(Query.orderDesc('rating')); break;
          case 'price_asc': queries.push(Query.orderAsc('hourlyRateOnline')); break;
          case 'price_desc': queries.push(Query.orderDesc('hourlyRateOnline')); break;
          default: break;
        }
      }

      return await tutorApi.listTutors(queries);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// --- THUNK 2: Fetch a single tutor's complete profile and reviews ---
export const fetchTutorProfile = createAsyncThunk(
  'tutors/fetchTutorProfile',
  async (tutorId, { rejectWithValue }) => {
    try {
      const [profile, reviews] = await Promise.all([
        tutorApi.getTutorById(tutorId),
        tutorApi.getTutorReviews(tutorId)
      ]);
      return { profile, reviews };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// --- THUNK 3: Update a tutor's own profile details ---
export const updateTutorProfile = createAsyncThunk(
  'tutors/updateTutorProfile',
  async ({ tutorId, data }, { rejectWithValue }) => {
    try {
      const updatedProfile = await tutorApi.updateTutorDetails(tutorId, data);
      return updatedProfile;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// --- THUNK 4: Fetch ALL tutors for the Admin Panel ---
export const fetchAllTutorsForAdmin = createAsyncThunk(
  'tutors/fetchAllForAdmin',
  async (_, { rejectWithValue }) => {
    try {
      const [tutorDetailsList, tutorProfilesList] = await Promise.all([
        tutorApi.adminGetAllTutorDetails(),
        tutorApi.adminGetAllTutorProfiles()
      ]);

      const profileMap = new Map(tutorProfilesList.map(p => [p.userId, p]));

      const combinedTutors = tutorDetailsList.map(detail => {
        const profile = profileMap.get(detail.tutorId);
        return {
          ...detail,
          ...profile,
        };
      });

      return combinedTutors;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// --- THUNK 5: Update a tutor's status from the Admin Panel ---
export const adminUpdateTutorStatus = createAsyncThunk(
  'tutors/adminUpdateTutorStatus',
  async ({ tutorId, newStatus }, { rejectWithValue }) => {
    try {
      await functionsApi.executeUpdateTutorStatus({ tutorId, newStatus });
      return { tutorId, newStatus };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


const tutorSlice = createSlice({
  name: 'tutors',
  initialState: {
    tutors: [],
    status: 'idle', 
    error: null,
    selectedTutor: {
      profile: null,
      reviews: [],
      status: 'idle',
      error: null,
    },
    adminTutorList: {
        tutors: [],
        status: 'idle',
        error: null,
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTutors.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchTutors.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.tutors = action.payload;
      })
      .addCase(fetchTutors.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchTutorProfile.pending, (state) => { state.selectedTutor.status = 'loading'; })
      .addCase(fetchTutorProfile.fulfilled, (state, action) => {
        state.selectedTutor.status = 'succeeded';
        state.selectedTutor.profile = action.payload.profile;
        state.selectedTutor.reviews = action.payload.reviews;
      })
      .addCase(fetchTutorProfile.rejected, (state, action) => {
        state.selectedTutor.status = 'failed';
        state.selectedTutor.error = action.payload;
      })
      .addCase(updateTutorProfile.pending, (state) => { state.selectedTutor.status = 'loading'; })
      .addCase(updateTutorProfile.fulfilled, (state, action) => {
        state.selectedTutor.status = 'succeeded';
        state.selectedTutor.profile = { ...state.selectedTutor.profile, ...action.payload };
      })
      .addCase(updateTutorProfile.rejected, (state, action) => {
        state.selectedTutor.status = 'failed';
        state.selectedTutor.error = action.payload;
      })
      .addCase(fetchAllTutorsForAdmin.pending, (state) => {
        state.adminTutorList.status = 'loading';
      })
      .addCase(fetchAllTutorsForAdmin.fulfilled, (state, action) => {
        state.adminTutorList.status = 'succeeded';
        state.adminTutorList.tutors = action.payload;
      })
      .addCase(fetchAllTutorsForAdmin.rejected, (state, action) => {
        state.adminTutorList.status = 'failed';
        state.adminTutorList.error = action.payload;
      })
      .addCase(adminUpdateTutorStatus.fulfilled, (state, action) => {
        const { tutorId, newStatus } = action.payload;
        const index = state.adminTutorList.tutors.findIndex(t => t.$id === tutorId);
        if (index !== -1) {
          state.adminTutorList.tutors[index].status = newStatus;
        }
      });
  },
});

export default tutorSlice.reducer;