"use client";

import { useAppSelector } from '@/lib/hooks';
import { selectAllAssets } from '@/features/market/marketSlice';
import { TrendingUp, TrendingDown, PieChart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Portfolio() {
  const allAssets = useAppSelector(selectAllAssets);
  const holdings  = useAppSelector(s => s.portfolio.holdings);

  // Enrich holdings with live market prices
  const enriched = holdings.map(h => {
    const market = allAssets.find(a => a.id === h.id);
    const currentValue = market ? market.price * h.holding : 0;
    const costBasis    = h.avgBuyPrice * h.holding;
    const pnl          = currentValue - costBasis;
    const pnlPct       = costBasis > 0 ? (pnl / costBasis) * 100 : 0;
    return { ...h, market, currentValue, costBasis, pnl, pnlPct };
  });

  const totalValue   = enriched.reduce((sum, e) => sum + e.currentValue, 0);
  const totalCost    = enriched.reduce((sum, e) => sum + e.costBasis, 0);
  const totalPnl     = totalValue - totalCost;
  const totalPnlPct  = totalCost > 0 ? (totalPnl / totalCost) * 100 : 0;
  const isProfit     = totalPnl >= 0;

  return (
    <div className="p-6 md:p-10 w-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Portfolio</h2>
        <p className="text-muted-foreground">Track your holdings, cost basis, and P&L.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Value',   value: `$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, color: 'text-foreground' },
          { label: 'Total Invested', value: `$${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,  color: 'text-muted-foreground' },
          { label: 'Total P&L',     value: `${isProfit ? '+' : ''}$${totalPnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${totalPnlPct.toFixed(2)}%)`, color: isProfit ? 'text-success' : 'text-destructive' },
        ].map(card => (
          <div key={card.label} className="glass-panel rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full blur-2xl" />
            <p className="text-sm text-muted-foreground mb-2">{card.label}</p>
            <p className={cn("text-2xl font-bold font-mono", card.color)}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* Holdings Table */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <PieChart className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-semibold">Holdings</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-muted-foreground border-b border-white/10 text-sm">
                <th className="pb-3 font-medium">Asset</th>
                <th className="pb-3 font-medium text-right">Quantity</th>
                <th className="pb-3 font-medium text-right">Avg Buy</th>
                <th className="pb-3 font-medium text-right">Current Price</th>
                <th className="pb-3 font-medium text-right">Value</th>
                <th className="pb-3 font-medium text-right">P&L</th>
                <th className="pb-3 font-medium text-right">Allocation</th>
              </tr>
            </thead>
            <tbody>
              {enriched.map(e => (
                <tr key={e.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">
                      {e.symbol[0]}
                    </div>
                    <div>
                      <p className="font-semibold">{e.symbol}</p>
                      <p className="text-xs text-muted-foreground">{e.market?.name}</p>
                    </div>
                  </td>
                  <td className="py-4 text-right font-mono text-sm">{e.holding}</td>
                  <td className="py-4 text-right font-mono text-sm">
                    ${e.avgBuyPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-4 text-right font-mono text-sm">
                    ${(e.market?.price ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-4 text-right font-mono font-semibold">
                    ${e.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-4 text-right">
                    <div className={cn("inline-flex items-center gap-1 text-sm font-semibold",
                      e.pnl >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {e.pnl >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {e.pnlPct.toFixed(2)}%
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${totalValue > 0 ? (e.currentValue / totalValue) * 100 : 0}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-10 text-right">
                        {totalValue > 0 ? ((e.currentValue / totalValue) * 100).toFixed(1) : 0}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
