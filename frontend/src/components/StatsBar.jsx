import { Trash2 } from 'lucide-react';

export default function StatsBar({ stats, onClearCompleted, clearing }) {
  const { total = 0, active = 0, completed = 0, overdue = 0 } = stats || {};
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section
      aria-label="Task summary"
      className="md-card rounded-3xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="grid flex-1 grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:gap-8">
          <div>
            <p className="text-2xl font-medium text-[var(--md-on-surface)] sm:text-[28px]">
              {active}
            </p>
            <p className="text-xs font-medium text-[var(--md-on-surface-variant)]">To do</p>
          </div>
          <div>
            <p className="text-2xl font-medium text-[var(--md-primary)] sm:text-[28px]">
              {completed}
            </p>
            <p className="text-xs font-medium text-[var(--md-on-surface-variant)]">Completed</p>
          </div>
          <div>
            <p className="text-2xl font-medium text-[var(--md-on-surface-variant)] sm:text-[28px]">
              {total}
            </p>
            <p className="text-xs font-medium text-[var(--md-on-surface-variant)]">Total</p>
          </div>
          {overdue > 0 ? (
            <div>
              <p className="text-2xl font-medium text-[#b3423b] sm:text-[28px] dark:text-[#f2b8b5]">
                {overdue}
              </p>
              <p className="text-xs font-medium text-[#8c322c] dark:text-[#f2b8b5]">Overdue</p>
            </div>
          ) : null}
        </div>

        {completed > 0 ? (
          <button
            type="button"
            onClick={onClearCompleted}
            disabled={clearing}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[var(--md-primary)] transition-colors hover:bg-[var(--md-primary-container)]/50 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {clearing ? 'Clearing...' : 'Clear completed'}
          </button>
        ) : null}
      </div>

      {/* Material 3 Linear Progress Indicator */}
      <div className="mt-5 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--md-surface-container-high)]">
          <div
            className="h-full rounded-full bg-[var(--md-primary)] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="min-w-[36px] text-right text-xs font-medium text-[var(--md-on-surface-variant)]">
          {progress}%
        </span>
      </div>
    </section>
  );
}
