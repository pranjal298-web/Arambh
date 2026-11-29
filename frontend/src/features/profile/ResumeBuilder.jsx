import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BadgeCheck,
  CheckCircle2,
  Download,
  FilePlus2,
  FileText,
  GraduationCap,
  Loader2,
  PencilLine,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import CopyButton from '../../components/CopyButton';
import Modal from '../../components/Modal';
import { DemoBadge, EmptyState, ErrorState, SecurityNotice } from '../../components/States';
import { Skeleton } from '../../components/Spinner';
import { useToast } from '../../context/ToastContext';
import { useAsyncData } from '../../hooks/useAsyncData';
import api, { getErrorMessage } from '../../services/api';
import { formatDate, parseJson, splitList } from '../../utils/format';
import { downloadResumePdf } from '../../utils/pdf';

const blankExperience = () => ({
  role: '',
  organization: '',
  period: '',
  location: '',
  highlights: [],
});

const blankEducation = () => ({ degree: '', institution: '', year: '' });

const blankForm = () => ({
  title: 'Civilian Career Resume',
  summary: '',
  experience: [blankExperience()],
  education: [blankEducation()],
  skills: '',
  certifications: '',
  isPublished: false,
  userApproved: false,
});

const hydrateResume = (resume) => ({
  id: resume.id,
  title: resume.title || 'Civilian Career Resume',
  summary: resume.summary || '',
  experience: parseJson(resume.experienceJson, []).map((item) => ({
    role: item.role || '',
    organization: item.organization || '',
    period: item.period || '',
    location: item.location || '',
    highlights: Array.isArray(item.highlights) ? item.highlights : [],
  })),
  education: parseJson(resume.educationJson, []).map((item) => ({
    degree: item.degree || '',
    institution: item.institution || '',
    year: item.year || '',
  })),
  skills: parseJson(resume.skillsJson, [])
    .map((skill) => (typeof skill === 'string' ? skill : skill?.name))
    .filter(Boolean)
    .join(', '),
  certifications: parseJson(resume.certificationsJson, [])
    .map((cert) => (typeof cert === 'string' ? cert : cert?.name))
    .filter(Boolean)
    .join(', '),
  isPublished: Boolean(resume.isPublished),
  userApproved: Boolean(resume.userApproved),
  updatedAt: resume.updatedAt,
});

const toPayload = (form) => ({
  title: form.title?.trim() || 'Civilian Career Resume',
  summary: form.summary || '',
  experience: form.experience.filter((item) => item.role || item.organization || item.highlights.length),
  education: form.education.filter((item) => item.degree || item.institution),
  skills: splitList(form.skills),
  certifications: splitList(form.certifications),
  isPublished: Boolean(form.isPublished),
  userApproved: Boolean(form.userApproved),
});

const toPreview = (form) => ({
  title: form.title,
  summary: form.summary,
  experienceJson: JSON.stringify(form.experience),
  educationJson: JSON.stringify(form.education),
  skillsJson: JSON.stringify(splitList(form.skills)),
  certificationsJson: JSON.stringify(splitList(form.certifications)),
});

