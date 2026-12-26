import type { User } from 'firebase/auth';
import { motion } from 'motion/react';
import { Flame, Shield } from 'lucide-react';
import { cn } from '../lib/utils';
import { PREMIUM_BEZIER } from '../constants/app';
import type { UserStats } from '../types/app';

interface UserHeaderProps {
  user: Pick<User, 'displayName' | 'uid'>;
  stats: UserStats | null;
  pendingTasks: number;
  levelTitle: string;
  levelProgress: { progress: number; totalForLevel: number } | null;
}

export default function UserHeader({
  user,
  stats,
  pendingTasks,
  levelTitle,
  levelProgress,
}: UserHeaderProps) {
  return (
    <header className="mb-8 flex flex-col gap-5 rounded-2xl border border-white/[0.07] bg-[#111111]/75 p-4 backdrop-blur-xl premium-transition sm:p-5 lg:mb-10 lg:flex-row lg:items-center lg:justify-between lg:p-6">
      <div className="flex min-w-0 items-center gap-3 lg:gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/[0.10] text-lg font-semibold text-accent lg:h-14 lg:w-14 lg:text-xl">
          {user.displayName?.[0]?.toUpperCase() || 'A'}
        </div>

        <div className="min-w-0 flex-1">
          <p className="mb-1 text-xs font-medium tracking-wide text-text-m">{levelTitle}</p>
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <h1 className="truncate font-serif text-xl font-medium tracking-tight text-text-p sm:text-2xl lg:text-3xl">
              {user.displayName || 'Welcome'}
            </h1>
            <span className="rounded-full border border-white/[0.09] px-2 py-0.5 text-[10px] font-medium tracking-wide text-text-s">
              Level {stats?.level || 1}
            </span>
            {stats && new Date(stats.lastActiveDate).toDateString() !== new Date().toDateString() && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-warning">
                <Flame size={12} />
                Streak at risk
              </span>
            )}
          </div>

          {stats && levelProgress && (
            <div className="mt-3 flex items-center gap-3">
              <div
                className="h-1.5 w-full max-w-56 overflow-hidden rounded-full bg-white/[0.08]"
                role="progressbar"
                aria-label="Level progress"
                aria-valuemin={0}
                aria-valuemax={levelProgress.totalForLevel}
                aria-valuenow={Math.floor(levelProgress.progress)}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (levelProgress.progress / levelProgress.totalForLevel) * 100)}%` }}
                  transition={{ duration: 0.9, ease: PREMIUM_BEZIER }}
                  className="h-full rounded-full bg-accent"
                />
              </div>
              <span className="shrink-0 text-[10px] tabular-nums text-text-m">
                {Math.floor(levelProgress.progress)}/{levelProgress.totalForLevel} XP
              </span>
            </div>
          )}
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4 sm:flex sm:items-center sm:justify-end sm:gap-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          <div className="flex items-center gap-2 sm:min-w-24">
            <span className={cn('flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04]', stats.currentStreak > 0 ? 'text-warning' : 'text-text-m')}>
              <Flame size={17} />
            </span>
            <div>
              <p className="text-[10px] text-text-m">Current streak</p>
              <p className="text-lg font-semibold tabular-nums text-text-p">{stats.currentStreak} <span className="text-xs font-normal text-text-m">days</span></p>
              {(stats.streakShields || 0) > 0 && (
                <div className="mt-0.5 flex items-center gap-0.5" title={`${stats.streakShields} streak shield${stats.streakShields === 1 ? '' : 's'} active`}>
                  {Array.from({ length: Math.min(stats.streakShields || 0, 3) }).map((_, i) => (
                    <Shield key={i} size={11} className="text-text-s" />
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 sm:min-w-24">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-accent">
              <ListChecksIcon />
            </span>
            <div>
              <p className="text-[10px] text-text-m">Open tasks</p>
              <p className="text-lg font-semibold tabular-nums text-text-p">{pendingTasks}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function ListChecksIcon() {
  return <span className="text-base leading-none" aria-hidden="true">✓</span>;
}
