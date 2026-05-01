"use client";

import { useAppSelector } from '@/lib/hooks';
import { selectAllAssets } from '@/features/market/marketSlice';
import { TrendingUp, TrendingDown, Search } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Markets() {
  const allAssets = useAppSelector(selectAllAssets);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'all' | 'crypto' | 'stock'>('all');

  const filtered = allAssets.filter(a => {
    const matchesTab = tab === 'all' || a.type === tab;
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
                          a.symbol.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="p-6 md:p-10 w-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Markets</h2>
        <p className="text-muted-foreground">Live prices across all stocks and crypto assets.</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search markets..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="flex items-center gap-2 p-1 bg-black/20 rounded-lg border border-white/5">
          {(['all', 'crypto', 'stock'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize",
                tab === t ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white"
              )}
            >{t}</button>
          ))}
        </div>
      </div>

      {/* Markets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(asset => {
          const isPositive = asset.change24h >= 0;
          return (
            <div key={asset.id} className="glass-panel rounded-2xl p-5 hover:bg-white/10 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">
                    {asset.symbol[0]}
                  </div>
                  <div>
                    <p className="font-semibold">{asset.name}</p>
                    <p className="text-xs text-muted-foreground uppercase">{asset.symbol} • {asset.type}</p>
                  </div>
                </div>
                <div className={cn(
                  "inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold",
                  isPositive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
                )}>
                  {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {Math.abs(asset.change24h).toFixed(2)}%
                </div>
              </div>

              {/* Mini sparkline from history */}
              <div className="flex items-end gap-0.5 h-10 mb-3">
                {asset.history.map((val, i) => {
                  const max = Math.max(...asset.history);
                  const min = Math.min(...asset.history);
                  const height = max === min ? 50 : ((val - min) / (max - min)) * 100;
                  return (
                    <div
                      key={i}
                      className={cn("flex-1 rounded-sm transition-all", isPositive ? "bg-success/60" : "bg-destructive/60")}
                      style={{ height: `${Math.max(height, 8)}%` }}
                    />
                  );
                })}
              </div>

              <p className="text-2xl font-bold font-mono tabular-nums">
                ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
