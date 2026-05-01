"use client";

import { useAppSelector, useAppDispatch } from '@/lib/hooks';
import { selectAllAssets } from '@/features/market/marketSlice';
import { toggleWatchlist } from '@/features/watchlist/watchlistSlice';
import { Heart, TrendingUp, TrendingDown, Search } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Watchlist() {
  const dispatch    = useAppDispatch();
  const allAssets   = useAppSelector(selectAllAssets);
  const watchlistIds = useAppSelector(s => s.watchlist.ids);
  const [search, setSearch]   = useState('');
  const [showAll, setShowAll] = useState(false);

  // Decide which pool to show: watchlist items or all assets
  const pool = showAll
    ? allAssets
    : allAssets.filter(a => watchlistIds.includes(a.id));

  const filtered = pool.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 w-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Watchlist</h2>
        <p className="text-muted-foreground">
          {watchlistIds.length} asset{watchlistIds.length !== 1 ? 's' : ''} tracked
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="flex items-center gap-2 p-1 bg-black/20 rounded-lg border border-white/5">
          {[{ label: 'Watchlist', val: false }, { label: 'All Assets', val: true }].map(opt => (
            <button
              key={String(opt.val)}
              onClick={() => setShowAll(opt.val)}
              className={cn(
                "px-4 py-1.5 rounded-md text-sm font-medium transition-all",
                showAll === opt.val ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white"
              )}
            >{opt.label}</button>
          ))}
        </div>
      </div>

      {/* Asset List */}
      <div className="glass-panel rounded-2xl divide-y divide-white/5">
        {filtered.length === 0 && (
          <div className="py-16 text-center text-muted-foreground">
            <Heart className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No assets in your watchlist yet.</p>
            <p className="text-sm mt-1">Switch to "All Assets" and add some to track.</p>
          </div>
        )}
        {filtered.map(asset => {
          const isPositive  = asset.change24h >= 0;
          const isWatching  = watchlistIds.includes(asset.id);

          return (
            <div key={asset.id} className="flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-colors group">
              {/* Icon */}
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm shrink-0">
                {asset.symbol[0]}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{asset.name}</p>
                <p className="text-xs text-muted-foreground uppercase">{asset.symbol} • {asset.type}</p>
              </div>

              {/* 24h change */}
              <div className={cn(
                "inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold",
                isPositive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
              )}>
                {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(asset.change24h).toFixed(2)}%
              </div>

              {/* Live price */}
              <p className="font-mono font-semibold text-sm w-28 text-right tabular-nums">
                ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
              </p>

              {/* Watchlist toggle */}
              <button
                onClick={() => dispatch(toggleWatchlist(asset.id))}
                className={cn(
                  "p-2 rounded-lg transition-all",
                  isWatching
                    ? "text-rose-400 bg-rose-500/10"
                    : "text-muted-foreground hover:text-rose-400 opacity-0 group-hover:opacity-100"
                )}
                title={isWatching ? "Remove from watchlist" : "Add to watchlist"}
              >
                <Heart className={cn("w-4 h-4", isWatching ? "fill-current" : "")} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
