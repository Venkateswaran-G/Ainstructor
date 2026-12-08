export type ExperienceMode = 'professional' | 'kids';

export type ProfessionalPage =
  | 'home'
  | 'programmes'
  | 'learning-approach'
  | 'workshops'
  | 'about-us'
  | 'contact'
  | 'book-workshop';

export type YoungLearnersPage =
  | 'home'
  | 'explore-ai'
  | 'programmes'
  | 'learning-activities'
  | 'our-approach'
  | 'parent-information';

export type AppRoute =
  | { view: 'welcome' }
  | { view: 'professional'; page: ProfessionalPage }
  | { view: 'kids'; page: YoungLearnersPage };
