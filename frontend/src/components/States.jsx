import { Inbox, RefreshCw, ShieldAlert } from 'lucide-react';

export function EmptyState({ icon: Icon = Inbox, title, description, action, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-6 py-10 text-center ${className}`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-3 text-sm font-semibold text-navy-900">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.', onRetry, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/60 px-6 py-8 text-center ${className}`}>
      <ShieldAlert className="h-6 w-6 text-red-500" aria-hidden="true" />
      <p className="mt-2 max-w-lg text-sm font-medium text-red-800">{message}</p>
      {onRetry && (
        <button type="button" onClick={() => onRetry()} className="btn-secondary btn-sm mt-3">
          <RefreshCw className="h-3.5 w-3.5" /> Try again
        </button>
      )}
    </div>
  );
}

export function DemoBadge({ children = 'Simulated demo data', className = '' }) {
  return (
    <span className={`demo-ribbon ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SecurityNotice({ children, title = 'Security and privacy note', className = '' }) {
  return (
    <div className={`flex gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 ${className}`}>
      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
      <div className="text-sm leading-relaxed text-amber-900">
        <p className="font-semibold">{title}</p>
        <div className="mt-0.5 text-amber-800">{children}</div>
      </div>
    </div>
  );
}