function ResumePaper({ profile, form }) {
  const experience = form.experience.filter((item) => item.role || item.organization || item.highlights.length);
  const education = form.education.filter((item) => item.degree || item.institution);
  const skills = splitList(form.skills);
  const certifications = splitList(form.certifications);

  return (
    <div className="resume-paper mx-auto max-w-[760px] bg-white p-6 text-slate-700 sm:p-10">
      <header className="border-b-2 border-navy-900 pb-5">
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          {profile?.user?.name || 'Veteran Professional'}
        </h1>
        <p className="mt-1 text-sm font-semibold text-amber-700">{form.title || 'Civilian Career Resume'}</p>
        <p className="mt-2 text-xs text-slate-500">
          {[profile?.location, profile?.rank, profile?.corps].filter(Boolean).join('  |  ')}
        </p>
        <p className="mt-1 text-[10px] text-slate-400">
          Demo resume generated from fictional profile data · Review before sharing
        </p>
      </header>

      {form.summary && (
        <section className="mt-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">Professional summary</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed">{form.summary}</p>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mt-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">Core skills</h2>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span key={skill} className="rounded bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mt-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">Professional experience</h2>
          <div className="mt-3 space-y-4">
            {experience.map((item, index) => (
              <div key={index}>
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <p className="text-[13px] font-bold text-navy-900">{item.role || 'Role'}</p>
                  <p className="text-[10px] text-slate-500">{item.period}</p>
                </div>
                <p className="text-[11px] text-slate-500">
                  {[item.organization, item.location].filter(Boolean).join(' · ')}
                </p>
                {item.highlights?.length > 0 && (
                  <ul className="mt-1.5 space-y-1">
                    {item.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex gap-2 text-[12px] leading-relaxed">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mt-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">Education</h2>
          <div className="mt-2 space-y-2">
            {education.map((item, index) => (
              <div key={index}>
                <p className="text-[12px] font-semibold text-navy-900">{item.degree || 'Programme'}</p>
                <p className="text-[11px] text-slate-500">{[item.institution, item.year].filter(Boolean).join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {certifications.length > 0 && (
        <section className="mt-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">Certifications</h2>
          <ul className="mt-1.5 space-y-1">
            {certifications.map((cert) => (
              <li key={cert} className="text-[12px] leading-relaxed">{cert}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="mt-8 border-t border-slate-200 pt-3 text-[9px] text-slate-400">
        Arambh demo resume · Generated {formatDate(new Date())} · Fictional content for Pune Hacks 2026 · Not a certified
        verification document
      </footer>
    </div>
  );
}

export default function ResumeBuilder({ profile, incomingDraft, onConsumeDraft, onRefreshProfile }) {
  const { addToast } = useToast();
  const resumesQuery = useAsyncData(() => api.get('/resumes').then((res) => res.data.resumes), [profile?.id]);
  const resumes = resumesQuery.data || [];
  const [form, setForm] = useState(null);
  const [approved, setApproved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const targetRole = useMemo(() => splitList(profile?.targetRoles || '')[0] || 'Operations Leadership', [profile?.targetRoles]);

  useEffect(() => {
    if (resumes.length && !form && !incomingDraft) {
      const next = hydrateResume(resumes[0]);
      setForm(next);
      setApproved(next.userApproved);
    }
  }, [resumes, form, incomingDraft]);

  useEffect(() => {
    if (!incomingDraft) return;
    setForm({
      ...blankForm(),
      ...incomingDraft,
      isPublished: false,
      userApproved: false,
      experience: incomingDraft.experience?.length ? incomingDraft.experience : [blankExperience()],
      education: incomingDraft.education?.length ? incomingDraft.education : [blankEducation()],
      skills: Array.isArray(incomingDraft.skills) ? incomingDraft.skills.join(', ') : incomingDraft.skills || '',
      certifications: Array.isArray(incomingDraft.certifications)
        ? incomingDraft.certifications.join(', ')
        : incomingDraft.certifications || '',
    });
    setApproved(false);
    onConsumeDraft?.();
  }, [incomingDraft, onConsumeDraft]);

  const selectResume = (resume) => {
    const next = hydrateResume(resume);
    setForm(next);
    setApproved(next.userApproved);
  };

  const startNew = () => {
    setForm(blankForm());
    setApproved(false);
  };

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const updateExperience = (index, field, value) =>
    setForm((current) => ({
      ...current,
      experience: current.experience.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    }));

  const updateEducation = (index, field, value) =>
    setForm((current) => ({
      ...current,
      education: current.education.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    }));

  const addExperience = () => updateField('experience', [...form.experience, blankExperience()]);
  const removeExperience = (index) => updateField('experience', form.experience.filter((_, itemIndex) => itemIndex !== index));
  const addEducation = () => updateField('education', [...form.education, blankEducation()]);
  const removeEducation = (index) => updateField('education', form.education.filter((_, itemIndex) => itemIndex !== index));

  const moveExperience = (index, direction) => {
    const next = [...form.experience];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    updateField('experience', next);
  };

  const persist = async ({ publish = false } = {}) => {
    if (!form) return null;
    if (publish && !approved) {
      addToast({
        type: 'warning',
        title: 'Approval required',
        message: 'Tick the review checkbox before publishing this resume.',
      });
      return null;
    }
    const setBusy = publish ? setPublishing : setSaving;
    setBusy(true);
    try {
      const payload = {
        ...toPayload({
          ...form,
          isPublished: publish,
          userApproved: publish ? true : false,
        }),
      };
      const response = form.id
        ? await api.put(`/resumes/${form.id}`, payload)
        : await api.post('/resumes', payload);
      const saved = response.data.resume;
      const next = hydrateResume(saved);
      setForm(next);
      setApproved(publish);
      await resumesQuery.refresh({ silent: true });
      await onRefreshProfile?.();
      addToast({
        type: 'success',
        title: publish ? 'Resume published' : 'Resume saved as a private draft',
        message: publish
          ? 'This approved resume is now part of your published profile.'
          : 'Only you can see it until you review and publish it.',
      });
      return next;
    } catch (error) {
      addToast({
        type: 'error',
        title: publish ? 'Could not publish resume' : 'Could not save resume',
        message: getErrorMessage(error),
      });
      return null;
    } finally {
      setBusy(false);
    }
  };

  const generateSummary = async () => {
    if (!form) return;
    setGenerating(true);
    try {
      const experienceText = form.experience
        .flatMap((item) => [item.role, item.organization, ...(item.highlights || [])])
        .filter(Boolean)
        .join('. ');
      const { data } = await api.post('/resumes/generate-summary', {
        rank: profile?.rank,
        corps: profile?.corps,
        yearsOfService: profile?.yearsOfService,
        targetRole,
        experience: experienceText || profile?.bio || '',
      });
      updateField('summary', data.summary);
      addToast({ type: 'success', title: 'Summary generated', message: 'Edit it in your own voice before publishing.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not generate summary', message: getErrorMessage(error) });
    } finally {
      setGenerating(false);
    }
  };

  const translateBullets = async () => {
    if (!form) return;
    const highlights = form.experience.flatMap((item) => item.highlights || []);
    if (!highlights.length) {
      addToast({ type: 'warning', title: 'No bullets to translate', message: 'Add at least one experience highlight first.' });
      return;
    }
    setTranslating(true);
    try {
      const { data } = await api.post('/resumes/translate-bullets', { bullets: highlights });
      const translated = data.translated || [];
      let cursor = 0;
      const experience = form.experience.map((item) => {
        const nextHighlights = (item.highlights || []).map(() => {
          const value = translated[cursor] || '';
          cursor += 1;
          return value;
        });
        return { ...item, highlights: nextHighlights };
      });
      updateField('experience', experience);
      addToast({ type: 'success', title: 'Bullets translated', message: 'Review every line — this is rule-based, not a real AI model.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not translate bullets', message: getErrorMessage(error) });
    } finally {
      setTranslating(false);
    }
  };

  const unpublish = async () => {
    if (!form?.id) return;
    setSaving(true);
    try {
      const payload = { ...toPayload(form), isPublished: false, userApproved: false };
      const { data } = await api.put(`/resumes/${form.id}`, payload);
      const next = hydrateResume(data.resume);
      setForm(next);
      setApproved(false);
      await resumesQuery.refresh({ silent: true });
      await onRefreshProfile?.();
      addToast({ type: 'success', title: 'Resume unpublished', message: 'It is now a private draft in your account.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not unpublish resume', message: getErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  const deleteResume = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/resumes/${deleteTarget.id}`);
      await resumesQuery.refresh({ silent: true });
      await onRefreshProfile?.();
      if (form?.id === deleteTarget.id) {
        setForm(null);
        setApproved(false);
      }
      setDeleteTarget(null);
      addToast({ type: 'success', title: 'Resume deleted', message: 'The draft has been removed from your account.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not delete resume', message: getErrorMessage(error) });
    } finally {
      setDeleting(false);
    }
  };

  const downloadPdf = () => {
    if (!form) return;
    try {
      downloadResumePdf({ profile, resume: toPreview(form) });
      addToast({ type: 'success', title: 'PDF prepared', message: 'Review the document before sharing it.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not create PDF', message: error.message });
    }
  };

  if (resumesQuery.loading) {
    return (
      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <Skeleton className="h-72" />
        <Skeleton className="h-[600px]" />
      </div>
    );
  }

  if (resumesQuery.error) {
    return <ErrorState message={resumesQuery.error} onRetry={() => resumesQuery.refresh()} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="section-label">Resume builder</p>
            <DemoBadge>Local templates</DemoBadge>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-navy-900">Build a resume you explicitly approve</h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-500">
            Saving a draft never publishes it. Preview the PDF, review every line and tick the approval checkbox before publishing.
          </p>
        </div>
        <button type="button" className="btn-primary shrink-0" onClick={startNew}>
          <FilePlus2 className="h-4 w-4" /> New resume
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="space-y-3">
          <div className="card p-3">
            <div className="flex items-center justify-between px-1 pb-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Your resumes</p>
              <span className="badge-slate">{resumes.length}</span>
            </div>
            {resumes.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-4 text-center">
                <FileText className="mx-auto h-6 w-6 text-slate-300" />
                <p className="mt-2 text-xs text-slate-500">No resumes yet.</p>
                <button type="button" className="btn-secondary btn-sm mt-2" onClick={startNew}>
                  Create one
                </button>
              </div>
            ) : (
              <div className="space-y-1">
                {resumes.map((resume) => {
                  const active = form?.id === resume.id;
                  return (
                    <button
                      key={resume.id}
                      type="button"
                      onClick={() => selectResume(resume)}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        active ? 'border-amber-300 bg-amber-50/70 ring-1 ring-amber-200' : 'border-transparent hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className={`min-w-0 flex-1 truncate text-sm font-semibold ${active ? 'text-amber-900' : 'text-navy-900'}`}>
                          {resume.title}
                        </p>
                        <span className={resume.isPublished ? 'badge-green' : 'badge-slate'}>
                          {resume.isPublished ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <p className="mt-1 text-[10px] text-slate-500">Updated {formatDate(resume.updatedAt)}</p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="card p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Quick actions</p>
            <div className="mt-2 space-y-1.5">
              <button type="button" className="btn-secondary btn-sm w-full justify-start" onClick={generateSummary} disabled={!form || generating}>
                {generating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                Generate summary
              </button>
              <button type="button" className="btn-secondary btn-sm w-full justify-start" onClick={translateBullets} disabled={!form || translating}>
                {translating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Wand2 className="h-3.5 w-3.5" />}
                Translate all bullets
              </button>
              <button type="button" className="btn-secondary btn-sm w-full justify-start" onClick={() => setPreviewOpen(true)} disabled={!form}>
                <FileText className="h-3.5 w-3.5" /> Preview resume
              </button>
              <button type="button" className="btn-secondary btn-sm w-full justify-start" onClick={downloadPdf} disabled={!form}>
                <Download className="h-3.5 w-3.5" /> Download PDF
              </button>
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-slate-400">
              Generated content uses local templates and may need editing. This demo does not connect to a real AI model.
            </p>
          </div>
        </aside>

        {!form ? (
          <div className="card flex min-h-[420px] items-center justify-center p-6">
            <EmptyState
              icon={FileText}
              title="Select a resume or create a new one"
              description="Your resume is a private draft until you review it and explicitly publish."
              action={
                <button type="button" className="btn-primary btn-sm" onClick={startNew}>
                  <FilePlus2 className="h-3.5 w-3.5" /> Create resume
                </button>
              }
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="card p-5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="section-label">{form.id ? 'Editing resume' : 'New private draft'}</p>
                    <span className={form.isPublished ? 'badge-green' : 'badge-slate'}>
                      {form.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <label className="label mt-3" htmlFor="resume-title">Resume title</label>
                  <input
                    id="resume-title"
                    className="input max-w-xl"
                    value={form.title}
                    onChange={(event) => updateField('title', event.target.value)}
                    maxLength={160}
                    placeholder="e.g. Operations Leadership Resume"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn-secondary btn-sm" onClick={() => setPreviewOpen(true)}>
                    <FileText className="h-3.5 w-3.5" /> Preview
                  </button>
                  <button type="button" className="btn-secondary btn-sm" onClick={downloadPdf}>
                    <Download className="h-3.5 w-3.5" /> PDF
                  </button>
                  {form.id && (
                    <button type="button" className="btn-danger btn-sm" onClick={() => setDeleteTarget(form)}>
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="label mb-0" htmlFor="resume-summary">Professional summary</label>
                  <button type="button" className="btn-ghost btn-sm px-2 text-amber-700" onClick={generateSummary} disabled={generating}>
                    {generating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                    Generate with local templates
                  </button>
                </div>
                <textarea
                  id="resume-summary"
                  className="textarea mt-1.5"
                  rows={4}
                  value={form.summary}
                  onChange={(event) => updateField('summary', event.target.value)}
                  placeholder="Summarise the leadership, delivery and domain value you bring to a civilian employer."
                />
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{form.summary.length} characters</span>
                  <span>Review and edit before publishing.</span>
                </div>
              </div>
            </div>

            <div className="card p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="section-label">Experience</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Translate service into outcomes</h3>
                </div>
                <button type="button" className="btn-secondary btn-sm" onClick={addExperience}>
                  <Plus className="h-3.5 w-3.5" /> Add role
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {form.experience.map((item, index) => (
                  <div key={index} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Role {index + 1}</p>
                      <div className="flex items-center gap-1">
                        <button type="button" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy-900" onClick={() => moveExperience(index, -1)} disabled={index === 0} aria-label="Move role up">
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button type="button" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy-900" onClick={() => moveExperience(index, 1)} disabled={index === form.experience.length - 1} aria-label="Move role down">
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button type="button" className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600" onClick={() => removeExperience(index)} aria-label="Remove role">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="label" htmlFor={`role-${index}`}>Role title</label>
                        <input id={`role-${index}`} className="input" value={item.role} onChange={(event) => updateExperience(index, 'role', event.target.value)} placeholder="e.g. Operations Programme Lead" />
                      </div>
                      <div>
                        <label className="label" htmlFor={`organization-${index}`}>Organization</label>
                        <input id={`organization-${index}`} className="input" value={item.organization} onChange={(event) => updateExperience(index, 'organization', event.target.value)} placeholder="e.g. Fictional Demo Organization" />
                      </div>
                      <div>
                        <label className="label" htmlFor={`period-${index}`}>Period</label>
                        <input id={`period-${index}`} className="input" value={item.period} onChange={(event) => updateExperience(index, 'period', event.target.value)} placeholder="e.g. 2018 – 2024" />
                      </div>
                      <div>
                        <label className="label" htmlFor={`location-${index}`}>Location</label>
                        <input id={`location-${index}`} className="input" value={item.location} onChange={(event) => updateExperience(index, 'location', event.target.value)} placeholder="e.g. Pune" />
                      </div>
                    </div>
                    <div className="mt-3">
                      <label className="label" htmlFor={`highlights-${index}`}>Highlights (one per line)</label>
                      <textarea
                        id={`highlights-${index}`}
                        className="textarea min-h-[100px]"
                        value={(item.highlights || []).join('\n')}
                        onChange={(event) =>
                          updateExperience(
                            index,
                            'highlights',
                            event.target.value.split('\n').map((line) => line.trim()).filter(Boolean)
                          )
                        }
                        placeholder="Led a cross-functional team of 120 people…&#10;Reduced equipment downtime by 34%…"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="section-label">Education</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Qualifications</h3>
                </div>
                <button type="button" className="btn-secondary btn-sm" onClick={addEducation}>
                  <Plus className="h-3.5 w-3.5" /> Add education
                </button>
              </div>
              <div className="mt-4 space-y-3">
                {form.education.map((item, index) => (
                  <div key={index} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Qualification {index + 1}</p>
                      <button type="button" className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600" onClick={() => removeEducation(index)} aria-label="Remove education">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-1">
                        <label className="label" htmlFor={`degree-${index}`}>Degree / programme</label>
                        <input id={`degree-${index}`} className="input" value={item.degree} onChange={(event) => updateEducation(index, 'degree', event.target.value)} placeholder="e.g. B.Tech" />
                      </div>
                      <div>
                        <label className="label" htmlFor={`institution-${index}`}>Institution</label>
                        <input id={`institution-${index}`} className="input" value={item.institution} onChange={(event) => updateEducation(index, 'institution', event.target.value)} placeholder="e.g. Demo Institute" />
                      </div>
                      <div>
                        <label className="label" htmlFor={`year-${index}`}>Year</label>
                        <input id={`year-${index}`} className="input" value={item.year} onChange={(event) => updateEducation(index, 'year', event.target.value)} placeholder="e.g. 2012" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5 sm:p-6">
              <p className="section-label">Skills and certifications</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">Make the evidence scannable</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="resume-skills">Core skills (comma separated)</label>
                  <textarea id="resume-skills" className="textarea min-h-[110px]" value={form.skills} onChange={(event) => updateField('skills', event.target.value)} placeholder="Project Management, People Leadership, Supply Chain" />
                </div>
                <div>
                  <label className="label" htmlFor="resume-certifications">Certifications (comma separated)</label>
                  <textarea id="resume-certifications" className="textarea min-h-[110px]" value={form.certifications} onChange={(event) => updateField('certifications', event.target.value)} placeholder="PMP (in progress), Lean Six Sigma Green Belt" />
                </div>
              </div>
            </div>

            <div className="card border-amber-200 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-navy-900">Review and publish</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Saving as a draft never shares this resume. Publishing requires your explicit approval and makes the resume part
                    of your published profile.
                  </p>
                  <label className="mt-3 flex cursor-pointer items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                    <input
                      type="checkbox"
                      checked={approved}
                      onChange={(event) => setApproved(event.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                    />
                    <span className="text-xs leading-relaxed text-amber-900">
                      I have reviewed this resume and approve publishing it as part of my profile. I understand it contains fictional
                      demo content and can be unpublished at any time.
                    </span>
                  </label>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className="btn-secondary" onClick={() => persist({ publish: false })} disabled={saving || publishing}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {saving ? 'Saving…' : 'Save as private draft'}
                </button>
                <button type="button" className="btn-amber" onClick={() => persist({ publish: true })} disabled={!approved || saving || publishing}>
                  {publishing ? <Loader2 className="h-4 w-4 animate-spin" /> : <BadgeCheck className="h-4 w-4" />}
                  {publishing ? 'Publishing…' : 'Save and publish resume'}
                </button>
                {form.isPublished && (
                  <button type="button" className="btn-danger" onClick={unpublish} disabled={saving || publishing}>
                    <X className="h-4 w-4" /> Unpublish
                  </button>
                )}
              </div>
              {!form.id && <p className="mt-2 text-[11px] text-slate-400">The first save creates a new resume record.</p>}
            </div>
          </div>
        )}
      </div>

      <SecurityNotice title="Keep the content civilian and fictional">
        Do not include unit numbers, operational locations, weapons details or real personal information. This resume builder is a
        demo tool and does not verify employment or credentials.
      </SecurityNotice>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Resume preview"
        description="Review the document as a PDF-ready page. Nothing is published from this preview."
        size="xl"
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" className="btn-secondary" onClick={() => setPreviewOpen(false)}>Close</button>
            <button type="button" className="btn-primary" onClick={downloadPdf}>
              <Download className="h-4 w-4" /> Download PDF
            </button>
          </div>
        }
      >
        {form && <ResumePaper profile={profile} form={form} />}
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete this resume?"
        description="This removes the resume from your account. If it was published, it will no longer be part of your employer-facing profile."
        footer={
          <div className="flex justify-end gap-2">
            <button type="button" className="btn-secondary" onClick={() => setDeleteTarget(null)}>Keep resume</button>
            <button type="button" className="btn-danger" onClick={deleteResume} disabled={deleting}>
              {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              {deleting ? 'Deleting…' : 'Delete resume'}
            </button>
          </div>
        }
      >
        <p className="text-sm leading-relaxed text-slate-600">
          <strong className="text-navy-900">{deleteTarget?.title}</strong> will be permanently removed from the local demo database.
          This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
