"use client";

import { ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const TRANSACTIONS = [
  { id: 'tx1', type: 'buy',  asset: 'BTC',  amount: 0.25, price: 58000, total: 14500, date: '2025-04-28 09:12' },
  { id: 'tx2', type: 'sell', asset: 'ETH',  amount: 1.5,  price: 3600,  total: 5400,  date: '2025-04-27 14:35' },
  { id: 'tx3', type: 'buy',  asset: 'AAPL', amount: 5,    price: 168,   total: 840,   date: '2025-04-25 10:01' },
  { id: 'tx4', type: 'buy',  asset: 'SOL',  amount: 20,   price: 130,   total: 2600,  date: '2025-04-24 16:45' },
  { id: 'tx5', type: 'sell', asset: 'TSLA', amount: 2,    price: 200,   total: 400,   date: '2025-04-22 11:00' },
  { id: 'tx6', type: 'buy',  asset: 'ETH',  amount: 2.0,  price: 3100,  total: 6200,  date: '2025-04-20 08:20' },
  { id: 'tx7', type: 'buy',  asset: 'NVDA', amount: 3,    price: 840,   total: 2520,  date: '2025-04-18 13:55' },
  { id: 'tx8', type: 'sell', asset: 'BNB',  amount: 4,    price: 420,   total: 1680,  date: '2025-04-15 17:30' },
];

export function Transactions() {
  const totalBought = TRANSACTIONS.filter(t => t.type === 'buy').reduce((s, t) => s + t.total, 0);
  const totalSold   = TRANSACTIONS.filter(t => t.type === 'sell').reduce((s, t) => s + t.total, 0);

  return (
    <div className="p-6 md:p-10 w-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Transactions</h2>
        <p className="text-muted-foreground">Your full trade history.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="glass-panel rounded-2xl p-5">
          <p className="text-sm text-muted-foreground mb-1">Total Transactions</p>
          <p className="text-2xl font-bold">{TRANSACTIONS.length}</p>
        </div>
        <div className="glass-panel rounded-2xl p-5">
          <p className="text-sm text-muted-foreground mb-1">Total Bought</p>
          <p className="text-2xl font-bold text-success">${totalBought.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="glass-panel rounded-2xl p-5">
          <p className="text-sm text-muted-foreground mb-1">Total Sold</p>
          <p className="text-2xl font-bold text-destructive">${totalSold.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl divide-y divide-white/5">
        {TRANSACTIONS.map(tx => {
          const isBuy = tx.type === 'buy';
          return (
            <div key={tx.id} className="flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-colors">
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                isBuy ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
              )}>
                {isBuy ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{isBuy ? 'Bought' : 'Sold'} {tx.asset}</p>
                  <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium",
                    isBuy ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                  )}>{tx.type.toUpperCase()}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                  <Clock className="w-3 h-3" />{tx.date}
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <p className="text-sm text-muted-foreground">{tx.amount} {tx.asset}</p>
                <p className="text-xs text-muted-foreground">@ ${tx.price.toLocaleString()}</p>
              </div>
              <p className={cn("font-bold font-mono text-right min-w-[80px]",
                isBuy ? "text-success" : "text-destructive"
              )}>
                {isBuy ? '+' : '-'}${tx.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
