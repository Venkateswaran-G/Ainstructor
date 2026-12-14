import type { ExperienceMode } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  mode: ExperienceMode;
  onSelectMode: (mode: ExperienceMode) => void;
}

export function Footer({ mode, onSelectMode }: FooterProps) {
  const isKids = mode === 'kids';

  return (
    <footer id="contact" className="border-t border-light-outline-variant/80 bg-light-surface-container-low/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <BrandLogo size="sm" />
          <p className="font-body text-body-md text-light-on-surface-variant">
            {isKids
              ? 'AInstructor Kids • Young Inventors Academy in Leicester • Subsidiary of '
              : 'AInstructor • Practical AI courses in Leicester • Subsidiary of '}
            <a
              href="https://novadot.co.uk/"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-light-on-surface"
            >
              NovaDot
            </a>
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelectMode(isKids ? 'professional' : 'kids')}
          className={`font-label text-label-md hover:underline ${
            isKids ? 'text-light-secondary' : 'text-light-primary'
          }`}
        >
          {isKids ? 'Switch to Professional Learning →' : 'Visit Young Inventors Academy →'}
        </button>
      </div>
    </footer>
  );
}
