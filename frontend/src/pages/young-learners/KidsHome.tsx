import { useState } from 'react';
import codingImg from '../../assets/programme-coding.jpg';
import iotImg from '../../assets/programme-iot.jpg';
import roboticsImg from '../../assets/programme-robotics.jpg';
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

const ACADEMY_COURSES = [
  {
    title: 'Coding and inventions',
    description:
      'The Young Inventors Academy helps children turn an idea into something they can show and explain.',
    image: codingImg,
    imageAlt: 'Young inventors collaborating on coding and inventions',
    tintClass: 'bg-gradient-to-br from-[#FFF1E6] via-[#FDE2CE] to-[#FBCBB0]',
  },
  {
    title: 'Robotics',
    description: "Use code, sensors and motors to make a robot move and react to what's around it.",
    image: roboticsImg,
    imageAlt: 'Young learners building and testing a robotics project',
    tintClass: 'bg-gradient-to-br from-[#F4FBC8] via-[#E3F58E] to-[#CEEB58]',
  },
  {
    title: 'Internet of Things',
    description: 'Connect sensors to a network and follow the readings they send.',
    image: iotImg,
    imageAlt: 'Connecting sensors and microcontrollers for Internet of Things projects',
    tintClass: 'bg-gradient-to-br from-[#EFF6FF] via-[#DCEAFE] to-[#C3DCFC]',
  },
];

const PROJECT_IDEAS = [
  {
    title: 'A light that responds',
    description:
      'Connect a button and a light. Write a short program that switches the light on when you press the button.',
    question: 'What would you change so that the light stays on until you press the button again?',
    tintClass: 'bg-gradient-to-br from-[#FFF1E6] via-[#FDE2CE] to-[#FBCBB0]',
  },
  {
    title: 'A rover that stops',
    description:
      'Build a small robot that uses a sensor to spot an obstacle and decide when to stop.',
    question: 'Can you predict where the rover will stop if you change one line of code?',
    tintClass: 'bg-gradient-to-br from-[#F4FBC8] via-[#E3F58E] to-[#CEEB58]',
  },
  {
    title: 'A sensor that shares readings',
    description:
      'Use a light sensor to take a reading, then see the result on another screen.',
    question: 'What should the screen show when you cover the sensor with your hand?',
    tintClass: 'bg-gradient-to-br from-[#EFF6FF] via-[#DCEAFE] to-[#C3DCFC]',
  },
];

const PACE_STEPS = [
  {
    title: 'Build a first version',
    description:
      'Start with a sketch and a few parts. For a traffic light, draw the order the colours should follow, then use a short program to see whether the lights follow your plan.',
    tintClass: 'bg-gradient-to-br from-[#FFF1E6] via-[#FDE2CE] to-[#FBCBB0]',
  },
  {
    title: 'Change the rules',
    description:
      'Once the lights work, try adding a crossing button. Ask a partner to test it and tell you when the lights changed. Use their observations to make the next version easier to use.',
    tintClass: 'bg-gradient-to-br from-[#F4FBC8] via-[#E3F58E] to-[#CEEB58]',
  },
];

