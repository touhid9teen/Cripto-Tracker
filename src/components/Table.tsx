"use client";

import { TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Asset } from '@/features/market/marketSlice';
import { PortfolioHolding } from '@/features/portfolio/portfolioSlice';

interface TableProps {
  assets: Asset[];
  holdings?: PortfolioHolding[]; // Optional: if passed, shows holding value column
}

export function Table({ assets, holdings = [] }: TableProps) {
  const getHolding = (id: string) => holdings.find(h => h.id === id);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-muted-foreground border-b border-white/10 text-sm">
            <th className="pb-3 font-medium">Asset</th>
            <th className="pb-3 font-medium text-right">Price</th>
            <th className="pb-3 font-medium text-right">24h Change</th>
            <th className="pb-3 font-medium text-right">Holdings</th>
            <th className="pb-3 font-medium text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {assets.map(asset => {
            const isPositive = asset.change24h >= 0;
            const holding = getHolding(asset.id);

            return (
              <tr
                key={asset.id}
                className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group"
              >
                {/* Asset Info */}
                <td className="py-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">
                    {asset.symbol[0]}
                  </div>
                  <div>
                    <p className="font-semibold">{asset.name}</p>
                    <p className="text-xs text-muted-foreground uppercase">
                      {asset.symbol} • {asset.type}
                    </p>
                  </div>
                </td>

                {/* Live Price */}
                <td className="py-4 text-right font-mono font-medium tabular-nums">
                  ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                </td>

                {/* 24h Change Badge */}
                <td className="py-4 text-right">
                  <div className={cn(
                    'inline-flex items-center gap-1 px-2 py-1 rounded-md text-sm font-medium',
                    isPositive ? 'text-success bg-success/10' : 'text-destructive bg-destructive/10'
                  )}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {Math.abs(asset.change24h).toFixed(2)}%
                  </div>
                </td>

                {/* Portfolio Holding Value */}
                <td className="py-4 text-right">
                  {holding ? (
                    <>
                      <p className="font-medium">
                        ${(asset.price * holding.holding).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {holding.holding} {asset.symbol}
                      </p>
                    </>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>

                {/* Action Button (visible on row hover) */}
                <td className="py-4 text-right">
                  <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-white/10 rounded-lg transition-all text-muted-foreground hover:text-white inline-flex items-center gap-1 text-sm font-medium">
                    Trade <ArrowUpRight className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {assets.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No assets found matching your criteria.
        </div>
      )}
    </div>
  );
}
