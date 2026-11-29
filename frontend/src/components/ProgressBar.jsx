import { classNames } from '../utils/format';

const colors = {
  amber: 'bg-amber-500',
  navy: 'bg-navy-900',
  emerald: 'bg-emerald-500',
  sky: 'bg-sky-500',
};

export default function ProgressBar({
  value = 0,
  label,
  showValue = false,
  color = 'amber',
  size = 'md',
  className = '',
}) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
          {label && <span className="font-medium text-slate-600">{label}</span>}
          {showValue && <span className="font-semibold text-navy-900">{clamped}%</span>}
        </div>
      )}
      <div
        className={classNames('w-full overflow-hidden rounded-full bg-slate-100', size === 'sm' ? 'h-1.5' : 'h-2.5')}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-label={label || 'Progress'}
      >
        <div
          className={classNames('h-full rounded-full transition-all duration-500', colors[color] || colors.amber)}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
