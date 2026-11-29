import PageHeader from '../components/PageHeader';
export default function ProfileHubPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Tab 1" title="Profile, Translator & Security" description="Voice-to-resume, redaction, resume builder, LinkedIn optimizer, radar and credential wallet." />
      <div className="card p-8 text-sm text-slate-500">Profile features are being connected in Phase 2.</div>
    </div>
  );
}
