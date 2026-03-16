import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchOverview = createAsyncThunk('sentiment/fetchOverview', async () => {
  const response = await api.get('/sentiment/overview');
  return response.data;
});

const initialState = {
  fear: 0,
  neutral: 0,
  greed: 0,
  loading: false,
  error: null
};

const sentimentSlice = createSlice({
  name: 'sentiment',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOverview.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.fear = action.payload.fear;
        state.neutral = action.payload.neutral;
        state.greed = action.payload.greed;
      })
      .addCase(fetchOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default sentimentSlice.reducer;