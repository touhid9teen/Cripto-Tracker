import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Asset {
  id: string;
  name: string;
  symbol: string;
  type: 'crypto' | 'stock';
  price: number;
  change24h: number;
  history: number[];
}

interface MarketState {
  assets: Asset[];
  loading: boolean;
  error: string | null;
}

const initialState: MarketState = {
  assets: [],
  loading: false,
  error: null,
};

const marketSlice = createSlice({
  name: 'market',
  initialState,
  reducers: {
    // Replace entire list (e.g., on initial API fetch)
    setAssets(state, action: PayloadAction<Asset[]>) {
      state.assets = action.payload;
    },
    // Update a single asset's live price (e.g., from WebSocket)
    updateAssetPrice(state, action: PayloadAction<{ id: string; price: number; change24h: number }>) {
      const asset = state.assets.find(a => a.id === action.payload.id);
      if (asset) {
        asset.price = action.payload.price;
        asset.change24h = action.payload.change24h;
      }
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setAssets, updateAssetPrice, setLoading, setError } = marketSlice.actions;
export default marketSlice.reducer;
