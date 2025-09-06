import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { tuitionRequestApi } from '../api/tuitionRequests';
import { functionsApi } from '../api/functions'; // 1. Import functionsApi

export const fetchOpenTuitionRequests = createAsyncThunk(
  'tuitionRequests/fetchOpen',
  async (_, { rejectWithValue }) => {
    try {
      const requests = await tuitionRequestApi.getOpenTuitionRequests();
      return requests;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 2. Add the new thunk for matching tutors
export const matchTutorsToRequest = createAsyncThunk(
  'tuitionRequests/matchTutors',
  async ({ requestId, tutorIds }, { rejectWithValue }) => {
    try {
      await functionsApi.executeMatchTutors({ requestId, tutorIds });
      // Return the ID of the request that was just matched
      return requestId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


const tuitionRequestSlice = createSlice({
  name: 'tuitionRequests',
  initialState: {
    requests: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOpenTuitionRequests.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchOpenTuitionRequests.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.requests = action.payload;
      })
      .addCase(fetchOpenTuitionRequests.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // 3. Add cases for the new thunk
      .addCase(matchTutorsToRequest.fulfilled, (state, action) => {
        // When a request is matched, remove it from the list of open requests
        state.requests = state.requests.filter(req => req.$id !== action.payload);
      });
  },
});

export default tuitionRequestSlice.reducer;