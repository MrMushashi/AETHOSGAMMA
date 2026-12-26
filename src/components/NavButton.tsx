import React from 'react';
import { Lock } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  locked?: boolean;
  unlockLevel?: number;
  badge?: string;
}

const NavButton = React.memo(function NavButton({
  active,
  onClick,
  icon,
  label,
  locked,
  unlockLevel,
  badge,
}: NavButtonProps) {
  const displayLabel = locked ? `Unlock at level ${unlockLevel}` : label;

  return (
    <button
      type="button"
      onClick={locked ? undefined : onClick}
      disabled={locked}
      aria-current={active ? 'page' : undefined}
      aria-label={displayLabel}
      title={displayLabel}
      className={cn(
        'group relative flex min-h-[44px] w-full shrink-0 items-center justify-center gap-3 rounded-xl px-3 text-sm font-medium transition-all duration-200 lg:justify-start',
        active
          ? 'bg-accent/[0.10] text-accent'
          : locked
            ? 'cursor-not-allowed text-text-m/50'
            : 'text-text-m hover:bg-white/[0.045] hover:text-text-p',
      )}
    >
      <span className={cn('relative z-10 flex shrink-0 items-center justify-center', locked && 'opacity-50')}>
        {icon}
        {badge && (
          <span className="absolute -right-2 -top-2 rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-semibold leading-none text-white">
            {badge}
          </span>
        )}
        {locked && (
          <Lock size={9} className="absolute -bottom-1 -right-1 rounded-full bg-background text-text-s" />
        )}
      </span>

      <span className="hidden min-w-0 flex-1 truncate text-left lg:block">
        {displayLabel}
      </span>

      {active && (
        <span className="absolute bottom-2 left-0 top-2 hidden w-0.5 rounded-r-full bg-accent lg:block" />
      )}
    </button>
  );
});

export default NavButton;
