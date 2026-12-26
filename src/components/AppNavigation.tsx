import {
  BookOpen,
  House,
  ListChecks,
  LogOut,
  Settings,
  Sparkles,
  Sprout,
} from 'lucide-react';
import NavButton from './NavButton';
import { cn } from '../lib/utils';
import type { AppTab } from '../types/app';

interface AppNavigationProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
  onSignOut: () => void;
}

const navigationItems = [
  { tab: 'dashboard' as AppTab, label: 'Overview', shortLabel: 'Home', icon: House },
  { tab: 'dailyWork' as AppTab, label: 'Daily work', shortLabel: 'Work', icon: ListChecks },
  { tab: 'reflect' as AppTab, label: 'Journal', shortLabel: 'Journal', icon: BookOpen },
  { tab: 'grow' as AppTab, label: 'Growth', shortLabel: 'Growth', icon: Sprout },
  { tab: 'aetherCoach' as AppTab, label: 'AETHOS Coach', shortLabel: 'Coach', icon: Sparkles },
];

export default function AppNavigation({
  activeTab,
  onNavigate,
  onSignOut,
}: AppNavigationProps) {
  return (
    <>
      <nav
        id="mobile-nav"
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-50 flex h-[4.5rem] items-center justify-around border-t border-white/[0.08] bg-[#090909]/90 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-2xl md:hidden"
      >
        {navigationItems.map(({ tab, shortLabel, icon: Icon }) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onNavigate(tab)}
              aria-label={shortLabel}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-medium transition-colors',
                active ? 'text-accent' : 'text-text-m hover:text-text-p',
              )}
            >
              <Icon size={19} strokeWidth={active ? 2.2 : 1.7} />
              <span className="truncate">{shortLabel}</span>
              <span className={cn('h-0.5 w-4 rounded-full transition-colors', active ? 'bg-accent' : 'bg-transparent')} />
            </button>
          );
        })}
      </nav>

      <aside
        aria-label="Main navigation"
        className="fixed bottom-0 left-0 top-0 z-50 hidden w-16 flex-col items-center border-r border-white/[0.07] bg-[#090909]/85 px-2 py-7 backdrop-blur-2xl transition-[width] duration-300 md:flex lg:w-60 lg:items-stretch lg:px-4"
      >
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          aria-label="AETHOS overview"
          className="mb-10 flex h-10 items-center justify-center gap-3 rounded-xl text-text-p transition-opacity hover:opacity-75 lg:justify-start lg:px-2"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-semibold tracking-tight text-white">A</span>
          <span className="hidden text-sm font-semibold tracking-[0.22em] lg:inline">AETHOS</span>
        </button>

        <div className="mb-3 hidden px-3 text-[10px] font-medium uppercase tracking-[0.18em] text-text-m lg:block">
          Your space
        </div>
        <div className="flex flex-1 flex-col gap-1">
          {navigationItems.map(({ tab, label, icon: Icon }) => (
            <NavButton
              key={tab}
              active={activeTab === tab}
              onClick={() => onNavigate(tab)}
              icon={<Icon size={19} strokeWidth={1.8} />}
              label={label}
            />
          ))}
        </div>

        <div className="mt-6 border-t border-white/[0.07] pt-4">
          <NavButton
            active={activeTab === 'configOs'}
            onClick={() => onNavigate('configOs')}
            icon={<Settings size={19} strokeWidth={1.8} />}
            label="Settings"
          />
          <button
            type="button"
            onClick={onSignOut}
            className="mt-1 flex min-h-[44px] w-full items-center justify-center gap-3 rounded-xl px-3 text-text-m transition-colors hover:bg-white/[0.04] hover:text-danger lg:justify-start"
          >
            <LogOut size={19} strokeWidth={1.8} />
            <span className="hidden text-sm font-medium lg:inline">Sign out</span>
            <span className="sr-only">Sign out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
