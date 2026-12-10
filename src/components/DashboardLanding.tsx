import React from 'react';
import { Sparkles, Book, CheckCircle2, Flame, Target, Calendar, ArrowUpRight } from 'lucide-react';

const QUICK_ACTIONS = [
  { icon: Book, label: 'Journal patterns', prompt: "Look at my recent journal entries and tell me what patterns or emotional trends you're noticing." },
  { icon: CheckCircle2, label: 'Task priorities', prompt: "Give me a quick status report on my current tasks — what's pending, what's overdue, and what I should prioritize today." },
  { icon: Flame, label: 'Habit check-in', prompt: "How are my habit streaks looking right now? Flag anything at risk of breaking." },
  { icon: Target, label: 'Life balance', prompt: "Analyze my current life sync parameters and streak. Synthesize where my balance scores are healthy and which specific categories are suffering. Keep it actionable." },
  { icon: Calendar, label: 'Plan today', prompt: "Using my tasks and habits, help me plan out today. What should I focus on first?" }
];

export const DashboardLanding = ({ greeting, coachProfile, inputText, setInputText, handleSendMessage }: any) => (
  <section className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-6">
    <div className="mb-8 flex items-start gap-4 text-left">
      <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
        <Sparkles size={22} />
      </div>
      <div className="min-w-0">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-text-m">Your workspace</p>
        <h2 className="text-2xl font-semibold tracking-tight text-text-p sm:text-3xl">{greeting}, {coachProfile.userName}</h2>
        <p className="mt-2 text-sm leading-6 text-text-s">{coachProfile.coachName} is ready. What would you like to focus on?</p>
      </div>
    </div>

    <form className="flex w-full gap-2" onSubmit={(event) => { event.preventDefault(); handleSendMessage(inputText); }}>
      <input
        value={inputText}
        onChange={(event) => setInputText(event.target.value)}
        className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-text-p outline-none transition-colors placeholder:text-text-m focus:border-cyan/50 focus:ring-2 focus:ring-cyan/10"
        placeholder="Ask your coach..."
        aria-label="Message your coach"
      />
      <button type="submit" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-cyan px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-cyan/90">
        Send <ArrowUpRight size={16} />
      </button>
    </form>

    <div className="mt-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-text-m">Quick prompts</p>
      <div className="grid gap-x-8 sm:grid-cols-2">
        {QUICK_ACTIONS.map(({ icon: Icon, label, prompt }) => (
          <button
            key={label}
            type="button"
            onClick={() => handleSendMessage(prompt)}
            className="group flex min-h-12 items-center gap-3 border-b border-white/[0.07] py-3 text-left text-sm text-text-s transition-colors hover:text-text-p"
          >
            <Icon size={17} className="shrink-0 text-text-m transition-colors group-hover:text-cyan" />
            <span className="flex-1">{label}</span>
            <ArrowUpRight size={14} className="text-text-m opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </button>
        ))}
      </div>
    </div>
  </section>
);
