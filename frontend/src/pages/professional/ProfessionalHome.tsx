import { useState } from 'react';
import professionalHeroImg from '../../assets/professional-hero.jpg';
import type { ProfessionalPage } from '../../types';

interface ProfessionalHomeProps {
  onNavigate?: (page: ProfessionalPage) => void;
}

interface GoalExample {
  id: string;
  label: string;
  heading: string;
  summary: string;
  checkNote: string;
  starterPrompt: string;
  sampleReply: string;
}

const GOAL_EXAMPLES: GoalExample[] = [
  {
    id: 'everyday',
    label: 'Organise daily life',
    heading: 'Make a weekly plan you can actually use.',
    summary: 'Ask AI to organise your appointments, tasks and priorities into a draft plan.',
    checkNote: 'Check the times against your calendar. Resolve overlaps and update the plan when something changes.',
    starterPrompt:
      'Help me plan a week around a Tuesday class, a Thursday assignment deadline and time for exercise. Leave two spare slots for changes.',
    sampleReply:
      'Monday: Deep work + 45m exercise. Tuesday: Class (evening) + light prep. Wednesday: Assignment draft (morning) + buffer slot. Thursday: Final review & submit deadline. Friday: Exercise + flexible catch-up slot.',
  },
  {
    id: 'work',
    label: 'Improve a task at work',
    heading: 'Turn meeting notes into a handover.',
    summary: 'Use AI to pull out decisions, open questions and tasks from a set of notes.',
    checkNote:
      'Compare the handover with the notes. Fix any missing actions and confirm who owns each one before sharing it.',
    starterPrompt:
      'Turn these meeting notes into a handover. Priya will send the draft on Thursday. The team will agree a review date at the next meeting.',
    sampleReply:
      'Handover Summary — Decisions: None recorded yet. Actions: Priya to send the draft on Thursday. Open Questions: Agree on a review date at the next meeting.',
  },
  {
    id: 'research',
    label: 'Research an idea',
    heading: 'Find out whether an idea is worth pursuing.',
    summary: 'Use AI to organise your research questions, compare sources and draft questions for interviews.',
    checkNote: 'Check the dates and claims in the sources. Use what real people tell you to decide what to test next.',
    starterPrompt:
      'I have an idea for a tool that helps volunteers schedule shifts. How can I find out whether the problem is worth solving?',
    sampleReply:
      '1) Interview 5 volunteer coordinators about how they currently handle last-minute shift swaps. 2) List the top 3 time-wasters they mention. 3) Test whether a simple shared calendar or reminder solves most of the friction before building.',
  },
  {
    id: 'prototype',
    label: 'Build a prototype',
    heading: 'Turn a sketch into something you can try.',
    summary: 'Pick one thing the prototype needs to do. Use AI to explore ways to build a simple first version.',
    checkNote: "Try the main task yourself. See where it works, where it breaks and what you'd change next.",
    starterPrompt: 'I sketched a tool for booking a room. What could I build and test as a first version?',
    sampleReply:
      'Start with one screen: pick a room, choose a date and time slot, and show a confirmation message. Skip user accounts and calendar sync for version one—test with 3 colleagues to see if the booking flow makes sense.',
  },
];

const METHOD_STEPS = [
  {
    number: '01',
    title: 'Choose a useful goal',
    description: "Say what you want to do, who it's for and how you'll know it's working.",
  },
  {
    number: '02',
    title: 'Learn as you work',
    description:
      'Use AI to explain an unfamiliar idea, compare approaches or produce a first draft. Decide what to use and why.',
  },
  {
    number: '03',
    title: 'Test it and improve it',
    description:
      'Check the result against a source or a practical test. Use feedback to make a change you can explain.',
  },
];

