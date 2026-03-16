import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchAlerts = createAsyncThunk('alerts/fetchAlerts', async () => {
  const response = await api.get('/alerts');
  return response.data;
});

const alertSlice = createSlice({
  name: 'alerts',
  initialState: { items: [], loading: false, error: null },
  reducers: {
    addAlert: (state, action) => {
      state.items.unshift(action.payload);
      if (state.items.length > 50) state.items.pop();
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAlerts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAlerts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchAlerts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { addAlert } = alertSlice.actions;
export default alertSlice.reducer;