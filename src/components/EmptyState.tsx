import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, actionLabel, onAction }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-md flex-col items-center justify-center gap-4 px-6 py-12 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center text-text-m [&>svg]:h-7 [&>svg]:w-7">
        {icon}
      </div>
      <h3 className="text-base font-medium tracking-tight text-text-p">{title}</h3>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-2 border-b border-cyan/40 pb-1 text-sm font-medium text-cyan transition-colors hover:border-cyan hover:text-text-p"
        >
          {actionLabel}
          <ArrowRight size={15} />
        </button>
      )}
    </motion.div>
  );
}
