export interface DevelopmentArea {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  accentColor: 'blue' | 'orange' | 'navy';
  iconName: 'cpu' | 'messageSquare' | 'compass' | 'layers';
  image: string;
  imageAlt: string;
  focusAreas: string[];
  outcomes: string[];
  activities: string[];
}

export const DEVELOPMENT_AREAS: DevelopmentArea[] = [
  {
    id: 'technology-digital-skills',
    number: '01',
    title: 'Technology & Digital Skills',
    shortTitle: 'Technology',
    summary:
      'Learn practical, industry-relevant technology skills and develop the ability to keep learning independently.',
    description:
      'Build lasting technical fluency anchored in foundational concepts, modern digital workflows, and self-directed problem solving so you adapt confidently as tools evolve.',
    accentColor: 'blue',
    iconName: 'cpu',
    image: '/src/assets/images/career_tech_skills_1796375496782.jpg',
    imageAlt: 'Two learners pair-programming together at a sunlit workstation displaying software code and web application interfaces',
    focusAreas: [
      'Technical foundations',
      'Digital tools',
      'Industry-relevant technologies',
      'Independent learning',
      'Technology application',
    ],
    outcomes: [
      'Understand core technical concepts and how modern digital systems operate together.',
      'Navigate professional digital tools and technical documentation independently.',
      'Apply technology thoughtfully to solve structured real-world problems.',
      'Build the self-learning habits required to master emerging technologies over time.',
    ],
    activities: [
      'Guided technical labs and structured tool walkthroughs',
      'Independent research and documentation synthesis exercises',
      'Applied technical build tasks using industry-standard workflows',
      'Troubleshooting drills focused on logical diagnosis',
    ],
  },
  {
    id: 'communication-excellence',
    number: '02',
    title: 'Communication Excellence',
    shortTitle: 'Communication',
    summary:
      'Build confidence in speaking, presentations, group discussions, professional writing, and interviews.',
    description:
      'Technical knowledge reaches its full value when articulated clearly. Develop poise, structured thinking, and persuasive clarity across spoken and written professional settings.',
    accentColor: 'orange',
    iconName: 'messageSquare',
    image: '/src/assets/images/career_public_speaking_1796375497015.jpg',
    imageAlt: 'Confident young graduate presenting a project slide deck to peers and mentors inside a bright workshop room',
    focusAreas: [
      'Public speaking',
      'Presentation skills',
      'Group discussions',
      'Professional writing',
      'Interview preparation',
    ],
    outcomes: [
      'Deliver clear, structured presentations with poise and audience awareness.',
      'Contribute constructively and persuasively in professional group discussions.',
      'Write concise, well-organized briefs, updates, and professional correspondence.',
      'Articulate skills, decisions, and reasoning effectively during interviews.',
    ],
    activities: [
      'Live presentation sessions with structured peer and mentor review',
      'Moderated group discussion rounds emphasizing active listening',
      'Professional writing exercises covering briefs, reports, and rationale',
      'Simulated interview dialogues focused on clarity and composure',
    ],
  },
  {
    id: 'leadership-life-skills',
    number: '03',
    title: 'Leadership & Life Skills',
    shortTitle: 'Leadership',
    summary:
      'Develop teamwork, accountability, problem-solving, time management, and decision-making.',
    description:
      'Cultivate the personal discipline, collaborative maturity, and ownership mindset that distinguish reliable contributors and emerging leaders in modern workplaces.',
    accentColor: 'navy',
    iconName: 'compass',
    image: '/src/assets/images/career_team_leadership_1796375497985.jpg',
    imageAlt: 'Four young professionals collaborating beside a project sprint and milestone whiteboard during a leadership workshop',
    focusAreas: [
      'Teamwork',
      'Accountability',
      'Problem-solving',
      'Time management',
      'Decision-making',
      'Leadership mindset',
    ],
    outcomes: [
      'Take consistent ownership of commitments, deadlines, and team responsibilities.',
      'Break complex challenges into actionable priorities and clear next steps.',
      'Collaborate across diverse perspectives with empathy and constructive candor.',
      'Make reasoned decisions under realistic time and resource constraints.',
    ],
    activities: [
      'Collaborative team sprints requiring shared planning and role ownership',
      'Time-boxed decision-making and prioritization scenarios',
      'Root-cause problem-solving workshops and retrospective reflections',
      'Peer coordination exercises that strengthen trust and accountability',
    ],
  },
  {
    id: 'practical-learning',
    number: '04',
    title: 'Practical Learning',
    shortTitle: 'Practical Learning',
    summary:
      'Apply knowledge through assignments, projects, demonstrations, presentations, and feedback.',
    description:
      'Bridge theory and execution by turning concepts into tangible work—tested, demonstrated publicly, evaluated rigorously, and refined through structured feedback.',
    accentColor: 'blue',
    iconName: 'layers',
    image: '/src/assets/images/program_practical_1796226766902.jpg',
    imageAlt: 'Learners building and demonstrating a live digital project together in a modern studio lab',
    focusAreas: [
      'Practical assignments',
      'Projects',
      'Demonstrations',
      'Presentations',
      'Peer activities',
      'Feedback and evaluation',
    ],
    outcomes: [
      'Translate abstract principles into complete, functional deliverables.',
      'Demonstrate and defend work clearly in front of mentors and peers.',
      'Incorporate structured evaluation into measurable next-iteration improvements.',
      'Accumulate verifiable practical experience suited for real professional environments.',
    ],
    activities: [
      'Applied assignments grounded in realistic workplace scenarios',
      'Individual and team project builds from planning through delivery',
      'Live work demonstrations with structured Q&A defense',
      'Iterative review cycles with documented mentor and peer feedback',
    ],
  },
];
