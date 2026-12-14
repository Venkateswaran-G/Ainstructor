import professionalHeroImg from '../assets/professional-learner.jpg';
import kidsHeroImg from '../assets/young-learner.jpg';
import { BrandLogo } from '../components/BrandLogo';
import type { ExperienceMode } from '../types';

interface WelcomeScreenProps {
  onSelectExperience: (mode: ExperienceMode) => void;
}

export function WelcomeScreen({ onSelectExperience }: WelcomeScreenProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F8FAFC] text-[#0F172A] flex flex-col items-center justify-center px-gutter-md py-gutter-xl sm:px-gutter-xl">
      {/* Subtle ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(67,56,202,0.06),_transparent_50%),radial-gradient(ellipse_at_top_right,_rgba(6,182,212,0.07),_transparent_45%),radial-gradient(ellipse_at_bottom_right,_rgba(124,58,237,0.06),_transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        {/* Brand Badge */}
        <div className="animate-fade-up inline-flex items-center gap-gutter-sm px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/70 shadow-sm mb-gutter-lg">
          <BrandLogo size="sm" />
          <span className="font-title text-title-md text-light-on-surface tracking-tight">
            AInstructor
          </span>
        </div>

        {/* Welcome Header */}
        <header className="animate-fade-up text-center flex flex-col items-center gap-gutter-xs mb-gutter-xl">
          <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-light-on-surface tracking-tight">
            Welcome to AInstructor
          </h1>
          <p className="font-title text-title-lg text-light-primary">
            Choose your learning journey
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Discover the right learning experience for you.
          </p>
        </header>

        {/* Two Audience Cards (side-by-side on desktop, stacked on mobile) */}
        <div className="animate-fade-up w-full grid grid-cols-1 md:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl items-stretch">
          {/* Professional Learner Card */}
          <article
            onClick={() => onSelectExperience('professional')}
            className="group cursor-pointer rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/70 hover:border-light-primary/60 overflow-hidden flex flex-col justify-between transition-all duration-surface-enter ease-surface-enter shadow-[0_12px_36px_-12px_rgba(17,19,27,0.08)] hover:shadow-[0_20px_48px_-12px_rgba(0,74,198,0.18)] hover:-translate-y-1"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-soft-lavender">
              <img
                src={professionalHeroImg}
                alt="Professional learners collaborating on laptops with an AI instructor"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter ease-surface-enter"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-lowest/95 backdrop-blur-sm border border-light-outline-variant/60 text-light-primary font-label text-label-sm shadow-sm">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  school
                </span>
                <span>Adults &amp; Teams</span>
              </span>
            </div>

            <div className="p-gutter-lg flex flex-col flex-1 justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-headline-md text-light-on-surface">
                  Professional Learner
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Build practical AI skills, advance your career and explore emerging technologies.
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectExperience('professional');
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4338CA]"
              >
                <span>Explore Professional</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </article>

          {/* Young Learner Card */}
          <article
            onClick={() => onSelectExperience('kids')}
            className="group cursor-pointer rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/70 hover:border-light-secondary/60 overflow-hidden flex flex-col justify-between transition-all duration-surface-enter ease-surface-enter shadow-[0_12px_36px_-12px_rgba(17,19,27,0.08)] hover:shadow-[0_20px_48px_-12px_rgba(113,42,226,0.18)] hover:-translate-y-1"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-soft-lavender">
              <img
                src={kidsHeroImg}
                alt="Young learners building coding and robotics projects with laptops"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter ease-surface-enter"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-lowest/95 backdrop-blur-sm border border-light-outline-variant/60 text-light-secondary font-label text-label-sm shadow-sm">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  rocket_launch
                </span>
                <span>Ages 11–16 • Academy</span>
              </span>
            </div>

            <div className="p-gutter-lg flex flex-col flex-1 justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-headline-md text-light-on-surface">
                  Young Learner
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Discover AI, develop creativity and learn technology through interactive experiences.
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectExperience('kids');
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
              >
                <span>Explore Young Learners</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </article>
        </div>

        <p className="mt-gutter-xl font-label text-label-sm text-light-outline text-center">
          You can switch between learning experiences anytime from the top navigation bar.
        </p>
      </div>
    </main>
  );
}
