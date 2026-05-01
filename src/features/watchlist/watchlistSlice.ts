import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WatchlistState {
  ids: string[]; // List of asset IDs the user is tracking
}

const initialState: WatchlistState = {
  ids: ['BTC', 'ETH', 'AAPL'], // Default watchlist
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    // Add an asset to the watchlist
    addToWatchlist(state, action: PayloadAction<string>) {
      if (!state.ids.includes(action.payload)) {
        state.ids.push(action.payload);
      }
    },
    // Remove an asset from the watchlist
    removeFromWatchlist(state, action: PayloadAction<string>) {
      state.ids = state.ids.filter(id => id !== action.payload);
    },
    // Toggle: if it's there, remove it; if not, add it
    toggleWatchlist(state, action: PayloadAction<string>) {
      const idx = state.ids.indexOf(action.payload);
      if (idx !== -1) {
        state.ids.splice(idx, 1);
      } else {
        state.ids.push(action.payload);
      }
    },
  },
});

export const { addToWatchlist, removeFromWatchlist, toggleWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;
