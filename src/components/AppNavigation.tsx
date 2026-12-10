import {
  Book,
  CheckCircle2,
  Cpu,
  HardDrive,
  LogOut,
  Settings,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import NavButton from './NavButton';
import { cn } from '../lib/utils';
import type { AppTab } from '../types/app';

interface AppNavigationProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
  onSignOut: () => void;
}

export default function AppNavigation({
  activeTab,
  onNavigate,
  onSignOut,
}: AppNavigationProps) {
  return (
    <>
      {/* Mobile Bottom Navigation Bar (5 icon buttons) */}
            <nav id="mobile-nav" className="fixed bottom-0 left-0 right-0 h-16 bg-black/90 glass border-t border-border-subtle z-50 flex md:hidden items-center justify-around px-2 py-1 select-none [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-transparent hover:[&::-webkit-scrollbar-thumb]:bg-white/20">
              <button 
                onClick={() => onNavigate('dashboard')} 
                className={cn("flex flex-col items-center justify-center py-1 px-2 text-text-m hover:text-white transition-all active:scale-95 flex-1 min-h-[44px]", activeTab === 'dashboard' ? "text-accent" : "text-text-s")}
              >
                <HardDrive size={18} className={cn("transition-transform", activeTab === 'dashboard' ? "scale-110 text-accent text-glow-accent" : "text-text-s")} />
                <span className="text-[10px] font-mono mt-0.5 font-bold tracking-tight">CORE</span>
              </button>
              <button 
                onClick={() => onNavigate('dailyWork')} 
                className={cn("flex flex-col items-center justify-center py-1 px-2 text-text-m hover:text-white transition-all active:scale-95 flex-1 min-h-[44px]", activeTab === 'dailyWork' ? "text-accent" : "text-text-s")}
              >
                <CheckCircle2 size={18} className={cn("transition-transform", activeTab === 'dailyWork' ? "scale-110 text-accent text-glow-accent" : "text-text-s")} />
                <span className="text-[10px] font-mono mt-0.5 font-bold tracking-tight">WORK</span>
              </button>
              <button 
                onClick={() => onNavigate('reflect')} 
                className={cn("flex flex-col items-center justify-center py-1 px-2 text-text-m hover:text-white transition-all active:scale-95 flex-1 min-h-[44px]", activeTab === 'reflect' ? "text-accent" : "text-text-s")}
              >
                <Book size={18} className={cn("transition-transform", activeTab === 'reflect' ? "scale-110 text-accent text-glow-accent" : "text-text-s")} />
                <span className="text-[10px] font-mono mt-0.5 font-bold tracking-tight">REFLECT</span>
              </button>
              <button 
                onClick={() => onNavigate('grow')} 
                className={cn("flex flex-col items-center justify-center py-1 px-2 text-text-m hover:text-white transition-all active:scale-95 flex-1 min-h-[44px]", activeTab === 'grow' ? "text-accent" : "text-text-s")}
              >
                <TrendingUp size={18} className={cn("transition-transform", activeTab === 'grow' ? "scale-110 text-accent text-glow-accent" : "text-text-s")} />
                <span className="text-[10px] font-mono mt-0.5 font-bold tracking-tight">GROW</span>
              </button>
              <button 
                onClick={() => onNavigate('aetherCoach')} 
                className={cn("flex flex-col items-center justify-center py-1 px-2 text-text-m hover:text-white transition-all active:scale-95 flex-1 min-h-[44px]", activeTab === 'aetherCoach' ? "text-accent" : "text-text-s")}
              >
                <Sparkles size={18} className={cn("transition-transform", activeTab === 'aetherCoach' ? "scale-110 text-cyan text-glow-cyan" : "text-text-s")} />
                <span className="text-[10px] font-mono mt-0.5 font-bold tracking-tight text-cyan">COACH</span>
              </button>
            </nav>
      
            {/* Sidebar / Nav for Tablet & Desktop */}
            <nav className="fixed left-0 top-0 bottom-0 glass border-r border-border-subtle z-50 hidden md:flex flex-col items-center justify-start gap-4 py-8 px-2 md:w-16 lg:w-56 transition-all duration-300 select-none">
              {/* Brand System */}
              <div className="flex items-center gap-2 mb-4 hidden lg:flex cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate('dashboard')}>
                <Cpu className="text-accent animate-pulse" size={16} />
                <span className="text-xs font-mono font-black tracking-widest text-text-p uppercase">AETHOS</span>
              </div>
              <div className="flex items-center justify-center mb-4 md:flex lg:hidden w-8 h-8 rounded-full bg-accent/10">
                <Cpu className="text-accent animate-pulse" size={16} />
              </div>
      
              <NavButton active={activeTab === 'dashboard'} onClick={() => onNavigate('dashboard')} icon={<HardDrive size={18} className="lg:w-5 lg:h-5" />} label="CORE_COMMAND" />
              <NavButton active={activeTab === 'dailyWork'} onClick={() => onNavigate('dailyWork')} icon={<CheckCircle2 size={18} className="lg:w-5 lg:h-5" />} label="DAILY_WORK" />
              <NavButton active={activeTab === 'reflect'} onClick={() => onNavigate('reflect')} icon={<Book size={18} className="lg:w-5 lg:h-5" />} label="REFLECT" />
              <NavButton active={activeTab === 'grow'} onClick={() => onNavigate('grow')} icon={<TrendingUp size={18} className="lg:w-5 lg:h-5" />} label="GROW" />
              <NavButton active={activeTab === 'aetherCoach'} onClick={() => onNavigate('aetherCoach')} icon={<Sparkles size={18} className="lg:w-5 lg:h-5 text-cyan" />} label="AETHOS COACH" />
              <NavButton active={activeTab === 'configOs'} onClick={() => onNavigate('configOs')} icon={<Settings size={18} className="lg:w-5 lg:h-5" />} label="CONFIG_OS" />
              
              <button 
                onClick={onSignOut}
                className="p-3 text-text-m hover:text-danger hover:bg-neutral-900/40 transition-all mt-auto group shrink-0 flex items-center gap-3 w-full rounded-xl justify-center lg:justify-start lg:px-5 min-h-[44px]"
              >
                <LogOut size={18} className="lg:w-5 lg:h-5 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-mono font-black uppercase text-text-m group-hover:text-danger hidden lg:block tracking-widest">
                  TERMINATE
                </span>
                <span className="sr-only">TERMINATE_SESSION</span>
              </button>
            </nav>
    </>
  );
}
