import { useState } from 'react';
import kidsHeroImg from '../../assets/young-learner.jpg';
import type { YoungLearnersPage } from '../../types';

interface KidsHomeProps {
  onNavigate?: (page: YoungLearnersPage) => void;
}

const SUBJECT_TRACKS = [
  { icon: 'memory', label: 'AI & Tech' },
  { icon: 'code', label: 'Coding' },
  { icon: 'smart_toy', label: 'Robotics' },
  { icon: 'sensors', label: 'IoT Projects' },
  { icon: 'palette', label: 'Creative Skills' },
];

const PROJECT_IDEAS = [
  {
    title: 'A light that responds',
    meta: 'Coding & Electronics',
    description:
      'Connect a button and a light. Write a short program that switches the light on when you press the button.',
    question: 'What would you change so that the light stays on until you press the button again?',
  },
  {
    title: 'A rover that stops',
    meta: 'Robotics',
    description:
      'Build a small robot that uses a sensor to spot an obstacle and decide when to stop.',
    question: 'Can you predict where the rover will stop if you change one line of code?',
  },
  {
    title: 'A sensor that shares readings',
    meta: 'Internet of Things',
    description:
      'Use a light sensor to take a reading, then see the result on another screen.',
    question: 'What should the screen show when you cover the sensor with your hand?',
  },
];

export function KidsHome({ onNavigate }: KidsHomeProps) {
  const [lightOn, setLightOn] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <main id="top" className="flex-1">
      {/* Cosmic Teen Hero Section */}
      <section className="max-w-7xl mx-auto px-gutter-xl pt-gutter-xl pb-gutter-lg">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-cosmic-indigo via-cosmic-violet to-dark-secondary-container p-gutter-xl lg:p-section shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <button
                type="button"
                onClick={() => onNavigate?.('explore-ai')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-surface-container-high text-dark-tertiary border border-dark-outline-variant font-label text-label-md transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-cyan-glow" aria-hidden="true">
                  rocket_launch
                </span>
                <span>Young Learner / Teen Learning</span>
              </button>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
                Young Inventors <span className="text-cyan-glow">Academy</span>
              </h1>

              <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
                Pick something you&apos;d like to make. Write a little code, build a first version and try it out.
                We&apos;re developing hands-on coding, Robotics and IoT projects for children in Leicester.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate?.('programmes')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-light-primary-container to-light-secondary text-light-on-primary font-label text-label-lg hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-glow transition-opacity duration-state-change ease-state-change shadow-md"
                >
                  <span>Explore children&apos;s courses</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate?.('learning-activities')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline font-label text-label-lg hover:bg-dark-surface-container-highest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-glow transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-title-md text-cyan-glow" aria-hidden="true">
                    play_circle
                  </span>
                  <span>See project ideas</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-dark-outline-variant shadow-xl bg-cosmic-indigo">
                <img
                  src={kidsHeroImg}
                  alt="Teenage inventors building coding and robotics projects with laptops and tablets"
                  className="w-full h-80 lg:h-96 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Subject Track Pills Row */}
          <div className="mt-gutter-xl pt-gutter-lg border-t border-dark-outline-variant/50 flex flex-wrap items-center gap-gutter-md">
            {SUBJECT_TRACKS.map((track) => (
              <button
                key={track.label}
                type="button"
                onClick={() => onNavigate?.('explore-ai')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-DEFAULT bg-dark-surface-container-high/90 text-dark-on-surface border border-dark-outline-variant hover:border-cyan-glow font-label text-label-md transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-cyan-glow" aria-hidden="true">
                  {track.icon}
                </span>
                <span>{track.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* What Children Can Build (with interactive "Try a question") */}
      <section id="courses" className="max-w-7xl mx-auto px-gutter-xl py-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              What children can build
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              These project ideas start with a simple goal and give young inventors room to make their own changes.
              Open a question to try thinking through the next step.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate?.('learning-activities')}
            className="font-label text-label-md text-light-secondary hover:underline w-fit shrink-0"
          >
            All learning activities →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PROJECT_IDEAS.map((project) => {
            const isOpen = openQuestion === project.title;
            return (
              <article
                key={project.title}
                className="h-full flex flex-col justify-between gap-4 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex flex-col gap-1">
                    <h3 className="font-title text-title-lg text-light-on-surface">{project.title}</h3>
                    <p className="font-label text-label-md text-light-secondary">{project.meta}</p>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {project.description}
                  </p>
                  {isOpen && (
                    <div className="p-3.5 rounded-DEFAULT bg-soft-lavender border border-light-outline-variant/60 font-body text-body-md text-light-on-surface">
                      {project.question}
                    </div>
                  )}
                </div>
                <footer className="pt-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQuestion(isOpen ? null : project.title)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-lavender text-light-secondary font-label text-label-md hover:bg-periwinkle-tint transition-colors duration-state-change ease-state-change"
                  >
                    <span>{isOpen ? 'Hide question' : 'Try a question'}</span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Light Switch Mini-Lab (from ainstructor.com/children) */}
      <section className="max-w-7xl mx-auto px-gutter-xl pb-section">
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Interactive preview
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Make a light respond to a button
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              In this project, children write a rule that turns the light on with one press and off with the next.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => setLightOn((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-secondary hover:bg-light-secondary-container text-light-on-secondary font-label text-label-md transition-colors duration-state-change ease-state-change shadow-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  power_settings_new
                </span>
                <span>Light switch</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.('our-approach')}
                className="font-label text-label-md text-light-secondary hover:underline"
              >
                See how we learn →
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              className={`w-full rounded-lg p-6 border flex items-center justify-between gap-4 transition-all duration-state-change ease-state-change ${
                lightOn
                  ? 'bg-cosmic-indigo border-cyan-glow text-white shadow-lg'
                  : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    lightOn ? 'bg-cyan-glow text-cosmic-indigo' : 'bg-light-surface-container-high text-light-outline'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-headline-md"
                    style={{ fontVariationSettings: lightOn ? "'FILL' 1" : "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    lightbulb
                  </span>
                </span>
                <div>
                  <p className="font-title text-title-md">{lightOn ? 'Light is ON' : 'Light is OFF'}</p>
                  <p className="font-mono text-mono-md opacity-80">
                    {lightOn ? 'state = true' : 'state = false'}
                  </p>
                </div>
              </div>
              <span className="font-label text-label-sm px-3 py-1 rounded-full bg-white/10 border border-current/20">
                {lightOn ? 'Active' : 'Idle'}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
