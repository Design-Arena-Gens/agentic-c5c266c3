'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Mic2, BookOpen, Radio, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/voices', icon: Mic2, label: 'Voices' },
  { href: '/audiobook', icon: BookOpen, label: 'Audiobook' },
  { href: '/podcast', icon: Radio, label: 'Podcast' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 h-screen w-20 bg-card shadow-premium-lg flex flex-col items-center py-8 z-50">
      <div className="mb-12">
        <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
          <Mic2 className="w-6 h-6 text-background" />
        </div>
      </div>
      
      <div className="flex-1 flex flex-col gap-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'w-14 h-14 rounded-2xl flex items-center justify-center transition-medium relative group',
                isActive
                  ? 'bg-primary text-background shadow-premium'
                  : 'text-muted hover:text-foreground hover:bg-slate-700'
              )}
            >
              <Icon className="w-6 h-6" />
              <span className="absolute left-20 px-3 py-2 bg-card text-foreground text-sm rounded-lg shadow-premium opacity-0 group-hover:opacity-100 transition-short whitespace-nowrap pointer-events-none">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
