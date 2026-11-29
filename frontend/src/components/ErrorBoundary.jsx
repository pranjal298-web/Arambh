import { Component } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import Logo from './Logo';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Arambh UI error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
          <Logo size="md" />
          <ShieldAlert className="mt-10 h-10 w-10 text-amber-600" />
          <h1 className="mt-4 font-display text-2xl font-extrabold text-navy-900">Something interrupted this page.</h1>
          <p className="mt-2 max-w-md text-sm text-slate-500">
            The rest of the application is still available. Reload to recover, or return to the dashboard.
          </p>
          <button type="button" className="btn-primary mt-6" onClick={() => window.location.assign('/app')}>
            <RefreshCw className="h-4 w-4" /> Reload workspace
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
