export const NAV_KEYS = ['home', 'mission', 'charter', 'install', 'contribute'] as const;
export type NavKey = (typeof NAV_KEYS)[number];

export const NAV_HREFS: Record<NavKey, string> = {
  home: '/',
  mission: '/mission',
  charter: '/charter',
  install: '/install',
  contribute: '/contribute',
};

/** Pages linked from the header, desktop nav and mobile menu alike. */
export const HEADER_NAV_KEYS = ['mission', 'charter', 'install', 'contribute'] as const satisfies readonly NavKey[];

export const GITHUB_URL = 'https://github.com/studio-foundation/studio';
