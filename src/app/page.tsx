"use client";

import { Sidebar } from "@/components/Sidebar";
import { useAppSelector } from "@/lib/hooks";

// Page views
import { Dashboard }    from "@/pages/Dashboard";
import { Markets }      from "@/pages/Markets";
import { Portfolio }    from "@/pages/Portfolio";
import { Watchlist }    from "@/pages/Watchlist";
import { Transactions } from "@/pages/Transactions";
import { Settings }     from "@/pages/Settings";

function PageRouter() {
  const activePage = useAppSelector(s => s.ui.activePage);

  switch (activePage) {
    case 'dashboard':    return <Dashboard />;
    case 'markets':      return <Markets />;
    case 'portfolio':    return <Portfolio />;
    case 'watchlist':    return <Watchlist />;
    case 'transactions': return <Transactions />;
    case 'settings':     return <Settings />;
    default:             return <Dashboard />;
  }
}

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <PageRouter />
      </main>
    </div>
  );
}
