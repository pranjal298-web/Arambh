import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileText,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  Wand2,
} from 'lucide-react';
import CopyButton from '../../components/CopyButton';
import { DemoBadge, EmptyState, SecurityNotice } from '../../components/States';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useToast } from '../../context/ToastContext';
import api, { getErrorMessage } from '../../services/api';
import { splitList } from '../../utils/format';

const SAMPLE_TRANSCRIPT =
  'I commanded a 120-person signals unit during Operation Demo Shield near Siachen Base. I was responsible for mission planning, logistics coordination and communications readiness across Unit 42. I managed AK-47 inventory, ran weekly SITREPs with the commanding officer and reduced equipment downtime by 34% through a new SOP. I also mentored 12 junior officers and coordinated with civilian vendors during a flood response.';

const splitLines = (value) =>
  String(value || '')
    .split(/\n+/)
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);

export default function VoiceTranslateStudio({ profile, onUseDraft }) {
  const { addToast } = useToast();
  const { supported, listening, transcript, interim, error: speechError, start, stop, reset, setTranscript } =
    useSpeechRecognition();
  const [text, setText] = useState('');
  const [scan, setScan] = useState(null);
  const [translation, setTranslation] = useState(null);
  const [summary, setSummary] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [generating, setGenerating] = useState(false);

  const targetRole = useMemo(() => splitList(profile?.targetRoles || '')[0] || 'Operations Leadership', [profile?.targetRoles]);

  useEffect(() => {
    if (transcript) setText(transcript);
  }, [transcript]);

  const updateText = (value) => {
    setText(value);
    setTranscript(value);
    setScan(null);
    setTranslation(null);
    setSummary(null);
  };

  const useSample = () => {
    updateText(SAMPLE_TRANSCRIPT);
    addToast({ type: 'info', title: 'Sample experience loaded', message: 'Fictional demo text — scan it to see redaction in action.' });
  };

  const clearAll = () => {
    reset();
    setText('');
    setScan(null);
    setTranslation(null);
    setSummary(null);
  };

  const runScan = async () => {
    if (!text.trim()) {
      addToast({ type: 'warning', title: 'Add some experience first', message: 'Speak, paste or load the sample text.' });
      return;
    }
    setScanning(true);
    try {
      const { data } = await api.post('/veterans/sanitize', { text });
      setScan(data);
      if (data.detectedCount) {
        addToast({
          type: 'warning',
          title: `${data.detectedCount} sensitive phrase${data.detectedCount === 1 ? '' : 's'} flagged`,
          message: 'Review each replacement before using this text.',
        });
      } else {
        addToast({ type: 'success', title: 'No demo patterns detected', message: 'This is still not a certified security review.' });
      }
    } catch (error) {
      addToast({ type: 'error', title: 'Could not scan text', message: getErrorMessage(error) });
    } finally {
      setScanning(false);
    }
  };

  const applyRedaction = () => {
    if (!scan) return;
    updateText(scan.sanitizedText);
    setScan(null);
    addToast({ type: 'success', title: 'Redaction applied', message: 'The sanitized text is now in your editor.' });
  };

  const translate = async () => {
    const lines = splitLines(scan?.sanitizedText || text);
    if (!lines.length) {
      addToast({ type: 'warning', title: 'Nothing to translate', message: 'Add at least one line of experience.' });
      return;
    }
    setTranslating(true);
    try {
      const { data } = await api.post('/resumes/translate-bullets', { bullets: lines });
      const translated = data.translated || [];
      setTranslation({ original: lines, translated });
      addToast({ type: 'success', title: 'Civilian language generated', message: 'Rule-based translation — edit every line before sharing.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not translate text', message: getErrorMessage(error) });
    } finally {
      setTranslating(false);
    }
  };

  const generateSummary = async () => {
    if (!text.trim()) {
      addToast({ type: 'warning', title: 'Add some experience first', message: 'A summary needs a little context to work from.' });
      return;
    }
    setGenerating(true);
    try {
      const { data } = await api.post('/resumes/generate-summary', {
        rank: profile?.rank,
        corps: profile?.corps,
        yearsOfService: profile?.yearsOfService,
        targetRole,
        experience: scan?.sanitizedText || text,
      });
      setSummary(data);
      addToast({ type: 'success', title: 'Summary generated', message: 'Review and edit it before saving to a resume.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Could not generate summary', message: getErrorMessage(error) });
    } finally {
      setGenerating(false);
    }
  };

  const sendToResume = () => {
    const translatedLines = translation?.translated?.length ? translation.translated : splitLines(scan?.sanitizedText || text);
    if (!translatedLines.length) {
      addToast({ type: 'warning', title: 'Nothing to send yet', message: 'Capture or paste experience first.' });
      return;
    }
    onUseDraft?.({
      title: `${targetRole} Resume`,
      summary: summary?.summary || profile?.bio || '',
      experience: [
        {
          role: targetRole,
          organization: `Transitioning from ${profile?.corps || 'the Armed Forces'} (fictional demo)`,
          period: 'Recent experience',
          location: profile?.location || '',
          highlights: translatedLines,
        },
      ],
      skills: (profile?.skills || []).map((skill) => skill.name),
      certifications: [],
    });
    addToast({ type: 'success', title: 'Draft sent to resume builder', message: 'Review the content and save it as a private draft.' });
  };

  return (
    <div className="space-y-5">
      <div className="card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <p className="section-label">Voice-to-resume studio</p>
              <DemoBadge>Simulated AI</DemoBadge>
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-navy-900">Speak naturally. We’ll help you translate it.</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
              Capture a memory of your service in plain language, scan it for demo-sensitive phrases, then turn it into civilian
              resume bullets. Nothing is published automatically.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-secondary btn-sm" onClick={useSample}>
              <Sparkles className="h-3.5 w-3.5" /> Use sample
            </button>
            <button type="button" className="btn-ghost btn-sm" onClick={clearAll}>
              <RotateCcw className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${listening ? 'bg-red-50 text-red-600 ring-1 ring-red-200' : 'bg-amber-50 text-amber-700 ring-1 ring-amber-100'}`}>
                  {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">{listening ? 'Listening…' : 'Voice capture'}</p>
                  <p className="text-[11px] text-slate-500">
                    {supported ? 'Browser speech recognition · en-IN' : 'Voice not supported in this browser'}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                {listening ? (
                  <button type="button" className="btn-danger btn-sm" onClick={stop}>
                    <MicOff className="h-3.5 w-3.5" /> Stop
                  </button>
                ) : (
                  <button type="button" className="btn-amber btn-sm" onClick={start} disabled={!supported}>
                    <Mic className="h-3.5 w-3.5" /> Start speaking
                  </button>
                )}
              </div>
            </div>

            {listening && (
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                Recording locally in your browser. Speak clearly and stop when finished.
              </div>
            )}
            {interim && <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs italic text-slate-500">{interim}</p>}
            {speechError && (
              <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {speechError}
              </p>
            )}

            <label htmlFor="experience-text" className="label mt-4">
              Your experience
            </label>
            <textarea
              id="experience-text"
              className="textarea min-h-[220px]"
              value={text}
              onChange={(event) => updateText(event.target.value)}
              placeholder="Example: I led a team of 80 people, planned complex operations and kept critical equipment running under pressure…"
            />
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>{text.trim().split(/\s+/).filter(Boolean).length} words</span>
              <span>Do not enter real classified or operational details.</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn-primary btn-sm" onClick={runScan} disabled={scanning}>
                {scanning ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ScanSearch className="h-3.5 w-3.5" />}
                {scanning ? 'Scanning…' : 'Scan for sensitive phrases'}
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={translate} disabled={translating}>
                {translating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Wand2 className="h-3.5 w-3.5" />}
                {translating ? 'Translating…' : 'Translate to civilian language'}
              </button>
              <button type="button" className="btn-ghost btn-sm" onClick={generateSummary} disabled={generating}>
                {generating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileText className="h-3.5 w-3.5" />}
                {generating ? 'Writing…' : 'Generate summary'}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ScanSearch className="h-4 w-4 text-amber-600" />
                  <p className="text-sm font-semibold text-navy-900">Redaction review</p>
                </div>
                {scan && (
                  <span className={scan.detectedCount ? 'badge-amber' : 'badge-green'}>
                    {scan.detectedCount ? `${scan.detectedCount} flagged` : 'No patterns found'}
                  </span>
                )}
              </div>

              {!scan ? (
                <div className="mt-3">
                  <EmptyState
                    icon={ShieldAlert}
                    title="Nothing scanned yet"
                    description="Run a scan to flag demo-sensitive phrases such as unit numbers, operation names or location references."
                    className="border-slate-200 bg-white/70 py-6"
                  />
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  {scan.replacements?.length > 0 ? (
                    <div className="space-y-2">
                      {scan.replacements.map((item, index) => (
                        <div key={`${item.original}-${index}`} className="rounded-lg border border-amber-200 bg-white p-2.5">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="rounded bg-red-50 px-1.5 py-0.5 font-medium text-red-700 line-through">{item.original}</span>
                            <ArrowRight className="h-3 w-3 text-slate-400" />
                            <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-medium text-emerald-700">{item.replacement}</span>
                          </div>
                          <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">{item.category}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 text-xs leading-relaxed text-emerald-800">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      No demo patterns were detected. This is a basic helper, not a certified military security review.
                    </div>
                  )}

                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Sanitized text</p>
                      <CopyButton text={scan.sanitizedText} label="Copy" variant="ghost" />
                    </div>
                    <p className="mt-2 max-h-36 overflow-y-auto whitespace-pre-wrap text-xs leading-relaxed text-slate-600">
                      {scan.sanitizedText}
                    </p>
                  </div>

                  {scan.replacements?.length > 0 && (
                    <button type="button" className="btn-secondary btn-sm w-full" onClick={applyRedaction}>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Apply sanitized text
                    </button>
                  )}
                  <p className="text-[10px] leading-relaxed text-slate-400">{scan.disclaimer}</p>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center gap-2">
                <Wand2 className="h-4 w-4 text-amber-600" />
                <p className="text-sm font-semibold text-navy-900">Civilian translation</p>
              </div>
              {!translation ? (
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  Translate mission planning into project planning, sitreps into progress updates and command into people leadership.
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {translation.translated.map((line, index) => (
                    <div key={index} className="rounded-lg border border-slate-200 p-2.5">
                      <p className="text-[11px] leading-relaxed text-slate-400 line-through">{translation.original[index]}</p>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-navy-900">{line}</p>
                    </div>
                  ))}
                  <p className="text-[10px] text-slate-400">Rule-based translation. Edit before using in a resume.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {summary && (
        <div className="card p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <p className="text-sm font-semibold text-navy-900">Generated professional summary</p>
              <DemoBadge>Simulated</DemoBadge>
            </div>
            <CopyButton text={summary.summary} label="Copy summary" />
          </div>
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-sm leading-relaxed text-slate-700">{summary.summary}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <p className="text-xs text-slate-500">Suggested headline:</p>
            <p className="text-xs font-semibold text-navy-900">{summary.headline}</p>
            <CopyButton text={summary.headline} label="Copy headline" variant="ghost" />
          </div>
          <p className="mt-2 text-[11px] text-slate-400">{summary.note}</p>
        </div>
      )}

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-100">
            <ClipboardCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-navy-900">Ready to turn this into a resume?</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
              Your translated bullets and summary will open in the resume builder as a private draft. Nothing is saved or published
              until you review it.
            </p>
          </div>
        </div>
        <button type="button" className="btn-primary shrink-0" onClick={sendToResume}>
          Continue in resume builder <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <SecurityNotice title="Basic redaction, not a security review">
        The scan is a deterministic demo helper that looks for a short list of example patterns. It cannot guarantee that text is
        safe to share. Never paste classified, operational or unit-sensitive information into this or any online tool.
      </SecurityNotice>
    </div>
  );
}
