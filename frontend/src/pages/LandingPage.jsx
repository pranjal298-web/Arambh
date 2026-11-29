import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  HeartHandshake,
  LockKeyhole,
  Mic,
  Radar,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar as RadarShape,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';
import Logo from '../components/Logo';
import DemoButton from '../components/DemoButton';
import { useAuth } from '../context/AuthContext';

const radarData = [
  { skill: 'Crisis', score: 95 },
  { skill: 'Leadership', score: 90 },
  { skill: 'Adaptability', score: 92 },
  { skill: 'Resources', score: 88 },
  { skill: 'Execution', score: 91 },
];

const hubs = [
  {
    icon: UserRound,
    number: '01',
    title: 'Profile, Translator & Security',
    description:
      'Turn service experience into a credible civilian profile with voice capture, redaction review and a resume you explicitly approve.',
    features: ['Voice-to-resume', 'Redaction review', 'Skill translation', 'Credential wallet'],
    path: '/app/profile',
  },
  {
    icon: GraduationCap,
    number: '02',
    title: 'Career Growth & Prep',
    description:
      'Practise the language of civilian hiring, compare certification ROI and move through a 30-60-90 day plan.',
    features: ['STAR builder', 'Mock interviewer', 'ROI calculators', 'Mentorship'],
    path: '/app/career',
  },
  {
    icon: HeartHandshake,
    number: '03',
    title: 'Family & Community',
    description:
      'Share only what you choose with your family, explore relocation support and find flexible opportunities for spouses.',
    features: ['Consent controls', 'City guides', 'Buddy network', 'Spouse upskilling'],
    path: '/app/family',
  },
  {
    icon: BriefcaseBusiness,
    number: '04',
    title: 'Employer Portal',
    description:
      'Help recruiters translate job descriptions, discover consented veteran profiles and run a transparent hiring pipeline.',
    features: ['Reverse JD translator', 'Candidate discovery', 'Pipeline tracking', 'Impact analytics'],
    path: '/app/employer',
  },
];

