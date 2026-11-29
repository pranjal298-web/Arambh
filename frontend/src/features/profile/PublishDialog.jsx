import { useEffect, useState } from 'react';
import { BadgeCheck, Loader2, LockKeyhole, ShieldCheck } from 'lucide-react';
import Modal from '../../components/Modal';
import { useToast } from '../../context/ToastContext';
import api, { getErrorMessage } from '../../services/api';
import { splitList } from '../../utils/format';

export default function PublishDialog({ open, onClose, profile, onPublished }) {
  const { addToast } = useToast();
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setConfirmed(false);
      setLoading(false);
    }
  }, [open]);

  const publish = async () => {
    if (!confirmed) return;
    setLoading(true);
    try {
      const { data } = await api.post('/veterans/profile/publish', { confirmedApproval: true });
      addToast({
        type: 'success',
        title: 'Profile published',
        message: data.message || 'Your approved profile is now discoverable by employer accounts.',
      });
      await onPublished?.();
      onClose();
    } catch (error) {
      addToast({ type: 'error', title: 'Could not publish profile', message: getErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  const skills = profile?.skills || [];
  const targetRoles = splitList(profile?.targetRoles || '');

  return (
    <Modal
      open={open}
      onClose={loading ? () => {} : onClose}
      title="Review before you publish"
      description="Publishing is explicit. Employer accounts will only see the fields below, and you can unpublish at any time."
      size="lg"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <LockKeyhole className="h-3.5 w-3.5" /> Phone and email are never shared with recruiters.
          </p>
          <div className="flex justify-end gap-2">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="button" className="btn-amber" onClick={publish} disabled={!confirmed || loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <BadgeCheck className="h-4 w-4" />}
              {loading ? 'Publishing…' : 'Publish approved profile'}
            </button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Profile being published</p>
          <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-bold text-navy-900">{profile?.user?.name || 'Veteran profile'}</p>
              <p className="text-sm text-slate-500">
                {[profile?.rank, profile?.corps].filter(Boolean).join(' · ') || 'Civilian transition profile'}
              </p>
            </div>
            <span className="badge-green">Consent on</span>
          </div>
          {profile?.linkedInHeadline && <p className="mt-2 text-sm leading-relaxed text-slate-600">{profile.linkedInHeadline}</p>}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900">
              <ShieldCheck className="h-4 w-4" /> Shared with employers
            </p>
            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-emerald-800">
              <li>• Professional summary and LinkedIn headline</li>
              <li>• Rank, corps, years of service and location</li>
              <li>• Skills radar and target roles</li>
              <li>• Published resume content</li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
              <LockKeyhole className="h-4 w-4 text-slate-400" /> Never shared
            </p>
            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-500">
              <li>• Phone number or email address</li>
              <li>• Family consent details</li>
              <li>• Private drafts and unpublished resumes</li>
              <li>• Any information you have not reviewed</li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Snapshot</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Skills</p>
              <p className="mt-0.5 text-sm font-semibold text-navy-900">{skills.length || 'No skills yet'}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Target roles</p>
              <p className="mt-0.5 text-sm font-semibold text-navy-900">{targetRoles[0] || 'Not set'}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Published resumes</p>
              <p className="mt-0.5 text-sm font-semibold text-navy-900">
                {(profile?.resumes || []).filter((resume) => resume.isPublished).length}
              </p>
            </div>
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
          />
          <span className="text-sm leading-relaxed text-amber-900">
            I have reviewed my profile and explicitly approve publishing it to signed-in employer accounts. I understand I can
            unpublish at any time, and that this demo is not a certified verification or security review.
          </span>
        </label>
      </div>
    </Modal>
  );
}
