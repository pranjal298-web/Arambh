import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, LockKeyhole, LogIn, ShieldAlert } from 'lucide-react';
import AuthShell from '../components/AuthShell';
import DemoButton from '../components/DemoButton';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const destination = location.state?.from || '/app';

  useEffect(() => {
    if (isAuthenticated) navigate(destination, { replace: true });
  }, [isAuthenticated, destination, navigate]);

  const fillDemo = (role) => {
    if (role === 'VETERAN') {
      setEmail('arjun@arambh.demo');
      setPassword('Demo1234!');
    } else {
      setEmail('recruiter@tatagroup.demo');
      setPassword('Demo1234!');
    }
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      addToast({ type: 'success', title: 'Welcome back', message: 'Your Arambh workspace is ready.' });
      navigate(destination, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to sign in. Check your email and password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Sign in to Arambh"
      subtitle="Continue building your transition plan, or jump straight into the fictional demo."
      footer={
        <>
          New to Arambh?{' '}
          <Link to="/register" className="font-semibold text-amber-700 hover:text-amber-800">
            Create an account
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
          <label htmlFor="email" className="label">Email address</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="input"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="label">Password</label>
            <span className="mb-1.5 text-xs text-slate-400">Demo password: Demo1234!</span>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="input pr-11"
              placeholder="Enter your password"
              required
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
        </div>
        <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-canvas px-3 text-xs font-medium text-slate-400">or explore without an account</span>
        </div>
      </div>

      <div className="space-y-2.5">
        <DemoButton role="VETERAN" variant="hero" className="w-full" />
        <DemoButton role="EMPLOYER" variant="header" className="w-full" />
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-3.5">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Demo credentials</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => fillDemo('VETERAN')}
            className="rounded-lg border border-slate-200 px-3 py-2 text-left transition hover:border-amber-300 hover:bg-amber-50"
          >
            <span className="block text-xs font-semibold text-navy-900">Veteran demo</span>
            <span className="block truncate font-mono text-[10px] text-slate-500">arjun@arambh.demo</span>
          </button>
          <button
            type="button"
            onClick={() => fillDemo('EMPLOYER')}
            className="rounded-lg border border-slate-200 px-3 py-2 text-left transition hover:border-amber-300 hover:bg-amber-50"
          >
            <span className="block text-xs font-semibold text-navy-900">Employer demo</span>
            <span className="block truncate font-mono text-[10px] text-slate-500">recruiter@tatagroup.demo</span>
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-400">
          <LockKeyhole className="h-3 w-3" /> Fictional demo accounts. Never use real credentials.
        </p>
      </div>
    </AuthShell>
  );
}
