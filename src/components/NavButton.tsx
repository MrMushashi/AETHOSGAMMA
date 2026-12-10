import React from 'react';
import { Zap } from 'lucide-react';
import { cn } from '../lib/utils';

const NavButton = React.memo(function NavButton({ active, onClick, icon, label, locked, unlockLevel, badge }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; locked?: boolean; unlockLevel?: number; badge?: string }) {
  return (
    <button 
      onClick={locked ? undefined : onClick}
      className={cn(
        "relative p-3 lg:p-4 transition-all group shrink-0 flex items-center md:justify-center lg:justify-start gap-4 w-full rounded-xl min-h-[44px]",
        active ? "text-accent bg-accent/10 lg:bg-transparent lg:border-l-4 lg:border-accent" : (locked ? "text-text-s/30 cursor-not-allowed" : "text-text-m hover:text-text-p hover:bg-white/5")
      )}
    >
      <div className={cn("relative z-10 shrink-0", active && "accent-glow text-accent", locked && "opacity-40 grayscale")}>
        {icon}
        {badge && (
          <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-accent text-white text-[10px] font-mono font-black rounded-sm border border-white/20 animate-pulse">
            {badge}
          </span>
        )}
        {locked && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Zap size={10} className="text-text-s opacity-20" />
          </div>
        )}
      </div>
      
      <span className={cn(
        "text-[10px] lg:text-xs uppercase font-black tracking-widest whitespace-nowrap hidden lg:block overflow-hidden transition-all duration-300 truncate",
        locked ? "text-text-s/50" : (active ? "text-accent text-glow-accent" : "text-text-m")
      )}>
        {locked ? `LOCKED (LVL ${unlockLevel})` : label}
      </span>

      {/* Legacy Tooltip behavior when collapsed on tablet but hidden on desktop */}
      <span className={cn(
        "absolute left-full ml-4 px-2 py-1 text-[10px] uppercase font-bold opacity-0 group-hover:opacity-100 transition-opacity hidden md:group-hover:block lg:group-hover:hidden whitespace-nowrap pointer-events-none z-50 bg-black/90 border border-white/10 text-white"
      )}>
        {locked ? `LOCKED (LVL ${unlockLevel})` : label}
      </span>

      {active && (
        <div 
          className={cn(
            "absolute inset-0 bg-accent/10 transition-all rounded-xl lg:rounded-none lg:bg-transparent lg:border-r-2 lg:border-accent -right-4 lg:right-[-2px] hidden lg:block"
          )}
        />
      )}
    </button>
  );
});

export default NavButton;
