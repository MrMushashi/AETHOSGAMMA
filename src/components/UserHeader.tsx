import type { User } from 'firebase/auth';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';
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
      <>
            <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 lg:mb-12 gap-4 lg:gap-6 glass p-4 lg:p-6 rounded-xl border border-border-subtle premium-transition">
                  <div className="flex items-center gap-3 lg:gap-4">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 shrink-0 rounded-full bg-gradient-to-br from-accent to-cyan flex items-center justify-center font-bold text-lg lg:text-2xl accent-glow text-white shadow-[0_0_20px_rgba(255,69,0,0.2)]">
                      {user.displayName?.[0] || 'A'}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className="text-[8px] lg:text-[9px] font-mono text-cyan uppercase tracking-widest border border-cyan/20 px-1.5 py-0.5 rounded bg-cyan/5">AUTH_01</span>
                        <span className="text-[8px] lg:text-[9px] font-mono text-accent uppercase tracking-widest border border-accent/20 px-1.5 py-0.5 rounded bg-accent/5">NODE_{user.uid.slice(0, 4)}</span>
                        <span className="text-[8px] lg:text-[9px] font-mono text-success uppercase tracking-widest border border-success/20 px-1.5 py-0.5 rounded bg-success/5 border-dashed animate-pulse">
                          {levelTitle}
                        </span>
                      </div>
                      <h1 className="text-xl lg:text-3xl font-serif font-black uppercase tracking-widest text-text-p flex items-center gap-2 truncate">
                        {user.displayName || 'OPERATOR'} 
                        <span className="text-cyan text-glow-cyan ml-1 text-[10px] lg:text-sm font-mono tracking-tighter shrink-0">LVL_{stats?.level || 1}</span>
                        {stats && new Date(stats.lastActiveDate).toDateString() !== new Date().toDateString() && (
                          <div className="flex items-center gap-1 text-warning animate-pulse ml-2 px-2 py-0.5 rounded-full border border-warning/20 bg-warning/10">
                            <Flame size={10} />
                            <span className="text-[8px] uppercase font-black tracking-widest">STREAK_AT_RISK</span>
                          </div>
                      </>
                      </h1>
                      {stats && (() => {
                        const { progress, totalForLevel } = levelProgress!;
                        return (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1.5">
                            <div className="w-full sm:w-48 lg:w-64 h-1 bg-background-nested rounded-full overflow-hidden border border-white/5 relative">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${(progress / totalForLevel) * 100}%` }}
                                transition={{ duration: 1, ease: PREMIUM_BEZIER }}
                                className="h-full bg-accent accent-glow shadow-[0_0_10px_rgba(255,69,0,0.4)]"
                              />
                            </div>
                            <span className="text-[8px] lg:text-[10px] text-text-s uppercase tracking-tighter font-mono whitespace-nowrap opacity-60">
                              {Math.floor(progress)}/{totalForLevel} XP
                            </span>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                  
                  {stats && (
                    <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-6 lg:gap-8 border-t md:border-t-0 border-white/5 pt-3 md:pt-0">
                      <div className="text-center group relative cursor-help flex flex-col items-center">
                        <p className="text-[8px] lg:text-[10px] text-text-m uppercase font-bold tracking-widest font-mono opacity-40">Streak</p>
                        <div className="text-sm lg:text-xl font-serif font-bold text-warning flex items-center justify-center gap-1 group-hover:drop-shadow-[0_0_8px_rgba(255,165,0,0.5)] transition-all">
                          <Flame size={14} className={cn("lg:w-5 lg:h-5", stats.currentStreak > 0 ? "text-orange-500 animate-pulse" : "text-text-s opacity-30")} />
                          <span>{stats.currentStreak}</span>
                        </div>
                        {(stats.streakShields || 0) > 0 && (
                          <div className="flex items-center gap-0.5 mt-0.5" title={`${stats.streakShields} streak shield${stats.streakShields === 1 ? '' : 's'} active`}>
                            {Array.from({ length: Math.min(stats.streakShields || 0, 3) }).map((_, i) => (
                              <span key={i} className="text-[10px]">🛡️</span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="text-center group flex flex-col items-center">
                        <p className="text-[8px] lg:text-[10px] text-text-m uppercase font-bold tracking-widest font-mono opacity-40">Active</p>
                        <p className="text-sm lg:text-xl font-serif font-bold text-accent animate-text-glow">{pendingTasks}</p>
                      </div>
                      <div className="text-center group flex flex-col items-center">
                        <p className="text-[8px] lg:text-[10px] text-text-m uppercase font-bold tracking-widest font-mono opacity-40">Sync</p>
                        <p className="text-sm lg:text-xl font-serif font-bold text-cyan text-glow-cyan">94%</p>
                      </div>
                    </div>
                  )}
                </header>
              )}
  );
}
