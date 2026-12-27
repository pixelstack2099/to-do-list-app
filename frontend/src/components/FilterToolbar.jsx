import { Check, Search, X, RotateCcw } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../constants/options';

export default function FilterToolbar({ filters, onChange, onReset, count }) {
  const hasFilters = Boolean(
    filters.status !== 'all' ||
      filters.priority ||
      filters.category ||
      filters.search ||
      filters.sort !== 'newest'
  );

  const segments = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  return (
    <div className="space-y-3">
      {/* Material 3 Segmented Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter by status"
          className="inline-flex overflow-hidden rounded-full border border-[var(--md-outline)]"
        >
          {segments.map((tab, idx) => {
            const active = filters.status === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => onChange({ status: tab.value })}
                className={`inline-flex cursor-pointer items-center gap-1.5 px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  idx > 0 ? 'border-l border-[var(--md-outline)]' : ''
                } ${
                  active
                    ? 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]'
                    : 'bg-transparent text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)] hover:text-[var(--md-on-surface)]'
                }`}
              >
                {active ? <Check className="h-3.5 w-3.5" /> : null}
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-[var(--md-on-surface-variant)]">
          <span>
            {count} {count === 1 ? 'task' : 'tasks'}
          </span>
          {hasFilters ? (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[var(--md-primary)] transition-colors hover:bg-[var(--md-primary-container)]/45"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          ) : null}
        </div>
      </div>

      {/* Search & Material Filter Controls */}
      <div className="grid gap-2.5 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--md-on-surface-variant)]" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Search tasks"
            aria-label="Search tasks"
            className="w-full rounded-full bg-[var(--md-surface-container)] py-2 pl-10 pr-9 text-sm text-[var(--md-on-surface)] outline-none placeholder:text-[var(--md-on-surface-variant)] focus:bg-[var(--md-surface)] focus:ring-2 focus:ring-[var(--md-primary)]/40"
          />
          {filters.search ? (
            <button
              type="button"
              onClick={() => onChange({ search: '' })}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <select
          value={filters.priority}
          onChange={(e) => onChange({ priority: e.target.value })}
          aria-label="Filter by priority"
          className="rounded-lg border border-[var(--md-outline-variant)] bg-[var(--md-surface)] px-3 py-2 text-[13px] font-medium text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)] sm:col-span-2"
        >
          <option value="">Priority</option>
          {PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>

        <select
          value={filters.category}
          onChange={(e) => onChange({ category: e.target.value })}
          aria-label="Filter by category"
          className="rounded-lg border border-[var(--md-outline-variant)] bg-[var(--md-surface)] px-3 py-2 text-[13px] font-medium text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)] sm:col-span-3"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
          aria-label="Sort tasks"
          className="rounded-lg border border-[var(--md-outline-variant)] bg-[var(--md-surface)] px-3 py-2 text-[13px] font-medium text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)] sm:col-span-2"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="priority">Priority</option>
          <option value="due_asc">Due date</option>
        </select>
      </div>
    </div>
  );
}
