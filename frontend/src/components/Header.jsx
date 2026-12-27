import { CheckSquare, Sun, Moon } from 'lucide-react';

export default function Header({ dbStatus, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--md-outline-variant)] bg-[var(--md-bg)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
            <CheckSquare className="h-5 w-5" />
          </div>
          <div className="flex items-center gap-2.5">
            <h1
              className="text-[22px] font-medium leading-none tracking-[-0.015em] text-[var(--md-on-surface)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Daybook
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                dbStatus === 'connected'
                  ? 'bg-[#dceee2] text-[#285e3c] dark:bg-[#1e3528] dark:text-[#a8dab5]'
                  : dbStatus === 'checking'
                    ? 'bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)]'
                    : 'bg-[#f6e1df] text-[#8c322c] dark:bg-[#412524] dark:text-[#f2b8b5]'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {dbStatus === 'connected'
                ? 'Synced'
                : dbStatus === 'checking'
                  ? 'Connecting...'
                  : 'Offline'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--md-on-surface-variant)] transition-colors hover:bg-[var(--md-surface-container-high)] hover:text-[var(--md-on-surface)]"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
    </header>
  );
}
