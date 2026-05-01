import { LineChart, LayoutDashboard, Wallet, Heart, Settings, ArrowRightLeft } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const links = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '#', active: true },
    { name: 'Markets', icon: LineChart, href: '#' },
    { name: 'Portfolio', icon: Wallet, href: '#' },
    { name: 'Watchlist', icon: Heart, href: '#' },
    { name: 'Transactions', icon: ArrowRightLeft, href: '#' },
    { name: 'Settings', icon: Settings, href: '#' },
  ];

  return (
    <aside className="w-64 border-r border-white/10 glass-panel flex flex-col h-full sticky top-0 left-0 hidden md:flex">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
          Antigravity.
        </h1>
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium",
              link.active 
                ? "bg-primary/20 text-primary border border-primary/30" 
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            )}
          >
            <link.icon className="w-5 h-5" />
            {link.name}
          </Link>
        ))}
      </nav>
      <div className="p-6">
        <div className="glass-card p-4 rounded-xl flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center font-bold text-white shadow-lg">
            U
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">User Account</p>
            <p className="text-xs text-muted-foreground">Pro Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
