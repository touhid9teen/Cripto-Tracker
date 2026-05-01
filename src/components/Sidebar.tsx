"use client";

import { LineChart, LayoutDashboard, Wallet, Heart, Settings, ArrowRightLeft, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { setActivePage, toggleSidebar, PageType } from '@/features/ui/uiSlice';

const links: { name: string; icon: React.ElementType; page: PageType }[] = [
  { name: 'Dashboard',     icon: LayoutDashboard, page: 'dashboard'     },
  { name: 'Markets',       icon: LineChart,        page: 'markets'       },
  { name: 'Portfolio',     icon: Wallet,           page: 'portfolio'     },
  { name: 'Watchlist',     icon: Heart,            page: 'watchlist'     },
  { name: 'Transactions',  icon: ArrowRightLeft,   page: 'transactions'  },
  { name: 'Settings',      icon: Settings,         page: 'settings'      },
];

export function Sidebar() {
  const dispatch    = useAppDispatch();
  const activePage  = useAppSelector(s => s.ui.activePage);
  const sidebarOpen = useAppSelector(s => s.ui.sidebarOpen);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg glass-panel"
        onClick={() => dispatch(toggleSidebar())}
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={cn(
          "fixed md:sticky top-0 left-0 h-full z-40 w-64 border-r border-white/10 glass-panel flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="p-6 pt-8 md:pt-6">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
            Antigravity.
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Stock & Crypto Tracker</p>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-4 space-y-1 mt-2">
          {links.map(link => (
            <button
              key={link.page}
              onClick={() => {
                dispatch(setActivePage(link.page));
                dispatch(toggleSidebar()); // Close on mobile after click
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-left",
                activePage === link.page
                  ? "bg-primary/20 text-primary border border-primary/30 shadow-sm shadow-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              )}
            >
              <link.icon className={cn(
                "w-5 h-5 transition-colors",
                activePage === link.page ? "text-primary" : ""
              )} />
              {link.name}
              {activePage === link.page && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4">
          <div className="glass-card p-3 rounded-xl flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-colors">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center font-bold text-white text-sm shadow-lg shrink-0">
              U
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">User Account</p>
              <p className="text-xs text-muted-foreground">Pro Member</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
