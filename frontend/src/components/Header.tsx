import { useEffect, useRef, useState } from 'react';
import { PROFESSIONAL_NAV, YOUNG_LEARNERS_NAV } from '../routes';
import type { ExperienceMode, ProfessionalPage, YoungLearnersPage } from '../types';
import { BrandLogo } from './BrandLogo';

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
    <header className="sticky top-0 z-30 bg-[#111827] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand */}
        <a
          href={isKids ? '/young-learners' : '/professional'}
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-gutter-sm shrink-0"
        >
          <BrandLogo />
          <span className="font-title text-title-lg text-white tracking-tight">
            AInstructor
          </span>
          {isKids && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#7C3AED] text-white font-label text-label-sm">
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
                      ? 'inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded-full bg-[#7C3AED] text-white font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap'
                      : 'inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded-full text-slate-300 hover:bg-white/10 hover:text-white font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap'
                  }
                >
                  {item.icon && (
                    <span
                      className={`material-symbols-outlined text-title-md ${isActive ? 'text-[#06B6D4]' : ''}`}
                      aria-hidden="true"
                    >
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
                      ? 'px-4 py-2 rounded-full bg-[#4338CA] text-white font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap'
                      : 'px-4 py-2 rounded-full text-slate-300 hover:bg-white/10 hover:text-white font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap'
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
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/15 font-label text-label-md transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md text-[#06B6D4]" aria-hidden="true">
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
                className="animate-fade-in absolute right-0 mt-gutter-sm w-72 rounded-md bg-white border border-[#E2E8F0] shadow-xl p-gutter-sm z-40"
              >
                <p className="font-label text-label-sm text-[#475569] px-gutter-sm py-gutter-xs">
                  Switch Learning Experience
                </p>
                <div className="flex flex-col gap-gutter-xs mt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => handleSwitch('professional')}
                    className={`w-full text-left flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-DEFAULT transition-colors duration-state-change ease-state-change ${
                      !isKids
                        ? 'bg-[#EEF2FF] text-[#0F172A]'
                        : 'hover:bg-[#F8FAFC] text-[#0F172A]'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <span className="w-9 h-9 rounded-DEFAULT bg-[#4338CA] text-white flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          school
                        </span>
                      </span>
                      <span className="flex flex-col">
                        <span className="font-label text-label-md text-[#0F172A]">
                          Professional Learner
                        </span>
                        <span className="font-label text-label-sm text-[#475569]">
                          Courses, AI tools and career skills
                        </span>
                      </span>
                    </span>
                    {!isKids && (
                      <span className="material-symbols-outlined text-[#4338CA] text-title-md" aria-hidden="true">
                        check
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSwitch('kids')}
                    className={`w-full text-left flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-DEFAULT transition-colors duration-state-change ease-state-change ${
                      isKids
                        ? 'bg-[#F5F3FF] text-[#0F172A]'
                        : 'hover:bg-[#F8FAFC] text-[#0F172A]'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <span className="w-9 h-9 rounded-DEFAULT bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          rocket_launch
                        </span>
                      </span>
                      <span className="flex flex-col">
                        <span className="font-label text-label-md text-[#0F172A]">
                          Young Learner
                        </span>
                        <span className="font-label text-label-sm text-[#475569]">
                          Young Inventors Academy (Ages 11–16)
                        </span>
                      </span>
                    </span>
                    {isKids && (
                      <span className="material-symbols-outlined text-[#7C3AED] text-title-md" aria-hidden="true">
                        check
                      </span>
                    )}
                  </button>

                  <div className="border-t border-[#E2E8F0] mt-gutter-xs pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onShowWelcome();
                      }}
                      className="w-full text-left flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-DEFAULT hover:bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] font-label text-label-sm transition-colors duration-state-change ease-state-change"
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
                ? 'hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] transition-colors duration-state-change ease-state-change shadow-sm'
                : 'hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4338CA] transition-colors duration-state-change ease-state-change shadow-sm'
            }
          >
            <span>{isKids ? 'Enquire' : 'Book workshop'}</span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white hover:bg-white/10"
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
          className="animate-fade-in xl:hidden border-t border-white/10 bg-[#111827] px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs"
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
                    ? `px-4 py-2.5 rounded-DEFAULT font-label text-label-md text-white ${
                        isKids ? 'bg-[#7C3AED]' : 'bg-[#4338CA]'
                      }`
                    : 'px-4 py-2.5 rounded-DEFAULT text-slate-300 hover:bg-white/10 hover:text-white font-label text-label-md'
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
