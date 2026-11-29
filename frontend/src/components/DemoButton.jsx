import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';
import { classNames } from '../utils/format';

const labels = {
  VETERAN: 'Load Sample Veteran Profile — Major Arjun Singh',
  EMPLOYER: 'Load Sample Employer Account — Tata Group',
};

export default function DemoButton({ role = 'VETERAN', variant = 'header', className = '', onDone }) {
  const { demoLogin } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      await demoLogin(role);
      addToast({
        type: 'success',
        title: 'Demo profile loaded',
        message:
          role === 'VETERAN'
            ? 'Major Arjun Singh’s fictional profile, skills, resume and roadmap are ready.'
            : 'Tata Group’s demo employer workspace is ready.',
      });
      onDone?.();
      navigate('/app');
    } catch (error) {
      addToast({ type: 'error', title: 'Could not load demo', message: getErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  const styles =
    variant === 'hero'
      ? 'btn-amber w-full px-5 py-3 text-sm sm:w-auto'
      : variant === 'compact'
        ? 'btn-secondary btn-sm border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100'
        : 'btn-secondary border-amber-300 bg-white text-navy-900 hover:bg-amber-50';

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      aria-label={labels[role]}
      title={labels[role]}
      className={classNames(styles, className)}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-amber-600" />}
      <span className="text-left">
        {role === 'VETERAN' ? (
          <>
            <span className="hidden xl:inline">{labels.VETERAN}</span>
            <span className="xl:hidden">Load Demo Veteran — Arjun Singh</span>
          </>
        ) : (
          <span>{labels.EMPLOYER}</span>
        )}
      </span>
    </button>
  );
}
