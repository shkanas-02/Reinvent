import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Cpu,
  FolderKanban,
  Layers,
  MessageCircle,
  Mic,
  RefreshCw,
  Repeat,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';
import { MediaFrame } from '../components/MediaFrame';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { Reveal } from '../components/Reveal';
import { HeroPeakVisual, LearningCycleDiagram } from '../components/Artwork';
import { DEVELOPMENT_AREAS } from '../data/services';
import { WHY_REINVENT_CAREER } from '../data/methodology';

const BENEFIT_ICONS = {
  briefcase: Briefcase,
  wrench: Wrench,
  mic: Mic,
  users: Users,
  folderKanban: FolderKanban,
  messageCircle: MessageCircle,
  refreshCw: RefreshCw,
  award: Award,
};

const WHO_WE_ARE_POINTS = [
  {
    icon: Cpu,
    title: 'Technology Education',
    detail: 'Industry-relevant technical foundations and independent learning habits.',
    tone: 'forest' as const,
  },
  {
    icon: Mic,
    title: 'Communication & Leadership',
    detail: 'Confidence in speaking, presenting, teamwork, and accountability.',
    tone: 'terracotta' as const,
  },
  {
    icon: Layers,
    title: 'Practical Experience',
    detail: 'Hands-on assignments, real projects, demonstrations, and feedback.',
    tone: 'gold' as const,
  },
];

const PHILOSOPHY_POINTS = [
  {
    icon: BookOpen,
    title: 'Knowledge Creates Possibilities',
    detail: 'Structured pathways aligned with real industry standards.',
  },
  {
    icon: Repeat,
    title: 'Practice Builds Confidence',
    detail: 'Guided drills, team collaboration, and live presentations.',
  },
  {
    icon: TrendingUp,
    title: 'Experience Develops Capability',
    detail: 'Applied deliverables refined continuously through mentor review.',
  },
];

const PHILOSOPHY_CHAIN = [
  { word: 'LEARN', colorClass: 'text-[#F7F1E3]' },
  { word: 'LEAD', colorClass: 'text-[#DFBA61]' },
  { word: 'BUILD', colorClass: 'text-[#E4896A]' },
  { word: 'BECOME EMPLOYABLE', colorClass: 'text-[#C9A24B]' },
];

