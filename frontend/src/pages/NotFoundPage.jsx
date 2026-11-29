import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Logo from '../components/Logo';
export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
      <Logo size="md" />
      <Compass className="mt-10 h-10 w-10 text-amber-600" />
      <h1 className="mt-4 font-display text-3xl font-extrabold text-navy-900">This path is not on the map.</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">The page you are looking for does not exist. Return to the platform overview or your workspace.</p>
      <div className="mt-6 flex gap-2">
        <Link to="/" className="btn-secondary">Back to home</Link>
        <Link to="/app" className="btn-primary">Open dashboard</Link>
      </div>
    </div>
  );
}
