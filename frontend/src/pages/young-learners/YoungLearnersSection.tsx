import { useState } from 'react';
import codingImg from '../../assets/programme-coding.jpg';
import roboticsImg from '../../assets/programme-robotics.jpg';
import iotImg from '../../assets/programme-iot.jpg';
import type { YoungLearnersPage } from '../../types';

interface YoungLearnersSectionProps {
  page: Exclude<YoungLearnersPage, 'home'>;
  onNavigate: (page: YoungLearnersPage) => void;
}

function KidsSectionShell({
  badge,
  icon,
  title,
  subtitle,
  children,
}: {
  badge: string;
  icon: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main id="top" className="flex-1">
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl pt-gutter-lg sm:pt-gutter-xl pb-gutter-lg">
        <div className="animate-fade-up rounded-xl bg-gradient-to-br from-light-surface-container-lowest via-soft-lavender to-periwinkle-tint border border-light-outline-variant/60 p-gutter-lg sm:p-gutter-xl shadow-sm">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-light-secondary border border-light-outline-variant font-label text-label-md mb-gutter-md shadow-sm">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {icon}
            </span>
            <span>{badge}</span>
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            {title}
          </h1>
          <p className="mt-gutter-sm font-body text-body-lg text-light-on-surface-variant max-w-prose">
            {subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl pb-section">{children}</section>
    </main>
  );
}

export function YoungLearnersSection({ page, onNavigate }: YoungLearnersSectionProps) {
  const [parentSubmitted, setParentSubmitted] = useState(false);

  if (page === 'explore-ai') {
    const tracks = [
      {
        icon: 'code',
        title: 'Coding and inventions',
        image: codingImg,
        imageAlt: 'Python code on a screen for Coding and inventions',
        description:
          'The Young Inventors Academy helps children turn an idea into something they can show and explain.',
      },
      {
        icon: 'smart_toy',
        title: 'Robotics',
        image: roboticsImg,
        imageAlt: 'Interactive robot used in Robotics',
        description: "Use code, sensors and motors to make a robot move and react to what's around it.",
      },
      {
        icon: 'sensors',
        title: 'Internet of Things',
        image: iotImg,
        imageAlt: 'Microcontroller circuit board for Internet of Things',
        description: 'Connect sensors to a network and follow the readings they send.',
      },
    ];

    return (
      <KidsSectionShell
        badge="Explore AI"
        icon="auto_awesome"
        title="Explore the Academy courses"
        subtitle="See how a goal turns into a project. Make a light respond, help a robot avoid an obstacle or share a sensor reading."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {tracks.map((track) => (
            <article
              key={track.title}
              className="overflow-hidden rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-soft-lavender">
                  <img src={track.image} alt={track.imageAlt} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 pb-4 flex flex-col gap-3">
                  <span className="w-10 h-10 rounded-DEFAULT bg-soft-lavender text-light-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {track.icon}
                    </span>
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">{track.title}</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">{track.description}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('learning-activities')}
                  className="w-fit inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-lavender text-light-secondary hover:bg-periwinkle-tint font-label text-label-md transition-colors duration-state-change ease-state-change"
                >
                  <span>See project ideas</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </KidsSectionShell>
    );
  }

  if (page === 'programmes') {
    const courses = [
      {
        title: 'Coding and inventions',
        meta: 'Leicester • Beginner friendly',
        image: codingImg,
        imageAlt: 'Python code on a screen for Coding and inventions',
        description:
          'Start with a sketch and a few parts. Turn an idea into a working program you can show and explain.',
      },
      {
        title: 'Robotics Builders',
        meta: 'Leicester • Sensors & Motors',
        image: roboticsImg,
        imageAlt: 'Interactive robot used in Robotics Builders',
        description:
          "Use code, sensors and motors to make a small robot move, spot obstacles, and react to what's around it.",
      },
      {
        title: 'Internet of Things (IoT)',
        meta: 'Leicester • Connected Sensors',
        image: iotImg,
        imageAlt: 'Microcontroller circuit board for Internet of Things projects',
        description:
          'Connect light and temperature sensors to a network and follow the live readings they send on another screen.',
      },
    ];

    return (
      <KidsSectionShell
        badge="Programmes"
        icon="menu_book"
        title="Children's & Teen Programmes"
        subtitle="Hands-on coding, Robotics and IoT courses in Leicester for young inventors."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {courses.map((course) => (
            <article
              key={course.title}
              className="overflow-hidden rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-soft-lavender">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 pb-4 flex flex-col gap-2">
                  <h2 className="font-title text-title-lg text-light-on-surface">{course.title}</h2>
                  <p className="font-label text-label-md text-light-secondary">{course.meta}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">{course.description}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('parent-information')}
                  className="w-full py-2.5 px-4 rounded-full bg-light-secondary hover:bg-light-secondary-container text-light-on-secondary font-label text-label-md transition-colors duration-state-change ease-state-change"
                >
                  Ask about the Academy
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Choose a first project */}
        <div className="mt-section pt-gutter-xl border-t border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Choose a first project
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant">
              <strong className="text-light-on-surface">Coding and inventions.</strong> Start here for simple programs
              that make lights and buttons work together.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              <strong className="text-light-on-surface">Robotics.</strong> Choose this for movement. See how a robot
              uses a motor, a sensor and a set of instructions to complete a route.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              <strong className="text-light-on-surface">Internet of Things.</strong> Choose this for measurements. Send
              a light or temperature reading to a second screen and see how it changes over time.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('parent-information')}
              className="mt-2 w-fit font-label text-label-lg text-light-on-surface hover:text-light-secondary underline underline-offset-4 transition-colors duration-state-change ease-state-change"
            >
              Ask us about a project for your child
            </button>
          </div>
        </div>
      </KidsSectionShell>
    );
  }

  if (page === 'learning-activities') {
    const activities = [
      {
        title: 'A light that responds',
        meta: 'Coding & Electronics',
        image: codingImg,
        imageAlt: 'Code editor for programming a light and button',
        description:
          'Connect a button and a light. Write a short program that switches the light on when you press the button.',
        question: 'What would you change so that the light stays on until you press the button again?',
      },
      {
        title: 'A rover that stops',
        meta: 'Robotics',
        image: roboticsImg,
        imageAlt: 'Programmable robot used in obstacle sensing activity',
        description:
          'Build a small robot that uses a sensor to spot an obstacle and decide when to stop.',
        question: 'Can you predict where the rover will stop if you change one line of code?',
      },
      {
        title: 'A sensor that shares readings',
        meta: 'Internet of Things',
        image: iotImg,
        imageAlt: 'Electronic circuit board with sensors for IoT readings',
        description:
          'Use a light sensor to take a reading, then see the result on another screen.',
        question: 'What should the screen show when you cover the sensor with your hand?',
      },
    ];

    return (
      <KidsSectionShell
        badge="Learning Activities"
        icon="code"
        title="What children can build"
        subtitle="These project ideas start with a simple goal and give young inventors room to make their own changes."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {activities.map((activity) => (
            <article
              key={activity.title}
              className="overflow-hidden rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-soft-lavender">
                  <img src={activity.image} alt={activity.imageAlt} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 pb-4 flex flex-col gap-2">
                  <h2 className="font-title text-title-lg text-light-on-surface">{activity.title}</h2>
                  <p className="font-label text-label-md text-light-secondary">{activity.meta}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">{activity.description}</p>
                  <div className="mt-2 p-3 rounded-DEFAULT bg-soft-lavender/70 border border-light-outline-variant/50">
                    <p className="font-label text-label-sm text-light-secondary">Try a question</p>
                    <p className="font-body text-body-md text-light-on-surface mt-0.5">{activity.question}</p>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('parent-information')}
                  className="w-fit inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-lavender text-light-secondary hover:bg-periwinkle-tint font-label text-label-md transition-colors duration-state-change ease-state-change"
                >
                  <span>Ask about joining</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </KidsSectionShell>
    );
  }

  if (page === 'our-approach') {
    const steps = [
      {
        title: 'Build a first version',
        tintClass: 'bg-gradient-to-br from-[#FFF1E6] via-[#FDE2CE] to-[#FBCBB0]',
        description:
          'Start with a sketch and a few parts. For a traffic light, draw the order the colours should follow, then use a short program to see whether the lights follow your plan.',
      },
      {
        title: 'Change the rules',
        tintClass: 'bg-gradient-to-br from-[#F4FBC8] via-[#E3F58E] to-[#CEEB58]',
        description:
          'Once the lights work, try adding a crossing button. Ask a partner to test it and tell you when the lights changed. Use their observations to make the next version easier to use.',
      },
      {
        title: 'Learn at your own pace',
        tintClass: 'bg-gradient-to-br from-[#EFF6FF] via-[#DCEAFE] to-[#C3DCFC]',
        description:
          'Decide what your invention should do. Try it and see what happens. If you get stuck, ask for a hint, make one change and test it again.',
      },
    ];

    return (
      <KidsSectionShell
        badge="Our Approach"
        icon="rocket_launch"
        title="How we learn"
        subtitle="Decide what your invention should do. Try it and see what happens. If you get stuck, ask for a hint, make one change and test it again."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {steps.map((s) => (
            <article
              key={s.title}
              className={`p-6 rounded-lg ${s.tintClass} border border-light-on-surface/20 shadow-sm flex flex-col gap-3`}
            >
              <h2 className="font-title text-title-lg text-light-on-surface">{s.title}</h2>
              <p className="font-body text-body-md text-light-on-surface/85">{s.description}</p>
            </article>
          ))}
        </div>
      </KidsSectionShell>
    );
  }

  return (
    <KidsSectionShell
      badge="Parent Information"
      icon="mail"
      title="For parents and carers"
      subtitle="We're developing the Young Inventors Academy in Leicester. Tell us what your child likes making, whether they've tried coding before, and whether they're most interested in robots, sensors or creative projects."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <article className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
            <h2 className="font-title text-title-lg text-light-on-surface mb-2">Session Plans &amp; Accessibility</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              For questions about session plans or accessibility, use the enquiry form and we&apos;ll follow up with you
              directly.
            </p>
          </article>
          <article className="p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
            <h2 className="font-title text-title-md text-light-on-surface mb-1">Leicester Studio</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              NovaDot office, 18B First Floor, Tithe Street, Leicester, LE5 4BN
              <br />
              hello@novadot.co.uk
            </p>
          </article>
        </div>

        <div className="lg:col-span-7 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
          {parentSubmitted ? (
            <div className="py-8 flex flex-col items-start gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-lavender text-light-secondary font-label text-label-md">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check_circle
                </span>
                <span>Enquiry sent</span>
              </span>
              <h2 className="font-title text-title-lg text-light-on-surface">Thank you for your enquiry</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                We will follow up with you directly from hello@novadot.co.uk.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setParentSubmitted(true);
              }}
              className="flex flex-col gap-gutter-md"
            >
              <h2 className="font-title text-title-lg text-light-on-surface">Ask about the Academy</h2>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1" htmlFor="parent-name">
                  Parent / Carer name
                </label>
                <input
                  id="parent-name"
                  type="text"
                  required
                  placeholder="Sam Patel"
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1" htmlFor="parent-email">
                  Email address
                </label>
                <input
                  id="parent-email"
                  type="email"
                  required
                  placeholder="sam@example.co.uk"
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1" htmlFor="child-age">
                  What does your child like making?
                </label>
                <textarea
                  id="child-age"
                  rows={3}
                  required
                  placeholder="Tell us if they've tried coding before, and whether they like robots, sensors, or creative projects..."
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-fit inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-secondary hover:bg-light-secondary-container text-light-on-secondary font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-sm"
              >
                <span>Submit enquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </KidsSectionShell>
  );
}