export default function Home() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <PageMeta
        title="Reinvent Career — Transforming Potential into Professional Excellence"
        description="Develop the technology, communication, leadership, and practical capabilities needed to thrive in today's professional world."
      />

      {/* Deep Emerald Hero — Text Left (55%) / Peak Path Right (45%) */}
      <section className="relative -mt-[76px] overflow-hidden bg-[#0A221B] pt-28 pb-12 text-[#F7F1E3] md:pt-32 md:pb-14 lg:pt-36 lg:pb-16">
        {/* Layered Animated Architectural & Atmospheric Background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_75%_at_15%_15%,rgba(27,77,62,0.92)_0%,rgba(15,46,38,0.9)_50%,rgba(9,31,25,1)_100%)]" />

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 28, -12, 0], y: [0, 16, -10, 0], scale: [1, 1.08, 0.96, 1] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full bg-[#246652]/45 blur-3xl"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, -24, 14, 0], y: [0, -18, 12, 0], scale: [1, 1.1, 0.98, 1] }
            }
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-16 right-[8%] h-[360px] w-[360px] rounded-full bg-[#C9A24B]/18 blur-3xl"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 18, -10, 0], y: [0, -14, 10, 0], opacity: [0.12, 0.2, 0.12] }
            }
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-24 left-[32%] h-[320px] w-[420px] rounded-full bg-[#C8694A]/14 blur-3xl"
          />

          <svg
            viewBox="0 0 1440 640"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <pattern id="heroArchGrid" width="56" height="56" patternUnits="userSpaceOnUse">
                <path
                  d="M 56 0 L 0 0 0 56"
                  fill="none"
                  stroke="#F7F1E3"
                  strokeOpacity="0.065"
                  strokeWidth="1"
                />
              </pattern>
              <radialGradient id="heroGridFade" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="65%" stopColor="white" stopOpacity="0.45" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
              <mask id="heroGridMask">
                <rect width="1440" height="640" fill="url(#heroGridFade)" />
              </mask>
            </defs>

            <rect width="1440" height="640" fill="url(#heroArchGrid)" mask="url(#heroGridMask)" />

            <motion.path
              d="M-80 470 C 260 360, 520 520, 860 360 C 1100 245, 1300 290, 1520 180"
              stroke="#C9A24B"
              strokeOpacity="0.18"
              strokeWidth="1.5"
              strokeDasharray="6 10"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -64] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M-60 540 C 310 420, 620 560, 940 420 C 1180 315, 1340 350, 1520 265"
              stroke="#F7F1E3"
              strokeOpacity="0.1"
              strokeWidth="1.25"
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M120 -20 C 420 140, 740 40, 1140 180 C 1310 240, 1410 190, 1520 140"
              stroke="#C9A24B"
              strokeOpacity="0.14"
              strokeWidth="1.25"
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>

          <motion.svg
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute right-[2%] top-1/2 h-[440px] w-[440px] -translate-y-1/2 opacity-75"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 65, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="200"
              cy="200"
              r="186"
              stroke="#C9A24B"
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="4 12"
            />
            <circle
              cx="200"
              cy="200"
              r="142"
              stroke="#F7F1E3"
              strokeOpacity="0.08"
              strokeWidth="1"
              strokeDasharray="2 8"
            />
          </motion.svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[55fr_45fr] lg:gap-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="order-1"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#C9A24B]">
                Transforming Potential into{' '}
                <span className="text-[#E4896A]">Professional Excellence</span>
              </p>

              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.5vw,3.1rem)] font-extrabold tracking-tight text-[#F7F1E3] leading-[1.12]">
                Transform Your Potential.
                <br />
                <span className="text-[#C9A24B]">Build Your Future.</span>
              </h1>

              <p className="mt-3.5 max-w-xl text-base sm:text-lg leading-relaxed text-[#C5D1C9]">
                Develop the{' '}
                <span className="font-semibold text-[#F7F1E3]">skills</span>,{' '}
                <span className="font-semibold text-[#DFBA61]">confidence</span>, and{' '}
                <span className="font-semibold text-[#F7F1E3]">practical experience</span>{' '}
                needed to thrive in today&apos;s professional world.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Button to="/programs" variant="primary" size="lg">
                  Explore Our Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/methodology" variant="outlineDark" size="lg">
                  Discover Our Approach
                </Button>
              </div>
            </motion.div>

            <div className="order-2">
              <HeroPeakVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Introduction — Warm Cream (#F7F1E3): Text Left (55%), Image Right (45%) */}
      <section className="border-b border-[#D3DDD1] bg-[#F7F1E3] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[55fr_45fr] lg:gap-10">
            <Reveal className="order-1 md:order-1">
              <SectionHeading
                eyebrow="Who We Are"
                eyebrowTone="terracotta"
                title={
                  <>
                    Your Potential Deserves a{' '}
                    <span className="text-[#1B4D3E]">Platform.</span>
                  </>
                }
              />

              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#4A5A53]">
                <span className="font-semibold text-[#14231E]">Reinvent Career</span> helps students and professionals bridge the gap between what they know and what the professional world expects.
              </p>

              <ul className="mt-5 space-y-3">
                {WHO_WE_ARE_POINTS.map((point) => {
                  const Icon = point.icon;
                  const iconStyle =
                    point.tone === 'terracotta'
                      ? 'border-[#C8694A]/30 bg-[#C8694A]/10 text-[#A4482B]'
                      : point.tone === 'gold'
                      ? 'border-[#C9A24B]/40 bg-[#C9A24B]/15 text-[#8B6718]'
                      : 'border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]';
                  return (
                    <li key={point.title} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${iconStyle}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-[#14231E]">
                          {point.title}
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#4A5A53]">
                          {point.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4D3E] transition-colors hover:text-[#8B6718]"
                >
                  Read About Our Institution
                  <ArrowRight className="h-4 w-4 text-[#A4482B]" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="order-2 md:order-2">
              <div className="overflow-hidden rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] shadow-sm shadow-[#0F2E26]/[0.06]">
                <MediaFrame
                  src="/src/assets/images/career_who_we_are_1796375496126.jpg"
                  alt="Diverse students and young professionals collaborating on software code and career projects around a sunlit seminar table"
                  fallbackTitle="Collaborative Career Learning"
                  priority
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Development Areas — Soft Sage (#E6EBDD) */}
      <section className="border-b border-[#D3DDD1] bg-[#E6EBDD] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="What Learners Develop"
                eyebrowTone="forest"
                title={
                  <>
                    Build the Skills That{' '}
                    <span className="text-[#1B4D3E]">Move You Forward.</span>
                  </>
                }
                description="Four structured development areas designed to convert knowledge into workplace-ready capability."
              />
              <Button to="/programs" variant="outline" size="md">
                Explore Programs
                <ArrowRight className="h-4 w-4 text-[#A4482B]" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEVELOPMENT_AREAS.map((area, index) => (
              <Reveal key={area.id} delay={index * 0.04} className="h-full">
                <ServiceCard area={area} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Journey — Warm Cream (#F7F1E3): Circular Six-Step Cycle */}
      <section className="border-b border-[#D3DDD1] bg-[#F7F1E3] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="How You Learn"
                eyebrowTone="gold"
                title={
                  <>
                    From Potential to{' '}
                    <span className="text-[#1B4D3E]">Professional Excellence.</span>
                  </>
                }
                description="Six continuous stages guide every learner from baseline evaluation to demonstrated capability."
              />
              <Button to="/methodology" variant="outline" size="md">
                View Full Methodology
                <ArrowRight className="h-4 w-4 text-[#8B6718]" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <div className="mt-7">
            <LearningCycleDiagram />
          </div>
        </div>
      </section>

      {/* Philosophy Highlight Section — Forest Green (#1B4D3E): Image Left (45%), Text Right (55%) */}
      <section className="border-b border-[#0F2E26]/20 bg-[#1B4D3E] py-10 md:py-12 text-[#F7F1E3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border border-[#C9A24B]/30 bg-[#0F2E26]/45 p-6 sm:p-8 shadow-lg shadow-black/15">
              <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[45fr_55fr] lg:gap-10">
                {/* Mobile: heading & text first (order-1); Tablet/Desktop: text right (md:order-2) */}
                <div className="order-1 md:order-2">
                  <SectionHeading
                    eyebrow="Our Philosophy"
                    eyebrowTone="gold"
                    title={
                      <>
                        Learning Should Lead to{' '}
                        <span className="text-[#DFBA61]">Real Capability.</span>
                      </>
                    }
                    theme="dark"
                  />
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C5D1C9]">
                    At Reinvent Career, professional growth happens when learning is continuously applied, demonstrated, and improved.
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {PHILOSOPHY_POINTS.map((point) => {
                      const Icon = point.icon;
                      return (
                        <li key={point.title} className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#C9A24B]/40 bg-[#1B4D3E] text-[#DFBA61]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold text-[#F7F1E3]">
                              {point.title}
                            </p>
                            <p className="text-xs sm:text-sm leading-relaxed text-[#C5D1C9]">
                              {point.detail}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Mobile: image below text (order-2); Tablet/Desktop: image left (md:order-1) */}
                <div className="order-2 md:order-1">
                  <div className="overflow-hidden rounded-xl border border-[#C9A24B]/30">
                    <MediaFrame
                      src="/src/assets/images/career_cohort_mentoring_1796375496951.jpg"
                      alt="Senior career mentor guiding a cohort of learners through career milestone pathways on a glass whiteboard"
                      fallbackTitle="Applied Mentorship Cohort"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#F7F1E3]/15 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {PHILOSOPHY_CHAIN.map((item, index) => (
                    <div key={item.word} className="flex items-center gap-2.5">
                      <span
                        className={`font-display text-sm sm:text-base font-extrabold tracking-tight ${item.colorClass}`}
                      >
                        {item.word}
                      </span>
                      {index < PHILOSOPHY_CHAIN.length - 1 && (
                        <ArrowRight
                          className="h-4 w-4 text-[#C9A24B]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Reinvent Career — Soft Sage (#E6EBDD) */}
      <section className="bg-[#E6EBDD] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Why Reinvent Career"
              eyebrowTone="terracotta"
              title={
                <>
                  More Than Learning.{' '}
                  <span className="text-[#1B4D3E]">A Journey of Transformation.</span>
                </>
              }
              description="Every aspect of the Reinvent Career framework is structured to prepare individuals for real professional expectations."
            />
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_REINVENT_CAREER.map((item, index) => {
              const Icon = BENEFIT_ICONS[item.iconName];
              const isTerracotta = index % 3 === 1;
              return (
                <Reveal key={item.title} delay={index * 0.02} className="h-full">
                  <div className="flex h-full flex-col rounded-xl border border-[#D3DDD1] bg-[#FFFBF0] p-5 shadow-xs shadow-[#0F2E26]/[0.04]">
                    <div
                      className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg border ${
                        isTerracotta
                          ? 'border-[#C8694A]/30 bg-[#C8694A]/10 text-[#A4482B]'
                          : 'border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#14231E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A5A53]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep Emerald Final CTA (#0F2E26) */}
      <FinalCtaBand />
    </>
  );
}
