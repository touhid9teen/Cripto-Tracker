import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PortfolioHolding {
  id: string;
  symbol: string;
  holding: number;       // Number of units owned (e.g., 0.5 BTC)
  avgBuyPrice: number;   // Average cost per unit
}

interface PortfolioState {
  holdings: PortfolioHolding[];
  loading: boolean;
  error: string | null;
}

const initialState: PortfolioState = {
  holdings: [
    { id: 'BTC', symbol: 'BTC', holding: 0.5, avgBuyPrice: 58000 },
    { id: 'ETH', symbol: 'ETH', holding: 4.2, avgBuyPrice: 3100 },
    { id: 'AAPL', symbol: 'AAPL', holding: 15, avgBuyPrice: 165 },
    { id: 'TSLA', symbol: 'TSLA', holding: 10, avgBuyPrice: 195 },
    { id: 'SOL', symbol: 'SOL', holding: 50, avgBuyPrice: 120 },
  ],
  loading: false,
  error: null,
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    // Add a new holding or update existing one
    upsertHolding(state, action: PayloadAction<PortfolioHolding>) {
      const idx = state.holdings.findIndex(h => h.id === action.payload.id);
      if (idx !== -1) {
        state.holdings[idx] = action.payload;
      } else {
        state.holdings.push(action.payload);
      }
    },
    // Remove an asset from the portfolio (sold out)
    removeHolding(state, action: PayloadAction<string>) {
      state.holdings = state.holdings.filter(h => h.id !== action.payload);
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { upsertHolding, removeHolding, setLoading, setError } = portfolioSlice.actions;
export default portfolioSlice.reducer;
