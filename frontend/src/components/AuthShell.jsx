import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, LockKeyhole, ShieldCheck, Sparkles } from 'lucide-react';
import Logo from './Logo';

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[0.95fr_1.05fr]">
      <aside className="relative hidden overflow-hidden bg-navy-900 p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div className="absolute inset-0 subtle-grid opacity-20" aria-hidden="true" />
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <Logo size="md" variant="light" />
          <p className="mt-16 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">A new beginning</p>
          <h1 className="mt-3 max-w-lg font-display text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">
            Your next mission starts with a clear translation.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300 xl:text-base">
            Build a civilian profile on your terms, practise the language of hiring and connect with employers who understand
            what service experience actually means.
          </p>
          <div className="mt-8 space-y-3">
            {[
              'Explicit approval before anything is published',
              'Family sharing is off by default and enforced server-side',
              'No classified information is requested — ever',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" /> {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-12 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Sparkles className="h-4 w-4" /> Demo-first
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Judges can load Major Arjun Singh’s complete fictional profile in one click. No password, no paid API, no setup.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> JWT + bcrypt</span>
            <span className="inline-flex items-center gap-1.5"><LockKeyhole className="h-3.5 w-3.5 text-slate-300" /> Consent enforced</span>
          </div>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col">
        <div className="flex items-center justify-between px-4 py-5 sm:px-8">
          <div className="lg:hidden">
            <Logo size="sm" to="/" />
          </div>
          <Link to="/" className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-navy-900">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-4 pb-10 sm:px-8">
          <div className="w-full max-w-md">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy-900">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{subtitle}</p>
            <div className="mt-7">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>}
          </div>
        </div>
      </main>
    </div>
  );
}
