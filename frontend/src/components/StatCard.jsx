import { ArrowUpRight } from 'lucide-react';
import { classNames } from '../utils/format';

const tones = {
  navy: 'bg-navy-900 text-white',
  amber: 'bg-amber-50 text-amber-700 ring-1 ring-amber-100',
  sky: 'bg-sky-50 text-sky-700 ring-1 ring-sky-100',
  emerald: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100',
  slate: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
};

export default function StatCard({ icon: Icon, label, value, hint, tone = 'slate', trend, onClick }) {
  const Wrapper = onClick ? 'button' : 'div';
  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={classNames(
        'stat-card text-left',
        onClick && 'card-hover cursor-pointer'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy-900">{value}</p>
        </div>
        {Icon && (
          <span className={classNames('flex h-10 w-10 items-center justify-center rounded-xl', tones[tone])}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
      {(hint || trend) && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          {trend && (
            <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-600">
              <ArrowUpRight className="h-3.5 w-3.5" /> {trend}
            </span>
          )}
          {hint && <span className="text-slate-500">{hint}</span>}
        </div>
      )}
    </Wrapper>
  );
}
