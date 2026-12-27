import { useState } from 'react';
import { Plus, SlidersHorizontal, ChevronUp } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../constants/options';

export default function AddTodoForm({ onAdd, submitting }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Enter a task title');
      return;
    }
    setError('');
    try {
      await onAdd({
        title: trimmed,
        description: description.trim(),
        priority,
        category,
        dueDate: dueDate || null,
      });
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
      setCategory('Personal');
      setExpanded(false);
    } catch (err) {
      setError(err.message || 'Could not add task');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="md-card rounded-3xl border border-[var(--md-outline-variant)] p-3 pl-5 transition-shadow focus-within:border-[var(--md-primary)] focus-within:shadow-[var(--md-elevation-2)] sm:p-3.5 sm:pl-5"
    >
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="Add a task..."
          aria-label="New task title"
          maxLength={140}
          className="flex-1 bg-transparent py-2 text-[15px] text-[var(--md-on-surface)] outline-none placeholder:text-[var(--md-on-surface-variant)]"
        />

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          title={expanded ? 'Hide options' : 'Add details, priority & due date'}
          className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors ${
            expanded
              ? 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]'
              : 'text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container-high)]'
          }`}
        >
          {expanded ? (
            <ChevronUp className="h-5 w-5" />
          ) : (
            <SlidersHorizontal className="h-4.5 w-4.5" />
          )}
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--md-primary)] px-5 py-2.5 text-sm font-medium text-[var(--md-on-primary)] transition-all hover:brightness-95 active:scale-[0.98] disabled:opacity-55"
        >
          <Plus className="h-4 w-4" />
          <span>{submitting ? 'Adding...' : 'Add'}</span>
        </button>
      </div>

      {error ? (
        <p className="mt-1.5 px-1 text-xs font-medium text-[#b3423b] dark:text-[#f2b8b5]">
          {error}
        </p>
      ) : null}

      {expanded ? (
        <div className="mt-3 space-y-3 border-t border-[var(--md-outline-variant)] px-1 pt-3.5 pb-1">
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details (optional)"
            maxLength={400}
            className="w-full resize-none rounded-xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-container)] px-3.5 py-2.5 text-sm text-[var(--md-on-surface)] outline-none placeholder:text-[var(--md-on-surface-variant)] focus:border-[var(--md-primary)] focus:bg-[var(--md-surface)]"
          />

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--md-on-surface-variant)]">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-container)] px-3 py-2 text-sm text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)]"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--md-on-surface-variant)]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-container)] px-3 py-2 text-sm text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--md-on-surface-variant)]">
                Due date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-container)] px-3 py-2 text-sm text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)]"
              />
            </div>
          </div>
        </div>
      ) : null}
    </form>
  );
}
