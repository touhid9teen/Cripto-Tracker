"use client";

import { useEffect } from 'react';
import { TrendingUp, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';

// Redux actions
import { setCrypto, setStocks, setLoading, setError, selectAllAssets } from '@/features/market/marketSlice';
import { setFilter, setSearchQuery } from '@/features/ui/uiSlice';

// Services
import { api } from '@/services/api';
import { socket } from '@/services/socket';

// Components
import { Navbar } from '@/components/Navbar';
import { PriceChart } from '@/components/PriceChart';
import { Table } from '@/components/Table';
import { AssetCard } from '@/components/AssetCard';

// Portfolio chart data (static for now — will come from portfolioSlice later)
const portfolioChartData = [
  { time: '10:00', value: 45200 },
  { time: '11:00', value: 45800 },
  { time: '12:00', value: 45100 },
  { time: '13:00', value: 46200 },
  { time: '14:00', value: 46800 },
  { time: '15:00', value: 46500 },
  { time: '16:00', value: 47100 },
  { time: '17:00', value: 48500 },
];

export function Dashboard() {
  const dispatch = useAppDispatch();

  // ── Read from Redux store (replaces useState) ──────────────────────────────
  const allAssets   = useAppSelector(selectAllAssets);           // All assets merged
  const loading     = useAppSelector(s => s.market.loading);     // API loading state
  const error       = useAppSelector(s => s.market.error);       // API error state
  const filter      = useAppSelector(s => s.ui.activeFilter);    // 'all' | 'crypto' | 'stock'
  const searchQuery = useAppSelector(s => s.ui.searchQuery);     // Search bar value
  const holdings    = useAppSelector(s => s.portfolio.holdings); // User's portfolio

  // ── Fetch initial data + start live socket on mount ──────────────────────
  useEffect(() => {
    const loadMarket = async () => {
      dispatch(setLoading(true));
      dispatch(setError(null));
      try {
        const [crypto, stocks] = await Promise.all([api.fetchCrypto(), api.fetchStocks()]);
        dispatch(setCrypto(crypto));
        dispatch(setStocks(stocks));
      } catch (err) {
        dispatch(setError('Failed to load market data. Please try again.'));
        console.error(err);
      } finally {
        dispatch(setLoading(false));
      }
    };

    loadMarket();

    // Start WebSocket-style live price stream into Redux
    socket.connect(dispatch);

    // Cleanup: stop streaming when the component unmounts
    return () => socket.disconnect();
  }, [dispatch]);

  // ── Derive filtered list from store data ─────────────────────────────────
  const filteredAssets = allAssets.filter(asset => {
    const matchesFilter = filter === 'all' || asset.type === filter;
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          asset.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // ── Calculate total portfolio value live ────────────────────────────────
  const totalPortfolioValue = holdings.reduce((total, holding) => {
    const marketAsset = allAssets.find(a => a.id === holding.id);
    return total + (marketAsset ? marketAsset.price * holding.holding : 0);
  }, 0);

  return (
    <div className="flex-1 p-6 md:p-10 max-h-screen overflow-y-auto w-full">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={val => dispatch(setSearchQuery(val))}
      />

      {/* Error Banner */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
          {error}
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* ── Left Column ── */}
        <div className="xl:col-span-2 space-y-8">

          {/* Portfolio Summary Card */}
          <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

            <div className="flex justify-between items-end mb-6 relative z-10">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Total Portfolio Value</p>
                <h3 className="text-4xl font-bold tracking-tighter">
                  ${totalPortfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-success bg-success/10 px-3 py-1.5 rounded-full text-sm font-semibold">
                <TrendingUp className="w-4 h-4" />
                <span>+5.24% All time</span>
              </div>
            </div>

            <PriceChart data={portfolioChartData} />
          </div>

          {/* Watchlist & Holdings Table */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-xl font-semibold">Watchlist & Holdings</h3>

              <div className="flex items-center gap-2 p-1 bg-black/20 rounded-lg border border-white/5">
                {(['all', 'crypto', 'stock'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => dispatch(setFilter(f))}
                    className={cn(
                      'px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize',
                      filter === f ? 'bg-white/10 text-white shadow-sm' : 'text-muted-foreground hover:text-white'
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16 text-muted-foreground">
                <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mr-3" />
                Loading market data...
              </div>
            ) : (
              <Table assets={filteredAssets} holdings={holdings} />
            )}
          </div>
        </div>

        {/* ── Right Column ── */}
        <div className="space-y-8">

          {/* Quick Trade Panel */}
          <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-lg font-semibold mb-4">Quick Trade</h3>
            <div className="space-y-4">
              <div className="glass-card rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Pay</p>
                  <p className="text-xl font-bold">1,000</p>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full cursor-pointer hover:bg-white/20 transition-colors">
                  <span className="font-semibold text-sm">USD</span>
                </div>
              </div>
              <div className="flex justify-center -my-2 relative z-10">
                <button className="w-8 h-8 rounded-full bg-background border border-white/10 flex items-center justify-center hover:scale-110 transition-transform">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="glass-card rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Receive (Est.)</p>
                  <p className="text-xl font-bold text-primary">0.0155</p>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full cursor-pointer hover:bg-white/20 transition-colors">
                  <div className="w-4 h-4 rounded-full bg-orange-500" />
                  <span className="font-semibold text-sm">BTC</span>
                </div>
              </div>
              <button className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98]">
                Review Order
              </button>
            </div>
          </div>

          {/* Top Movers (sorted live from Redux store) */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Top Movers</h3>
              <button className="text-xs text-primary hover:underline">View All</button>
            </div>
            <div className="space-y-3">
              {[...allAssets]
                .sort((a, b) => b.change24h - a.change24h)
                .slice(0, 3)
                .map(asset => (
                  <AssetCard key={`mover-${asset.id}`} asset={asset} />
                ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
