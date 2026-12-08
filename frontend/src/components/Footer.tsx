import type { ExperienceMode } from '../types';

interface FooterProps {
  mode: ExperienceMode;
  onSelectMode: (mode: ExperienceMode) => void;
}

export function Footer({ mode, onSelectMode }: FooterProps) {
  const isKids = mode === 'kids';

  return (
    <footer id="contact" className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-body text-body-md text-light-on-surface-variant">
          {isKids
            ? 'AInstructor Kids • Young Inventors Academy in Leicester'
            : 'AInstructor • Practical AI courses in Leicester'}
        </p>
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
