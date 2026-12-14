import { useState } from 'react';
import professionalHeroImg from '../../assets/professional-hero.jpg';
import workshopRagImg from '../../assets/workshop-rag.jpg';
import workshopTeamImg from '../../assets/workshop-team.jpg';
import type { ProfessionalPage } from '../../types';

interface ProfessionalSectionProps {
  page: Exclude<ProfessionalPage, 'home'>;
  onNavigate: (page: ProfessionalPage) => void;
}

function SectionShell({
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
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-md mb-gutter-md shadow-sm">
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

export function ProfessionalSection({ page, onNavigate }: ProfessionalSectionProps) {
  const [submitted, setSubmitted] = useState(false);

  if (page === 'programmes') {
    const ragSteps = [
      {
        title: '1. Start with an enquiry',
        detail: 'A new customer question starts the workflow.',
      },
      {
        title: '2. Find a source and draft a reply',
        detail: 'The workflow searches your FAQ and gives the AI the passages it finds using RAG.',
      },
      {
        title: '3. Review before sending',
        detail: "Check the draft against its source. If the FAQ can't answer the question, route it to a person.",
      },
    ];

    const schedule = [
      {
        time: '09:00–11:55',
        title: 'AI foundations and automation',
        detail:
          'Start with a task people repeat. Learn how language models use tokens, prompts and context, then map what starts the workflow and what the result should be.',
      },
      {
        time: '11:55–12:30',
        title: 'Write instructions for the workflow',
        detail: 'Turn the task into a clear prompt. Choose what information the model needs and what your draft reply must contain.',
      },
      {
        time: '12:30–13:30',
        title: 'Lunch break',
        detail: 'Break and informal Q&A with instructors.',
      },
      {
        time: '13:30–14:40',
        title: 'Connect the workflow to documents with RAG',
        detail:
          'Work in pairs to prepare a sample FAQ, find the relevant passages and feed them into the reply step so you can trace the draft to a source.',
      },
      {
        time: '14:40–17:00',
        title: 'Run and test the automation',
        detail:
          'Try a routine enquiry and one with missing information. Check the sources, decide when a person should step in and improve one part of the workflow.',
      },
    ];

    return (
      <SectionShell
        badge="Programmes • AI Foundations to RAG"
        icon="menu_book"
        title="AI Automation Workshop"
        subtitle="Build a workflow that takes a sample customer enquiry, looks up relevant information in an FAQ with Retrieval-Augmented Generation (RAG), and drafts a reply for human review."
      >
        <div className="flex flex-col gap-gutter-xl">
          {/* How the automation works */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {ragSteps.map((step) => (
              <article
                key={step.title}
                className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-2"
              >
                <h2 className="font-title text-title-lg text-light-on-surface">{step.title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{step.detail}</p>
              </article>
            ))}
          </div>

          {/* The day's programme */}
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">The day&apos;s programme</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Sunday 20 December 2026 • NovaDot office, Leicester • Free event
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('book-workshop')}
                className="w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change"
              >
                <span>Book your place</span>
              </button>
            </div>

            <div className="divide-y divide-light-outline-variant/60">
              {schedule.map((slot) => (
                <div key={slot.time} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start">
                  <span className="md:col-span-3 font-mono text-mono-md text-light-primary bg-soft-lavender px-3 py-1 rounded-full w-fit">
                    {slot.time}
                  </span>
                  <div className="md:col-span-9">
                    <h3 className="font-title text-title-md text-light-on-surface">{slot.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1">{slot.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Who can join & Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <article className="p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
              <h2 className="font-title text-title-lg text-light-on-surface mb-2">Who can join</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                The workshop is for people who want a practical start with AI, including students, professionals and
                people returning to learning. Basic computer and document skills are enough to get started.
              </p>
            </article>
            <article className="p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
              <h2 className="font-title text-title-lg text-light-on-surface mb-2">What you&apos;ll finish with</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                In the final session, show a draft your workflow produced. Explain where the answer came from, when it
                needs human review and what you changed after testing.
              </p>
            </article>
          </div>
        </div>
      </SectionShell>
    );
  }

  if (page === 'learning-approach') {
    const steps = [
      {
        step: '01',
        title: 'Choose a useful goal',
        detail: "Say what you want to do, who it's for and how you'll know it's working.",
      },
      {
        step: '02',
        title: 'Learn as you work',
        detail:
          'Use AI to explain an unfamiliar idea, compare approaches or produce a first draft. Decide what to use and why.',
      },
      {
        step: '03',
        title: 'Test it and improve it',
        detail:
          'Check the result against a source or a practical test. Use feedback to make a change you can explain.',
      },
    ];

    return (
      <SectionShell
        badge="Learning Approach"
        icon="psychology"
        title="How we teach"
        subtitle="We explain the concepts you need for the task and give you feedback while you work. You leave with an approach you can use again."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {steps.map((s) => (
            <article
              key={s.step}
              className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-3"
            >
              <span className="font-mono text-mono-md text-light-primary bg-soft-lavender px-3 py-1 rounded-full w-fit">
                Step {s.step}
              </span>
              <h2 className="font-title text-title-lg text-light-on-surface">{s.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{s.detail}</p>
            </article>
          ))}
        </div>
      </SectionShell>
    );
  }

  if (page === 'workshops') {
    const workshops = [
      {
        title: 'AI Automation Workshop (Free Event)',
        schedule: 'Sunday 20 December 2026 • 09:00–17:00',
        format: 'NovaDot office • 18B First Floor, Tithe Street, Leicester, LE5 4BN',
        image: professionalHeroImg,
        imageAlt: 'Learners collaborating at laptops in the Leicester AI workshop',
        description:
          'Learn what makes a task worth automating. Build a workflow that uses AI to find information in an FAQ with RAG and draft a reply you can review.',
      },
      {
        title: 'Training for Teams',
        schedule: 'Flexible dates • Leicester Studio or On-site',
        format: 'Tailored team workshop',
        image: workshopRagImg,
        imageAlt: 'Team mapping workflow steps and prompts during a collaborative workshop',
        description:
          'Tell us roughly how many people would take part and describe a task you would like to work through together.',
      },
    ];

    return (
      <SectionShell
        badge="Workshops"
        icon="event"
        title="Workshops in Leicester"
        subtitle="Practical, instructor-led sessions at the NovaDot office in Leicester."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {workshops.map((w) => (
            <article
              key={w.title}
              className="overflow-hidden rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden bg-soft-lavender">
                  <img src={w.image} alt={w.imageAlt} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 pb-4 flex flex-col gap-2">
                  <p className="font-label text-label-md text-light-primary">{w.schedule}</p>
                  <h2 className="font-title text-title-lg text-light-on-surface">{w.title}</h2>
                  <p className="font-label text-label-sm text-light-outline">{w.format}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-2">{w.description}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('book-workshop')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change"
                >
                  <span>Book your place</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('programmes')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-soft-lavender text-light-primary hover:bg-periwinkle-tint font-label text-label-md transition-colors duration-state-change ease-state-change"
                >
                  <span>See the programme</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    );
  }

  if (page === 'about-us') {
    return (
      <SectionShell
        badge="About Us"
        icon="groups"
        title="About AInstructor"
        subtitle="AInstructor is a subsidiary of NovaDot, delivering practical AI courses and Young Inventors Academy sessions in Leicester."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="overflow-hidden rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col">
            <div className="aspect-[16/9] w-full overflow-hidden bg-soft-lavender">
              <img
                src={workshopTeamImg}
                alt="Instructors and learners working together on laptops"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col gap-3">
              <h2 className="font-title text-title-lg text-light-on-surface">Goal-first AI education</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                We believe learners build lasting skill when they start with a real goal, learn concepts as they work,
                and test every output against sources or practical checks.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col">
            <div className="aspect-[16/9] w-full overflow-hidden bg-soft-lavender">
              <img
                src={workshopRagImg}
                alt="Collaborative AI workshop session at NovaDot in Leicester"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col gap-3">
              <h2 className="font-title text-title-lg text-light-on-surface">Part of NovaDot in Leicester</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Hosted at the NovaDot office (18B First Floor, Tithe Street, Leicester, LE5 4BN), our workshops serve
                professionals, students, teams, and young inventors across Leicester.
              </p>
            </div>
          </article>
        </div>
      </SectionShell>
    );
  }

  return (
    <SectionShell
      badge="Contact"
      icon="mail"
      title="Contact us"
      subtitle="Tell us what you'd like to learn or do with AI. You can also ask about the December workshop or the Young Inventors Academy."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-7 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
          {submitted ? (
            <div className="py-8 flex flex-col items-start gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-lavender text-light-primary font-label text-label-md">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check_circle
                </span>
                <span>Enquiry sent</span>
              </span>
              <h2 className="font-title text-title-lg text-light-on-surface">Thanks for getting in touch</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                We&apos;ll use your details to reply to your enquiry from hello@novadot.co.uk.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="flex flex-col gap-gutter-md"
            >
              <h2 className="font-title text-title-lg text-light-on-surface">Send an enquiry</h2>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1" htmlFor="pro-name">
                  Your name
                </label>
                <input
                  id="pro-name"
                  type="text"
                  required
                  placeholder="Alex Taylor"
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1" htmlFor="pro-email">
                  Email address
                </label>
                <input
                  id="pro-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1" htmlFor="pro-message">
                  How can we help?
                </label>
                <textarea
                  id="pro-message"
                  rows={4}
                  required
                  placeholder="Tell us what you'd like to be able to do, what you've tried so far and where you'd like help..."
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <p className="font-body text-label-sm text-light-outline">
                We&apos;ll use your details to reply to your enquiry.
              </p>
              <button
                type="submit"
                className="w-fit inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-sm"
              >
                <span>Send enquiry</span>
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3">
            <h2 className="font-title text-title-lg text-light-on-surface">Where to find us</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              NovaDot office
              <br />
              18B First Floor, Tithe Street
              <br />
              Leicester, LE5 4BN, United Kingdom
            </p>
            <a
              href="mailto:hello@novadot.co.uk"
              className="font-label text-label-md text-light-primary hover:underline w-fit"
            >
              hello@novadot.co.uk
            </a>
          </div>

          <div className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-3">
            <h2 className="font-title text-title-md text-light-on-surface">What to include</h2>
            <div className="font-body text-body-md text-light-on-surface-variant flex flex-col gap-2">
              <p>
                <strong className="text-light-on-surface">Course enquiries:</strong> Tell us what you&apos;d like to be
                able to do, what you&apos;ve tried so far and where you&apos;d like help.
              </p>
              <p>
                <strong className="text-light-on-surface">Training for teams:</strong> Tell us roughly how many people
                would take part and describe a task you&apos;d like to work through together.
              </p>
              <p>
                <strong className="text-light-on-surface">Existing workshop bookings:</strong> Use the email address you
                booked with and tell us what you need to change.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}
