export const classNames = (...classes) => classes.filter(Boolean).join(' ');

export const formatINR = (value, { compact = false, maximumFractionDigits = 0 } = {}) => {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    notation: compact ? 'compact' : 'standard',
    maximumFractionDigits,
  }).format(number);
};

export const formatNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? new Intl.NumberFormat('en-IN').format(number) : '—';
};

export const formatDate = (value, options = {}) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(date);
};

export const relativeDate = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const diff = Date.now() - date.getTime();
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(value, { year: undefined });
};

export const initials = (name = '') =>
  name
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export const parseJson = (value, fallback = []) => {
  if (Array.isArray(value) || (value && typeof value === 'object')) return value;
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const clamp = (value, min = 0, max = 100) => Math.min(max, Math.max(min, Number(value) || 0));

export const titleCase = (value = '') =>
  String(value)
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

export const splitList = (value = '') =>
  String(value)
    .split(/[,;\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

export const STATUS_STYLES = {
  APPLIED: { label: 'Applied', className: 'badge-blue' },
  REVIEWING: { label: 'Reviewing', className: 'badge-amber' },
  INTERVIEW: { label: 'Interview', className: 'badge-amber' },
  OFFERED: { label: 'Offered', className: 'badge-green' },
  REJECTED: { label: 'Not selected', className: 'badge-slate' },
  PENDING: { label: 'Pending', className: 'badge-amber' },
  ACCEPTED: { label: 'Accepted', className: 'badge-green' },
  COMPLETED: { label: 'Completed', className: 'badge-blue' },
  ACTIVE: { label: 'Active', className: 'badge-green' },
  PAUSED: { label: 'Paused', className: 'badge-amber' },
  CLOSED: { label: 'Closed', className: 'badge-slate' },
  SIMULATED_VERIFIED: { label: 'Demo verified', className: 'badge-amber' },
  UNVERIFIED: { label: 'Unverified', className: 'badge-slate' },
  PENDING_VERIFICATION: { label: 'Pending', className: 'badge-blue' },
};

export const statusMeta = (status) =>
  STATUS_STYLES[status] || { label: titleCase(String(status || '').replaceAll('_', ' ')), className: 'badge-slate' };

export const JOB_TYPE_LABELS = {
  FULL_TIME: 'Full-time',
  APPRENTICESHIP: 'Apprenticeship',
  REMOTE: 'Remote',
  HYBRID: 'Hybrid',
};

export const getRoleLabel = (role) =>
  ({ VETERAN: 'Veteran', EMPLOYER: 'Employer', ADMIN: 'Administrator' })[role] || 'Member';

export const isStrongPassword = (password = '') =>
  password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
