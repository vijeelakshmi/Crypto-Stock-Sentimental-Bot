import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchNews = createAsyncThunk('news/fetchNews', async (params) => {
  const response = await api.get('/news', { params });
  return response.data;
});

export const fetchTrendingNews = createAsyncThunk('news/fetchTrendingNews', async () => {
  const response = await api.get('/news/trending');
  return response.data;
});

const newsSlice = createSlice({
  name: 'news',
  initialState: { items: [], trending: [], loading: false, error: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchTrendingNews.fulfilled, (state, action) => {
        state.trending = action.payload;
      });
  }
});

export default newsSlice.reducer;