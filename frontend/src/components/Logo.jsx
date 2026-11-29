import { Link } from 'react-router-dom';

const sizes = {
  sm: { icon: 'h-8 w-8', title: 'text-lg', tag: 'text-[8px]' },
  md: { icon: 'h-10 w-10', title: 'text-xl', tag: 'text-[9px]' },
  lg: { icon: 'h-14 w-14', title: 'text-3xl', tag: 'text-[10px]' },
};

export function LogoMark({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Arambh logo">
      <rect width="64" height="64" rx="16" fill="#0F172A" />
      <path d="M14 44h36" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.94" />
      <path
        d="M18 38a14 14 0 0 1 28 0"
        fill="none"
        stroke="#D97706"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M24 29l8-9 8 9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="20" r="2.5" fill="#D97706" />
    </svg>
  );
}

export default function Logo({ size = 'md', variant = 'dark', to = '/', showTagline = true, className = '' }) {
  const scale = sizes[size] || sizes.md;
  const content = (
    <>
      <LogoMark className={scale.icon} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${scale.title} ${
            variant === 'light' ? 'text-white' : 'text-navy-900'
          }`}
        >
          Arambh<span className="text-amber-600">.</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-semibold uppercase tracking-[0.22em] ${scale.tag} ${
              variant === 'light' ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            New beginnings
          </span>
        )}
      </span>
    </>
  );

  const classes = `inline-flex items-center gap-3 ${className}`;
  return to ? (
    <Link to={to} className={classes} aria-label="Arambh home">
      {content}
    </Link>
  ) : (
    <div className={classes}>{content}</div>
  );
}
