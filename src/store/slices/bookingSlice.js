import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { bookingApi } from '../api/bookings';

export const fetchTutorBookings = createAsyncThunk(
  'bookings/fetchTutorBookings',
  async (tutorId, { rejectWithValue }) => {
    try {
      const bookings = await bookingApi.getBookingsForTutor(tutorId);
      return bookings;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchStudentBookings = createAsyncThunk(
  'bookings/fetchStudentBookings',
  async (studentId, { rejectWithValue }) => {
    try {
      const bookings = await bookingApi.getBookingsForStudent(studentId);
      return bookings;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const markAttendance = createAsyncThunk(
  'bookings/markAttendance',
  async (bookingId, { rejectWithValue }) => {
    try {
      const dataToUpdate = {
        status: 'completed',
        attendanceMarked: true,
      };
      const updatedBooking = await bookingApi.updateBooking(bookingId, dataToUpdate);
      return updatedBooking;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


const bookingSlice = createSlice({
  name: 'bookings',
  initialState: {
    bookings: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTutorBookings.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTutorBookings.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.bookings = action.payload;
      })
      .addCase(fetchTutorBookings.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchStudentBookings.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStudentBookings.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.bookings = action.payload;
      })
      .addCase(fetchStudentBookings.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(markAttendance.fulfilled, (state, action) => {
        const index = state.bookings.findIndex(b => b.$id === action.payload.$id);
        if (index !== -1) {
          state.bookings[index] = action.payload;
        }
      });
  },
});

export default bookingSlice.reducer;