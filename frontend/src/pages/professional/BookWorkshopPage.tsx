import { useState } from 'react';
import professionalHeroImg from '../../assets/professional-hero.jpg';
import type { ProfessionalPage } from '../../types';

interface BookWorkshopPageProps {
  onNavigate: (page: ProfessionalPage) => void;
}

export function BookWorkshopPage({ onNavigate }: BookWorkshopPageProps) {
  const [step, setStep] = useState<'intro' | 'form' | 'confirmed'>('intro');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStep('confirmed');
  }

  function handleReset() {
    setName('');
    setEmail('');
    setPhone('');
    setStep('intro');
  }

  return (
    <main id="top" className="flex-1 flex items-center">
      <section className="w-full max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-lg sm:py-gutter-xl">
        <div className="animate-fade-up overflow-hidden rounded-xl shadow-2xl grid grid-cols-1 lg:grid-cols-2 min-h-[520px] bg-cosmic-indigo">
          {/* Left Panel: Booking Card */}
          <div className="bg-gradient-to-br from-cosmic-indigo via-cosmic-violet to-dark-secondary-container p-gutter-lg sm:p-gutter-xl lg:p-section flex items-center justify-center">
            <div className="w-full max-w-md rounded-md border border-white/15 bg-white/[0.04] backdrop-blur-sm p-gutter-lg sm:p-gutter-xl">
              {step === 'intro' && (
                <div className="flex flex-col items-start gap-gutter-md">
                  <h1 className="font-display text-headline-lg text-white tracking-tight">
                    Book your place
                  </h1>
                  <p className="font-body text-body-md text-white/80 leading-relaxed">
                    Register one attendee at a time. We&apos;ll ask for your name, email address and phone number.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-DEFAULT bg-[#C7F22E] hover:bg-[#D4F755] text-[#11131B] font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F22E]"
                  >
                    Start booking
                  </button>
                </div>
              )}

              {step === 'form' && (
                <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-2">
                    <h1 className="font-display text-headline-md text-white">Attendee details</h1>
                    <button
                      type="button"
                      onClick={() => setStep('intro')}
                      className="font-label text-label-sm text-white/70 hover:text-white"
                    >
                      Back
                    </button>
                  </div>

                  <div>
                    <label htmlFor="booking-name" className="block font-label text-label-sm text-white/85 mb-1">
                      Full name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Taylor"
                      className="w-full rounded-DEFAULT border border-white/20 bg-white/10 px-4 py-2.5 font-body text-body-md text-white placeholder:text-white/40 focus:border-[#C7F22E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-email" className="block font-label text-label-sm text-white/85 mb-1">
                      Email address
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full rounded-DEFAULT border border-white/20 bg-white/10 px-4 py-2.5 font-body text-body-md text-white placeholder:text-white/40 focus:border-[#C7F22E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className="block font-label text-label-sm text-white/85 mb-1">
                      Phone number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 7700 900123"
                      className="w-full rounded-DEFAULT border border-white/20 bg-white/10 px-4 py-2.5 font-body text-body-md text-white placeholder:text-white/40 focus:border-[#C7F22E] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full inline-flex items-center justify-center px-6 py-3 rounded-DEFAULT bg-[#C7F22E] hover:bg-[#D4F755] text-[#11131B] font-label text-label-lg transition-colors duration-state-change ease-state-change shadow-md"
                  >
                    Confirm booking
                  </button>
                </form>
              )}

              {step === 'confirmed' && (
                <div className="flex flex-col items-start gap-gutter-md">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F22E] text-[#11131B] font-label text-label-sm">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Place reserved</span>
                  </span>
                  <h1 className="font-display text-headline-md text-white">You&apos;re booked, {name}</h1>
                  <p className="font-body text-body-md text-white/80">
                    We&apos;ve registered <strong className="text-white">{email}</strong> ({phone}) for the AI
                    Automation Workshop on Sunday 20 December 2026.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-1 inline-flex items-center justify-center px-5 py-2.5 rounded-DEFAULT bg-white/10 hover:bg-white/20 text-white border border-white/20 font-label text-label-md transition-colors duration-state-change ease-state-change"
                  >
                    Book another attendee
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Event Photo & Details */}
          <div className="relative min-h-[360px] lg:min-h-full flex flex-col justify-end p-gutter-lg sm:p-gutter-xl lg:p-section overflow-hidden">
            <img
              src={professionalHeroImg}
              alt="Participants collaborating during the AI Automation Workshop in Leicester"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0C0E16]/95 via-[#0C0E16]/65 to-[#0C0E16]/25"
            />

            <div className="relative z-10 flex flex-col items-start gap-3">
              <span className="px-3 py-1 rounded-sm bg-[#C7F22E] text-[#11131B] font-label text-label-sm">
                Free event
              </span>

              <h2 className="font-display text-display-lg-mobile sm:text-headline-lg text-white leading-tight">
                AI Automation Workshop
              </h2>

              <p className="font-label text-label-lg text-white/95">
                Sunday 20 December 2026 · 09:00–17:00
              </p>

              <p className="font-body text-body-md text-white/85 max-w-md">
                NovaDot office, 18B First Floor, Tithe Street, Leicester, LE5 4BN, United Kingdom
              </p>

              <div className="flex flex-wrap items-center gap-gutter-lg pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=18B+Tithe+Street+Leicester+LE5+4BN+United+Kingdom"
                  target="_blank"
                  rel="noreferrer"
                  className="font-label text-label-md text-[#C7F22E] hover:underline"
                >
                  Get directions
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('programmes')}
                  className="font-label text-label-md text-[#C7F22E] hover:underline"
                >
                  View programme
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
