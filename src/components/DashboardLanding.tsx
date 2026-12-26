import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Flame,
  Sparkles,
  Target,
} from 'lucide-react';

const QUICK_ACTIONS = [
  {
    icon: BookOpen,
    label: 'Journal patterns',
    description: 'Notice themes in recent reflections',
    prompt: "Look at my recent journal entries and tell me what patterns or emotional trends you're noticing.",
  },
  {
    icon: CheckCircle2,
    label: 'Task priorities',
    description: 'Find what needs attention today',
    prompt: "Give me a quick status report on my current tasks — what's pending, what's overdue, and what I should prioritize today.",
  },
  {
    icon: Flame,
    label: 'Habit check-in',
    description: 'Review habits and consistency',
    prompt: "How are my habit streaks looking right now? Flag anything at risk of breaking.",
  },
  {
    icon: Target,
    label: 'Life balance',
    description: 'See where your energy is going',
    prompt: "Analyze my current life sync parameters and streak. Synthesize where my balance scores are healthy and which specific categories are suffering. Keep it actionable.",
  },
  {
    icon: CalendarDays,
    label: 'Plan today',
    description: 'Turn priorities into a clear plan',
    prompt: "Using my tasks and habits, help me plan out today. What should I focus on first?",
  },
];

interface DashboardLandingProps {
  greeting: string;
  coachProfile: { userName: string; coachName: string };
  inputText: string;
  setInputText: (value: string) => void;
  handleSendMessage: (message: string) => void;
}

export const DashboardLanding = ({
  greeting,
  coachProfile,
  inputText,
  setInputText,
  handleSendMessage,
}: DashboardLandingProps) => (
  <section className="mx-auto flex min-h-[60vh] w-full max-w-5xl flex-col justify-center px-4 py-10 sm:px-6 lg:py-16">
    <div className="mb-10 max-w-3xl sm:mb-14">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.07] px-3 py-1.5 text-[11px] font-medium tracking-wide text-accent">
        <Sparkles size={13} strokeWidth={1.8} />
        AETHOS COACH
      </div>

      <p className="mb-3 text-sm text-text-m">{greeting}, {coachProfile.userName}.</p>
      <h2 className="max-w-2xl font-serif text-4xl font-normal leading-[1.08] tracking-tight text-text-p sm:text-5xl lg:text-6xl">
        Make space for
        <span className="text-accent"> what matters.</span>
      </h2>
      <p className="mt-5 max-w-xl text-sm leading-7 text-text-s sm:text-base">
        {coachProfile.coachName} is ready. Bring a question, work through a decision, or choose a place to begin.
      </p>
    </div>

    <form
      className="group flex w-full max-w-3xl items-center gap-2 rounded-2xl border border-white/[0.10] bg-[#111111] p-2 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.8)] transition-colors focus-within:border-accent/40"
      onSubmit={(event) => {
        event.preventDefault();
        handleSendMessage(inputText);
      }}
    >
      <label className="sr-only" htmlFor="coach-message">Message your coach</label>
      <input
        id="coach-message"
        value={inputText}
        onChange={(event) => setInputText(event.target.value)}
        className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-text-p outline-none placeholder:text-text-m"
        placeholder="What’s on your mind?"
        aria-label="Message your coach"
      />
      <button
        type="submit"
        disabled={!inputText.trim()}
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#e83f00] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Send <ArrowUpRight size={16} />
      </button>
    </form>

    <div className="mt-12 max-w-4xl sm:mt-16">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-m">A place to start</p>
          <h3 className="mt-1 font-serif text-xl font-normal text-text-p sm:text-2xl">Choose your focus</h3>
        </div>
        <span className="pb-1 text-[11px] text-text-m">Quick prompts</span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK_ACTIONS.map(({ icon: Icon, label, description, prompt }, index) => (
          <button
            key={label}
            type="button"
            onClick={() => handleSendMessage(prompt)}
            className="group flex min-h-[104px] items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-white/[0.04]"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-text-s transition-colors group-hover:bg-accent/10 group-hover:text-accent">
              <Icon size={17} strokeWidth={1.7} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-text-p">{label}</span>
              <span className="mt-1 block text-xs leading-5 text-text-m">{description}</span>
            </span>
            <ArrowUpRight size={14} className="mt-1 shrink-0 text-text-m opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            <span className="sr-only">Prompt {index + 1}</span>
          </button>
        ))}
      </div>
    </div>
  </section>
);
