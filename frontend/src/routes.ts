import type { AppRoute, ProfessionalPage, YoungLearnersPage } from './types';

export interface NavItem<T extends string> {
  page: T;
  label: string;
  path: string;
  icon?: string;
}

export const PROFESSIONAL_NAV: NavItem<ProfessionalPage>[] = [
  { page: 'home', label: 'Home', path: '/professional' },
  { page: 'programmes', label: 'Programmes', path: '/professional/programmes' },
  { page: 'learning-approach', label: 'How we teach', path: '/professional/learning-approach' },
  { page: 'contact', label: 'Contact us', path: '/professional/contact' },
];

const PROFESSIONAL_ALL_PAGES: ProfessionalPage[] = [
  'home',
  'programmes',
  'learning-approach',
  'workshops',
  'about-us',
  'contact',
  'book-workshop',
];

export const YOUNG_LEARNERS_NAV: NavItem<YoungLearnersPage>[] = [
  { page: 'home', label: 'Home', path: '/young-learners', icon: 'home' },
  { page: 'programmes', label: "Children's courses", path: '/young-learners/programmes', icon: 'menu_book' },
  { page: 'our-approach', label: 'How we learn', path: '/young-learners/our-approach', icon: 'code' },
  { page: 'parent-information', label: 'Contact us', path: '/young-learners/parent-information', icon: 'mail' },
];

const YOUNG_LEARNERS_ALL_PAGES: YoungLearnersPage[] = [
  'home',
  'explore-ai',
  'programmes',
  'learning-activities',
  'our-approach',
  'parent-information',
];

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') {
    return { view: 'welcome' };
  }

  if (clean.startsWith('/professional')) {
    const slug = clean.slice('/professional'.length).replace(/^\/+/, '');
    const match = PROFESSIONAL_ALL_PAGES.find((page) => page === slug);
    return { view: 'professional', page: match ?? 'home' };
  }

  if (clean.startsWith('/young-learners')) {
    const slug = clean.slice('/young-learners'.length).replace(/^\/+/, '');
    const match = YOUNG_LEARNERS_ALL_PAGES.find((page) => page === slug);
    return { view: 'kids', page: match ?? 'home' };
  }

  return { view: 'welcome' };
}

export function routeToPath(route: AppRoute): string {
  if (route.view === 'welcome') return '/';
  if (route.view === 'professional') {
    return route.page === 'home' ? '/professional' : `/professional/${route.page}`;
  }
  return route.page === 'home' ? '/young-learners' : `/young-learners/${route.page}`;
}

export function getRouteTitle(route: AppRoute): string {
  if (route.view === 'welcome') {
    return 'Welcome to AInstructor — Choose Your Learning Journey';
  }
  if (route.view === 'professional') {
    if (route.page === 'book-workshop') {
      return 'Book your place — AInstructor';
    }
    const nav = PROFESSIONAL_NAV.find((item) => item.page === route.page);
    return nav && nav.page !== 'home'
      ? `${nav.label} — AInstructor Professional`
      : 'AInstructor — Professional Learning';
  }
  const nav = YOUNG_LEARNERS_NAV.find((item) => item.page === route.page);
  return nav && nav.page !== 'home'
    ? `${nav.label} — AInstructor Young Learners`
    : 'AInstructor Kids — Young Inventors Academy';
}
