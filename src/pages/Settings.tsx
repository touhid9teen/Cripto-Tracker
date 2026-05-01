"use client";

import { Bell, Moon, Shield, Wifi, User, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "relative w-11 h-6 rounded-full transition-colors duration-200",
        enabled ? "bg-primary" : "bg-white/10"
      )}
    >
      <span className={cn(
        "absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200",
        enabled ? "translate-x-5" : "translate-x-0"
      )} />
    </button>
  );
}

export function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [liveUpdates,   setLiveUpdates]   = useState(true);
  const [darkMode,      setDarkMode]      = useState(true);
  const [twoFactor,     setTwoFactor]     = useState(false);

  const sections = [
    {
      title: 'Account',
      items: [
        { label: 'Profile', sub: 'User Account · Pro Member', icon: User, action: <ChevronRight className="w-4 h-4 text-muted-foreground" /> },
        { label: 'Security', sub: 'Password & 2FA settings', icon: Shield, action: <ChevronRight className="w-4 h-4 text-muted-foreground" /> },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { label: 'Dark Mode',      sub: 'Use dark theme across the app',  icon: Moon,   action: <Toggle enabled={darkMode}      onToggle={() => setDarkMode(p => !p)} /> },
        { label: 'Notifications',  sub: 'Price alerts and activity',      icon: Bell,   action: <Toggle enabled={notifications}  onToggle={() => setNotifications(p => !p)} /> },
        { label: 'Live Updates',   sub: 'Stream real-time price ticks',   icon: Wifi,   action: <Toggle enabled={liveUpdates}    onToggle={() => setLiveUpdates(p => !p)} /> },
        { label: 'Two-Factor Auth', sub: 'Extra login security',          icon: Shield, action: <Toggle enabled={twoFactor}     onToggle={() => setTwoFactor(p => !p)} /> },
      ],
    },
  ];

  return (
    <div className="p-6 md:p-10 w-full overflow-y-auto max-w-2xl">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">Manage your account and app preferences.</p>
      </div>

      <div className="space-y-8">
        {sections.map(section => (
          <div key={section.title}>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3 px-1">
              {section.title}
            </p>
            <div className="glass-panel rounded-2xl divide-y divide-white/5">
              {section.items.map(item => (
                <div key={item.label} className="flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-colors cursor-pointer">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.sub}</p>
                  </div>
                  {item.action}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