export function ProfessionalHome({ onNavigate }: ProfessionalHomeProps) {
  const [selectedGoalId, setSelectedGoalId] = useState<string>(GOAL_EXAMPLES[0].id);
  const [promptText, setPromptText] = useState<string>('');
  const [submittedReply, setSubmittedReply] = useState<{ user: string; reply: string } | null>(null);

  const activeGoal = GOAL_EXAMPLES.find((g) => g.id === selectedGoalId) ?? GOAL_EXAMPLES[0];

  function handleGoalSelect(goal: GoalExample) {
    setSelectedGoalId(goal.id);
    setSubmittedReply(null);
    if (promptText.trim() === '' || GOAL_EXAMPLES.some((g) => g.starterPrompt === promptText)) {
      setPromptText(goal.starterPrompt);
    }
  }

  function handlePromptSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = promptText.trim();
    if (!trimmed) return;
    setSubmittedReply({
      user: trimmed,
      reply: activeGoal.sampleReply,
    });
  }

  return (
    <main id="top" className="flex-1">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl pt-gutter-lg sm:pt-gutter-xl pb-gutter-lg">
        <div className="animate-fade-up relative overflow-hidden rounded-xl bg-gradient-to-br from-light-surface-container-lowest via-soft-lavender to-periwinkle-tint border border-light-outline-variant/60 p-gutter-lg sm:p-gutter-xl lg:p-section shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <button
                type="button"
                onClick={() => onNavigate?.('programmes')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-soft-lavender font-label text-label-md transition-colors duration-state-change ease-state-change shadow-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  school
                </span>
                <span>Practical AI courses in Leicester</span>
              </button>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Start with a goal. <span className="text-light-primary">Learn with AI.</span>
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                Learn the essentials as you work, use AI where it helps, and test the result for yourself. Practical AI
                courses in Leicester for individuals and teams.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate?.('workshops')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shadow-sm"
                >
                  <span>Explore the workshop</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate?.('learning-approach')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span>How we teach</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant/50 shadow-md bg-light-surface-container-lowest">
                <img
                  src={professionalHeroImg}
                  alt="An instructor helping learners at laptops in a bright Leicester workshop studio"
                  className="w-full h-80 lg:h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Workshop Banner (from ainstructor.com) */}
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-md">
        <div className="animate-fade-up rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm hover:shadow-md transition-shadow duration-state-change ease-state-change flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-soft-lavender text-light-primary font-label text-label-sm">
                Free event
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">
                Sunday 20 December 2026 • 09:00–17:00 • NovaDot office, Leicester
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              AI Automation Workshop — From AI foundations to RAG
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
              Learn what makes a task worth automating. Build a workflow that uses AI to find information and draft a
              reply you can review.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onNavigate?.('book-workshop')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-on-surface text-light-surface hover:opacity-90 font-label text-label-md transition-opacity duration-state-change ease-state-change"
            >
              <span>Book your place</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('programmes')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-soft-lavender font-label text-label-md transition-colors duration-state-change ease-state-change"
            >
              <span>See the programme</span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Goal & Prompt Explorer */}
      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-xl">
        <div className="flex flex-col gap-gutter-xs mb-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            What would you like to do?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Choose a goal and try a prompt. Each example includes something to check before using the result.
          </p>
        </div>

        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm">
          {/* Goal Choice Pills */}
          <div className="flex flex-wrap gap-gutter-sm pb-gutter-lg border-b border-light-outline-variant/60">
            {GOAL_EXAMPLES.map((goal) => {
              const isSelected = goal.id === activeGoal.id;
              return (
                <button
                  key={goal.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleGoalSelect(goal)}
                  className={
                    isSelected
                      ? 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change shadow-sm'
                      : 'px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-soft-lavender hover:text-light-primary font-label text-label-md transition-colors duration-state-change ease-state-change'
                  }
                >
                  {goal.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pt-gutter-lg">
            {/* Goal Context & What to Check */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                {activeGoal.label}
              </span>
              <h3 className="font-title text-headline-md text-light-on-surface">{activeGoal.heading}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{activeGoal.summary}</p>

              <div className="p-4 rounded-DEFAULT bg-soft-lavender/70 border border-light-outline-variant/60">
                <p className="font-label text-label-md text-light-primary mb-1">What to check</p>
                <p className="font-body text-body-md text-light-on-surface-variant">{activeGoal.checkNote}</p>
              </div>
            </div>

            {/* Interactive Prompt Preview */}
            <div className="lg:col-span-7">
              <form onSubmit={handlePromptSubmit} className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="goal-prompt" className="font-label text-label-md text-light-on-surface">
                    Try an AI prompt
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setPromptText(activeGoal.starterPrompt);
                      setSubmittedReply(null);
                    }}
                    className="font-label text-label-sm text-light-primary hover:underline"
                  >
                    Use sample prompt
                  </button>
                </div>

                <textarea
                  id="goal-prompt"
                  rows={3}
                  maxLength={400}
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder="Ask what you'd like help with"
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />

                <div className="flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change"
                  >
                    <span>Preview sample reply</span>
                  </button>
                  <span className="font-mono text-mono-md text-light-outline">
                    {promptText.length} of 400
                  </span>
                </div>

                {submittedReply && (
                  <div className="animate-fade-in mt-2 p-4 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2">
                    <p className="font-label text-label-sm text-light-primary">Sample reply</p>
                    <p className="font-body text-body-md text-light-on-surface">{submittedReply.reply}</p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* How We Teach Strip */}
      <section id="how-we-teach" className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl pb-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              How we teach
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
              We explain the concepts you need for the task and give you feedback while you work. You leave with an
              approach you can use again.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate?.('contact')}
            className="font-label text-label-md text-light-primary hover:underline w-fit"
          >
            Ask about learning with AI →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {METHOD_STEPS.map((step) => (
            <article
              key={step.number}
              className="h-full flex flex-col gap-3 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-state-change ease-state-change"
            >
              <span className="font-mono text-mono-md text-light-primary bg-soft-lavender px-3 py-1 rounded-full w-fit">
                Step {step.number}
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">{step.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{step.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
