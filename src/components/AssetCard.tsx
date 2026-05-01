import { TrendingUp, TrendingDown } from 'lucide-react';

interface AssetCardProps {
  asset: {
    id: string;
    symbol: string;
    price: number;
    change24h: number;
  };
}

export function AssetCard({ asset }: AssetCardProps) {
  const isPositive = asset.change24h >= 0;

  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">
          {asset.symbol[0]}
        </div>
        <div>
          <p className="font-semibold text-sm">{asset.symbol}</p>
          <p className="text-xs text-muted-foreground">
            ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>
      <div className="text-right">
        <div className={`text-sm font-semibold flex items-center gap-1 ${isPositive ? 'text-success' : 'text-destructive'}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(asset.change24h).toFixed(2)}%
        </div>
      </div>
    </div>
  );
}
