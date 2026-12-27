import { Check, Calendar, Pencil, Trash2 } from 'lucide-react';
import { PRIORITY_MAP } from '../constants/options';
import { getDueMeta } from '../utils/dates';

export default function TodoItem({ todo, onToggle, onEdit, onDelete, busy }) {
  const priority = PRIORITY_MAP[todo.priority] || PRIORITY_MAP.medium;
  const due = getDueMeta(todo.dueDate, todo.completed);

  return (
    <article
      className={`animate-md-in group flex items-start gap-3.5 rounded-2xl px-4 py-3.5 transition-all sm:px-5 sm:py-4 ${
        todo.completed
          ? 'bg-[var(--md-surface-container)]/75 opacity-80'
          : 'md-card hover:bg-[#fcfdff] dark:hover:bg-[#1f242e]'
      }`}
    >
      {/* Google Tasks circular checkbox */}
      <button
        type="button"
        disabled={busy}
        onClick={() => onToggle(todo._id)}
        aria-label={todo.completed ? `Mark "${todo.title}" incomplete` : `Mark "${todo.title}" complete`}
        className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 transition-all active:scale-90 ${
          todo.completed
            ? 'border-[var(--md-primary)] bg-[var(--md-primary)] text-[var(--md-on-primary)]'
            : 'border-[var(--md-outline)] bg-transparent text-transparent hover:border-[var(--md-primary)] hover:bg-[var(--md-primary-container)]/40'
        }`}
      >
        <Check className="h-3.5 w-3.5 stroke-[2.8]" />
      </button>

      {/* Body */}
      <div className="min-w-0 flex-1">
        <h3
          className={`text-[15px] font-medium leading-snug ${
            todo.completed
              ? 'text-[var(--md-on-surface-variant)] line-through'
              : 'text-[var(--md-on-surface)]'
          }`}
        >
          {todo.title}
        </h3>

        {todo.description ? (
          <p className="mt-1 text-[13px] leading-relaxed text-[var(--md-on-surface-variant)]">
            {todo.description}
          </p>
        ) : null}

        {/* Material 3 Assist Chips */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium">
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 ${priority.pillClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${priority.dotClass}`} />
            {priority.label}
          </span>

          <span className="rounded-lg border border-[var(--md-outline-variant)] bg-[var(--md-surface-container)] px-2 py-0.5 text-[var(--md-on-surface-variant)]">
            {todo.category}
          </span>

          {due ? (
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 ${
                due.tone === 'overdue'
                  ? 'bg-[#f6e1df] text-[#8c322c] dark:bg-[#412524] dark:text-[#f2b8b5]'
                  : due.tone === 'today'
                    ? 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]'
                    : 'border border-[var(--md-outline-variant)] text-[var(--md-on-surface-variant)]'
              }`}
            >
              <Calendar className="h-3 w-3" />
              {due.label}
            </span>
          ) : null}
        </div>
      </div>

      {/* Material Icon Buttons */}
      <div className="flex shrink-0 items-center gap-0.5 opacity-75 transition-opacity group-hover:opacity-100">
        <button
          type="button"
          onClick={() => onEdit(todo)}
          aria-label={`Edit "${todo.title}"`}
          title="Edit"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--md-on-surface-variant)] transition-colors hover:bg-[var(--md-surface-container-high)] hover:text-[var(--md-on-surface)]"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onDelete(todo._id)}
          aria-label={`Delete "${todo.title}"`}
          title="Delete"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--md-on-surface-variant)] transition-colors hover:bg-[#f6e1df] hover:text-[#8c322c] dark:hover:bg-[#412524] dark:hover:text-[#f2b8b5]"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
