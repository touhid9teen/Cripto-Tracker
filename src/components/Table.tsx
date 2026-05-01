"use client";

import { TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Asset {
  id: string;
  name: string;
  symbol: string;
  type: string;
  price: number;
  change24h: number;
  holding: number;
  history: number[];
}

interface TableProps {
  assets: Asset[];
}

export function Table({ assets }: TableProps) {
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
            return (
              <tr key={asset.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">
                    {asset.symbol[0]}
                  </div>
                  <div>
                    <p className="font-semibold">{asset.name}</p>
                    <p className="text-xs text-muted-foreground uppercase">{asset.symbol} • {asset.type}</p>
                  </div>
                </td>
                <td className="py-4 text-right font-medium">
                  ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="py-4 text-right">
                  <div className={cn(
                    "inline-flex items-center gap-1 px-2 py-1 rounded-md text-sm font-medium",
                    isPositive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
                  )}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {Math.abs(asset.change24h).toFixed(2)}%
                  </div>
                </td>
                <td className="py-4 text-right">
                  <p className="font-medium">${(asset.price * asset.holding).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                  <p className="text-xs text-muted-foreground">{asset.holding} {asset.symbol}</p>
                </td>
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
