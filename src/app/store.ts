import { configureStore } from '@reduxjs/toolkit';
import marketReducer from '@/features/market/marketSlice';
import watchlistReducer from '@/features/watchlist/watchlistSlice';
import portfolioReducer from '@/features/portfolio/portfolioSlice';
import uiReducer from '@/features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    market: marketReducer,       // Live price data for all assets
    watchlist: watchlistReducer, // List of asset IDs the user is watching
    portfolio: portfolioReducer, // User's personal holdings and avg buy prices
    ui: uiReducer,               // Global UI state (filters, search, modals)
  },
});

// TypeScript helpers — use these types throughout the app
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
