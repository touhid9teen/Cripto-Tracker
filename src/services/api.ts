import { Asset } from '@/features/market/marketSlice';

// ─── Seed Data ────────────────────────────────────────────────────────────────
// Used as the default "loaded" state when no real API is connected.
// Swap fetchAssets() for a real CoinGecko / Alpha Vantage call later.
export const MOCK_CRYPTO: Asset[] = [
  { id: 'BTC',  name: 'Bitcoin',  symbol: 'BTC',  type: 'crypto', price: 64230.50, change24h: 2.4,  history: [60000, 62000, 63000, 62500, 64230] },
  { id: 'ETH',  name: 'Ethereum', symbol: 'ETH',  type: 'crypto', price: 3450.20,  change24h: -1.2, history: [3600, 3500, 3480, 3400, 3450] },
  { id: 'SOL',  name: 'Solana',   symbol: 'SOL',  type: 'crypto', price: 145.80,   change24h: 8.4,  history: [120, 130, 135, 140, 145] },
  { id: 'BNB',  name: 'BNB',      symbol: 'BNB',  type: 'crypto', price: 412.30,   change24h: -0.7, history: [405, 408, 415, 410, 412] },
  { id: 'ADA',  name: 'Cardano',  symbol: 'ADA',  type: 'crypto', price: 0.451,    change24h: 3.1,  history: [0.40, 0.42, 0.43, 0.44, 0.45] },
];

export const MOCK_STOCKS: Asset[] = [
  { id: 'AAPL', name: 'Apple Inc.',      symbol: 'AAPL', type: 'stock', price: 175.40, change24h: 0.8,  history: [168, 170, 172, 174, 175] },
  { id: 'TSLA', name: 'Tesla',           symbol: 'TSLA', type: 'stock', price: 180.20, change24h: -3.5, history: [198, 192, 188, 183, 180] },
  { id: 'MSFT', name: 'Microsoft',       symbol: 'MSFT', type: 'stock', price: 415.50, change24h: 1.1,  history: [405, 408, 411, 413, 415] },
  { id: 'NVDA', name: 'NVIDIA Corp.',    symbol: 'NVDA', type: 'stock', price: 875.20, change24h: 4.2,  history: [820, 840, 855, 865, 875] },
  { id: 'AMZN', name: 'Amazon',          symbol: 'AMZN', type: 'stock', price: 185.60, change24h: -0.3, history: [188, 187, 186, 186, 185] },
];

// ─── API Service ──────────────────────────────────────────────────────────────
export const api = {
  /**
   * Fetch all crypto assets.
   * TODO: Replace with: fetch('https://api.coingecko.com/api/v3/coins/markets?...')
   */
  fetchCrypto: async (): Promise<Asset[]> => {
    await new Promise(res => setTimeout(res, 600)); // Simulate network delay
    return MOCK_CRYPTO;
  },

  /**
   * Fetch all stock assets.
   * TODO: Replace with: fetch('https://api.alphaadvantage.co/...')
   */
  fetchStocks: async (): Promise<Asset[]> => {
    await new Promise(res => setTimeout(res, 600));
    return MOCK_STOCKS;
  },

  /**
   * Fetch a single asset by ID.
   */
  fetchAssetById: async (id: string): Promise<Asset | undefined> => {
    await new Promise(res => setTimeout(res, 300));
    return [...MOCK_CRYPTO, ...MOCK_STOCKS].find(a => a.id === id);
  },
};
