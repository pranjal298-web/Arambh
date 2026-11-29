import { BriefcaseBusiness, GraduationCap, HeartHandshake, LayoutDashboard, Settings, UserRound } from 'lucide-react';

export const PRIMARY_TABS = [
  {
    id: 'profile',
    label: 'Profile, Translator & Security',
    shortLabel: 'Profile Hub',
    description: 'Voice resume, redaction, resume builder, LinkedIn, radar and credentials.',
    path: '/app/profile',
    icon: UserRound,
  },
  {
    id: 'career',
    label: 'Career Growth, Calculators & Prep',
    shortLabel: 'Career Growth',
    description: 'STAR stories, interviews, scenarios, calculators, roadmap and mentorship.',
    path: '/app/career',
    icon: GraduationCap,
  },
  {
    id: 'family',
    label: 'Family, Community & Spouse Hub',
    shortLabel: 'Family Hub',
    description: 'Consent controls, relocation support and spouse career resources.',
    path: '/app/family',
    icon: HeartHandshake,
  },
  {
    id: 'employer',
    label: 'Recruiter & Employer SaaS Portal',
    shortLabel: 'Employer Portal',
    description: 'Veteran-friendly roles, JD translation, candidate discovery and analytics.',
    path: '/app/employer',
    icon: BriefcaseBusiness,
  },
];

export const WORKSPACE_LINKS = [
  { label: 'Dashboard', path: '/app', icon: LayoutDashboard },
  { label: 'Settings', path: '/app/settings', icon: Settings },
];

export const CITIES = ['Pune', 'Bengaluru', 'Delhi NCR'];

export const DEMO_DISCLAIMER =
  'Demo data only. All veteran, employer, mentor and buddy profiles are fictional. Do not enter classified, operational or real personal information.';

export const PRIVACY_NOTICE =
  'Arambh stores only the profile information you choose to provide. Recruiters can see your profile only after you explicitly approve and publish it. You can unpublish at any time. This hackathon demo is not certified compliant with any government or legal security standard.';
