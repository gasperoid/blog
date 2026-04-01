export const SITE_TITLE = 'Gasperoid';
export const SITE_TAGLINE = 'Not Just Engineer';
export const SITE_DESCRIPTION = 'Development, cars, hardware, books, DIY — and everything in between.';

export const CATEGORIES = {
  dev: {
    label: 'Development',
    badgeClass: 'text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-800',
  },
  cars: {
    label: 'Cars',
    badgeClass: 'text-pink-700 dark:text-pink-400 bg-pink-50 dark:bg-pink-900/20 border border-pink-200 dark:border-pink-800',
  },
  hardware: {
    label: 'Hardware',
    badgeClass: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800',
  },
  books: {
    label: 'Books',
    badgeClass: 'text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800',
  },
  diy: {
    label: 'DIY',
    badgeClass: 'text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800',
  },
} as const;

export type Category = keyof typeof CATEGORIES;
