import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HardDrive,
  CheckCircle2,
  Book,
  TrendingUp,
  Sparkles,
  Settings,
  Command,
  ChevronRight,
} from 'lucide-react';
import { cn } from '../lib/utils';

type CommandPaletteTab =
  | 'dashboard'
  | 'dailyWork'
  | 'reflect'
  | 'grow'
  | 'aetherCoach'
  | 'configOs';

function CommandPalette({ isOpen, onClose, onNavigate, activeTab }: { isOpen: boolean; onClose: () => void; onNavigate: (tab: CommandPaletteTab) => void; activeTab: string }) {
  const [search, setSearch] = useState('');
  const commands = [
    { id: 'dash', label: 'GO_TO_CORE_COMMAND', icon: <HardDrive size={18} />, tab: 'dashboard' },
    { id: 'dailyWork', label: 'GO_TO_DAILY_WORK', icon: <CheckCircle2 size={18} />, tab: 'dailyWork' },
    { id: 'reflect', label: 'GO_TO_REFLECT_JOURNAL', icon: <Book size={18} />, tab: 'reflect' },
    { id: 'grow', label: 'GO_TO_GROW_SYSTEMS', icon: <TrendingUp size={18} />, tab: 'grow' },
    { id: 'coach', label: 'GO_TO_AETHOS COACH', icon: <Sparkles size={18} />, tab: 'aetherCoach' },
    { id: 'settings', label: 'GO_TO_CONFIG_OS', icon: <Settings size={18} />, tab: 'configOs' },
  ] as const;

  const filtered = commands.filter(c => c.label.toLowerCase().includes(search.toLowerCase()));

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/90 backdrop-blur-md" />
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="w-full max-w-2xl glass rounded-2xl border border-white/20 overflow-hidden shadow-2xl relative z-10"
          >
            <div className="p-4 border-b border-white/10 flex items-center gap-4 bg-white/5">
              <Command className="text-accent" size={24} />
              <input 
                autoFocus
                placeholder="EXECUTE_COMMAND..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 bg-transparent border-none text-white font-mono outline-none text-lg"
              />
              <kbd className="text-[10px] font-mono bg-white/10 px-2 py-1 rounded text-text-m">ESC</kbd>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-2 no-scrollbar">
              {filtered.map(cmd => (
                <button
                  key={cmd.id}
                  onClick={() => { onNavigate(cmd.tab); onClose(); }}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-xl transition-all group",
                    activeTab === cmd.tab ? "bg-accent/20 border border-accent/40" : "hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn("p-2 rounded-lg bg-white/5", activeTab === cmd.tab ? "text-accent" : "text-text-m")}>
                      {cmd.icon}
                    </div>
                    <span className={cn("font-mono text-sm uppercase tracking-widest", activeTab === cmd.tab ? "text-white font-black" : "text-text-m")}>
                      {cmd.label}
                    </span>
                  </div>
                  <ChevronRight size={16} className="text-text-s opacity-0 group-hover:opacity-100" />
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="p-12 text-center opacity-20">
                  <p className="font-mono text-xs uppercase tracking-widest">COMMAND_NOT_FOUND</p>
                </div>
              )}
            </div>
            <div className="p-3 bg-black/40 border-t border-white/5 flex justify-between items-center px-6">
              <span className="text-[8px] font-mono text-text-m uppercase opacity-40 italic">AETHOS_RECALIBRATION v2.1.0</span>
              <div className="flex gap-4">
                <span className="text-[8px] font-mono text-text-m uppercase">↑↓ NAVIGATE</span>
                <span className="text-[8px] font-mono text-text-m uppercase">↵ EXECUTE</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default CommandPalette;
