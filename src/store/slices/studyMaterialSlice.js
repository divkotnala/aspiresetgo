import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { studyMaterialApi } from '../api/studyMaterials';

export const fetchStudyMaterials = createAsyncThunk(
  'studyMaterials/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const materials = await studyMaterialApi.getMaterials();
      return materials;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createStudyMaterial = createAsyncThunk(
  'studyMaterials/create',
  async ({ materialData, file }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const userId = auth.user.$id;
      const newMaterial = await studyMaterialApi.createMaterial(materialData, file, userId);
      return newMaterial;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteStudyMaterial = createAsyncThunk(
    'studyMaterials/delete',
    async (materialId, { rejectWithValue }) => {
        try {
            await studyMaterialApi.deleteMaterial(materialId);
            return materialId;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const studyMaterialSlice = createSlice({
  name: 'studyMaterials',
  initialState: {
    materials: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetching materials
      .addCase(fetchStudyMaterials.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStudyMaterials.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.materials = action.payload;
      })
      .addCase(fetchStudyMaterials.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // Creating a material
      .addCase(createStudyMaterial.fulfilled, (state, action) => {
        state.materials.unshift(action.payload);
      })
      // Deleting a material
      .addCase(deleteStudyMaterial.fulfilled, (state, action) => {
          state.materials = state.materials.filter(m => m.$id !== action.payload);
      });
  },
});

export default studyMaterialSlice.reducer;