export function KidsHome({ onNavigate }: KidsHomeProps) {
  const [lightOn, setLightOn] = useState(true);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <main id="top" className="flex-1">
      {/* Cosmic Teen Hero Section */}
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl pt-gutter-lg sm:pt-gutter-xl pb-gutter-lg">
        <div className="animate-fade-up relative overflow-hidden rounded-xl bg-gradient-to-br from-cosmic-indigo via-cosmic-violet to-dark-secondary-container p-gutter-lg sm:p-gutter-xl lg:p-section shadow-xl">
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

      {/* Explore the Academy courses */}
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-xl">
        <div className="flex flex-col gap-gutter-xs mb-gutter-lg max-w-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Explore the Academy courses
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            See how a goal turns into a project. Make a light respond, help a robot avoid an obstacle or share a sensor
            reading.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {ACADEMY_COURSES.map((course) => (
            <article
              key={course.title}
              onClick={() => onNavigate?.('programmes')}
              className={`cursor-pointer overflow-hidden rounded-lg border border-light-on-surface/20 ${course.tintClass} flex flex-col shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                <img src={course.image} alt={course.imageAlt} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-title text-headline-md text-light-on-surface">{course.title}</h3>
                <p className="font-body text-body-md text-light-on-surface/85 text-pretty">{course.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* What children can build */}
      <section id="courses" className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-xl">
        <div className="flex flex-col gap-gutter-xs mb-gutter-lg max-w-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            What children can build
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            These project ideas start with a simple goal and give young inventors room to make their own changes. Open
            a question to try thinking through the next step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PROJECT_IDEAS.map((project) => {
            const isOpen = openQuestion === project.title;
            return (
              <article
                key={project.title}
                className={`h-full flex flex-col justify-between p-6 rounded-lg border border-light-on-surface/20 ${project.tintClass} shadow-sm`}
              >
                <div className="flex flex-col gap-3">
                  <h3 className="font-title text-headline-md text-light-on-surface">{project.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface/85 text-pretty">{project.description}</p>
                  {isOpen && (
                    <div className="animate-fade-in p-3.5 rounded-DEFAULT bg-white/80 border border-light-on-surface/15 font-body text-body-md text-light-on-surface">
                      {project.question}
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-light-on-surface/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQuestion(isOpen ? null : project.title)}
                    className="w-full flex items-center justify-between font-label text-label-md text-light-on-surface hover:opacity-80 transition-opacity"
                  >
                    <span>Try a question</span>
                    <span className="text-title-lg leading-none">{isOpen ? '−' : '+'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How we learn + Interactive Light Switch */}
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-lg">
        <div className="rounded-xl bg-gradient-to-br from-cosmic-indigo via-cosmic-violet to-dark-secondary-container p-gutter-lg sm:p-gutter-xl lg:p-section shadow-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-display text-headline-lg text-[#C7F22E] tracking-tight">How we learn</h2>
            <p className="font-body text-body-md text-white/85 leading-relaxed">
              Decide what your invention should do. Try it and see what happens. If you get stuck, ask for a hint, make
              one change and test it again.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#C7F22E]/60 bg-white/[0.04] p-gutter-lg sm:p-gutter-xl shadow-[0_6px_0_0_#C7F22E]">
              <h3 className="font-title text-headline-md text-white mb-2">Make a light respond to a button</h3>
              <p className="font-body text-body-md text-white/80 pb-gutter-md border-b border-white/15">
                In this project, children write a rule that turns the light on with one press and off with the next.
              </p>

              <div className="pt-gutter-md flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full transition-all duration-state-change ${
                      lightOn
                        ? 'bg-[#C7F22E] shadow-[0_0_14px_rgba(199,242,46,0.9)]'
                        : 'bg-white/20 border border-white/30'
                    }`}
                  />
                  <span className="font-label text-label-md text-white">
                    {lightOn ? 'Light is on' : 'Light is off'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightOn((prev) => !prev)}
                  className="px-5 py-2.5 rounded-DEFAULT bg-[#C7F22E] hover:bg-[#D4F755] text-[#0B0F19] font-label text-label-md transition-colors duration-state-change ease-state-change shadow-sm"
                >
                  Light switch
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A project at your own pace */}
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-xl">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-gutter-lg">
          A project at your own pace
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {PACE_STEPS.map((step) => (
            <article
              key={step.title}
              className={`p-6 sm:p-8 border-t-2 border-light-on-surface/70 ${step.tintClass} flex flex-col gap-3`}
            >
              <h3 className="font-title text-headline-md text-light-on-surface">{step.title}</h3>
              <p className="font-body text-body-md text-light-on-surface/85 leading-relaxed">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* For parents and carers */}
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl pb-section">
        <div className="rounded-xl bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#EDE9FE] border border-light-on-surface/20 p-gutter-lg sm:p-gutter-xl shadow-[0_6px_0_0_#0F172A] flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              For parents and carers
            </h2>
            <p className="font-body text-body-md text-light-on-surface/85">
              We&apos;re developing the Young Inventors Academy in Leicester. Tell us what your child likes making,
              whether they&apos;ve tried coding before, and whether they&apos;re most interested in robots, sensors or
              creative projects.
            </p>
            <p className="font-body text-body-md text-light-on-surface/85">
              For questions about session plans or accessibility, use the enquiry form and we&apos;ll follow up with
              you directly.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.('parent-information')}
            className="w-fit shrink-0 px-6 py-3.5 rounded-DEFAULT bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-sm"
          >
            Ask about the Academy
          </button>
        </div>
      </section>
    </main>
  );
}
