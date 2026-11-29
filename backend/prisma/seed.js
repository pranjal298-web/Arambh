import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function seedDatabase() {
  console.log('🌱 Starting Arambh Database Seeding...');

  // Clean existing data
  await prisma.notification.deleteMany();
  await prisma.quizResult.deleteMany();
  await prisma.roadmapTask.deleteMany();
  await prisma.sTARStory.deleteMany();
  await prisma.interviewSession.deleteMany();
  await prisma.jobApplication.deleteMany();
  await prisma.job.deleteMany();
  await prisma.employer.deleteMany();
  await prisma.mentor.deleteMany();
  await prisma.course.deleteMany();
  await prisma.buddyProfile.deleteMany();
  await prisma.familyConsent.deleteMany();
  await prisma.mentorshipRequest.deleteMany();
  await prisma.certification.deleteMany();
  await prisma.credential.deleteMany();
  await prisma.resume.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.veteranProfile.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('Demo1234!', 10);

  // 0. Mentors (fictional demo profiles)
  await prisma.mentor.createMany({
    data: [
      {
        name: 'Vikram Rao (Retd. Colonel)',
        professionalRole: 'VP — Supply Chain & Operations',
        expertise: 'Supply chain, warehouse operations, PMP transition',
        industry: 'Logistics & Manufacturing',
        experienceYears: 24,
        bio: 'Fictional mentor profile. Former logistics officer who moved into large-scale distribution leadership. Focused on helping veterans translate operational scope into business outcomes.',
        city: 'Pune',
        avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&fit=crop&q=80',
      },
      {
        name: 'Ananya Deshpande',
        professionalRole: 'Director of Engineering',
        expertise: 'Cloud infrastructure, engineering leadership, hiring',
        industry: 'Technology',
        experienceYears: 18,
        bio: 'Fictional mentor profile. Builds platform teams and mentors career switchers into technical programme management and infrastructure roles.',
        city: 'Bengaluru',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&fit=crop&q=80',
      },
      {
        name: 'Arvind Menon (Retd. Wing Commander)',
        professionalRole: 'Head of Programme Management',
        expertise: 'Defence programmes, PMO, stakeholder management',
        industry: 'Aerospace & Defence',
        experienceYears: 22,
        bio: 'Fictional mentor profile. Leads complex aerospace programmes and advises veterans on moving into PMO and programme leadership.',
        city: 'Delhi NCR',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&fit=crop&q=80',
      },
      {
        name: 'Priya Krishnan',
        professionalRole: 'Founder & CEO',
        expertise: 'Startups, fundraising, MSME growth',
        industry: 'Entrepreneurship',
        experienceYears: 15,
        bio: 'Fictional mentor profile. Founded two B2B service companies and advises early-stage founders on validation, pricing and vendor readiness.',
        city: 'Pune',
        avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&fit=crop&q=80',
      },
      {
        name: 'Rahul Bhatia (Retd. Major)',
        professionalRole: 'Senior Manager — People Operations',
        expertise: 'HR, talent acquisition, veteran hiring',
        industry: 'Consulting',
        experienceYears: 14,
        bio: 'Fictional mentor profile. Works with veteran hiring programmes and helps candidates frame leadership experience for corporate interviews.',
        city: 'Gurugram',
        avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&fit=crop&q=80',
      },
      {
        name: 'Meera Shah',
        professionalRole: 'Independent Board Advisor',
        expertise: 'Governance, risk, career strategy',
        industry: 'Financial Services',
        experienceYears: 26,
        bio: 'Fictional mentor profile. Advises senior professionals on board readiness, risk frameworks and long-term career positioning.',
        city: 'Mumbai',
        avatarUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=200&fit=crop&q=80',
      },
    ],
  });

  // 1. Create Major Arjun Singh (Veteran Demo Account)
  const arjunUser = await prisma.user.create({
    data: {
      email: 'arjun@arambh.demo',
      password: passwordHash,
      name: 'Major Arjun Singh (Retd.)',
      role: 'VETERAN',
    },
  });

  const arjunProfile = await prisma.veteranProfile.create({
    data: {
      userId: arjunUser.id,
      rank: 'Major',
      corps: 'Corps of Signals',
      yearsOfService: 12,
      bio: 'Disciplined and cross-functional operations leader with 12 years of military leadership in high-tempo telecommunications, team management of 120+ personnel, and mission-critical crisis resolution. Transitioning to corporate enterprise program management and operations.',
      linkedInHeadline: 'Operations & Program Leader | Ex-Military Officer (Signals) | Enterprise Project Delivery & Crisis Management',
      linkedinAbout:
        'I led communications and operations teams for 12 years, delivering critical infrastructure in demanding environments. I am now focused on programme management, technical operations and supply-chain leadership roles where calm execution and people-first leadership matter. All details here are fictional demo content.',
      targetRoles: 'Director of Operations, Technical Program Manager, Chief of Staff, Supply Chain Operations Lead',
      location: 'Pune, Maharashtra',
      phone: '+91 98765 43210',
      published: true,
      approvedForPublish: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&fit=crop&q=80',
    },
  });

  // Skills & Radar Scores
  await prisma.skill.createMany({
    data: [
      {
        veteranProfileId: arjunProfile.id,
        name: 'Crisis Management',
        category: 'CRISIS_MANAGEMENT',
        militaryEquivalent: 'Rapid Contingency Response & Tactical Escalation',
        proficiency: 95,
        radarScore: 95,
      },
      {
        veteranProfileId: arjunProfile.id,
        name: 'Team Leadership',
        category: 'LEADERSHIP',
        militaryEquivalent: 'Command of 120-person Field Signal Unit',
        proficiency: 90,
        radarScore: 90,
      },
      {
        veteranProfileId: arjunProfile.id,
        name: 'Adaptability',
        category: 'OPERATIONAL',
        militaryEquivalent: 'Cross-terrain Multi-hazard Operations',
        proficiency: 92,
        radarScore: 92,
      },
      {
        veteranProfileId: arjunProfile.id,
        name: 'Resource Optimization',
        category: 'LOGISTICS',
        militaryEquivalent: 'Equipment & Fleet Supply Line Allocation',
        proficiency: 88,
        radarScore: 88,
      },
      {
        veteranProfileId: arjunProfile.id,
        name: 'Strategic Execution',
        category: 'OPERATIONAL',
        militaryEquivalent: 'Synchronized Communications Architecture Execution',
        proficiency: 91,
        radarScore: 91,
      },
    ],
  });

  // Resume for Arjun
  await prisma.resume.create({
    data: {
      veteranProfileId: arjunProfile.id,
      title: 'Major Arjun Singh - Executive Operations Resume',
      summary: 'Distinguished operational leader with 12 years directing communications networks, high-stakes crisis response, and large-scale technical deployments. Proven capability to manage multimillion-rupee asset portfolios, steer cross-functional teams of 120+ members, and maintain 99.98% network uptime under rigorous constraints.',
      isPublished: true,
      userApproved: true,
      experienceJson: JSON.stringify([
        {
          role: 'Lead Operations & Communications Commander',
          organization: 'Indian Army — Corps of Signals (Fictionalized)',
          period: '2018 - 2024',
          location: 'Northern Sector',
          highlights: [
            'Spearheaded enterprise communication network uptime of 99.98% across 14 remote installations serving 2,500+ personnel.',
            'Managed capital assets worth ₹45+ Crores with zero audit discrepancies over a 6-year tenure.',
            'Mentored and developed 12 junior officers and 110 field technicians in protocols, safety compliance, and rapid diagnostics.'
          ]
        },
        {
          role: 'Operations & Logistics Officer',
          organization: 'Indian Army (Fictionalized)',
          period: '2012 - 2018',
          location: 'Western Command',
          highlights: [
            'Formulated end-to-end supply chain strategies for vehicle maintenance and radio payload delivery.',
            'Reduced supply turnaround time by 34% by instituting standardized checklists and digital inventory tracking.'
          ]
        }
      ]),
      educationJson: JSON.stringify([
        {
          degree: 'B.Tech in Electronics & Telecommunication Engineering',
          institution: 'Military College of Telecommunication Engineering (MCTE)',
          year: '2012'
        },
        {
          degree: 'Executive Management Certificate in Strategic Operations',
          institution: 'IIM Indore (MDP)',
          year: '2023'
        }
      ]),
      skillsJson: JSON.stringify([
        'Enterprise Project Management',
        'Cross-Functional Leadership',
        'Supply Chain Optimization',
        'Risk & Disaster Mitigation',
        'Budget Allocation & Asset Management',
        'Stakeholder Alignment',
        'SOP Formulation'
      ]),
      certificationsJson: JSON.stringify([
        'PMP® - Project Management Professional (In Progress)',
        'Certified ScrumMaster (CSM)',
        'Lean Six Sigma Green Belt'
      ])
    },
  });

  // Credentials (Simulated)
  await prisma.credential.createMany({
    data: [
      {
        veteranProfileId: arjunProfile.id,
        title: 'Advanced Strategic Leadership & Crisis Planning',
        issuer: 'Army War College (Fictional Simulation)',
        issueDate: '2021-08-15',
        expiryDate: 'Lifetime',
        verificationStatus: 'SIMULATED_VERIFIED',
        credentialCode: 'ARM-LEAD-2021-8841',
        verificationUrl: 'https://arambh.in/verify/simulated/ARM-LEAD-2021-8841',
        isSimulated: true,
      },
      {
        veteranProfileId: arjunProfile.id,
        title: 'Mission-Critical Telecommunications Network Engineering',
        issuer: 'Signal Training Centre (Fictional Simulation)',
        issueDate: '2019-04-10',
        expiryDate: 'Lifetime',
        verificationStatus: 'SIMULATED_VERIFIED',
        credentialCode: 'SIG-NET-2019-3012',
        verificationUrl: 'https://arambh.in/verify/simulated/SIG-NET-2019-3012',
        isSimulated: true,
      },
      {
        veteranProfileId: arjunProfile.id,
        title: 'Certified Lean Six Sigma Green Belt',
        issuer: 'Quality Council of India (Simulated Demo)',
        issueDate: '2023-11-20',
        expiryDate: '2026-11-20',
        verificationStatus: 'SIMULATED_VERIFIED',
        credentialCode: 'LSS-GB-2023-9042',
        verificationUrl: 'https://arambh.in/verify/simulated/LSS-GB-2023-9042',
        isSimulated: true,
      },
    ],
  });

  // Family Consent (Strict Privacy by Default)
  await prisma.familyConsent.create({
    data: {
      veteranProfileId: arjunProfile.id,
      shareHousingRelocation: false,
      shareJobProgress: false,
      shareInterviewProgress: false,
      shareCareerTransition: false,
      spouseName: 'Sunita Singh',
      spouseEmail: 'sunita.singh@example.com',
      notes: 'All resource sharing is veteran-controlled and strictly opt-in.',
    },
  });

  // STAR Story
  await prisma.sTARStory.create({
    data: {
      userId: arjunUser.id,
      title: 'Restoration of Critical Optical Fiber Communications During Monsoon Flash Floods',
      situation: 'Severe flash floods in a remote mountain sector severed 40 km of high-bandwidth optical fiber, blinding communications between 5 regional administrative and operational bases.',
      task: 'Restore 100% resilient telecommunications connectivity within 36 hours while keeping 3 field repair crews safe from landslides.',
      action: 'Mobilized emergency response protocol; deployed satellite redundant relays in 4 hours; coordinated aerial drone route recon for safe line splicing; established decentralized field repair nodes with hourly SITREPs.',
      result: 'Restored core operational data links in 22 hours (14 hours ahead of target) with zero casualties or equipment loss; commended for tactical agility and high-integrity crisis management.',
      civilianProjectSummary: 'Led emergency infrastructure disaster recovery during a natural catastrophe, restoring enterprise network backbone 38% faster than SLA target while managing cross-functional risk and field safety.',
      transferableSkills: 'Crisis Management, Incident Response, Disaster Recovery Planning, Cross-Functional Team Leadership, SLA Execution',
    },
  });

  // Roadmap Tasks
  await prisma.roadmapTask.createMany({
    data: [
      {
        userId: arjunUser.id,
        phase: 'DAY_30',
        title: 'Complete Arambh Profile & Civilian Translation',
        description: 'Map military responsibilities into industry-standard language and review soft-skills radar.',
        category: 'PROFILE',
        completed: true,
      },
      {
        userId: arjunUser.id,
        phase: 'DAY_30',
        title: 'Sanitize Experience & Pass Redaction Check',
        description: 'Ensure no military-sensitive unit codes or operational names appear in public summaries.',
        category: 'PROFILE',
        completed: true,
      },
      {
        userId: arjunUser.id,
        phase: 'DAY_30',
        title: 'Review Family Sharing Consent Settings',
        description: 'Inspect and configure family access toggles for relocation guides and spouse career support.',
        category: 'PROFILE',
        completed: true,
      },
      {
        userId: arjunUser.id,
        phase: 'DAY_60',
        title: 'Earn PMP Certification Credential',
        description: 'Complete 35 PDUs and take the simulated project management practice assessments.',
        category: 'UPSKILLING',
        completed: false,
      },
      {
        userId: arjunUser.id,
        phase: 'DAY_60',
        title: 'Connect with a Veteran Mentor in Pune',
        description: 'Reach out to ex-service leaders now holding VP/Director roles in corporate logistics.',
        category: 'NETWORKING',
        completed: false,
      },
      {
        userId: arjunUser.id,
        phase: 'DAY_90',
        title: 'Apply to 5 Veteran-Friendly Corporate Roles',
        description: 'Submit sanitized resumes to curated openings on the Arambh Employer Portal.',
        category: 'APPLICATION',
        completed: false,
      },
    ],
  });

  // Mock Interview Record
  await prisma.interviewSession.create({
    data: {
      userId: arjunUser.id,
      question: 'Tell me about a time you had to deliver results with conflicting priorities and limited resources.',
      userAnswer: 'In my unit, we had simultaneous demands from command to deploy three communications posts with only two generator sets. I prioritized the primary hub, staggered battery banks for secondary nodes, and kept hourly SITREPs with all officers.',
      feedback: 'Excellent demonstration of resource allocation and contingency thinking. To optimize for a corporate audience, replace military jargon like "command" with "executive stakeholders" and "SITREPs" with "progress updates".',
      score: 88,
      toneAnalysis: 'Authoritative, decisive, mission-focused. Slightly hierarchical.',
      improvedTone: 'In my operational leadership role, executive leadership required deploying three communications facilities while constrained to two generators. I conducted a business-impact analysis, allocated primary power to the highest-traffic site, engineered battery-backed scheduling for secondary units, and maintained hourly stakeholder alignment updates.',
    },
  });

  // 2. Create Employer User (Tata Group Recruiter Demo)
  const employerUser = await prisma.user.create({
    data: {
      email: 'recruiter@tatagroup.demo',
      password: passwordHash,
      name: 'Vikram Mehta (Tata Veteran Talent)',
      role: 'EMPLOYER',
    },
  });

  const tataEmployer = await prisma.employer.create({
    data: {
      userId: employerUser.id,
      companyName: 'Tata Group — Logistics & Infrastructure (Demo Listing)',
      industry: 'Logistics, Engineering & Supply Chain',
      logoUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&fit=crop&q=80',
      website: 'https://www.tata.com',
      isVeteranFriendly: true,
      description: 'Tata Group proudly values the discipline, high integrity, and operational mastery of Indian Armed Forces veterans across our mobility and infrastructure divisions.',
      location: 'Pune / Mumbai, Maharashtra',
      isDemo: true,
    },
  });

  // Additional Employers (Simulated)
  const mahindraUser = await prisma.user.create({
    data: {
      email: 'careers@mahindralogistics.demo',
      password: passwordHash,
      name: 'Pooja Deshmukh (Mahindra HR)',
      role: 'EMPLOYER',
    },
  });

  const mahindraEmployer = await prisma.employer.create({
    data: {
      userId: mahindraUser.id,
      companyName: 'Mahindra Logistics (Demo Listing)',
      industry: 'Supply Chain & Mobility',
      logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&fit=crop&q=80',
      website: 'https://www.mahindralogistics.com',
      isVeteranFriendly: true,
      description: 'Accelerating civilian careers for veterans in multimodal freight, fleet management, and large distribution hubs.',
      location: 'Pune, Maharashtra',
      isDemo: true,
    },
  });

  // Amazon India demo employer
  const amazonUser = await prisma.user.create({
    data: {
      email: 'talent@amazonindia.demo',
      password: passwordHash,
      name: 'Ritika Sharma (Amazon Demo Talent)',
      role: 'EMPLOYER',
    },
  });

  const amazonEmployer = await prisma.employer.create({
    data: {
      userId: amazonUser.id,
      companyName: 'Amazon India (Demo Listing)',
      industry: 'E-commerce & Logistics Technology',
      logoUrl: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=200&fit=crop&q=80',
      website: 'https://www.amazon.in',
      isVeteranFriendly: true,
      description: 'Fictional demo listing. Represents a veteran-friendly e-commerce operations and programme management employer.',
      location: 'Bengaluru / Hyderabad / Pune',
      isDemo: true,
    },
  });

  // Larsen & Toubro demo employer
  const ltUser = await prisma.user.create({
    data: {
      email: 'veterans@lnt.demo',
      password: passwordHash,
      name: 'Aditya Kulkarni (L&T Demo Talent)',
      role: 'EMPLOYER',
    },
  });

  const ltEmployer = await prisma.employer.create({
    data: {
      userId: ltUser.id,
      companyName: 'Larsen & Toubro (Demo Listing)',
      industry: 'Engineering, Construction & Infrastructure',
      logoUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=200&fit=crop&q=80',
      website: 'https://www.larsentoubro.com',
      isVeteranFriendly: true,
      description: 'Fictional demo listing for infrastructure project management, site operations and quality roles.',
      location: 'Pune / Mumbai / Delhi NCR',
      isDemo: true,
    },
  });

  // Jobs
  const tataJob1 = await prisma.job.create({
    data: {
      employerId: tataEmployer.id,
      title: 'Director of Field Operations & Logistics',
      description: 'Seeking a seasoned operational leader with deep experience running large cross-functional teams, inventory distribution, fleet management, and contingency planning. Armed forces experience in ASC or Signals highly appreciated.',
      location: 'Pune, Maharashtra',
      jobType: 'FULL_TIME',
      salaryRange: '₹28,00,000 - ₹36,00,000 PA',
      requiredSkills: 'Cross-Functional Leadership, Supply Chain, Crisis Mitigation, Budgeting, SOP Creation',
      militaryCorpsMapping: 'Army Service Corps (ASC), Corps of Signals, Corps of Engineers',
      isVeteranFriendly: true,
      isDemo: true,
    },
  });

  await prisma.job.create({
    data: {
      employerId: tataEmployer.id,
      title: 'Technical Program Manager — Critical Infrastructure',
      description: 'Oversee telecom and data connectivity rollout for logistics hubs across Western India. Responsible for vendor SLAs, hardware maintenance schedules, and cross-site communications.',
      location: 'Pune / Hybrid',
      jobType: 'FULL_TIME',
      salaryRange: '₹22,00,000 - ₹30,00,000 PA',
      requiredSkills: 'Network Operations, Telecommunications, Stakeholder Alignment, Disaster Recovery',
      militaryCorpsMapping: 'Corps of Signals, Corps of EME',
      isVeteranFriendly: true,
      isDemo: true,
    },
  });

  const mahindraJob = await prisma.job.create({
    data: {
      employerId: mahindraEmployer.id,
      title: 'Distribution Center Hub Operations Manager',
      description: 'Manage 300+ ground staff, automated warehousing systems, safety compliance, and crisis response at our Chakan fulfillment facility.',
      location: 'Pune, Maharashtra',
      jobType: 'FULL_TIME',
      salaryRange: '₹18,00,000 - ₹24,00,000 PA',
      requiredSkills: 'Team Leadership, Process Engineering, Safety Audits, Resource Optimization',
      militaryCorpsMapping: 'ASC, Infantry, Armoured Corps',
      isVeteranFriendly: true,
      isDemo: true,
    },
  });

  await prisma.job.createMany({
    data: [
      {
        employerId: amazonEmployer.id,
        title: 'Senior Operations Manager — Fulfilment Network',
        description: 'Lead a large fulfilment site with accountability for safety, quality, productivity and cost. Ideal for leaders who have run high-tempo logistics operations and can build strong teams.',
        location: 'Pune, Maharashtra',
        jobType: 'FULL_TIME',
        salaryRange: '₹24,00,000 - ₹32,00,000 PA',
        requiredSkills: 'Operations Leadership, Safety Management, Process Improvement, Data-Driven Decision Making',
        militaryCorpsMapping: 'ASC, EME, Corps of Engineers (experience-based mapping)',
        isVeteranFriendly: true,
        isDemo: true,
      },
      {
        employerId: amazonEmployer.id,
        title: 'Program Manager — Veteran Apprenticeship (12 months)',
        description: 'Structured apprenticeship for veterans moving into programme management. Includes mentoring, stakeholder communication and operations analytics.',
        location: 'Bengaluru / Hybrid',
        jobType: 'APPRENTICESHIP',
        salaryRange: '₹9,00,000 - ₹12,00,000 stipend PA',
        requiredSkills: 'Project Coordination, Stakeholder Communication, Excel, Adaptability',
        militaryCorpsMapping: 'All corps — individual experience assessed',
        isVeteranFriendly: true,
        isDemo: true,
      },
      {
        employerId: ltEmployer.id,
        title: 'Project Planning Manager — Infrastructure',
        description: 'Drive integrated project planning across large infrastructure sites. Coordinate engineering, procurement and construction stakeholders with a strong safety and quality focus.',
        location: 'Pune / Mumbai',
        jobType: 'FULL_TIME',
        salaryRange: '₹20,00,000 - ₹28,00,000 PA',
        requiredSkills: 'Project Planning, Primavera/MS Project, Risk Management, Stakeholder Alignment',
        militaryCorpsMapping: 'Corps of Engineers, EME, Signals (experience-based)',
        isVeteranFriendly: true,
        isDemo: true,
      },
      {
        employerId: ltEmployer.id,
        title: 'Quality & Safety Lead (Veteran Friendly)',
        description: 'Own site quality and safety systems, lead audits and coach teams on safe execution. Relevant technical and leadership experience valued over specific rank.',
        location: 'Delhi NCR',
        jobType: 'HYBRID',
        salaryRange: '₹15,00,000 - ₹21,00,000 PA',
        requiredSkills: 'Safety Audits, Quality Systems, Incident Investigation, Training Delivery',
        militaryCorpsMapping: 'EME, Engineers, ASC (experience-based)',
        isVeteranFriendly: true,
        isDemo: true,
      },
      {
        employerId: tataEmployer.id,
        title: 'Cybersecurity Operations Analyst (Apprenticeship)',
        description: 'Join a security operations team supporting critical infrastructure. Training provided in SIEM workflows, incident triage and reporting. Suitable for veterans with signals or IT exposure who want to reskill.',
        location: 'Pune / Remote',
        jobType: 'APPRENTICESHIP',
        salaryRange: '₹7,00,000 - ₹10,00,000 stipend PA',
        requiredSkills: 'Network Fundamentals, Incident Reporting, Attention to Detail, Willingness to Learn',
        militaryCorpsMapping: 'Signals, EME (aptitude-based, training provided)',
        isVeteranFriendly: true,
        isDemo: true,
      },
    ],
  });

  // Job Application (Major Arjun applied to Tata Job 1)
  await prisma.jobApplication.create({
    data: {
      userId: arjunUser.id,
      jobId: tataJob1.id,
      status: 'INTERVIEW',
      coverNote: 'Interested in leveraging 12 years of mission-critical logistics, multi-site communications, and team management to scale Tata distribution operations.',
    },
  });

  // Additional fictional, consented candidate profiles for the employer demo.
  const candidateSeeds = [
    {
      email: 'meera.iyer@arambh.demo',
      name: 'Captain Meera Iyer (Retd.)',
      rank: 'Captain',
      corps: 'Corps of Signals',
      years: 9,
      location: 'Pune, Maharashtra',
      bio: 'Fictional demo profile. Signals officer with experience in network operations, training delivery and cross-functional coordination. Transitioning into technical programme management.',
      headline: 'Technical Program Manager | Ex-Signals Officer | Network Operations & Team Leadership',
      targetRoles: 'Technical Program Manager, IT Operations Lead, Project Manager',
      skills: [
        { name: 'Crisis Management', category: 'CRISIS_MANAGEMENT', radarScore: 88 },
        { name: 'Team Leadership', category: 'LEADERSHIP', radarScore: 86 },
        { name: 'Adaptability', category: 'OPERATIONAL', radarScore: 90 },
        { name: 'Resource Optimization', category: 'LOGISTICS', radarScore: 82 },
        { name: 'Strategic Execution', category: 'OPERATIONAL', radarScore: 87 },
      ],
      summary:
        'Fictional candidate. Network operations leader with 9 years of experience coordinating secure communications, training teams and managing incident response. Now targeting technical programme management roles.',
      jobId: tataJob1.id,
      status: 'REVIEWING',
    },
    {
      email: 'sandeep.patil@arambh.demo',
      name: 'Naib Subedar Sandeep Patil (Retd.)',
      rank: 'Naib Subedar',
      corps: 'Army Service Corps',
      years: 15,
      location: 'Pune, Maharashtra',
      bio: 'Fictional demo profile. Logistics and inventory specialist with 15 years of experience in supply chain coordination, fleet management and warehouse audits. Seeking operations leadership in distribution.',
      headline: 'Warehouse & Distribution Operations Lead | Ex-ASC Logistics Specialist',
      targetRoles: 'Warehouse Operations Manager, Distribution Center Lead, Inventory Manager',
      skills: [
        { name: 'Crisis Management', category: 'CRISIS_MANAGEMENT', radarScore: 84 },
        { name: 'Team Leadership', category: 'LEADERSHIP', radarScore: 92 },
        { name: 'Adaptability', category: 'OPERATIONAL', radarScore: 85 },
        { name: 'Resource Optimization', category: 'LOGISTICS', radarScore: 94 },
        { name: 'Strategic Execution', category: 'OPERATIONAL', radarScore: 86 },
      ],
      summary:
        'Fictional candidate. Supply-chain and inventory leader with 15 years of experience managing high-volume stores, fleet readiness and audit compliance. Strong fit for distribution operations.',
      jobId: mahindraJob.id,
      status: 'APPLIED',
    },
    {
      email: 'neha.kulkarni@arambh.demo',
      name: 'Lieutenant Commander Neha Kulkarni (Retd.)',
      rank: 'Lieutenant Commander',
      corps: 'Indian Navy — Logistics Cadre',
      years: 11,
      location: 'Bengaluru, Karnataka',
      bio: 'Fictional demo profile. Procurement and logistics leader with experience in vendor management, contract negotiation and operational planning. Transitioning into supply chain and procurement roles.',
      headline: 'Procurement & Supply Chain Manager | Ex-Navy Logistics Officer',
      targetRoles: 'Procurement Manager, Supply Chain Manager, Operations Strategy',
      skills: [
        { name: 'Crisis Management', category: 'CRISIS_MANAGEMENT', radarScore: 86 },
        { name: 'Team Leadership', category: 'LEADERSHIP', radarScore: 88 },
        { name: 'Adaptability', category: 'OPERATIONAL', radarScore: 89 },
        { name: 'Resource Optimization', category: 'LOGISTICS', radarScore: 91 },
        { name: 'Strategic Execution', category: 'OPERATIONAL', radarScore: 90 },
      ],
      summary:
        'Fictional candidate. Procurement leader with 11 years of experience across vendor management, contract compliance and operational planning. Targeting supply chain and procurement leadership.',
      jobId: tataJob1.id,
      status: 'APPLIED',
    },
  ];

  for (const candidate of candidateSeeds) {
    const user = await prisma.user.create({
      data: {
        email: candidate.email,
        password: passwordHash,
        name: candidate.name,
        role: 'VETERAN',
      },
    });
    const profile = await prisma.veteranProfile.create({
      data: {
        userId: user.id,
        rank: candidate.rank,
        corps: candidate.corps,
        yearsOfService: candidate.years,
        bio: candidate.bio,
        linkedInHeadline: candidate.headline,
        targetRoles: candidate.targetRoles,
        location: candidate.location,
        published: true,
        approvedForPublish: true,
      },
    });
    await prisma.skill.createMany({
      data: candidate.skills.map((skill) => ({
        veteranProfileId: profile.id,
        name: skill.name,
        category: skill.category,
        militaryEquivalent: 'Fictional demo experience',
        proficiency: skill.radarScore,
        radarScore: skill.radarScore,
      })),
    });
    await prisma.resume.create({
      data: {
        veteranProfileId: profile.id,
        title: `${candidate.name} — Demo Resume`,
        summary: candidate.summary,
        isPublished: true,
        userApproved: true,
        experienceJson: JSON.stringify([
          {
            role: 'Operational Leadership Role (Fictional)',
            organization: 'Indian Armed Forces — Demo Profile',
            period: '2015 - 2024',
            location: candidate.location,
            highlights: [
              'Led cross-functional teams in high-tempo operational environments.',
              'Improved process reliability through standard operating playbooks and audits.',
              'Coached junior team members and coordinated with multiple stakeholders.',
            ],
          },
        ]),
        educationJson: JSON.stringify([
          { degree: 'Bachelor’s Degree (Fictional Demo)', institution: 'Demo University', year: '2014' },
        ]),
        skillsJson: JSON.stringify(candidate.skills.map((s) => s.name)),
        certificationsJson: JSON.stringify(['Demo certification — simulated']),
      },
    });
    await prisma.familyConsent.create({
      data: {
        veteranProfileId: profile.id,
        shareHousingRelocation: false,
        shareJobProgress: false,
        shareInterviewProgress: false,
        shareCareerTransition: false,
      },
    });
    await prisma.jobApplication.create({
      data: {
        userId: user.id,
        jobId: candidate.jobId,
        status: candidate.status,
        coverNote: 'Fictional demo application submitted by the seed script.',
      },
    });
  }

  // A second Arjun application to make the pipeline realistic.
  const amazonJob = await prisma.job.findFirst({
    where: { employerId: amazonEmployer.id, title: { contains: 'Senior Operations Manager' } },
  });
  if (amazonJob) {
    await prisma.jobApplication.create({
      data: {
        userId: arjunUser.id,
        jobId: amazonJob.id,
        status: 'APPLIED',
        coverNote: 'Demo application: interested in large-scale fulfilment operations leadership.',
      },
    });
  }

  // 3. Buddy Profiles for Pune, Bengaluru, Delhi NCR (Simulated)
  await prisma.buddyProfile.createMany({
    data: [
      {
        name: 'Lt. Col. Rajesh Nair (Retd.)',
        previousBranch: 'Indian Army — Corps of Engineers',
        civilianRole: 'Head of Facilities & Infrastructure @ Tech Park Pune',
        city: 'Pune',
        bio: 'Transitioned in 2021 to Pune tech corridor. Happy to guide incoming officers on housing near Hinjawadi/Kalyani Nagar, school admissions, and corporate cultural adjustment.',
        emailPlaceholder: 'rajesh.nair.buddy@arambh.demo',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&fit=crop&q=80',
        interests: 'Real Estate, Schooling, PMP Transition, Golf',
        isSimulated: true,
      },
      {
        name: 'Commander Priya Sharma (Retd.)',
        previousBranch: 'Indian Navy — Logistics Cadre',
        civilianRole: 'Associate VP of Procurement @ Global Supply Solutions',
        city: 'Bengaluru',
        bio: 'Moved to Whitefield, Bengaluru in 2020. I assist veterans and their spouses in navigating tech interviews, resume rewriting, and family relocation.',
        emailPlaceholder: 'priya.sharma.buddy@arambh.demo',
        avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&fit=crop&q=80',
        interests: 'Corporate Procurement, Spouse Mentorship, Startups',
        isSimulated: true,
      },
      {
        name: 'Wing Commander Amit Saxena (Retd.)',
        previousBranch: 'Indian Air Force — Aeronautical Engineering',
        civilianRole: 'Director of Aerospace Quality Systems @ Defense Tech Gurgaon',
        city: 'Delhi NCR',
        bio: 'Gurgaon-based veteran helping transitioners decode defense aerospace startups, MSME incentives, and corporate executive transitions.',
        emailPlaceholder: 'amit.saxena.buddy@arambh.demo',
        avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&fit=crop&q=80',
        interests: 'Defense Manufacturing, MSME Grants, Noida/Gurgaon Relocation',
        isSimulated: true,
      },
    ],
  });

  // 4. Spouse & Veteran Family Upskilling Courses
  await prisma.course.createMany({
    data: [
      {
        title: 'Full-Stack Digital Marketing & Brand Strategy for Remote Careers',
        provider: 'Arambh Spouse Career Initiative',
        duration: '8 Weeks (Self-Paced / Weekend Live)',
        category: 'REMOTE_WORK',
        isFree: true,
        sponsoredBy: 'Tata Community Initiatives Trust (Demo)',
        enrollUrl: 'https://arambh.in/courses/remote-marketing',
        level: 'Beginner to Intermediate',
        isSimulated: true,
      },
      {
        title: 'Cloud Financial Operations (FinOps) & Data Analytics',
        provider: 'AWS Veteran & Spouse Fellowship',
        duration: '10 Weeks',
        category: 'TECH',
        isFree: true,
        sponsoredBy: 'Cloud Veterans Alliance (Demo)',
        enrollUrl: 'https://arambh.in/courses/cloud-finops',
        level: 'Intermediate',
        isSimulated: true,
      },
      {
        title: 'Certified Instructional Designer & Corporate Training Lead',
        provider: 'National Skill Development Academy (Demo)',
        duration: '6 Weeks',
        category: 'SPOUSE_PROGRAM',
        isFree: true,
        sponsoredBy: 'Veterans Family Foundation',
        enrollUrl: 'https://arambh.in/courses/instructional-design',
        level: 'All Levels',
        isSimulated: true,
      },
      {
        title: 'Agile Product Management & Scrum Fundamentals',
        provider: 'Arambh Academy',
        duration: '4 Weeks',
        category: 'BUSINESS',
        isFree: true,
        sponsoredBy: 'Arambh Hackathon Initiative',
        enrollUrl: 'https://arambh.in/courses/agile-fundamentals',
        level: 'Beginner',
        isSimulated: true,
      },
    ],
  });

  // 5. Standard Certifications for ROI Calculator
  await prisma.certification.createMany({
    data: [
      {
        name: 'Project Management Professional (PMP)®',
        category: 'Project Management',
        standardCost: 42000,
        estimatedSalaryIncreasePct: 24,
        averageCompletionWeeks: 12,
        demandLevel: 'VERY_HIGH',
      },
      {
        name: 'Lean Six Sigma Black Belt (LSSBB)',
        category: 'Process Excellence & Quality',
        standardCost: 35000,
        estimatedSalaryIncreasePct: 20,
        averageCompletionWeeks: 8,
        demandLevel: 'HIGH',
      },
      {
        name: 'AWS Certified Solutions Architect — Associate',
        category: 'Cloud & Infrastructure',
        standardCost: 15000,
        estimatedSalaryIncreasePct: 28,
        averageCompletionWeeks: 10,
        demandLevel: 'VERY_HIGH',
      },
      {
        name: 'Certified Supply Chain Professional (CSCP)',
        category: 'Supply Chain & Logistics',
        standardCost: 55000,
        estimatedSalaryIncreasePct: 22,
        averageCompletionWeeks: 14,
        demandLevel: 'HIGH',
      },
      {
        name: 'Certified Information Security Manager (CISM)',
        category: 'Cybersecurity & Risk',
        standardCost: 48000,
        estimatedSalaryIncreasePct: 30,
        averageCompletionWeeks: 12,
        demandLevel: 'VERY_HIGH',
      },
    ],
  });

  // 6. Demo notifications, quiz result and mentorship history
  await prisma.notification.createMany({
    data: [
      {
        userId: arjunUser.id,
        title: 'Welcome to Arambh',
        message: 'Your demo profile is ready. Review the security notice and explore each tab at your own pace.',
        type: 'INFO',
        read: false,
      },
      {
        userId: arjunUser.id,
        title: 'Profile approved and published',
        message: 'Your profile is visible to employer accounts. You can unpublish it at any time from the Profile tab.',
        type: 'SECURITY',
        read: false,
      },
      {
        userId: arjunUser.id,
        title: 'Application moved to interview',
        message: 'Your demo application for Director of Field Operations & Logistics is in the interview stage.',
        type: 'APPLICATION',
        read: true,
      },
      {
        userId: arjunUser.id,
        title: 'Family sharing is off',
        message: 'All family consent toggles are off by default. Nothing is shared until you choose to enable a category.',
        type: 'CONSENT',
        read: false,
      },
    ],
  });

  await prisma.quizResult.create({
    data: {
      userId: arjunUser.id,
      score: 83,
      correctCount: 5,
      total: 6,
      answersJson: JSON.stringify([
        { questionId: 'q1', selectedOption: 'B' },
        { questionId: 'q2', selectedOption: 'B' },
        { questionId: 'q3', selectedOption: 'B' },
        { questionId: 'q4', selectedOption: 'B' },
        { questionId: 'q5', selectedOption: 'C' },
        { questionId: 'q6', selectedOption: 'A' },
      ]),
    },
  });

  await prisma.mentorshipRequest.create({
    data: {
      userId: arjunUser.id,
      mentorName: 'Vikram Rao (Retd. Colonel)',
      mentorRole: 'VP — Supply Chain & Operations',
      mentorIndustry: 'Logistics & Manufacturing',
      message:
        'Fictional demo request: I would value a conversation about moving from military logistics into distribution leadership in Pune.',
      status: 'ACCEPTED',
    },
  });

  // 7. Admin user
  await prisma.user.create({
    data: {
      email: 'admin@arambh.demo',
      password: passwordHash,
      name: 'Arambh System Administrator',
      role: 'ADMIN',
    },
  });

  console.log('✅ Arambh database seeded successfully with Major Arjun Singh, Tata Group, jobs, courses, and buddies!');
}

// Run directly if called
if (process.argv[1]?.endsWith('seed.js')) {
  seedDatabase()
    .then(async () => {
      await prisma.$disconnect();
    })
    .catch(async (e) => {
      console.error('Error seeding database:', e);
      await prisma.$disconnect();
      process.exit(1);
    });
}
