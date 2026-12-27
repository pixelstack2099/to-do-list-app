export const PRIORITIES = [
  {
    value: 'high',
    label: 'High',
    pillClass:
      'bg-[#f6e1df] text-[#8c322c] dark:bg-[#412524] dark:text-[#f2b8b5]',
    dotClass: 'bg-[#b3423b] dark:bg-[#f2b8b5]',
  },
  {
    value: 'medium',
    label: 'Medium',
    pillClass:
      'bg-[#f5ebd6] text-[#7a541a] dark:bg-[#3b301c] dark:text-[#ebd09a]',
    dotClass: 'bg-[#a67624] dark:bg-[#ebd09a]',
  },
  {
    value: 'low',
    label: 'Low',
    pillClass:
      'bg-[#dceee2] text-[#285e3c] dark:bg-[#1e3528] dark:text-[#a8dab5]',
    dotClass: 'bg-[#367a4f] dark:bg-[#a8dab5]',
  },
];

export const PRIORITY_MAP = Object.fromEntries(PRIORITIES.map((p) => [p.value, p]));

export const CATEGORIES = ['Personal', 'Work', 'Study', 'Errands', 'Health', 'Other'];
