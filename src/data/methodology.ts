export interface MethodologyStage {
  step: string;
  verb: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  outcome: string;
  iconName: 'searchCheck' | 'bookOpen' | 'repeat' | 'hammer' | 'presentation' | 'trendingUp';
}

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    verb: 'ASSESS',
    title: 'Diagnostic Baseline & Readiness Mapping',
    summary:
      'Understand current skills and development needs through diagnostic baseline evaluations.',
    description:
      'Every meaningful transformation begins with an honest baseline. Before diving into execution, learners evaluate their existing strengths, technical foundations, communication habits, and priority growth areas.',
    highlights: [
      'Diagnostic baseline evaluations across core capabilities',
      'Clear visibility into strengths and priority skill gaps',
      'Focused personal development targets from day one',
    ],
    outcome: 'A clear starting benchmark and intentional focus areas.',
    iconName: 'searchCheck',
  },
  {
    step: '02',
    verb: 'LEARN',
    title: 'Structured Industry-Aligned Pathways',
    summary:
      'Follow a structured learning pathway aligned with industry standards and expert curation.',
    description:
      'Rather than fragmented tutorials, learners progress through thoughtfully sequenced concepts designed around how modern professionals think, build, and communicate in real environments.',
    highlights: [
      'Curated foundations aligned with current professional expectations',
      'Balanced integration of technical and human capabilities',
      'Clear conceptual mental models over rote memorization',
    ],
    outcome: 'Grounded understanding ready for immediate application.',
    iconName: 'bookOpen',
  },
  {
    step: '03',
    verb: 'PRACTISE',
    title: 'Deliberate Drills & Peer Application',
    summary:
      'Apply concepts through interactive activities, labs, speed drills, and peer exercises.',
    description:
      'Understanding becomes instinct only through repetition. Learners test concepts in guided labs, focused speed drills, communication rounds, and collaborative peer exercises.',
    highlights: [
      'Interactive labs and hands-on skill exercises',
      'Focused speed drills for fluency and precision',
      'Collaborative peer sessions that mirror workplace dynamics',
    ],
    outcome: 'Active confidence forged through consistent repetition.',
    iconName: 'repeat',
  },
  {
    step: '04',
    verb: 'BUILD',
    title: 'Applied Projects & Team Initiatives',
    summary:
      'Create practical assignments, test plans, live applications, and team initiatives.',
    description:
      'Learners move beyond isolated exercises to construct cohesive deliverables—planning, testing, building live solutions, and coordinating across team responsibilities.',
    highlights: [
      'End-to-end practical assignments and structured test plans',
      'Live applications and tangible work artifacts',
      'Cross-functional team initiatives requiring shared ownership',
    ],
    outcome: 'Real deliverables demonstrating execution under realistic standards.',
    iconName: 'hammer',
  },
  {
    step: '05',
    verb: 'DEMONSTRATE',
    title: 'Public Presentation & Solution Defense',
    summary:
      'Present work publicly, articulate rationale, defend solutions, and explain learning.',
    description:
      'Capability must be visible and communicable. Learners present completed work openly, walk through architectural or strategic choices, respond to questions, and reflect on lessons learned.',
    highlights: [
      'Public demonstrations of completed work and live outcomes',
      'Clear articulation of trade-offs, rationale, and design choices',
      'Confident defense of solutions under constructive questioning',
    ],
    outcome: 'Poise, clarity, and ownership when presenting your work.',
    iconName: 'presentation',
  },
  {
    step: '06',
    verb: 'IMPROVE',
    title: 'Structured Feedback & Iterative Growth',
    summary:
      'Receive structured mentor feedback, measure matrix progress, and refine capability.',
    description:
      'Growth is an ongoing cycle. Detailed mentor evaluations illuminate blind spots, track progression against clear capability criteria, and guide targeted refinement for the next cycle.',
    highlights: [
      'Actionable, structured mentor feedback on technical and soft skills',
      'Progress tracking across clearly defined capability dimensions',
      'Intentional refinement loops that compound professional maturity',
    ],
    outcome: 'Measurable progression from baseline potential to readiness.',
    iconName: 'trendingUp',
  },
];

export interface BenefitItem {
  title: string;
  description: string;
  iconName:
    | 'briefcase'
    | 'wrench'
    | 'mic'
    | 'users'
    | 'folderKanban'
    | 'messageCircle'
    | 'refreshCw'
    | 'award';
}

export const WHY_REINVENT_CAREER: BenefitItem[] = [
  {
    title: 'Industry-Relevant Learning',
    description: 'Focused on capabilities that align directly with real workplace expectations.',
    iconName: 'briefcase',
  },
  {
    title: 'Practical Skill Development',
    description: 'Every concept moves rapidly from study into structured hands-on execution.',
    iconName: 'wrench',
  },
  {
    title: 'Communication Confidence',
    description: 'Build clear, poised speaking, presentation, and professional writing habits.',
    iconName: 'mic',
  },
  {
    title: 'Leadership Development',
    description: 'Strengthen accountability, teamwork, time management, and sound judgment.',
    iconName: 'users',
  },
  {
    title: 'Project-Based Experience',
    description: 'Create tangible assignments and live initiatives that prove what you can do.',
    iconName: 'folderKanban',
  },
  {
    title: 'Structured Feedback',
    description: 'Receive clear, constructive evaluations designed to accelerate refinement.',
    iconName: 'messageCircle',
  },
  {
    title: 'Continuous Improvement',
    description: 'Cultivate independent learning habits that sustain growth across your career.',
    iconName: 'refreshCw',
  },
  {
    title: 'Career Readiness',
    description: 'Prepare thoroughly to step into professional environments with assurance.',
    iconName: 'award',
  },
];

export interface CoreValue {
  number: string;
  title: string;
  description: string;
  iconName: 'sparkles' | 'lightbulb' | 'sprout' | 'shieldCheck' | 'handshake' | 'hammer';
}

export const BRAND_VALUES: CoreValue[] = [
  {
    number: '01',
    title: 'Excellence',
    description:
      'Holding high standards in thought, craft, communication, and follow-through across every task.',
    iconName: 'sparkles',
  },
  {
    number: '02',
    title: 'Innovation',
    description:
      'Embracing modern tools, fresh problem-solving perspectives, and adaptive ways of working.',
    iconName: 'lightbulb',
  },
  {
    number: '03',
    title: 'Growth',
    description:
      'Treating every challenge and critique as fuel for continuous personal and professional development.',
    iconName: 'sprout',
  },
  {
    number: '04',
    title: 'Accountability',
    description:
      'Owning commitments, deadlines, decisions, and outcomes with integrity and reliability.',
    iconName: 'shieldCheck',
  },
  {
    number: '05',
    title: 'Collaboration',
    description:
      'Building stronger solutions together through respectful dialogue, shared purpose, and teamwork.',
    iconName: 'handshake',
  },
  {
    number: '06',
    title: 'Practical Learning',
    description:
      'Measuring progress not by passive consumption, but by real capability applied and demonstrated.',
    iconName: 'hammer',
  },
];
