"use client";

import { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { TrendingUp, TrendingDown, Search, Filter, Bell, Plus, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock Portfolio Data
const portfolioData = [
  { time: '10:00', value: 45200 },
  { time: '11:00', value: 45800 },
  { time: '12:00', value: 45100 },
  { time: '13:00', value: 46200 },
  { time: '14:00', value: 46800 },
  { time: '15:00', value: 46500 },
  { time: '16:00', value: 47100 },
  { time: '17:00', value: 48500 },
];

const initialAssets = [
  { id: 'BTC', name: 'Bitcoin', symbol: 'BTC', type: 'crypto', price: 64230.50, change24h: +2.4, holding: 0.5, history: [62000, 63000, 62500, 64230] },
  { id: 'ETH', name: 'Ethereum', symbol: 'ETH', type: 'crypto', price: 3450.20, change24h: -1.2, holding: 4.2, history: [3500, 3480, 3400, 3450] },
  { id: 'AAPL', name: 'Apple Inc.', symbol: 'AAPL', type: 'stock', price: 175.40, change24h: +0.8, holding: 15, history: [170, 172, 174, 175] },
  { id: 'TSLA', name: 'Tesla', symbol: 'TSLA', type: 'stock', price: 180.20, change24h: -3.5, holding: 10, history: [190, 185, 182, 180] },
  { id: 'SOL', name: 'Solana', symbol: 'SOL', type: 'crypto', price: 145.80, change24h: +8.4, holding: 50, history: [130, 135, 140, 145] },
];

export function Dashboard() {
  const [assets, setAssets] = useState(initialAssets);
  const [filter, setFilter] = useState<'all' | 'crypto' | 'stock'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Live updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prevAssets => 
        prevAssets.map(asset => {
          const volatility = asset.type === 'crypto' ? 0.005 : 0.002;
          const change = asset.price * volatility * (Math.random() - 0.5);
          const newPrice = asset.price + change;
          const newChange24h = asset.change24h + (change / asset.price * 100);
          
          return {
            ...asset,
            price: newPrice,
            change24h: newChange24h
          };
        })
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const filteredAssets = assets.filter(asset => {
    const matchesFilter = filter === 'all' || asset.type === filter;
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          asset.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalPortfolioValue = assets.reduce((total, asset) => total + (asset.price * asset.holding), 0);

  return (
    <div className="flex-1 p-6 md:p-10 max-h-screen overflow-y-auto w-full">
      {/* Topbar */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
          <p className="text-muted-foreground">Welcome back! Here's your market summary.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search assets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all"
            />
          </div>
          <button className="p-2 rounded-full glass-card hover:text-primary transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Column - Portfolio & Main Stats */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Portfolio Summary */}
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

            {/* Chart */}
            <div className="h-[280px] w-full -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={portfolioData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} dy={10} />
                  <YAxis domain={['dataMin - 1000', 'dataMax + 1000']} axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} dx={-10} tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(10,10,10,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Filters & Watchlist Table */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-xl font-semibold">Watchlist & Holdings</h3>
              
              <div className="flex items-center gap-2 p-1 bg-black/20 rounded-lg border border-white/5">
                {(['all', 'crypto', 'stock'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={cn(
                      "px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize",
                      filter === f ? "bg-white/10 text-white shadow-sm" : "text-muted-foreground hover:text-white"
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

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
                  {filteredAssets.map(asset => {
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
              {filteredAssets.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No assets found matching your criteria.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column - Side Panels */}
        <div className="space-y-8">
          
          {/* Quick Trade */}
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

          {/* Top Movers */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Top Movers</h3>
              <button className="text-xs text-primary hover:underline">View All</button>
            </div>
            <div className="space-y-3">
              {[...assets].sort((a, b) => b.change24h - a.change24h).slice(0, 3).map(asset => (
                <div key={`mover-${asset.id}`} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">
                      {asset.symbol[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{asset.symbol}</p>
                      <p className="text-xs text-muted-foreground">${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-success text-sm font-semibold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {asset.change24h.toFixed(2)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
