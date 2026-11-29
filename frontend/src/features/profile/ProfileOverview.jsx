import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Circle,
  Download,
  Eye,
  FileText,
  Linkedin,
  Loader2,
  LockKeyhole,
  MapPin,
  PencilLine,
  Radar,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wallet,
} from 'lucide-react';
import Modal from '../../components/Modal';
import ProgressBar from '../../components/ProgressBar';
import StatCard from '../../components/StatCard';
import { SecurityNotice } from '../../components/States';
import { useToast } from '../../context/ToastContext';
import api, { getErrorMessage } from '../../services/api';
import { formatDate, initials, parseJson, splitList } from '../../utils/format';
import { downloadResumePdf } from '../../utils/pdf';
import PublishDialog from './PublishDialog';

const checklistFor = (profile) => [
  {
    label: 'Professional summary',
    description: 'At least a few sentences recruiters can understand.',
    done: (profile?.bio || '').trim().length >= 20,
    tab: 'overview',
    action: 'Edit in settings',
  },
  {
    label: 'Target roles',
    description: 'The civilian roles you want to be considered for.',
    done: Boolean((profile?.targetRoles || '').trim()),
    tab: 'linkedin',
    action: 'Refine positioning',
  },
  {
    label: 'Skills radar',
    description: 'At least three translated, scored strengths.',
    done: (profile?.skills || []).length >= 3,
    tab: 'skills',
    action: 'Open skills radar',
  },
  {
    label: 'Resume draft',
    description: 'A structured resume you can preview and download.',
    done: (profile?.resumes || []).length > 0,
    tab: 'resume',
    action: 'Build resume',
  },
  {
    label: 'Credential wallet',
    description: 'Add at least one clearly labelled demo credential.',
    done: (profile?.credentials || []).length > 0,
    tab: 'credentials',
    action: 'Open wallet',
  },
  {
    label: 'LinkedIn positioning',
    description: 'A headline and About section ready to adapt.',
    done: Boolean((profile?.linkedInHeadline || '').trim() && (profile?.linkedinAbout || '').trim()),
    tab: 'linkedin',
    action: 'Optimize LinkedIn',
  },
];

