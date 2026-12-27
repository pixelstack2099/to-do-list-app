import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, RefreshCw, Inbox } from 'lucide-react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import AddTodoForm from './components/AddTodoForm';
import FilterToolbar from './components/FilterToolbar';
import TodoItem from './components/TodoItem';
import EditTodoModal from './components/EditTodoModal';
import ToastContainer from './components/Toast';
import {
  checkHealth,
  fetchTodos,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
  clearCompletedTodos,
} from './api/todoApi';

const DEFAULT_FILTERS = {
  status: 'all',
  priority: '',
  category: '',
  search: '',
  sort: 'newest',
};

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('daybook-theme') || 'light');
  const [dbStatus, setDbStatus] = useState('checking');

  const [todos, setTodos] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, completed: 0, overdue: 0 });
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [clearing, setClearing] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [error, setError] = useState('');
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('daybook-theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(filters.search.trim()), 250);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const loadHealth = useCallback(async () => {
    try {
      const res = await checkHealth();
      setDbStatus(res.database === 'connected' ? 'connected' : 'offline');
    } catch {
      setDbStatus('offline');
    }
  }, []);

  const loadTodos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchTodos({
        status: filters.status,
        priority: filters.priority,
        category: filters.category,
        search: debouncedSearch,
        sort: filters.sort,
      });
      setTodos(res.data || []);
      setStats(res.stats || { total: 0, active: 0, completed: 0, overdue: 0 });
      setDbStatus('connected');
      setError('');
    } catch (err) {
      setError(err.message);
      setDbStatus('offline');
    } finally {
      setLoading(false);
    }
  }, [filters.status, filters.priority, filters.category, filters.sort, debouncedSearch]);

  useEffect(() => {
    loadHealth();
  }, [loadHealth]);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const handleAdd = async (payload) => {
    setSubmitting(true);
    try {
      const res = await createTodo(payload);
      setStats(res.stats);
      addToast('Task added');
      await loadTodos();
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (id) => {
    setBusyId(id);
    try {
      const res = await toggleTodo(id);
      setStats(res.stats);
      await loadTodos();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveEdit = async (id, payload) => {
    setSavingEdit(true);
    try {
      const res = await updateTodo(id, payload);
      setStats(res.stats);
      setEditingTodo(null);
      addToast('Task updated');
      await loadTodos();
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async (id) => {
    setBusyId(id);
    try {
      const res = await deleteTodo(id);
      setStats(res.stats);
      addToast('Task deleted');
      await loadTodos();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleClearCompleted = async () => {
    setClearing(true);
    try {
      const res = await clearCompletedTodos();
      setStats(res.stats);
      addToast(res.message);
      await loadTodos();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setClearing(false);
    }
  };

  const handleFilterChange = (patch) => setFilters((prev) => ({ ...prev, ...patch }));
  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setDebouncedSearch('');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        dbStatus={dbStatus}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-5 px-4 py-7 pb-12 sm:px-6 sm:py-9">
        <div>
          <h2
            className="text-2xl font-medium tracking-[-0.015em] text-[var(--md-on-surface)] sm:text-[32px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            My tasks
          </h2>
          <p className="mt-1 text-sm text-[var(--md-on-surface-variant)]">
            Organize daily tasks, priorities, and due dates in one clean list.
          </p>
        </div>

        {error ? (
          <div
            role="alert"
            className="flex items-center justify-between gap-3 rounded-2xl bg-[#f6e1df] px-4 py-3 text-sm text-[#8c322c] dark:bg-[#412524] dark:text-[#f2b8b5]"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                loadHealth();
                loadTodos();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ffffff]/80 px-3.5 py-1.5 text-xs font-medium text-[#8c322c] dark:bg-[#2c1918] dark:text-[#f2b8b5]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </button>
          </div>
        ) : null}

        <StatsBar
          stats={stats}
          onClearCompleted={handleClearCompleted}
          clearing={clearing}
        />

        <AddTodoForm onAdd={handleAdd} submitting={submitting} />

        <FilterToolbar
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleResetFilters}
          count={todos.length}
        />

        {/* Task List */}
        <section aria-label="Task list" className="space-y-2.5">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded-2xl bg-[var(--md-surface-container)]"
              />
            ))
          ) : todos.length ? (
            todos.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={handleToggle}
                onEdit={setEditingTodo}
                onDelete={handleDelete}
                busy={busyId === todo._id}
              />
            ))
          ) : (
            <div className="md-card-tonal flex flex-col items-center justify-center rounded-3xl px-6 py-14 text-center">
              <Inbox className="h-10 w-10 text-[var(--md-on-surface-variant)] opacity-70" />
              <h3
                className="mt-3 text-lg font-medium text-[var(--md-on-surface)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                All caught up
              </h3>
              <p className="mt-1 text-sm text-[var(--md-on-surface-variant)]">
                Add a new task above or clear your active filters.
              </p>
            </div>
          )}
        </section>
      </main>

      <EditTodoModal
        todo={editingTodo}
        onClose={() => setEditingTodo(null)}
        onSave={handleSaveEdit}
        saving={savingEdit}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
