import { useEffect, useState } from 'react';
import { CATEGORIES, PRIORITIES } from '../constants/options';
import { toDateInputValue } from '../utils/dates';

export default function EditTodoModal({ todo, onClose, onSave, saving }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (todo) {
      setTitle(todo.title || '');
      setDescription(todo.description || '');
      setPriority(todo.priority || 'medium');
      setCategory(todo.category || 'Personal');
      setDueDate(toDateInputValue(todo.dueDate));
      setError('');
    }
  }, [todo]);

  useEffect(() => {
    if (!todo) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [todo, onClose]);

  if (!todo) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }
    try {
      await onSave(todo._id, {
        title: title.trim(),
        description: description.trim(),
        priority,
        category,
        dueDate: dueDate || null,
      });
    } catch (err) {
      setError(err.message || 'Failed to update task.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-task-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141923]/40 p-4 backdrop-blur-[2px]"
    >
      {/* Material 3 Dialog (28px corner radius) */}
      <div className="animate-md-in md-dialog w-full max-w-md rounded-[28px] p-6">
        <h2
          id="edit-task-title"
          className="text-[22px] font-medium text-[var(--md-on-surface)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Edit task
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error ? (
            <p className="rounded-xl bg-[#f6e1df] px-3.5 py-2 text-xs font-medium text-[#8c322c] dark:bg-[#412524] dark:text-[#f2b8b5]">
              {error}
            </p>
          ) : null}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--md-on-surface-variant)]">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={140}
              className="w-full rounded-xl border border-[var(--md-outline)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--md-on-surface)] outline-none focus:border-2 focus:border-[var(--md-primary)] focus:px-[13px] focus:py-[9px]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--md-on-surface-variant)]">
              Details
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={400}
              className="w-full resize-none rounded-xl border border-[var(--md-outline)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--md-on-surface)] outline-none focus:border-2 focus:border-[var(--md-primary)] focus:px-[13px] focus:py-[9px]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--md-on-surface-variant)]">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-xl border border-[var(--md-outline)] bg-[var(--md-surface)] px-3 py-2.5 text-sm text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)]"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--md-on-surface-variant)]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[var(--md-outline)] bg-[var(--md-surface)] px-3 py-2.5 text-sm text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--md-on-surface-variant)]">
              Due date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-[var(--md-outline)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--md-on-surface)] outline-none focus:border-[var(--md-primary)]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium text-[var(--md-primary)] transition-colors hover:bg-[var(--md-primary-container)]/50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-full bg-[var(--md-primary)] px-6 py-2.5 text-sm font-medium text-[var(--md-on-primary)] transition-all hover:brightness-95 disabled:opacity-55"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
