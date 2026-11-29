import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeartHandshake,
  MessageSquareQuote,
  Mic,
  Radar,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar as RadarShape,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import { DemoBadge, ErrorState, SecurityNotice } from '../components/States';
import { Skeleton } from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { useAsyncData } from '../hooks/useAsyncData';
import api from '../services/api';
import { formatDate, statusMeta } from '../utils/format';

const tooltipStyle = {
  borderRadius: 12,
  border: '1px solid #E2E8F0',
  boxShadow: '0 8px 24px rgba(15,23,42,.08)',
  fontSize: 12,
};

const pipelineColors = ['#0F172A', '#D97706', '#F59E0B', '#059669', '#94A3B8'];

function VeteranDashboard() {
  const { user } = useAuth();
  const { data, loading, error, refresh } = useAsyncData(
    () => api.get('/analytics/veteran').then((res) => res.data.analytics),
    [user?.id]
  );
  const roadmapQuery = useAsyncData(
    () => api.get('/career/roadmap').then((res) => res.data),
    [user?.id]
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-28 w-full" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-32" />)}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  if (error) return <ErrorState message={error} onRetry={() => refresh()} />;
  if (!data) return null;

  const nextTask = (roadmapQuery.data?.tasks || []).find((task) => !task.completed);
  const profile = user?.veteranProfile;

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl bg-navy-900 p-6 text-white shadow-card sm:p-8">
        <div className="absolute inset-0 subtle-grid opacity-20" aria-hidden="true" />
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3 w-3" /> Veteran workspace
              </span>
              {data.published ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-400/20">
                  <BadgeCheck className="h-3 w-3" /> Published with approval
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-slate-300">
                  <ShieldCheck className="h-3 w-3" /> Private — not published
                </span>
              )}
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Welcome back, {user?.name?.replace(/\s*\(Retd\.\)/i, '') || 'veteran'}.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              {profile?.linkedInHeadline || 'Build the profile that translates your experience into civilian opportunity.'}
            </p>
            <div className="mt-5 max-w-md">
              <ProgressBar value={data.profileCompleteness} label="Profile completeness" showValue color="amber" />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/app/profile" className="btn-amber btn-sm px-3.5 py-2">
                Continue profile <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/app/career" className="btn-sm border border-white/15 bg-white/5 px-3.5 py-2 text-white hover:bg-white/10">
                Career prep
              </Link>
            </div>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {[
              { label: 'Applications', value: data.applicationsCount, icon: BriefcaseBusiness },
              { label: 'Interviews', value: data.interviewsCount, icon: MessageSquareQuote },
              { label: 'Avg. skill', value: `${data.averageSkillScore}%`, icon: Radar },
              { label: 'Roadmap', value: `${data.roadmap.percentage}%`, icon: CalendarCheck },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.06] p-3.5">
                <item.icon className="h-4 w-4 text-amber-400" />
                <p className="mt-2 font-display text-xl font-bold">{item.value}</p>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={UserRound} tone="amber" label="Skills translated" value={data.skillsCount} hint="Radar dimensions" />
        <StatCard icon={FileText} tone="navy" label="Resume status" value={data.publishedResumes ? 'Published' : data.resumesCount ? 'Draft' : 'Not started'} hint={`${data.credentialsCount} demo credential(s)`} />
        <StatCard icon={Target} tone="emerald" label="Roadmap progress" value={`${data.roadmap.percentage}%`} hint={`${data.roadmap.completed}/${data.roadmap.total} tasks complete`} />
        <StatCard icon={MessageSquareQuote} tone="sky" label="Mock interview avg." value={data.averageInterviewScore ? `${data.averageInterviewScore}/100` : '—'} hint={data.interviewsCount ? `${data.interviewsCount} session(s)` : 'Try a practice session'} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="section-label">Transferable strengths</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Your soft-skill radar</h3>
            </div>
            <Link to="/app/profile" className="btn-ghost btn-sm">Edit scores</Link>
          </div>
          <div className="mt-3 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={data.skills.length ? data.skills : [{ name: 'Add skills', score: 0 }]} outerRadius="72%">
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} />
                <RadarShape dataKey="score" stroke="#D97706" fill="#D97706" fillOpacity={0.2} strokeWidth={2} />
                <Tooltip contentStyle={tooltipStyle} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="section-label">Next best step</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Keep the momentum</h3>
            </div>
            <Link to="/app/career" className="btn-ghost btn-sm">Roadmap</Link>
          </div>
          {nextTask ? (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
              <span className="badge-amber">{nextTask.phase.replace('DAY_', 'Day ')}</span>
              <p className="mt-2 text-sm font-semibold text-navy-900">{nextTask.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{nextTask.description}</p>
              <Link to="/app/career" className="btn-secondary btn-sm mt-3">
                Open roadmap <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <CheckCircle2 className="h-5 w-5" />
              <p className="mt-2 font-semibold">All roadmap tasks are complete.</p>
              <p className="mt-1 text-xs">Review your applications and keep refining your story.</p>
            </div>
          )}
          <div className="mt-4">
            <ProgressBar
              value={roadmapQuery.data?.progress?.percentage ?? data.roadmap.percentage}
              label="30-60-90 day plan"
              showValue
              color="navy"
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {[
              { to: '/app/profile', label: 'Translate experience', icon: Mic },
              { to: '/app/career', label: 'Practice interview', icon: GraduationCap },
              { to: '/app/family', label: 'Family consent', icon: HeartHandshake },
              { to: '/app/employer', label: 'Browse roles', icon: BriefcaseBusiness },
            ].map((action) => (
              <Link key={action.label} to={action.to} className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-[11px] font-medium text-slate-600 transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800">
                <action.icon className="h-3.5 w-3.5" /> {action.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="section-label">Application pipeline</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Recent demo applications</h3>
            </div>
            <Link to="/app/employer" className="btn-ghost btn-sm">View roles</Link>
          </div>
          {data.applications.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500">
              No applications yet. Browse the demo employer portal to apply.
            </p>
          ) : (
            <div className="mt-4 space-y-2.5">
              {data.applications.map((application) => {
                const meta = statusMeta(application.status);
                return (
                  <div key={application.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-navy-900">{application.jobTitle}</p>
                      <p className="truncate text-xs text-slate-500">{application.company} · {formatDate(application.updatedAt)}</p>
                    </div>
                    <span className={meta.className}>{meta.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="section-label">Notifications</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">What changed</h3>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {data.notifications.slice(0, 4).map((item) => (
              <div key={item.id} className="flex gap-2.5">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${item.read ? 'bg-slate-300' : 'bg-amber-500'}`} />
                <div>
                  <p className="text-sm font-medium text-navy-900">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.message}</p>
                </div>
              </div>
            ))}
            {data.notifications.length === 0 && <p className="text-sm text-slate-500">No notifications yet.</p>}
          </div>
        </div>
      </div>

      <SecurityNotice title="Your data, your control">
        Publishing is a separate, explicit action. Family sharing is off by default and enforced by the backend. All demo content is
        fictional — never enter real classified or operational information.
      </SecurityNotice>
    </div>
  );
}

function EmployerDashboard() {
  const { user } = useAuth();
  const { data, loading, error, refresh } = useAsyncData(
    () => api.get('/analytics/employer').then((res) => res.data.analytics),
    [user?.id]
  );
  const jobsQuery = useAsyncData(
    () => api.get('/employers/jobs/mine').then((res) => res.data),
    [user?.id]
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-28 w-full" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-32" />)}</div>
        <Skeleton className="h-80" />
      </div>
    );
  }
  if (error) return <ErrorState message={error} onRetry={() => refresh()} />;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl bg-navy-900 p-6 text-white shadow-card sm:p-8">
        <div className="absolute inset-0 subtle-grid opacity-20" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                Employer workspace
              </span>
              <DemoBadge className="border-amber-400/20 bg-amber-400/10 text-amber-200">Demo listings</DemoBadge>
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {jobsQuery.data?.employer?.companyName || 'Your hiring workspace'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
              Translate job descriptions into transferable military experience, discover consented veteran profiles and move
              candidates through a transparent demo pipeline.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/app/employer" className="btn-amber btn-sm px-3.5 py-2">
                Open employer portal <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/app/employer?tab=candidates" className="btn-sm border border-white/15 bg-white/5 px-3.5 py-2 text-white hover:bg-white/10">
                Discover candidates
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {[
              { label: 'Active jobs', value: data.activeJobs },
              { label: 'Applications', value: data.totalApplications },
              { label: 'Consented candidates', value: data.consentedCandidates },
              { label: 'Offers', value: data.placements },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.06] p-3.5">
                <p className="font-display text-xl font-bold">{item.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BriefcaseBusiness} tone="navy" label="Open roles" value={data.activeJobs} hint={`${data.totalJobs} total demo postings`} />
        <StatCard icon={Users} tone="amber" label="Consented candidates" value={data.consentedCandidates} hint="Published profiles only" />
        <StatCard icon={TrendingUp} tone="emerald" label="Applications" value={data.totalApplications} hint="Across your demo jobs" />
        <StatCard icon={BadgeCheck} tone="sky" label="Offers" value={data.placements} hint="Demo pipeline stage" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="card p-5 sm:p-6">
          <p className="section-label">Demo trend</p>
          <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Applications and interviews</h3>
          <div className="mt-4 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.monthlyApplications}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F6" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="applications" stroke="#D97706" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="interviews" stroke="#0F172A" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-[11px] text-slate-400">Trend values are simulated; live counts are shown above.</p>
        </div>

        <div className="card p-5 sm:p-6">
          <p className="section-label">Pipeline</p>
          <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Candidate stages</h3>
          <div className="mt-4 h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.pipeline} layout="vertical" margin={{ left: 10, right: 12 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F6" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <YAxis type="category" dataKey="status" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} width={72} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {data.pipeline.map((entry, index) => (
                    <Cell key={entry.status} fill={pipelineColors[index % pipelineColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="section-label">Your postings</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Job management</h3>
            </div>
            <Link to="/app/employer?tab=jobs" className="btn-ghost btn-sm">Manage</Link>
          </div>
          <div className="mt-4 space-y-2">
            {(jobsQuery.data?.jobs || []).slice(0, 4).map((job) => (
              <div key={job.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-navy-900">{job.title}</p>
                  <p className="text-xs text-slate-500">{job._count?.applications || 0} application(s) · {job.location}</p>
                </div>
                <span className={statusMeta(job.status).className}>{statusMeta(job.status).label}</span>
              </div>
            ))}
            {!jobsQuery.data?.jobs?.length && <p className="text-sm text-slate-500">No demo jobs yet.</p>}
          </div>
        </div>
        <div className="card p-5 sm:p-6">
          <p className="section-label">Programme impact</p>
          <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Demo impact snapshot</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              ['Connections made', data.sampleImpact.connectionsMade],
              ['Training completions', data.sampleImpact.trainingCompletions],
              ['Interviews', data.sampleImpact.interviews],
              ['Sustained placements', data.sampleImpact.sustainedPlacements],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                <p className="font-display text-xl font-bold text-navy-900">{value}</p>
                <p className="text-[10px] uppercase tracking-wider text-slate-500">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-slate-400">{data.sampleImpact.note}</p>
        </div>
      </div>

      <SecurityNotice title="Candidate privacy">
        Only veterans who have explicitly approved and published their profiles appear in candidate discovery. Contact details are
        never exposed. All employer and candidate records in this demo are fictional.
      </SecurityNotice>
    </div>
  );
}

function AdminDashboard() {
  const health = useAsyncData(() => api.get('/health').then((res) => res.data), []);
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">Administrator</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">Arambh demo control room</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
          This seeded administrator account is for local inspection only. Veteran and employer features are available through
          their dedicated demo accounts.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to="/app/profile" className="btn-amber btn-sm">Veteran workspace</Link>
          <Link to="/app/employer" className="btn-sm border border-white/15 bg-white/5 text-white hover:bg-white/10">Employer portal</Link>
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={ShieldCheck} tone="emerald" label="API health" value={health.data?.status || '—'} hint="Local Express service" />
        <StatCard icon={Sparkles} tone="amber" label="AI mode" value={health.data?.simulationMode ? 'Local rules' : 'External'} hint="No paid API required" />
        <StatCard icon={Users} tone="navy" label="Demo data" value="Fictional" hint="Never real military data" />
        <StatCard icon={ClipboardCheck} tone="sky" label="Environment" value="Hackathon" hint="SQLite + Prisma" />
      </div>
      <SecurityNotice title="Demo credentials">
        Veteran: arjun@arambh.demo · Employer: recruiter@tatagroup.demo · Admin: admin@arambh.demo · Password: Demo1234!.
        These are fictional seeded accounts.
      </SecurityNotice>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title={user?.role === 'EMPLOYER' ? 'Hiring overview' : user?.role === 'ADMIN' ? 'Administration' : 'Your transition overview'}
        description={
          user?.role === 'EMPLOYER'
            ? 'A live view of your demo job postings, consented candidate pool and hiring pipeline.'
            : user?.role === 'ADMIN'
              ? 'A quick inspection view of the local demo environment.'
              : 'A single view of your profile readiness, skill translation, applications and next steps.'
        }
        badge={<DemoBadge />}
      />
      {user?.role === 'EMPLOYER' ? <EmployerDashboard /> : user?.role === 'ADMIN' ? <AdminDashboard /> : <VeteranDashboard />}
    </div>
  );
}
