import { NavigationConfig } from './types';

export const navigationConfig: NavigationConfig = {
  links: [
    {
      id: 'drishti',
      label: 'Drishti',
      href: '/analytics',
      description: 'Channel Analytics & Insights'
    },
    {
      id: 'srijan',
      label: 'Srijan',
      href: '/create',
      description: 'AI Script Generation'
    },
    {
      id: 'gyan',
      label: 'Gyan',
      href: '/learn',
      description: 'Creator Knowledge Base'
    },
    {
      id: 'samudaya',
      label: 'Samudaya',
      href: '/community',
      description: 'Creator Community'
    }
  ],
  cta: {
    label: 'Start Vision Quest',
    shortLabel: '⚡',
    href: '/onboard'
  }
};

export const LOGO_CONFIG = {
  text: 'Chitranetra',
  subtext: 'The Third Eye'
};