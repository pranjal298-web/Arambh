import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import Logo from '../components/Logo';
import DemoButton from '../components/DemoButton';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { PRIMARY_TABS, WORKSPACE_LINKS } from '../constants/navigation';
import api from '../services/api';
import { classNames, getRoleLabel, initials, relativeDate } from '../utils/format';

const pageTitles = {
  '/app': 'Overview',
  '/app/profile': 'Profile, Translator & Security',
  '/app/career': 'Career Growth, Calculators & Prep',
  '/app/family': 'Family, Community & Spouse Hub',
  '/app/employer': 'Recruiter & Employer Portal',
  '/app/settings': 'Profile & Settings',
};

function SidebarContent({ onNavigate }) {
  const { user } = useAuth();
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center border-b border-slate-100 px-5">
        <Logo size="sm" to="/app" />
      </div>

      <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 py-5" aria-label="Primary navigation">
        <p className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>
        <div className="mt-2 space-y-1">
          {WORKSPACE_LINKS.filter((item) => item.label === 'Dashboard').map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              onClick={onNavigate}
              className={({ isActive }) => classNames('nav-link', isActive && 'nav-link-active')}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </NavLink>
          ))}
        </div>

        <p className="mt-6 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Four hubs</p>
        <div className="mt-2 space-y-1">
          {PRIMARY_TABS.map((tab) => (
            <NavLink
              key={tab.id}
              to={tab.path}
              onClick={onNavigate}
              className={({ isActive }) => classNames('nav-link items-start py-3', isActive && 'nav-link-active')}
            >
              <tab.icon className="mt-0.5 h-[18px] w-[18px] shrink-0" />
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold leading-snug">{tab.label}</span>
                <span
                  className={classNames(
                    'mt-0.5 block text-[11px] leading-snug',
                    'text-slate-400'
                  )}
                >
                  {tab.shortLabel}
                </span>
              </span>
            </NavLink>
          ))}
        </div>

        <p className="mt-6 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Account</p>
        <div className="mt-2 space-y-1">
          <NavLink
            to="/app/settings"
            onClick={onNavigate}
            className={({ isActive }) => classNames('nav-link', isActive && 'nav-link-active')}
          >
            <Settings className="h-[18px] w-[18px]" /> Settings
          </NavLink>
        </div>
      </nav>

      <div className="border-t border-slate-100 p-4">
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-700">
            <Sparkles className="h-3.5 w-3.5" /> Demo workspace
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-amber-900/80">
            {user?.role === 'EMPLOYER'
              ? 'Employer tools use fictional jobs and candidate profiles.'
              : 'Your profile, skills and applications are fictional sample data.'}
          </p>
          <div className="mt-2.5">
            <DemoButton role={user?.role === 'EMPLOYER' ? 'EMPLOYER' : 'VETERAN'} variant="compact" onDone={onNavigate} />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 px-1 text-[11px] text-slate-400">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Local demo · no external AI
        </div>
      </div>
    </div>
  );
}

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const notificationRef = useRef(null);
  const userMenuRef = useRef(null);

  const title = pageTitles[location.pathname] || 'Arambh';

  useEffect(() => {
    setMobileOpen(false);
    setNotificationsOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let active = true;
    api
      .get('/notifications')
      .then(({ data }) => {
        if (!active) return;
        setNotifications(data.notifications || []);
        setUnread(data.unread || 0);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleClick = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      setNotifications((items) => items.map((item) => ({ ...item, read: true })));
      setUnread(0);
      addToast({ type: 'success', title: 'Notifications cleared', message: 'All notifications marked as read.' });
    } catch {
      addToast({ type: 'error', title: 'Could not update notifications' });
    }
  };

  const handleLogout = async () => {
    await logout();
    addToast({ type: 'info', title: 'Signed out', message: 'You have been securely signed out of this demo session.' });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[270px] border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/60" onClick={() => setMobileOpen(false)} aria-hidden="true" />
          <div className="relative h-full w-[290px] max-w-[86vw] bg-white shadow-lift">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:pl-[270px]">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 sm:block">
                  Arambh workspace
                </p>
                <h1 className="truncate font-display text-base font-bold text-navy-900 sm:text-lg">{title}</h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <DemoButton role={user?.role === 'EMPLOYER' ? 'EMPLOYER' : 'VETERAN'} variant="header" />
              </div>
              <span className="demo-ribbon hidden 2xl:inline-flex">Demo</span>

              <div className="relative" ref={notificationRef}>
                <button
                  type="button"
                  onClick={() => {
                    setNotificationsOpen((open) => !open);
                    setUserMenuOpen(false);
                  }}
                  className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-navy-900"
                  aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
                  aria-expanded={notificationsOpen}
                >
                  <Bell className="h-5 w-5" />
                  {unread > 0 && (
                    <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-600 px-1 text-[9px] font-bold text-white">
                      {unread > 9 ? '9+' : unread}
                    </span>
                  )}
                </button>
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-[340px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift animate-slide-up">
                    <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                      <p className="text-sm font-semibold text-navy-900">Notifications</p>
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="text-xs font-semibold text-amber-700 hover:text-amber-800"
                        disabled={!unread}
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="max-h-[340px] overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="px-4 py-8 text-center text-sm text-slate-500">No notifications yet.</p>
                      ) : (
                        notifications.map((item) => (
                          <div
                            key={item.id}
                            className={classNames(
                              'border-b border-slate-50 px-4 py-3 text-sm',
                              !item.read && 'bg-amber-50/40'
                            )}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-medium text-navy-900">{item.title}</p>
                              <span className="shrink-0 text-[10px] text-slate-400">{relativeDate(item.createdAt)}</span>
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="border-t border-slate-100 px-4 py-2.5 text-center text-[11px] text-slate-400">
                      Demo notifications are stored locally in the app database.
                    </div>
                  </div>
                )}
              </div>

              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen((open) => !open);
                    setNotificationsOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1.5 pl-1.5 pr-2.5 transition hover:bg-slate-50"
                  aria-label="Open account menu"
                  aria-expanded={userMenuOpen}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-white">
                    {initials(user?.name || 'A')}
                  </span>
                  <span className="hidden max-w-[150px] text-left md:block">
                    <span className="block truncate text-xs font-semibold text-navy-900">{user?.name}</span>
                    <span className="block text-[10px] text-slate-500">{getRoleLabel(user?.role)}</span>
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift animate-slide-up">
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-navy-900">{user?.name}</p>
                      <p className="truncate text-xs text-slate-500">{user?.email}</p>
                      <span className="badge-slate mt-2">{getRoleLabel(user?.role)}</span>
                    </div>
                    <div className="p-2">
                      <button
                        type="button"
                        onClick={() => navigate('/app/settings')}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
                      >
                        <Settings className="h-4 w-4" /> Profile & settings
                      </button>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" /> Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-10">
          <Outlet />
        </main>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-2 py-1.5 backdrop-blur lg:hidden"
        aria-label="Mobile primary navigation"
      >
        <div className="flex items-center justify-around">
          <NavLink
            to="/app"
            end
            className={({ isActive }) =>
              classNames(
                'flex flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-[10px] font-medium',
                isActive ? 'text-amber-700' : 'text-slate-500'
              )
            }
          >
            <LayoutDashboard className="h-4 w-4" /> Home
          </NavLink>
          {PRIMARY_TABS.map((tab) => (
            <NavLink
              key={tab.id}
              to={tab.path}
              className={({ isActive }) =>
                classNames(
                  'flex flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-[10px] font-medium',
                  isActive ? 'text-amber-700' : 'text-slate-500'
                )
              }
            >
              <tab.icon className="h-4 w-4" />
              {tab.id === 'profile' ? 'Profile' : tab.id === 'career' ? 'Career' : tab.id === 'family' ? 'Family' : 'Employer'}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
