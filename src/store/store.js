import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import tutorReducer from './slices/tutorSlice';
import bookingReducer from './slices/bookingSlice';
import groupBatchReducer from './slices/groupBatchSlice';
import tuitionRequestReducer from './slices/tuitionRequestSlice';
import studyMaterialReducer from './slices/studyMaterialSlice';
import paymentReducer from './slices/paymentSlice'; // 1. Import

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tutors: tutorReducer,
    bookings: bookingReducer,
    groupBatches: groupBatchReducer,
    tuitionRequests: tuitionRequestReducer,
    studyMaterials: studyMaterialReducer,
    payments: paymentReducer, // 2. Add
  },
});