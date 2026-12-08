import { useEffect, useRef, useState } from 'react';
import { PROFESSIONAL_NAV, YOUNG_LEARNERS_NAV } from '../routes';
import type { ExperienceMode, ProfessionalPage, YoungLearnersPage } from '../types';

interface HeaderProps {
  mode: ExperienceMode;
  activePage: ProfessionalPage | YoungLearnersPage;
  onNavigatePage: (page: ProfessionalPage | YoungLearnersPage) => void;
  onSelectMode: (mode: ExperienceMode) => void;
  onShowWelcome: () => void;
}

export function Header({
  mode,
  activePage,
  onNavigatePage,
  onSelectMode,
  onShowWelcome,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setMobileNavOpen(false);
      }
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isKids = mode === 'kids';

  function handleSwitch(nextMode: ExperienceMode) {
    onSelectMode(nextMode);
    setMenuOpen(false);
    setMobileNavOpen(false);
  }

  function handleNavClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    page: ProfessionalPage | YoungLearnersPage
  ) {
    event.preventDefault();
    onNavigatePage(page);
    setMobileNavOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand */}
        <a
          href={isKids ? '/young-learners' : '/professional'}
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-gutter-sm shrink-0"
        >
          <span className="w-10 h-10 rounded-DEFAULT bg-gradient-to-br from-light-primary to-light-secondary flex items-center justify-center text-light-on-primary shadow-sm">
            <span
              className="material-symbols-outlined text-title-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              auto_awesome
            </span>
          </span>
          <span className="font-title text-title-lg text-light-on-surface tracking-tight">
            AInstructor
          </span>
          {isKids && (
            <span className="px-2.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
              Kids
            </span>
          )}
        </a>

        {/* Primary Navigation (Desktop) */}
        {isKids ? (
          <nav aria-label="Young learner navigation" className="hidden xl:flex items-center gap-gutter-xs">
            {YOUNG_LEARNERS_NAV.map((item) => {
              const isActive = activePage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.page)}
                  className={
                    isActive
                      ? 'inline-flex items-center gap-gutter-xs px-3 py-2 rounded-full bg-soft-lavender text-light-secondary font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap'
                      : 'inline-flex items-center gap-gutter-xs px-3 py-2 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap'
                  }
                >
                  {item.icon && (
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {item.icon}
                    </span>
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        ) : (
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-gutter-xs">
            {PROFESSIONAL_NAV.map((item) => {
              const isActive = activePage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.page)}
                  className={
                    isActive
                      ? 'px-3.5 py-2 rounded-full bg-soft-lavender text-light-primary font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap'
                      : 'px-3.5 py-2 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap'
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}

        {/* Right Actions: Persistent Audience Switcher + Primary CTA + Mobile Menu */}
        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="experience-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={
                isKids
                  ? 'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-soft-lavender border border-light-outline-variant text-light-secondary hover:bg-periwinkle-tint font-label text-label-md transition-colors duration-state-change ease-state-change'
                  : 'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary hover:bg-soft-lavender font-label text-label-md transition-colors duration-state-change ease-state-change'
              }
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isKids ? 'group' : 'school'}
              </span>
              <span className="hidden sm:inline">{isKids ? 'Young Learner' : 'Professional'}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                expand_more
              </span>
            </button>

            {menuOpen && (
              <div
                id="experience-menu"
                className="absolute right-0 mt-gutter-sm w-72 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-xl p-gutter-sm z-40"
              >
                <p className="font-label text-label-sm text-light-on-surface-variant px-gutter-sm py-gutter-xs">
                  Switch Learning Experience
                </p>
                <div className="flex flex-col gap-gutter-xs mt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => handleSwitch('professional')}
                    className={`w-full text-left flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-DEFAULT transition-colors duration-state-change ease-state-change ${
                      !isKids
                        ? 'bg-soft-lavender text-light-on-surface'
                        : 'hover:bg-light-surface-container-low text-light-on-surface'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <span className="w-9 h-9 rounded-DEFAULT bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          school
                        </span>
                      </span>
                      <span className="flex flex-col">
                        <span className="font-label text-label-md text-light-on-surface">
                          Professional Learner
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Courses, AI tools and career skills
                        </span>
                      </span>
                    </span>
                    {!isKids && (
                      <span className="material-symbols-outlined text-light-primary text-title-md" aria-hidden="true">
                        check
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSwitch('kids')}
                    className={`w-full text-left flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-DEFAULT transition-colors duration-state-change ease-state-change ${
                      isKids
                        ? 'bg-soft-lavender text-light-on-surface'
                        : 'hover:bg-light-surface-container-low text-light-on-surface'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <span
                        className={`w-9 h-9 rounded-DEFAULT flex items-center justify-center shrink-0 ${
                          isKids
                            ? 'bg-light-secondary text-light-on-secondary'
                            : 'bg-light-secondary-container text-light-on-secondary-container'
                        }`}
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          rocket_launch
                        </span>
                      </span>
                      <span className="flex flex-col">
                        <span className="font-label text-label-md text-light-on-surface">
                          Young Learner
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Young Inventors Academy (Ages 11–16)
                        </span>
                      </span>
                    </span>
                    {isKids && (
                      <span className="material-symbols-outlined text-light-secondary text-title-md" aria-hidden="true">
                        check
                      </span>
                    )}
                  </button>

                  <div className="border-t border-light-outline-variant/60 mt-gutter-xs pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onShowWelcome();
                      }}
                      className="w-full text-left flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-DEFAULT hover:bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface font-label text-label-sm transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        grid_view
                      </span>
                      <span>View welcome screen</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigatePage(isKids ? 'parent-information' : 'book-workshop')}
            className={
              isKids
                ? 'hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-state-change ease-state-change shadow-sm'
                : 'hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shadow-sm'
            }
          >
            <span>{isKids ? 'Enquire' : 'Book workshop'}</span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileNavOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileNavOpen && (
        <nav
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs"
        >
          {(isKids ? YOUNG_LEARNERS_NAV : PROFESSIONAL_NAV).map((item) => {
            const isActive = activePage === item.page;
            return (
              <a
                key={item.page}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.page)}
                className={
                  isActive
                    ? `px-4 py-2.5 rounded-DEFAULT bg-soft-lavender font-label text-label-md ${
                        isKids ? 'text-light-secondary' : 'text-light-primary'
                      }`
                    : 'px-4 py-2.5 rounded-DEFAULT text-light-on-surface-variant hover:bg-light-surface-container-low font-label text-label-md'
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
