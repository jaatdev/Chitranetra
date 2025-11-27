export interface NavigationLink {
  id: string;
  label: string;
  href: string;
  icon?: string;
  description?: string;
}

export interface NavigationConfig {
  links: NavigationLink[];
  cta: {
    label: string;
    shortLabel: string;
    href: string;
  };
}

export interface NavigationState {
  isMenuOpen: boolean;
  isVisible: boolean;
  scrollDirection: 'up' | 'down';
  lastScrollY: number;
  isGodMode: boolean;
}