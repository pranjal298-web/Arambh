import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Building2,
  KeyRound,
  Loader2,
  LockKeyhole,
  Save,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import ProgressBar from '../components/ProgressBar';
import { DemoBadge, ErrorState, SecurityNotice } from '../components/States';
import { Skeleton } from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useAsyncData } from '../hooks/useAsyncData';
import api, { getErrorMessage } from '../services/api';
import { formatDate, getRoleLabel, initials } from '../utils/format';

export default function SettingsPage() {
  const { user, isVeteran, isEmployer, refreshUser } = useAuth();
  const { addToast } = useToast();
  const profileQuery = useAsyncData(
    () => (isVeteran ? api.get('/veterans/profile').then((res) => res.data.profile) : Promise.resolve(null)),
    [user?.id, isVeteran],
    { enabled: isVeteran }
  );
  const employerQuery = useAsyncData(
    () => (isEmployer ? api.get('/employers/jobs/mine').then((res) => res.data) : Promise.resolve(null)),
    [user?.id, isEmployer],
    { enabled: isEmployer }
  );

  const [form, setForm] = useState({
    rank: '',
    corps: '',
    yearsOfService: '',
    location: '',
    phone: '',
    bio: '',
    targetRoles: '',
    linkedInHeadline: '',
    linkedinAbout: '',
  });
  const [saving, setSaving] = useState(false);
  const [unpublishOpen, setUnpublishOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordSaving, setPasswordSaving] = useState(false);

  useEffect(() => {
    if (profileQuery.data) {
      const p = profileQuery.data;
      setForm({
        rank: p.rank || '',
        corps: p.corps || '',
        yearsOfService: p.yearsOfService ?? '',
        location: p.location || '',
        phone: p.phone || '',
        bio: p.bio || '',
        targetRoles: p.targetRoles || '',
        linkedInHeadline: p.linkedInHeadline || '',
        linkedinAbout: p.linkedinAbout || '',
      });
    }
  }, [profileQuery.data]);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await api.put('/veterans/profile', {
        ...form,
        yearsOfService: form.yearsOfService === '' ? undefined : Number(form.yearsOfService),
      });
      await refreshUser();
      await profileQuery.refresh({ silent: true });
      addToast({ type: 'success', title: 'Profile saved', message: 'Your changes are stored in the local demo database.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not save profile', message: getErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  const unpublish = async () => {
    try {
      await api.post('/veterans/profile/unpublish');
      await refreshUser();
      await profileQuery.refresh({ silent: true });
      setUnpublishOpen(false);
      addToast({ type: 'success', title: 'Profile unpublished', message: 'Recruiters can no longer discover it.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not unpublish', message: getErrorMessage(error) });
    }
  };

  const changePassword = async (event) => {
    event.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      addToast({ type: 'error', title: 'Passwords do not match', message: 'Re-enter the new password to confirm it.' });
      return;
    }
    setPasswordSaving(true);
    try {
      const { data } = await api.post('/auth/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      addToast({ type: 'success', title: 'Password updated', message: data.message });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not change password', message: getErrorMessage(error) });
    } finally {
      setPasswordSaving(false);
    }
  };

  const profile = profileQuery.data;
  const employer = employerQuery.data?.employer;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account"
        title="Profile & settings"
        description="Manage your account, professional profile and privacy controls. Nothing here is shared with employers unless you publish your profile."
        badge={<DemoBadge />}
        actions={<Link to="/app/profile" className="btn-secondary btn-sm">Open profile hub</Link>}
      />

      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          <div className="card p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 font-display text-lg font-bold text-white">
                {initials(user?.name || 'A')}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-bold text-navy-900">{user?.name}</p>
                <p className="truncate text-sm text-slate-500">{user?.email}</p>
                <span className="badge-slate mt-1.5">{getRoleLabel(user?.role)}</span>
              </div>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">Member since</dt>
                <dd className="font-medium text-navy-900">{formatDate(user?.createdAt)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">Session</dt>
                <dd className="inline-flex items-center gap-1.5 font-medium text-emerald-600"><LockKeyhole className="h-3.5 w-3.5" /> JWT secured</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">Environment</dt>
                <dd className="font-medium text-navy-900">Local demo</dd>
              </div>
            </dl>
          </div>

          {isVeteran && (
            <div className="card p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-navy-900">Publishing status</p>
                  <p className="mt-1 text-xs text-slate-500">Employers see only approved, published profiles.</p>
                </div>
                <BadgeCheck className={`h-6 w-6 ${profile?.published ? 'text-emerald-500' : 'text-slate-300'}`} />
              </div>
              <div className="mt-4">
                <ProgressBar
                  value={profile?.published ? 100 : 0}
                  label={profile?.published ? 'Published to employer accounts' : 'Private profile'}
                  showValue
                  color={profile?.published ? 'emerald' : 'amber'}
                />
              </div>
              {profile?.published ? (
                <button type="button" onClick={() => setUnpublishOpen(true)} className="btn-secondary btn-sm mt-4">
                  Unpublish profile
                </button>
              ) : (
                <Link to="/app/profile" className="btn-amber btn-sm mt-4">Review and publish</Link>
              )}
            </div>
          )}

          {isEmployer && (
            <div className="card p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-amber-600" />
                <p className="text-sm font-semibold text-navy-900">Demo employer profile</p>
              </div>
              {employer ? (
                <div className="mt-3 space-y-2 text-sm">
                  <p className="font-semibold text-navy-900">{employer.companyName}</p>
                  <p className="text-slate-500">{employer.industry}</p>
                  <p className="text-slate-500">{employer.location}</p>
                  <p className="text-xs leading-relaxed text-slate-500">{employer.description}</p>
                  <span className="badge-amber mt-2">Sample employer listing</span>
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">Loading employer profile…</p>
              )}
            </div>
          )}

          <div className="card p-5 sm:p-6">
            <p className="text-sm font-semibold text-navy-900">Privacy controls</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Family sharing is managed separately and is off by default.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/app/family" className="btn-secondary btn-sm justify-start">
                <ShieldCheck className="h-3.5 w-3.5" /> Family consent dashboard
              </Link>
              <Link to="/app/profile" className="btn-ghost btn-sm justify-start">
                <UserRound className="h-3.5 w-3.5" /> Review public profile fields
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {isVeteran && (
            <div className="card p-5 sm:p-6">
              <p className="section-label">Professional profile</p>
              <h2 className="mt-1 font-display text-lg font-bold text-navy-900">Edit your civilian narrative</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                This information is visible to employers only after you publish. Phone is stored for your own reference and is
                never returned to recruiters.
              </p>
              {profileQuery.loading ? (
                <div className="mt-4 space-y-3">{[0, 1, 2].map((item) => <Skeleton key={item} className="h-12" />)}</div>
              ) : profileQuery.error ? (
                <ErrorState message={profileQuery.error} onRetry={() => profileQuery.refresh()} className="mt-4" />
              ) : (
                <form onSubmit={saveProfile} className="mt-4 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="rank">Rank</label>
                      <input id="rank" className="input" value={form.rank} onChange={update('rank')} placeholder="e.g. Major" />
                    </div>
                    <div>
                      <label className="label" htmlFor="corps">Corps / branch</label>
                      <input id="corps" className="input" value={form.corps} onChange={update('corps')} placeholder="e.g. Corps of Signals" />
                    </div>
                    <div>
                      <label className="label" htmlFor="yearsOfService">Years of service</label>
                      <input id="yearsOfService" type="number" min="0" max="50" className="input" value={form.yearsOfService} onChange={update('yearsOfService')} />
                    </div>
                    <div>
                      <label className="label" htmlFor="location">Preferred location</label>
                      <input id="location" className="input" value={form.location} onChange={update('location')} placeholder="e.g. Pune, Maharashtra" />
                    </div>
                  </div>
                  <div>
                    <label className="label" htmlFor="linkedInHeadline">LinkedIn headline</label>
                    <input id="linkedInHeadline" className="input" value={form.linkedInHeadline} onChange={update('linkedInHeadline')} maxLength={300} />
                  </div>
                  <div>
                    <label className="label" htmlFor="targetRoles">Target roles</label>
                    <input id="targetRoles" className="input" value={form.targetRoles} onChange={update('targetRoles')} placeholder="Comma separated" />
                  </div>
                  <div>
                    <label className="label" htmlFor="bio">Professional summary</label>
                    <textarea id="bio" className="textarea" value={form.bio} onChange={update('bio')} rows={4} />
                  </div>
                  <div>
                    <label className="label" htmlFor="linkedinAbout">LinkedIn About</label>
                    <textarea id="linkedinAbout" className="textarea" value={form.linkedinAbout} onChange={update('linkedinAbout')} rows={3} />
                  </div>
                  <div>
                    <label className="label" htmlFor="phone">Phone (private — never shown to recruiters)</label>
                    <input id="phone" className="input" value={form.phone} onChange={update('phone')} placeholder="+91 …" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button type="submit" className="btn-primary" disabled={saving}>
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                      {saving ? 'Saving…' : 'Save profile'}
                    </button>
                    <span className="text-xs text-slate-400">Changes do not automatically publish your profile.</span>
                  </div>
                </form>
              )}
            </div>
          )}

          <div className="card p-5 sm:p-6">
            <p className="section-label">Account security</p>
            <h2 className="mt-1 font-display text-lg font-bold text-navy-900">Change password</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Passwords are hashed with bcrypt. This demo does not implement password reset emails.
            </p>
            <form onSubmit={changePassword} className="mt-4 grid gap-3 sm:grid-cols-3">
              <div>
                <label className="label" htmlFor="currentPassword">Current password</label>
                <input id="currentPassword" type="password" className="input" value={passwordForm.currentPassword} onChange={(event) => setPasswordForm((current) => ({ ...current, currentPassword: event.target.value }))} autoComplete="current-password" required />
              </div>
              <div>
                <label className="label" htmlFor="newPassword">New password</label>
                <input id="newPassword" type="password" className="input" value={passwordForm.newPassword} onChange={(event) => setPasswordForm((current) => ({ ...current, newPassword: event.target.value }))} autoComplete="new-password" required />
              </div>
              <div>
                <label className="label" htmlFor="confirmNewPassword">Confirm new password</label>
                <input id="confirmNewPassword" type="password" className="input" value={passwordForm.confirmPassword} onChange={(event) => setPasswordForm((current) => ({ ...current, confirmPassword: event.target.value }))} autoComplete="new-password" required />
              </div>
              <div className="sm:col-span-3">
                <button type="submit" className="btn-secondary" disabled={passwordSaving}>
                  {passwordSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                  {passwordSaving ? 'Updating…' : 'Update password'}
                </button>
              </div>
            </form>
          </div>

          <SecurityNotice title="Demo data and privacy">
            All accounts, profiles and employer records are fictional. Do not enter real classified, operational or personal
            information. This app is not certified against any government or legal security standard. You can unpublish your
            profile at any time.
          </SecurityNotice>
        </div>
      </div>

      <Modal
        open={unpublishOpen}
        onClose={() => setUnpublishOpen(false)}
        title="Unpublish your profile?"
        description="Employers will no longer see your profile in candidate discovery. Your data remains in your account, and you can publish again after a fresh review."
        footer={
          <div className="flex justify-end gap-2">
            <button type="button" className="btn-secondary" onClick={() => setUnpublishOpen(false)}>Keep published</button>
            <button type="button" className="btn-danger" onClick={unpublish}>Unpublish profile</button>
          </div>
        }
      >
        <p className="text-sm leading-relaxed text-slate-600">
          Existing demo applications may remain in an employer’s pipeline, but your full candidate profile will no longer be
          available. You stay in control of when to publish again.
        </p>
      </Modal>
    </div>
  );
}
