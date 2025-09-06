import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { groupBatchApi } from '../api/groupBatches';

export const fetchTutorBatches = createAsyncThunk(
  'groupBatches/fetchTutorBatches',
  async (tutorId, { rejectWithValue }) => {
    try {
      const batches = await groupBatchApi.getBatchesForTutor(tutorId);
      return batches;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createTutorBatch = createAsyncThunk(
  'groupBatches/createTutorBatch',
  async (batchData, { rejectWithValue }) => {
    try {
      const newBatch = await groupBatchApi.createBatch(batchData);
      return newBatch;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteTutorBatch = createAsyncThunk(
  'groupBatches/deleteTutorBatch',
  async (batchId, { rejectWithValue }) => {
    try {
      await groupBatchApi.deleteBatch(batchId);
      return batchId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const groupBatchSlice = createSlice({
  name: 'groupBatches',
  initialState: {
    batches: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetching batches
      .addCase(fetchTutorBatches.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTutorBatches.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.batches = action.payload;
      })
      .addCase(fetchTutorBatches.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // Creating a batch
      .addCase(createTutorBatch.fulfilled, (state, action) => {
        state.batches.unshift(action.payload); // Add new batch to the beginning of the list
      })
      // Deleting a batch
      .addCase(deleteTutorBatch.fulfilled, (state, action) => {
        state.batches = state.batches.filter((batch) => batch.$id !== action.payload);
      });
  },
});

export default groupBatchSlice.reducer;