const features = [
  { icon: Mic, title: 'Voice-to-resume', text: 'Speak naturally, edit the transcript, save a private draft.' },
  { icon: ScanSearch, title: 'Redaction review', text: 'Flag demo-sensitive phrases before anything is shared.' },
  { icon: FileText, title: 'Resume builder', text: 'Structure experience, preview and download a PDF.' },
  { icon: Sparkles, title: 'LinkedIn optimizer', text: 'Generate a headline, About section and summary locally.' },
  { icon: Radar, title: 'Skills radar', text: 'See and edit five transferable leadership dimensions.' },
  { icon: Wallet, title: 'Credential wallet', text: 'Organise simulated credentials with clear labels.' },
  { icon: Target, title: 'STAR stories', text: 'Turn experience into a clear Situation–Task–Action–Result story.' },
  { icon: Compass, title: 'Transition roadmap', text: 'A 30-60-90 day plan with saved progress.' },
  { icon: ClipboardCheck, title: 'Scenario practice', text: 'Work through realistic corporate workplace decisions.' },
  { icon: BarChart3, title: 'ROI calculators', text: 'Estimate certification payback and salary equivalency.' },
  { icon: Users, title: 'Mentorship', text: 'Browse fictional mentors and submit a demo request.' },
  { icon: LockKeyhole, title: 'Consent-first family view', text: 'Backend-enforced sharing toggles, off by default.' },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo size="md" to="/" />
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex" aria-label="Landing navigation">
            <a href="#platform" className="transition hover:text-navy-900">Platform</a>
            <a href="#how-it-works" className="transition hover:text-navy-900">How it works</a>
            <a href="#security" className="transition hover:text-navy-900">Security</a>
            <a href="#demo" className="transition hover:text-navy-900">Demo</a>
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <DemoButton role="VETERAN" variant="header" />
            </div>
            {isAuthenticated ? (
              <Link to="/app" className="btn-primary btn-sm sm:px-4 sm:py-2.5">
                Open dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden text-sm font-semibold text-slate-600 transition hover:text-navy-900 sm:block">
                  Sign in
                </Link>
                <Link to="/register" className="btn-primary btn-sm sm:px-4 sm:py-2.5">
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-navy-900 text-white">
          <div className="absolute inset-0 subtle-grid opacity-[0.18]" aria-hidden="true" />
          <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
          <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-24 lg:pt-24">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Pune Hacks 2026 · Full-stack demo build
              </div>
              <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Service built your skills.
                <span className="mt-2 block text-amber-400">Now build what’s next.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Arambh translates military experience into civilian opportunity — with a resume you approve, skills employers
                understand, mentors who have made the move, and family support you control.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to={isAuthenticated ? '/app' : '/register'} className="btn-amber px-5 py-3 text-sm">
                  {isAuthenticated ? 'Continue your transition' : 'Create your profile'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <DemoButton role="VETERAN" variant="hero" />
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Consent-first</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-amber-400" /> No paid API required</span>
                <span className="inline-flex items-center gap-1.5"><LockKeyhole className="h-4 w-4 text-slate-300" /> Fictional demo data only</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-amber-400/15 via-transparent to-sky-400/10 blur-xl" aria-hidden="true" />
              <div className="relative rounded-[1.6rem] border border-white/10 bg-white/[0.07] p-3 shadow-2xl backdrop-blur-sm sm:p-4">
                <div className="rounded-2xl bg-white p-5 text-navy-900 shadow-xl sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-slate-700 font-display text-sm font-bold text-white">
                        AS
                      </div>
                      <div>
                        <p className="font-display text-base font-bold">Major Arjun Singh</p>
                        <p className="text-xs text-slate-500">Operations & Program Leader · Pune</p>
                      </div>
                    </div>
                    <span className="badge-green">Demo published</span>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {[
                      { label: 'Profile', value: '92%' },
                      { label: 'Skills', value: '5' },
                      { label: 'Roles', value: '4' },
                    ].map((item) => (
                      <div key={item.label} className="rounded-xl bg-slate-50 px-3 py-2.5 ring-1 ring-slate-100">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{item.label}</p>
                        <p className="mt-0.5 font-display text-lg font-bold">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_0.9fr]">
                    <div className="rounded-xl border border-slate-100 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600">Translation preview</p>
                      <div className="mt-2 space-y-2">
                        {[
                          ['Mission Planning', 'Project Planning'],
                          ['Team Leadership', 'People Management'],
                          ['Logistics Coordination', 'Supply Chain Mgmt.'],
                        ].map(([from, to]) => (
                          <div key={from} className="flex items-center gap-1.5 text-[11px]">
                            <span className="min-w-0 flex-1 truncate text-slate-500 line-through">{from}</span>
                            <ArrowRight className="h-3 w-3 shrink-0 text-amber-500" />
                            <span className="min-w-0 flex-1 truncate font-semibold text-navy-900">{to}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="h-[132px] rounded-xl border border-slate-100 p-1">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={radarData} outerRadius="66%">
                          <PolarGrid stroke="#E2E8F0" />
                          <PolarAngleAxis dataKey="skill" tick={{ fill: '#64748B', fontSize: 8 }} />
                          <RadarShape dataKey="score" stroke="#D97706" fill="#D97706" fillOpacity={0.22} strokeWidth={1.5} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2.5 ring-1 ring-emerald-100">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800">
                      <BadgeCheck className="h-4 w-4" /> Reviewed & approved before publishing
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Consent on</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-3 hidden rounded-xl border border-white/10 bg-navy-800/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">Family sharing</p>
                <p className="mt-0.5 text-xs text-slate-300">All controls off by default</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
            {[
              ['18 working features', 'Across four connected hubs — not a static landing page.'],
              ['Consent enforced server-side', 'Recruiters only see profiles a veteran has published.'],
              ['Built for the demo', 'Seed data, one-click access and clearly labelled simulations.'],
            ].map(([title, copy]) => (
              <div key={title} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <p className="text-sm font-semibold text-navy-900">{title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-500">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="platform" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-label">The problem is translation, not talent</p>
            <h2 className="section-title mt-2 text-3xl sm:text-4xl">
              Military experience is valuable. The civilian job market just doesn’t speak the same language.
            </h2>
            <p className="section-copy">
              Veterans have led teams, managed scarce resources and delivered under pressure. Arambh helps them tell that story
              credibly — and helps employers see the evidence without asking for information that should never be shared.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {hubs.map((hub) => (
              <div key={hub.number} className="card card-hover flex flex-col p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <hub.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-slate-300">{hub.number}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy-900">{hub.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{hub.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {hub.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="h-1 w-1 rounded-full bg-amber-500" /> {feature}
                    </li>
                  ))}
                </ul>
                <Link to={isAuthenticated ? hub.path : '/login'} className="btn-ghost btn-sm mt-5 self-start px-0 text-amber-700 hover:bg-transparent hover:text-amber-800">
                  Explore this hub <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="section-label">One workspace, eighteen features</p>
                <h2 className="section-title mt-2">Everything a transition actually needs.</h2>
                <p className="section-copy">
                  No dead buttons. Each feature is connected to a working local API and database, with clear labels where
                  content is simulated.
                </p>
              </div>
              <DemoButton role="VETERAN" variant="header" className="shrink-0" />
            </div>
            <div className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-100">
                    <feature.icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">{feature.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-500">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="section-label">A clear beginning</p>
              <h2 className="section-title mt-2">Three steps. Your pace. Your approval.</h2>
              <p className="section-copy">
                Arambh is designed around user control. Nothing is published automatically, and family sharing starts off.
              </p>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <p className="text-sm font-semibold text-navy-900">A note on AI</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  Every “AI” feature in this demo is deterministic local logic — templates and rules, not a connected language
                  model. The UI says so, and the code is modular so a real provider can be added later.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                {
                  step: '01',
                  title: 'Translate your experience',
                  copy: 'Capture experience by voice or text, run a redaction review and turn military language into civilian competencies.',
                  icon: Mic,
                },
                {
                  step: '02',
                  title: 'Build evidence and readiness',
                  copy: 'Create a resume, practise interviews, compare certification ROI and follow a 30-60-90 day transition plan.',
                  icon: FileText,
                },
                {
                  step: '03',
                  title: 'Connect with control',
                  copy: 'Approve what gets published, apply to demo veteran-friendly roles and decide exactly what your family can see.',
                  icon: ShieldCheck,
                },
              ].map((item) => (
                <div key={item.step} className="card flex gap-4 p-5 sm:p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold text-amber-600">{item.step}</span>
                      <h3 className="font-display text-base font-bold text-navy-900">{item.title}</h3>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="security" className="bg-navy-900 text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">Security is a product feature</p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Never trade privacy for a job.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Arambh is built around data minimisation, explicit consent and role-based access. The demo is not certified
                  against any government or legal security standard, and it never asks for classified information.
                </p>
                <div className="mt-6 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm leading-relaxed text-amber-100">
                  <strong className="text-amber-300">Do not enter real classified, operational or unit-sensitive information.</strong>{' '}
                  The redaction tool is a basic demo helper, not a certified military security review.
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: LockKeyhole, title: 'Consent enforced server-side', copy: 'Family categories are not queried or returned when toggled off.' },
                  { icon: UserRound, title: 'You control publishing', copy: 'Approval checkbox, preview and final confirmation before any profile is visible.' },
                  { icon: ShieldCheck, title: 'Role-based access', copy: 'Recruiters only see consented, published candidate profiles — never contact details.' },
                  { icon: ScanSearch, title: 'Redaction before sharing', copy: 'Flag demo-sensitive phrases and replace them with professional alternatives.' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                    <item.icon className="h-5 w-5 text-amber-400" />
                    <p className="mt-3 text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-6 sm:p-10">
                <span className="demo-ribbon">For judges · no sign-up required</span>
                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900">
                  Start with Major Arjun Singh.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
                  One click loads a complete fictional veteran profile: translated skills, a resume, credentials, a STAR story,
                  roadmap progress, interview history and employer demo data. No password needed.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <DemoButton role="VETERAN" variant="hero" />
                  <DemoButton role="EMPLOYER" variant="header" />
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Demo veteran login</p>
                    <p className="mt-1 font-mono text-xs text-navy-900">arjun@arambh.demo</p>
                    <p className="font-mono text-xs text-slate-500">Demo1234!</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Demo employer login</p>
                    <p className="mt-1 font-mono text-xs text-navy-900">recruiter@tatagroup.demo</p>
                    <p className="font-mono text-xs text-slate-500">Demo1234!</p>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-400">
                  All profiles, employers, mentors, buddy cards and listings are fictional. Employer names appear only as
                  clearly labelled sample listings — not verified partnerships.
                </p>
              </div>
              <div className="relative overflow-hidden bg-navy-900 p-6 text-white sm:p-10">
                <div className="absolute inset-0 subtle-grid opacity-20" aria-hidden="true" />
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">What judges can test</p>
                  <div className="mt-5 space-y-3">
                    {[
                      'Mandatory approval before publishing a profile',
                      'Family consent toggles that actually change API output',
                      'Recruiter candidate discovery limited to published profiles',
                      'Working calculators, PDF export and copy actions',
                      'Local rule-based “AI” with visible simulation labels',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" /> {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-7 rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs font-semibold text-amber-300">Full-stack, not mocked</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Express + Prisma + SQLite + JWT on the backend; React + Vite + Tailwind + Recharts on the frontend.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              A new beginning should feel like a plan, not a leap.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
              Build your profile, keep control of your story and take the next step with evidence behind you.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to={isAuthenticated ? '/app' : '/register'} className="btn-primary px-5 py-3">
                {isAuthenticated ? 'Open your workspace' : 'Create your free profile'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <DemoButton role="VETERAN" variant="header" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-canvas">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
          <div>
            <Logo size="sm" />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500">
              Arambh — a skills-to-career transition platform for veterans. Built for Pune Hacks 2026 as a fictional, local
              demonstration. Not affiliated with the Indian Armed Forces or any listed employer.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Platform</p>
            <div className="mt-3 space-y-2 text-sm text-slate-500">
              <a href="#platform" className="block hover:text-navy-900">Four hubs</a>
              <a href="#how-it-works" className="block hover:text-navy-900">How it works</a>
              <a href="#security" className="block hover:text-navy-900">Security & privacy</a>
              <Link to="/login" className="block hover:text-navy-900">Sign in</Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Important</p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Demo content is fictional. Never enter classified or operationally sensitive information. Redaction and
              verification labels are illustrative, not certified.
            </p>
          </div>
        </div>
        <div className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-400">
          © 2026 Arambh demo · Pune Hacks 2026 · Made for veterans and the families who move with them.
        </div>
      </footer>
    </div>
  );
}
