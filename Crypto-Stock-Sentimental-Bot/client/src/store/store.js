import { configureStore } from '@reduxjs/toolkit';
import sentimentReducer from './slices/sentimentSlice';
import assetReducer from './slices/assetSlice';
import alertReducer from './slices/alertSlice';
import newsReducer from './slices/newsSlice';

export const store = configureStore({
  reducer: {
    sentiment: sentimentReducer,
    assets: assetReducer,
    alerts: alertReducer,
    news: newsReducer
  }
});