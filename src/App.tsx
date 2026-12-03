import { FormEvent, useEffect, useRef, useState } from 'react';
import { InteractiveModals, ModalKind } from './components/InteractiveModals';
import { ResilientImage } from './components/ResilientImage';
import { IMAGES } from './data/platformData';

const TARGET_DATE_MS = new Date('2027-04-15T09:00:00+05:30').getTime();

function getCountdownParts(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return {
    days: String(days),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdownParts(TARGET_DATE_MS));
  const [activeModal, setActiveModal] = useState<ModalKind>(null);

  // Contact form state
  const [studentName, setStudentName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(TARGET_DATE_MS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handlePrefillContact = (topicMessage: string) => {
    setActiveModal(null);
    setFormSubmitted(false);
    setFormError('');
    setMessage(topicMessage);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      messageInputRef.current?.focus();
    }, 350);
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = studentName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and stream question.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setFormSubmitted(true);
    setStudentName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Sticky Navbar (Solid Dark Slate, No Glassmorphism) */}
      <header className="sticky top-0 z-40 border-b border-outline bg-surface-low">
        <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg py-3 sm:py-gutter-md flex items-center justify-between gap-gutter-sm sm:gap-gutter-md">
          <a
            href="#top"
            className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal rounded-md shrink-0"
          >
            <ResilientImage
              src={IMAGES.logoNavbar}
              alt="MHTCET Unlocked emblem"
              fallbackTitle="MHTCET"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-md object-cover border border-outline shrink-0"
            />
            <span className="flex flex-col">
              <span className="font-headline text-title-md text-on-surface leading-none whitespace-nowrap">
                MHTCET <span className="text-orange">Unlocked</span>
              </span>
              <span className="font-label text-label-sm text-teal whitespace-nowrap">Target 2027</span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
            <a
              href="#about"
              className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#resources"
              className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors whitespace-nowrap shrink-0"
            >
              Resources
            </a>
            <a
              href="#counselling"
              className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors whitespace-nowrap shrink-0"
            >
              Counselling
            </a>
            <a
              href="#blog"
              className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors whitespace-nowrap shrink-0"
            >
              Blog
            </a>
            <a
              href="#contact"
              className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="#resources"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-orange text-on-orange px-3.5 py-2 sm:px-6 sm:py-3 font-label text-label-sm sm:text-label-lg transition-colors hover:bg-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal whitespace-nowrap shrink-0"
            >
              Start Prep
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-card text-on-surface border border-outline transition-colors hover:bg-surface-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-outline bg-surface-low px-4 py-gutter-md"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[
                { label: 'About', href: '#about' },
                { label: 'Resources', href: '#resources' },
                { label: 'Counselling', href: '#counselling' },
                { label: 'Blog', href: '#blog' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Asymmetric Hero Section */}
        <section className="border-b border-outline bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg py-gutter-xl lg:py-section">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-x-gutter-xl lg:gap-y-gutter-lg items-start">
              {/* Intro Block (Top-left on desktop, 1st on mobile) */}
              <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 flex flex-col items-start gap-gutter-md lg:gap-gutter-lg">
                <span className="inline-flex items-center gap-2 rounded-sm bg-teal-dark text-teal px-3 py-1 font-label text-label-sm uppercase">
                  Maharashtra HSC &amp; MHT-CET 2027
                </span>

                <div className="flex flex-col gap-gutter-sm">
                  <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-surface text-balance">
                    MHTCET <span className="text-orange">Unlocked</span>
                  </h1>
                  <p className="font-body text-body-lg text-on-surface-variant max-w-xl text-pretty">
                    Structured 12th Boards, MHT-CET 2027 strategy, and CAP counselling for Maharashtra students.
                  </p>
                </div>
              </div>

              {/* Brand Logo Frame (Right col on desktop, 2nd on mobile matching Mobile.html) */}
              <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center flex justify-center lg:justify-end">
                <div className="w-full max-w-md rounded-xl bg-surface-low border border-outline p-gutter-md sm:p-gutter-lg flex flex-col items-center gap-gutter-md">
                  <ResilientImage
                    src={IMAGES.logoHeroDesktop}
                    alt="MHTCET Unlocked official logo"
                    fallbackTitle="MHTCET Unlocked 2027"
                    className="w-56 h-56 sm:w-full sm:max-w-xs sm:aspect-square object-contain rounded-lg"
                  />
                  <div className="w-full pt-gutter-sm border-t border-outline flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Maharashtra State Board + CET
                    </span>
                    <span className="font-label text-label-sm text-teal whitespace-nowrap">
                      2027 Edition
                    </span>
                  </div>
                </div>
              </div>

              {/* Countdown + Hero CTAs (Bottom-left on desktop, 3rd on mobile) */}
              <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 flex flex-col items-start gap-gutter-lg">
                {/* Countdown to MHT-CET 2027 */}
                <div className="w-full max-w-xl rounded-lg bg-surface-low border border-outline p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-[20px] text-teal" aria-hidden="true">
                        timer
                      </span>
                      <span className="font-label text-label-lg text-on-surface">
                        Countdown to MHT-CET 2027
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-teal">15 Apr 2027</span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 sm:gap-gutter-md" aria-live="polite">
                    <div className="rounded-md bg-surface-card border border-outline py-2.5 px-1 sm:p-3 text-center flex flex-col gap-0.5 sm:gap-1">
                      <span className="font-mono text-mono-md sm:text-mono-lg text-teal tabular-nums">
                        {countdown.days}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant">Days</span>
                    </div>
                    <div className="rounded-md bg-surface-card border border-outline py-2.5 px-1 sm:p-3 text-center flex flex-col gap-0.5 sm:gap-1">
                      <span className="font-mono text-mono-md sm:text-mono-lg text-on-surface tabular-nums">
                        {countdown.hours}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant">Hours</span>
                    </div>
                    <div className="rounded-md bg-surface-card border border-outline py-2.5 px-1 sm:p-3 text-center flex flex-col gap-0.5 sm:gap-1">
                      <span className="font-mono text-mono-md sm:text-mono-lg text-on-surface tabular-nums">
                        {countdown.mins}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant">Mins</span>
                    </div>
                    <div className="rounded-md bg-surface-card border border-outline py-2.5 px-1 sm:p-3 text-center flex flex-col gap-0.5 sm:gap-1">
                      <span className="font-mono text-mono-md sm:text-mono-lg text-orange tabular-nums">
                        {countdown.secs}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant">Secs</span>
                    </div>
                  </div>
                </div>

                {/* Hero CTAs */}
                <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-1">
                  <a
                    href="#resources"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-orange text-on-orange px-6 py-3.5 sm:py-3 font-label text-label-lg transition-colors hover:bg-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      rocket_launch
                    </span>
                    <span>Explore Study Resources</span>
                  </a>

                  <a
                    href="#counselling"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-surface-card text-teal border border-teal px-6 py-3.5 sm:py-3 font-label text-label-lg transition-colors hover:bg-surface-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal whitespace-nowrap"
                  >
                    <span>Admission Counselling</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section (Asymmetric 4/8 Split) */}
        <section id="about" className="py-12 lg:py-section border-b border-outline bg-surface-low">
          <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
              <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-teal uppercase">About the Platform</span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  Clarity Over Coaching Noise.
                </h2>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
                <p className="font-body text-body-lg text-on-surface text-pretty">
                  Balancing 12th HSC Boards and MHT-CET takes a practical plan, not endless scattered PDFs. MHTCET Unlocked 2027 gives Maharashtra PCM and PCB students one clear system from syllabus start to college admission.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <article className="rounded-lg bg-surface-card border border-outline p-gutter-md sm:p-gutter-lg flex flex-col gap-2">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-[22px] text-teal" aria-hidden="true">
                        menu_book
                      </span>
                      <h3 className="font-headline text-title-md text-on-surface">HSC Textbook First</h3>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Every concept starts with the Maharashtra State Board textbook so Board answers and CET MCQs reinforce each other.
                    </p>
                  </article>

                  <article className="rounded-lg bg-surface-card border border-outline p-gutter-md sm:p-gutter-lg flex flex-col gap-2">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-[22px] text-orange" aria-hidden="true">
                        route
                      </span>
                      <h3 className="font-headline text-title-md text-on-surface">End-to-End Guidance</h3>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      From daily chapter scheduling in Class 12 to CAP option-form strategy after results, every stage is covered.
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Resources Section (Asymmetric 5/7 Split) */}
        <section id="resources" className="py-12 lg:py-section border-b border-outline bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-sm text-teal uppercase">Resources</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Focused Prep Tracks
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-stretch">
              {/* Lead Card (5 cols): MHT-CET Strategy */}
              <article className="lg:col-span-5 rounded-lg bg-surface-card border border-teal/60 p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-teal-dark text-teal">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        target
                      </span>
                    </span>
                    <span className="font-label text-label-sm text-teal uppercase">Core Track</span>
                  </div>
                  <header className="flex flex-col gap-1">
                    <h3 className="font-headline text-title-lg text-on-surface">MHT-CET Strategy</h3>
                    <p className="font-body text-body-sm text-teal">
                      80% Class 12 + 20% Class 11 Weightage
                    </p>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Chapter-by-chapter priority lists, 90-minute paper-attempting order for PCM and PCB, and mock test analysis templates.
                  </p>
                </div>
                <footer className="pt-4 border-t border-outline">
                  <button
                    type="button"
                    onClick={() => setActiveModal('cet-strategy')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-orange text-on-orange px-6 py-3 font-label text-label-lg transition-colors hover:bg-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal whitespace-nowrap"
                  >
                    <span>Get CET Strategy</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>

              {/* Right Stack (7 cols): Boards Strategy + Study Material */}
              <div className="lg:col-span-7 flex flex-col gap-gutter-md lg:gap-gutter-lg">
                <article className="flex-1 rounded-lg bg-surface-card border border-outline p-gutter-lg flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-[22px] text-teal" aria-hidden="true">
                        edit_note
                      </span>
                      <h3 className="font-headline text-title-lg text-on-surface">12th Boards Strategy</h3>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      HSC paper presentation rules, high-scoring derivation checklists, and practical exam prep so you clear eligibility criteria comfortably.
                    </p>
                  </div>
                  <footer>
                    <button
                      type="button"
                      onClick={() => setActiveModal('boards-strategy')}
                      className="inline-flex items-center gap-2 font-label text-label-lg text-teal hover:text-orange transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal rounded-sm"
                    >
                      <span>View Boards Plan</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </article>

                <article className="flex-1 rounded-lg bg-surface-card border border-outline p-gutter-lg flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-[22px] text-orange" aria-hidden="true">
                        folder_zip
                      </span>
                      <h3 className="font-headline text-title-lg text-on-surface">Study Material</h3>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Organized chapter-wise formula sheets, recent MHT-CET shift PYQs, and concise HSC revision notes.
                    </p>
                  </div>
                  <footer>
                    <button
                      type="button"
                      onClick={() => setActiveModal('study-vault')}
                      className="inline-flex items-center gap-2 font-label text-label-lg text-teal hover:text-orange transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal rounded-sm"
                    >
                      <span>Access Study Vault</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Admission Counselling Program */}
        <section id="counselling" className="py-12 lg:py-section border-b border-outline bg-surface-low">
          <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg">
            <div className="rounded-xl bg-surface-card border border-outline border-l-4 border-l-teal p-gutter-lg sm:p-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
                <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md">
                  <span className="font-label text-label-sm text-teal uppercase">CAP Rounds 1, 2 &amp; 3</span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                    Admission Counselling Program
                  </h2>
                  <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                    Make confident Maharashtra engineering and pharmacy seat choices with structured CAP option-form guidance and document checks.
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-gutter-sm w-full pt-1">
                    {[
                      'Custom Preference List',
                      'TFWS & EWS Guidance',
                      'Document Verification',
                      'Spot & ILS Round Alerts',
                    ].map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-2 font-body text-body-md text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[20px] text-teal shrink-0" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="w-full sm:w-auto pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveModal('counselling')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-orange text-on-orange px-6 py-3.5 sm:py-3 font-label text-label-lg transition-colors hover:bg-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal whitespace-nowrap"
                    >
                      <span>Join Counselling Program</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                  <div className="rounded-lg bg-surface-low border border-outline p-gutter-md sm:p-gutter-lg flex flex-col gap-2">
                    <span className="font-label text-label-sm text-teal uppercase">Target Institutes</span>
                    <p className="font-headline text-title-md text-on-surface">
                      COEP • VJTI • PICT • SPIT • ICT Mumbai
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Branch-vs-college comparison tailored to your percentile range and home university quota.
                    </p>
                  </div>

                  <div className="hidden lg:flex rounded-lg bg-surface-low border border-outline p-gutter-lg flex-col gap-2">
                    <span className="font-label text-label-sm text-orange uppercase">
                      Parent &amp; Student Support
                    </span>
                    <p className="font-headline text-title-md text-on-surface">1-on-1 Doubt Resolution</p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Clear guidance on Freeze, Betterment, and Float decisions before every CAP deadline.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Preview (2 Cards) */}
        <section id="blog" className="py-12 lg:py-section border-b border-outline bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-teal uppercase">Editorial</span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  Latest Study Guides
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handlePrefillContact('Topic Request: Would like a guide on ')}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 font-label text-label-lg text-teal hover:text-orange transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal rounded-sm"
              >
                <span>Request a Topic</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg items-stretch">
              {/* Blog Card 1 */}
              <button
                type="button"
                onClick={() => setActiveModal('guide-cet')}
                className="text-left h-full group rounded-lg bg-surface-card border border-outline overflow-hidden flex flex-col transition-colors hover:border-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
              >
                <ResilientImage
                  src={IMAGES.blogCetStrategy}
                  alt="Target bullseye and study blocks representing MHT-CET 2027 high-weightage strategy"
                  fallbackTitle="MHT-CET 2027 High-Weightage Strategy"
                  fallbackIcon="target"
                  className="w-full h-44 sm:h-52 object-cover border-b border-outline"
                />
                <div className="p-gutter-md sm:p-gutter-lg flex flex-col justify-between flex-1 gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="rounded-sm bg-teal-dark text-teal px-2.5 py-0.5 font-label text-label-sm">
                        MHT-CET
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">6 min read</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface group-hover:text-teal transition-colors">
                      High-Weightage Chapters for MHT-CET 2027 (PCM)
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Prioritize Vectors, Integration, Thermodynamics, and Electrostatics first to build early momentum.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-teal">
                    <span>Read Guide</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </button>

              {/* Blog Card 2 */}
              <button
                type="button"
                onClick={() => setActiveModal('guide-boards')}
                className="text-left h-full group rounded-lg bg-surface-card border border-outline overflow-hidden flex flex-col transition-colors hover:border-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
              >
                <ResilientImage
                  src={IMAGES.blogBoardsBalance}
                  alt="Balanced geometric scales holding a textbook and exam sheet for HSC Boards and CET prep"
                  fallbackTitle="Balancing HSC Boards & MHT-CET"
                  fallbackIcon="balance"
                  className="w-full h-44 sm:h-52 object-cover border-b border-outline"
                />
                <div className="p-gutter-md sm:p-gutter-lg flex flex-col justify-between flex-1 gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="rounded-sm bg-orange text-on-orange px-2.5 py-0.5 font-label text-label-sm">
                        12th Boards
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">5 min read</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface group-hover:text-teal transition-colors">
                      Balancing HSC 12th Boards &amp; MHT-CET Daily
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      A realistic after-college timetable pairing State Board derivations with focused MCQ practice.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-teal">
                    <span>Read Guide</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Social Links (YouTube & Instagram) */}
        <section aria-label="Social media channels" className="py-12 lg:py-gutter-xl border-b border-outline bg-surface-low">
          <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-center">
            <div className="lg:col-span-4 flex flex-col gap-1 sm:gap-2">
              <span className="font-label text-label-sm text-teal uppercase">Community</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Follow Daily Updates
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-surface-card border border-outline p-gutter-md sm:p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors hover:border-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
              >
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-md bg-error-bg text-error-ink shrink-0">
                    <span className="material-symbols-outlined text-[24px] sm:text-[26px]" aria-hidden="true">
                      play_circle
                    </span>
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-headline text-title-md text-on-surface">YouTube</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">@MHTCETUnlocked</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[20px] text-teal shrink-0" aria-hidden="true">
                  open_in_new
                </span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-surface-card border border-outline p-gutter-md sm:p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors hover:border-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
              >
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-md bg-teal-dark text-teal shrink-0">
                    <span className="material-symbols-outlined text-[24px] sm:text-[26px]" aria-hidden="true">
                      photo_camera
                    </span>
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-headline text-title-md text-on-surface">Instagram</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">@mhtcet.unlocked</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[20px] text-teal shrink-0" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-12 lg:py-section bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-sm sm:gap-gutter-md">
                <span className="font-label text-label-sm text-teal uppercase">Contact</span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  Questions About 2027 Prep?
                </h2>
                <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty">
                  Write to us about Boards strategy, MHT-CET study material, or the Admission Counselling Program.
                </p>

                <div className="flex flex-col gap-gutter-sm pt-2">
                  <a
                    href="mailto:hello@mhtcetunlocked.in"
                    className="inline-flex items-center gap-gutter-sm text-on-surface-variant hover:text-teal transition-colors w-fit"
                  >
                    <span className="material-symbols-outlined text-[20px] text-teal" aria-hidden="true">
                      mail
                    </span>
                    <span className="font-body text-body-md">hello@mhtcetunlocked.in</span>
                  </a>
                  <div className="flex items-center gap-gutter-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-[20px] text-teal" aria-hidden="true">
                      location_on
                    </span>
                    <span className="font-body text-body-md">Pune, Maharashtra</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  id="contact-form"
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="rounded-lg bg-surface-card border border-outline p-gutter-md sm:p-gutter-xl flex flex-col gap-gutter-md"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-2">
                      <span className="font-label text-label-lg text-on-surface">Student Name</span>
                      <input
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          if (formSubmitted) setFormSubmitted(false);
                        }}
                        placeholder="e.g., Aarav Deshmukh"
                        className="w-full rounded-md bg-surface-low border border-outline text-on-surface placeholder:text-on-surface-variant px-3.5 sm:px-4 py-3 font-body text-body-md focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-label text-label-lg text-on-surface">Email Address</span>
                      <div className="relative flex items-center">
                        <span
                          aria-hidden="true"
                          className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-3.5 pointer-events-none"
                        >
                          mail
                        </span>
                        <input
                          type="email"
                          required
                          inputMode="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (formSubmitted) setFormSubmitted(false);
                          }}
                          placeholder="aarav@student.in"
                          className="w-full rounded-md bg-surface-low border border-outline text-on-surface placeholder:text-on-surface-variant pl-11 pr-4 py-3 font-body text-body-md focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                        />
                      </div>
                    </label>
                  </div>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-on-surface">Stream &amp; Message</span>
                    <textarea
                      ref={messageInputRef}
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (formSubmitted) setFormSubmitted(false);
                      }}
                      placeholder="Share your stream (PCM / PCB) and question..."
                      className="w-full rounded-md bg-surface-low border border-outline text-on-surface placeholder:text-on-surface-variant px-3.5 sm:px-4 py-3 font-body text-body-md focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                    />
                  </label>

                  {formError && (
                    <p role="alert" className="font-label text-label-sm text-error-ink bg-error-bg px-3 py-2 rounded-sm">
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-orange text-on-orange px-6 py-3.5 sm:py-3 font-label text-label-lg transition-colors hover:bg-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal whitespace-nowrap"
                    >
                      <span>Send Message</span>
                    </button>

                    {formSubmitted && (
                      <p role="status" className="font-label text-label-lg text-teal">
                        Message received! We will get back to you soon.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-low border-t border-outline py-gutter-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg flex flex-col gap-gutter-md sm:gap-gutter-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md sm:gap-gutter-lg">
            <div className="flex flex-col gap-1 max-w-sm">
              <span className="font-headline text-title-lg text-on-surface">
                MHTCET <span className="text-orange">Unlocked</span> 2027
              </span>
              <p className="font-body text-body-sm text-on-surface-variant">
                Maharashtra 12th HSC Boards, MHT-CET &amp; CAP Counselling.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md sm:gap-gutter-lg">
              <a
                href="#about"
                className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors"
              >
                About
              </a>
              <a
                href="#resources"
                className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors"
              >
                Resources
              </a>
              <a
                href="#counselling"
                className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors"
              >
                Counselling
              </a>
              <a
                href="#blog"
                className="font-label text-label-lg text-on-surface-variant hover:text-teal transition-colors"
              >
                Blog
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-teal hover:text-orange transition-colors"
              >
                YouTube
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-teal hover:text-orange transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="pt-gutter-md border-t border-outline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <p className="font-body text-body-sm text-on-surface-variant">
              © 2027 MHTCET Unlocked. Built for Maharashtra students.
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              PCM • PCB • HSC Boards • CAP Counselling
            </p>
          </div>
        </div>
      </footer>

      <InteractiveModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onPrefillContact={handlePrefillContact}
      />
    </div>
  );
}
