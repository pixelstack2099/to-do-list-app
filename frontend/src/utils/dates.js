export const toDateInputValue = (isoDate) => {
  if (!isoDate) return '';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
};

export const getDueMeta = (isoDate, completed = false) => {
  if (!isoDate) return null;
  const due = new Date(isoDate);
  if (Number.isNaN(due.getTime())) return null;

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const dueDay = new Date(Date.UTC(due.getUTCFullYear(), due.getUTCMonth(), due.getUTCDate()));
  const diffDays = Math.round((dueDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  const formatted = due.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

  if (completed) {
    return { label: formatted, tone: 'neutral' };
  }
  if (diffDays < 0) {
    return { label: `Overdue · ${formatted}`, tone: 'overdue' };
  }
  if (diffDays === 0) {
    return { label: 'Due today', tone: 'today' };
  }
  if (diffDays === 1) {
    return { label: 'Tomorrow', tone: 'neutral' };
  }
  return { label: formatted, tone: 'neutral' };
};
