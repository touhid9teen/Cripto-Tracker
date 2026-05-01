// ─── Line 1 ─────────────────────────────────────────────────────────────────
// Import the two tools we need from Redux Toolkit:
// createSlice  → a function that auto-generates actions + a reducer in one place
// PayloadAction → a TypeScript type that says "this action carries data of type T"
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// ─── Lines 3–11 ──────────────────────────────────────────────────────────────
// Define the shape of a single Asset object using a TypeScript interface.
// This is NOT Redux logic — it's just a type contract we can reuse everywhere.
export interface Asset {
  id: string;          // Unique identifier e.g. "BTC", "AAPL"
  name: string;        // Full name e.g. "Bitcoin", "Apple Inc."
  symbol: string;      // Ticker symbol e.g. "BTC", "AAPL"
  type: 'crypto' | 'stock'; // Restricts value to ONLY these two strings
  price: number;       // Current market price in USD
  change24h: number;   // Price change % over the last 24 hours (can be negative)
  history: number[];   // Array of historical prices for the chart
}

// ─── Lines 13–20 ─────────────────────────────────────────────────────────────
// Define the shape of the ENTIRE market section of the Redux store.
// Every key here maps to one piece of state inside state.market
interface MarketState {
  stocks: Asset[];            // List of stock assets (e.g., AAPL, TSLA, MSFT)
  crypto: Asset[];            // List of crypto assets (e.g., BTC, ETH, SOL)
  loading: boolean;           // true while API is fetching — shows a spinner
  error: string | null;       // null means no error; a string means something went wrong
  selectedAsset: Asset | null;// The asset the user clicked on (for detail view)
}

// ─── Lines 22–30 ─────────────────────────────────────────────────────────────
// Define the starting values of the state when the app first loads.
// Redux will use this until actions change it.
const initialState: MarketState = {
  stocks: [],            // No stocks yet — will be populated by an API call
  crypto: [],            // No crypto yet — will be populated by an API call
  loading: false,        // Not loading by default — nothing is fetching yet
  error: null,           // No error by default — everything is fine
  selectedAsset: null,   // No asset selected yet — user hasn't clicked anything
};

// ─── Lines 32–34 ─────────────────────────────────────────────────────────────
// createSlice() does 3 things automatically:
//   1. Creates a reducer function (handles how state changes)
//   2. Creates action creators (functions you call to trigger changes)
//   3. Ties them together so you don't write switch/case manually
const marketSlice = createSlice({
  // ─── Line 35 ───────────────────────────────────────────────────────────────
  // 'name' is a prefix for all actions this slice generates.
  // e.g., the action type for setLoading will be "market/setLoading"
  name: 'market',

  // ─── Line 36 ───────────────────────────────────────────────────────────────
  // Tell Redux what the state looks like at the beginning (defined above)
  initialState,

  // ─── Lines 37–85 ─────────────────────────────────────────────────────────
  // 'reducers' is an object of functions.
  // Each function = one action you can dispatch from your components.
  // Redux Toolkit uses Immer internally, so you can write state.x = y
  // directly without breaking immutability rules.
  reducers: {

    // ── setStocks ────────────────────────────────────────────────────────────
    // Called after a successful stocks API fetch.
    // PayloadAction<Asset[]> means the action MUST carry an array of Assets.
    setStocks(state, action: PayloadAction<Asset[]>) {
      // Replace the entire stocks array with the fresh data from the API
      state.stocks = action.payload;
    },

    // ── setCrypto ────────────────────────────────────────────────────────────
    // Same concept as setStocks but for cryptocurrency assets.
    setCrypto(state, action: PayloadAction<Asset[]>) {
      state.crypto = action.payload;
    },

    // ── updateAssetPrice ─────────────────────────────────────────────────────
    // Called by the WebSocket (socket.ts) every time a live price comes in.
    // We only receive the id + new price, not the entire asset object.
    updateAssetPrice(
      state,
      action: PayloadAction<{ id: string; price: number; change24h: number }>
    ) {
      // Search in stocks first — Array.find() returns the object or undefined
      const stock = state.stocks.find(a => a.id === action.payload.id);
      if (stock) {
        stock.price = action.payload.price;
        stock.change24h = action.payload.change24h;
        return; // Found and updated — exit early, no need to check crypto
      }

      // If not in stocks, search in crypto
      const coin = state.crypto.find(a => a.id === action.payload.id);
      if (coin) {
        coin.price = action.payload.price;
        coin.change24h = action.payload.change24h;
      }
    },

    // ── setLoading ────────────────────────────────────────────────────────────
    // Call setLoading(true) before an API request starts.
    // Call setLoading(false) once the request finishes (success or failure).
    // Components can read state.market.loading to show/hide a spinner.
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    // ── setError ─────────────────────────────────────────────────────────────
    // Call setError("Failed to fetch") when an API request fails.
    // Call setError(null) when starting a fresh request to clear old errors.
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },

    // ── setSelectedAsset ──────────────────────────────────────────────────────
    // Called when a user clicks a row in the table or a card in the watchlist.
    // Stores the full Asset object so the detail page can read it from the store.
    // PayloadAction<Asset | null> means we can also pass null to DESELECT.
    setSelectedAsset(state, action: PayloadAction<Asset | null>) {
      state.selectedAsset = action.payload;
    },

    // ── clearMarket ───────────────────────────────────────────────────────────
    // A reset action — useful when logging out or changing data source.
    // Resets the slice back to its initial empty state.
    clearMarket(state) {
      state.stocks = [];
      state.crypto = [];
      state.loading = false;
      state.error = null;
      state.selectedAsset = null;
    },
  },
});

// ─── Line 88 ─────────────────────────────────────────────────────────────────
// Export the auto-generated action creators.
// You import these in your components to dispatch changes:
//   dispatch(setLoading(true))
//   dispatch(setCrypto([...]))
//   dispatch(setSelectedAsset(asset))
export const {
  setStocks,
  setCrypto,
  updateAssetPrice,
  setLoading,
  setError,
  setSelectedAsset,
  clearMarket,
} = marketSlice.actions;

// ─── Line 98 ─────────────────────────────────────────────────────────────────
// Export the reducer so store.ts can combine it with other slices.
// In store.ts: market: marketReducer
export default marketSlice.reducer;

// ─── Selectors (Bonus) ────────────────────────────────────────────────────────
// Selectors are pure functions that extract specific data from the store.
// Using them keeps your component code clean: just call useSelector(selectAllAssets)
import { RootState } from '@/app/store';

// Returns stocks + crypto merged into one flat list (used by the main table)
export const selectAllAssets = (state: RootState): Asset[] => [
  ...state.market.stocks,
  ...state.market.crypto,
];

// Returns only the selected asset (used by the detail/chart page)
export const selectSelectedAsset = (state: RootState) => state.market.selectedAsset;

// Returns true if either list has data (useful for showing "no data" messages)
export const selectIsMarketEmpty = (state: RootState): boolean =>
  state.market.stocks.length === 0 && state.market.crypto.length === 0;
