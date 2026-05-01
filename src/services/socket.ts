import { AppDispatch } from '@/app/store';
import { updateAssetPrice } from '@/features/market/marketSlice';

type PriceUpdateHandler = (id: string, price: number, change24h: number) => void;

// ─── Socket Service ───────────────────────────────────────────────────────────
// Simulates a WebSocket that streams live price ticks into the Redux store.
// To go live: replace the setInterval with a real WebSocket connection.
// e.g., const ws = new WebSocket('wss://stream.binance.com:9443/stream');

let intervalId: ReturnType<typeof setInterval> | null = null;

// Seed prices to mutate — mirrors the mock data in api.ts
const livePrices: Record<string, { price: number; change24h: number }> = {
  BTC:  { price: 64230.50, change24h: 2.4  },
  ETH:  { price: 3450.20,  change24h: -1.2 },
  SOL:  { price: 145.80,   change24h: 8.4  },
  BNB:  { price: 412.30,   change24h: -0.7 },
  ADA:  { price: 0.451,    change24h: 3.1  },
  AAPL: { price: 175.40,   change24h: 0.8  },
  TSLA: { price: 180.20,   change24h: -3.5 },
  MSFT: { price: 415.50,   change24h: 1.1  },
  NVDA: { price: 875.20,   change24h: 4.2  },
  AMZN: { price: 185.60,   change24h: -0.3 },
};

export const socket = {
  /**
   * Start streaming live price updates into the Redux store.
   * Dispatches updateAssetPrice() every ~2.5 seconds for each asset.
   */
  connect: (dispatch: AppDispatch, onUpdate?: PriceUpdateHandler) => {
    if (intervalId) return; // Already connected — prevent duplicate intervals

    intervalId = setInterval(() => {
      Object.entries(livePrices).forEach(([id, current]) => {
        // Crypto is more volatile (±0.5%) vs stocks (±0.2%)
        const isCrypto = ['BTC', 'ETH', 'SOL', 'BNB', 'ADA'].includes(id);
        const volatility = isCrypto ? 0.005 : 0.002;
        const delta = current.price * volatility * (Math.random() - 0.5);

        const newPrice    = parseFloat((current.price + delta).toFixed(4));
        const newChange   = parseFloat((current.change24h + (delta / current.price * 100)).toFixed(3));

        // Persist for next tick
        livePrices[id] = { price: newPrice, change24h: newChange };

        // Push into Redux store — re-renders only the affected rows
        dispatch(updateAssetPrice({ id, price: newPrice, change24h: newChange }));

        // Optional: call external handler (e.g., for logging, alerts)
        onUpdate?.(id, newPrice, newChange);
      });
    }, 2500);
  },

  /**
   * Stop streaming. Call this in a useEffect cleanup to prevent memory leaks.
   */
  disconnect: () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  },
};