export default function ProfileOverview({ profile, onRefresh, onNavigateTab }) {
  const { addToast } = useToast();
  const [publishOpen, setPublishOpen] = useState(false);
  const [unpublishOpen, setUnpublishOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [unpublishing, setUnpublishing] = useState(false);

  const checklist = useMemo(() => checklistFor(profile), [profile]);
  const completed = checklist.filter((item) => item.done).length;
  const completeness = Math.round((completed / checklist.length) * 100);
  const resumes = profile?.resumes || [];
  const skills = profile?.skills || [];
  const credentials = profile?.credentials || [];
  const targetRoles = splitList(profile?.targetRoles || '');
  const familyConsent = profile?.familyConsent;
  const sharedFamilyCategories = familyConsent
    ? [
        familyConsent.shareHousingRelocation,
        familyConsent.shareJobProgress,
        familyConsent.shareInterviewProgress,
        familyConsent.shareCareerTransition,
      ].filter(Boolean).length
    : 0;

  const primaryResume = resumes.find((resume) => resume.isPublished) || resumes[0];

  const downloadResume = () => {
    if (!primaryResume) {
      addToast({
        type: 'info',
        title: 'No resume yet',
        message: 'Create a resume in the builder first, then download a PDF.',
      });
      onNavigateTab('resume');
      return;
    }
    try {
      downloadResumePdf({ profile, resume: primaryResume });
      addToast({ type: 'success', title: 'PDF prepared', message: 'Review it before sharing — demo data only.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not create PDF', message: error.message });
    }
  };

  const unpublish = async () => {
    setUnpublishing(true);
    try {
      await api.post('/veterans/profile/unpublish');
      await onRefresh?.();
      setUnpublishOpen(false);
      addToast({
        type: 'success',
        title: 'Profile unpublished',
        message: 'Employers can no longer discover your profile. You can publish again after a fresh review.',
      });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not unpublish', message: getErrorMessage(error) });
    } finally {
      setUnpublishing(false);
    }
  };

  const previewResume = primaryResume
    ? {
        ...primaryResume,
        experience: parseJson(primaryResume.experienceJson, []),
        education: parseJson(primaryResume.educationJson, []),
        skills: parseJson(primaryResume.skillsJson, []),
        certifications: parseJson(primaryResume.certificationsJson, []),
      }
    : null;

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-2xl bg-navy-900 p-5 text-white shadow-card sm:p-7">
        <div className="absolute inset-0 subtle-grid opacity-20" aria-hidden="true" />
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/10 font-display text-xl font-bold text-white">
              {profile?.avatar ? (
                <img
                  src={profile.avatar}
                  alt=""
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                initials(profile?.user?.name || 'Veteran')
              )}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {profile?.published ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-400/20">
                    <BadgeCheck className="h-3 w-3" /> Published with approval
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-slate-300">
                    <LockKeyhole className="h-3 w-3" /> Private — not published
                  </span>
                )}
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  Demo profile
                </span>
              </div>
              <h2 className="mt-3 truncate font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {profile?.user?.name || 'Your profile'}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {[profile?.rank, profile?.corps].filter(Boolean).join(' · ')}
                {profile?.yearsOfService ? ` · ${profile.yearsOfService} years of service` : ''}
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5" /> {profile?.location || 'Location not set'}
              </p>
              {profile?.linkedInHeadline && (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200">{profile.linkedInHeadline}</p>
              )}
            </div>
          </div>

          <div className="w-full shrink-0 rounded-2xl border border-white/10 bg-white/[0.06] p-4 lg:w-[290px]">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">Profile readiness</p>
              <span className="font-display text-xl font-bold text-amber-300">{completeness}%</span>
            </div>
            <div className="mt-3">
              <ProgressBar value={completeness} color="amber" />
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              {completed} of {checklist.length} readiness checks complete. Publishing is a separate, explicit step.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {profile?.published ? (
                <button type="button" className="btn-sm border border-white/15 bg-white/5 text-white hover:bg-white/10" onClick={() => setUnpublishOpen(true)}>
                  <LockKeyhole className="h-3.5 w-3.5" /> Unpublish profile
                </button>
              ) : (
                <button type="button" className="btn-amber btn-sm" onClick={() => setPublishOpen(true)}>
                  <BadgeCheck className="h-3.5 w-3.5" /> Review & publish
                </button>
              )}
              <Link to="/app/settings" className="btn-sm border border-white/15 bg-white/5 text-white hover:bg-white/10">
                <PencilLine className="h-3.5 w-3.5" /> Edit profile details
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Radar}
          tone="amber"
          label="Skills translated"
          value={skills.length}
          hint={skills.length ? `${Math.round(skills.reduce((sum, skill) => sum + skill.radarScore, 0) / skills.length)}% average` : 'Add your first skill'}
          onClick={() => onNavigateTab('skills')}
        />
        <StatCard
          icon={FileText}
          tone="navy"
          label="Resumes"
          value={resumes.length}
          hint={resumes.filter((resume) => resume.isPublished).length ? 'Published version available' : 'Private drafts only'}
          onClick={() => onNavigateTab('resume')}
        />
        <StatCard
          icon={Wallet}
          tone="emerald"
          label="Demo credentials"
          value={credentials.length}
          hint="Clearly labelled simulations"
          onClick={() => onNavigateTab('credentials')}
        />
        <StatCard
          icon={ShieldCheck}
          tone="sky"
          label="Family categories shared"
          value={sharedFamilyCategories}
          hint={sharedFamilyCategories ? 'You control every toggle' : 'All sharing off by default'}
          onClick={() => onNavigateTab('overview')}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="section-label">Readiness checklist</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">What still needs your attention</h3>
            </div>
            <span className="badge-slate">{completed}/{checklist.length} complete</span>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {checklist.map((item) => (
              <div key={item.label} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                {item.done ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                )}
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-semibold ${item.done ? 'text-slate-500 line-through decoration-slate-300' : 'text-navy-900'}`}>
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.description}</p>
                </div>
                {!item.done && (
                  <button
                    type="button"
                    onClick={() => onNavigateTab(item.tab)}
                    className="btn-ghost btn-sm shrink-0 px-2 text-amber-700"
                  >
                    {item.action} <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="section-label">Employer preview</p>
                <h3 className="mt-1 font-display text-lg font-bold text-navy-900">What recruiters can see</h3>
              </div>
              <button type="button" className="btn-secondary btn-sm" onClick={() => setPreviewOpen(true)}>
                <Eye className="h-3.5 w-3.5" /> Preview
              </button>
            </div>
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-base font-bold text-navy-900">{profile?.user?.name}</p>
                  <p className="text-xs text-slate-500">{targetRoles[0] || 'Target role not set'}</p>
                </div>
                <span className={profile?.published ? 'badge-green' : 'badge-slate'}>
                  {profile?.published ? 'Discoverable' : 'Private'}
                </span>
              </div>
              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-600">
                {profile?.bio || 'Add a professional summary so recruiters understand your background.'}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {skills.slice(0, 4).map((skill) => (
                  <span key={skill.id} className="rounded-md bg-white px-2 py-1 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">
                    {skill.name}
                  </span>
                ))}
                {skills.length > 4 && <span className="px-1 py-1 text-[10px] text-slate-400">+{skills.length - 4} more</span>}
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-400">
                <LockKeyhole className="h-3 w-3" /> Contact details are never included.
              </p>
            </div>
          </div>

          <div className="card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="section-label">Resume export</p>
                <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Ready to download</h3>
              </div>
              <FileText className="h-5 w-5 text-amber-600" />
            </div>
            {primaryResume ? (
              <div className="mt-3 rounded-xl border border-slate-200 p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy-900">{primaryResume.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">Updated {formatDate(primaryResume.updatedAt)}</p>
                  </div>
                  <span className={primaryResume.isPublished ? 'badge-green' : 'badge-slate'}>
                    {primaryResume.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" className="btn-primary btn-sm" onClick={downloadResume}>
                    <Download className="h-3.5 w-3.5" /> Download PDF
                  </button>
                  <button type="button" className="btn-secondary btn-sm" onClick={() => onNavigateTab('resume')}>
                    Open builder
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 rounded-xl border border-dashed border-slate-300 p-4 text-center">
                <p className="text-sm text-slate-500">No resume yet. Build one from your translated experience.</p>
                <button type="button" className="btn-secondary btn-sm mt-3" onClick={() => onNavigateTab('resume')}>
                  Create resume
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="section-label">Next best action</p>
            <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Keep the story moving</h3>
          </div>
          <Link to="/app/career" className="btn-ghost btn-sm">
            Career hub <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Translate experience', description: 'Voice capture + redaction', tab: 'translate', icon: Sparkles },
            { label: 'Optimize LinkedIn', description: 'Headline and About copy', tab: 'linkedin', icon: Linkedin },
            { label: 'Edit skills radar', description: 'Score five dimensions', tab: 'skills', icon: Radar },
            { label: 'Open credential wallet', description: 'Add a demo credential', tab: 'credentials', icon: Wallet },
          ].map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => onNavigateTab(action.tab)}
              className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 text-left transition hover:border-amber-300 hover:bg-amber-50/50"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-100">
                <action.icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-navy-900">{action.label}</span>
                <span className="mt-0.5 block text-[11px] text-slate-500">{action.description}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <SecurityNotice title="Publishing and privacy">
        Publishing requires explicit approval and is separate from saving a draft. Family sharing is controlled in the Family hub,
        starts off by default, and is enforced by the backend. Never enter classified, operational or real personal information.
      </SecurityNotice>

      <PublishDialog
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        profile={profile}
        onPublished={onRefresh}
      />

      <Modal
        open={unpublishOpen}
        onClose={() => setUnpublishOpen(false)}
        title="Unpublish your profile?"
        description="Recruiters will immediately lose access to your profile in candidate discovery. Your data stays in your account."
        footer={
          <div className="flex justify-end gap-2">
            <button type="button" className="btn-secondary" onClick={() => setUnpublishOpen(false)}>
              Keep published
            </button>
            <button type="button" className="btn-danger" onClick={unpublish} disabled={unpublishing}>
              {unpublishing ? <Loader2 className="h-4 w-4 animate-spin" /> : <LockKeyhole className="h-4 w-4" />}
              {unpublishing ? 'Unpublishing…' : 'Unpublish profile'}
            </button>
          </div>
        }
      >
        <p className="text-sm leading-relaxed text-slate-600">
          Existing demo applications may remain in an employer pipeline, but your full candidate profile will no longer be
          available. Publishing again will require a fresh review and approval.
        </p>
      </Modal>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Employer preview"
        description="This is the profile content employer accounts would see after your approval. Contact details are excluded."
        size="lg"
        footer={
          <div className="flex justify-end gap-2">
            <button type="button" className="btn-secondary" onClick={() => setPreviewOpen(false)}>
              Close preview
            </button>
            {!profile?.published && (
              <button
                type="button"
                className="btn-amber"
                onClick={() => {
                  setPreviewOpen(false);
                  setPublishOpen(true);
                }}
              >
                <BadgeCheck className="h-4 w-4" /> Review & publish
              </button>
            )}
          </div>
        }
      >
        <div className="space-y-4">
          <div className="rounded-2xl bg-navy-900 p-5 text-white">
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 font-display text-sm font-bold">
                {initials(profile?.user?.name || 'Veteran')}
              </span>
              <div>
                <p className="font-display text-lg font-bold">{profile?.user?.name}</p>
                <p className="text-xs text-slate-300">{[profile?.rank, profile?.corps, profile?.location].filter(Boolean).join(' · ')}</p>
                {profile?.linkedInHeadline && <p className="mt-2 text-sm leading-relaxed text-amber-200">{profile.linkedInHeadline}</p>}
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Professional summary</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{profile?.bio || 'No summary yet.'}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Target roles</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {targetRoles.length ? targetRoles.map((role) => <span key={role} className="badge-slate">{role}</span>) : <span className="text-sm text-slate-500">Not set</span>}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Core skills</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {skills.length ? skills.map((skill) => <span key={skill.id} className="badge-amber">{skill.name}</span>) : <span className="text-sm text-slate-500">Not set</span>}
              </div>
            </div>
          </div>
          {previewResume && (
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2">
                <BriefcaseBusiness className="h-4 w-4 text-amber-600" />
                <p className="text-sm font-semibold text-navy-900">{previewResume.title}</p>
              </div>
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-slate-500">{previewResume.summary}</p>
            </div>
          )}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs leading-relaxed text-emerald-800">
            <ShieldCheck className="mr-1 inline h-3.5 w-3.5" /> Phone and email are never returned to employer accounts. Family
            sharing settings are not part of the employer view.
          </div>
        </div>
      </Modal>
    </div>
  );
}
