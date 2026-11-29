import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Check, Eye, EyeOff, Loader2, ShieldAlert, UserRound } from 'lucide-react';
import AuthShell from '../components/AuthShell';
import DemoButton from '../components/DemoButton';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage, getFieldErrors } from '../services/api';
import { isStrongPassword } from '../utils/format';

const initialForm = {
  role: 'VETERAN',
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  companyName: '',
  rank: '',
  corps: '',
  terms: false,
};

export default function RegisterPage() {
  const { register, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (isAuthenticated) navigate('/app', { replace: true });
  }, [isAuthenticated, navigate]);

  const passwordChecks = useMemo(
    () => [
      { label: 'At least 8 characters', valid: form.password.length >= 8 },
      { label: 'Includes a letter', valid: /[A-Za-z]/.test(form.password) },
      { label: 'Includes a number', valid: /\d/.test(form.password) },
    ],
    [form.password]
  );

  const update = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
  };

  const setRole = (role) => {
    setForm((current) => ({ ...current, role }));
    setError('');
    setFieldErrors({});
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!isStrongPassword(form.password)) next.password = 'Use at least 8 characters with a letter and a number.';
    if (form.password !== form.confirmPassword) next.confirmPassword = 'Passwords do not match.';
    if (form.role === 'EMPLOYER' && form.companyName.trim().length < 2) {
      next.companyName = 'Enter your organization name.';
    }
    if (!form.terms) next.terms = 'Please acknowledge the demo privacy notice.';
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
        companyName: form.role === 'EMPLOYER' ? form.companyName.trim() : undefined,
        rank: form.role === 'VETERAN' ? form.rank.trim() || undefined : undefined,
        corps: form.role === 'VETERAN' ? form.corps.trim() || undefined : undefined,
      });
      addToast({
        type: 'success',
        title: 'Account created',
        message:
          form.role === 'VETERAN'
            ? 'Start with your profile and approval settings.'
            : 'Your demo employer workspace is ready.',
      });
      navigate('/app', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to create your account.'));
      setFieldErrors((current) => ({ ...current, ...getFieldErrors(err) }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your Arambh account"
      subtitle="A fictional demo environment. Use invented information only — never enter real military or classified details."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-amber-700 hover:text-amber-800">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700" role="alert">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        <div>
          <span className="label">I am joining as</span>
          <div className="grid grid-cols-2 gap-2">
            {[
              { role: 'VETERAN', label: 'Veteran', icon: UserRound, hint: 'Career transition' },
              { role: 'EMPLOYER', label: 'Employer', icon: Building2, hint: 'Veteran hiring' },
            ].map((option) => (
              <button
                key={option.role}
                type="button"
                onClick={() => setRole(option.role)}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                  form.role === option.role
                    ? 'border-amber-400 bg-amber-50 ring-1 ring-amber-300'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
                aria-pressed={form.role === option.role}
              >
                <option.icon className={`h-5 w-5 ${form.role === option.role ? 'text-amber-700' : 'text-slate-400'}`} />
                <span>
                  <span className="block text-sm font-semibold text-navy-900">{option.label}</span>
                  <span className="block text-[10px] text-slate-500">{option.hint}</span>
                </span>
                {form.role === option.role && <Check className="ml-auto h-4 w-4 text-amber-700" />}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="name" className="label">Full name</label>
          <input id="name" value={form.name} onChange={update('name')} className="input" placeholder="e.g. Major Arjun Singh (Retd.)" autoComplete="name" />
          {fieldErrors.name && <p className="error-text">{fieldErrors.name}</p>}
        </div>

        {form.role === 'EMPLOYER' && (
          <div>
            <label htmlFor="companyName" className="label">Organization name</label>
            <input id="companyName" value={form.companyName} onChange={update('companyName')} className="input" placeholder="Demo organization" autoComplete="organization" />
            {fieldErrors.companyName && <p className="error-text">{fieldErrors.companyName}</p>}
          </div>
        )}

        {form.role === 'VETERAN' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="rank" className="label">Rank (optional)</label>
              <input id="rank" value={form.rank} onChange={update('rank')} className="input" placeholder="e.g. Major" />
            </div>
            <div>
              <label htmlFor="corps" className="label">Corps / branch (optional)</label>
              <input id="corps" value={form.corps} onChange={update('corps')} className="input" placeholder="e.g. Corps of Signals" />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="email" className="label">Email address</label>
          <input id="email" type="email" value={form.email} onChange={update('email')} className="input" placeholder="you@example.com" autoComplete="email" />
          {fieldErrors.email && <p className="error-text">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="password" className="label">Password</label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={update('password')}
              className="input pr-11"
              placeholder="Create a password"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {passwordChecks.map((check) => (
              <span key={check.label} className={`inline-flex items-center gap-1 text-[11px] ${check.valid ? 'text-emerald-600' : 'text-slate-400'}`}>
                <Check className={`h-3 w-3 ${check.valid ? 'opacity-100' : 'opacity-40'}`} /> {check.label}
              </span>
            ))}
          </div>
          {fieldErrors.password && <p className="error-text">{fieldErrors.password}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="label">Confirm password</label>
          <input
            id="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            value={form.confirmPassword}
            onChange={update('confirmPassword')}
            className="input"
            placeholder="Repeat your password"
            autoComplete="new-password"
          />
          {fieldErrors.confirmPassword && <p className="error-text">{fieldErrors.confirmPassword}</p>}
        </div>

        <div>
          <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-600">
            <input
              type="checkbox"
              checked={form.terms}
              onChange={update('terms')}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
            />
            <span>
              I understand this is a fictional demo, will not enter classified or operational information, and have read the{' '}
              <a href="/#security" className="font-semibold text-amber-700 underline-offset-2 hover:underline">
                privacy notice
              </a>.
            </span>
          </label>
          {fieldErrors.terms && <p className="error-text">{fieldErrors.terms}</p>}
        </div>

        <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? 'Creating account…' : `Create ${form.role === 'VETERAN' ? 'veteran' : 'employer'} account`}
        </button>
      </form>

      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-semibold text-navy-900">Just exploring?</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">Load the complete demo profile instead of registering.</p>
        <div className="mt-3">
          <DemoButton role="VETERAN" variant="compact" />
        </div>
      </div>
    </AuthShell>
  );
}
