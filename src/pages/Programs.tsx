import { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  MessageSquare,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { MediaFrame } from '../components/MediaFrame';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { Reveal } from '../components/Reveal';
import { ProgramsHubDiagram } from '../components/Artwork';
import { DEVELOPMENT_AREAS, DevelopmentArea } from '../data/services';

const AREA_ICONS = {
  cpu: Cpu,
  messageSquare: MessageSquare,
  compass: Compass,
  layers: Layers,
};

const ACCENT_THEME: Record<
  DevelopmentArea['accentColor'],
  { badgeBg: string; iconColor: string; numberColor: string; labelColor: string }
> = {
  blue: {
    badgeBg: 'bg-[#E6EBDD] border-[#1B4D3E]/20',
    iconColor: 'text-[#1B4D3E]',
    numberColor: 'text-[#8B6718]',
    labelColor: 'text-[#1B4D3E]',
  },
  orange: {
    badgeBg: 'bg-[#C8694A]/10 border-[#C8694A]/30',
    iconColor: 'text-[#A4482B]',
    numberColor: 'text-[#A4482B]',
    labelColor: 'text-[#A4482B]',
  },
  navy: {
    badgeBg: 'bg-[#E6EBDD] border-[#1B4D3E]/20',
    iconColor: 'text-[#14231E]',
    numberColor: 'text-[#1B4D3E]',
    labelColor: 'text-[#8B6718]',
  },
};

export default function Programs() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleAreas =
    selectedId === 'all'
      ? DEVELOPMENT_AREAS
      : DEVELOPMENT_AREAS.filter((area) => area.id === selectedId);

  return (
    <>
      <PageMeta
        title="Programs & Learning"
        description="Explore Reinvent Career's four core development areas: Technology & Digital Skills, Communication Excellence, Leadership & Life Skills, and Practical Learning."
      />

      {/* Institutional Header — Soft Sage (#E6EBDD): Text Left (55%), Hub Diagram Right (45%) */}
      <section className="border-b border-[#D3DDD1] bg-[#E6EBDD] py-10 md:py-11">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[55fr_45fr] lg:gap-10">
            <div className="order-1">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#A4482B]">
                Programs &amp; Learning
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-extrabold tracking-tight text-[#14231E] leading-[1.12]">
                Four Pillars of{' '}
                <span className="text-[#1B4D3E]">Professional Readiness.</span>
              </h1>
              <p className="mt-3.5 max-w-xl text-base sm:text-lg leading-relaxed text-[#4A5A53]">
                Reinvent Career organizes capability building around four interconnected learning areas—combining{' '}
                <span className="font-semibold text-[#1B4D3E]">technical fluency</span>,{' '}
                <span className="font-semibold text-[#A4482B]">clear communication</span>,{' '}
                <span className="font-semibold text-[#8B6718]">leadership discipline</span>, and{' '}
                <span className="font-semibold text-[#14231E]">practical execution</span>.
              </p>

              {/* Interactive Area Filter Bar */}
              <div
                role="tablist"
                aria-label="Filter learning areas"
                className="mt-6 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#D3DDD1] bg-[#FFFBF0] p-1.5 shadow-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedId === 'all'}
                  onClick={() => setSelectedId('all')}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                    selectedId === 'all'
                      ? 'bg-[#C9A24B] text-[#0F2E26] shadow-xs'
                      : 'text-[#4A5A53] hover:text-[#14231E] hover:bg-[#E6EBDD]'
                  }`}
                >
                  All Learning Areas
                </button>

                {DEVELOPMENT_AREAS.map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedId === area.id}
                    onClick={() => setSelectedId(area.id)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                      selectedId === area.id
                        ? 'bg-[#C9A24B] text-[#0F2E26] shadow-xs'
                        : 'text-[#4A5A53] hover:text-[#14231E] hover:bg-[#E6EBDD]'
                    }`}
                  >
                    {area.number}. {area.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <div className="order-2">
              <ProgramsHubDiagram
                selectedId={selectedId}
                onSelectArea={(id) => setSelectedId(id)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Learning Area Sections — Warm Cream (#F7F1E3): 55/45 split, alternating right/left */}
      <section className="bg-[#F7F1E3] py-10 md:py-12">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {visibleAreas.map((area, index) => {
            const Icon = AREA_ICONS[area.iconName];
            const theme = ACCENT_THEME[area.accentColor];
            const isImageLeft = index % 2 === 1;

            return (
              <Reveal key={area.id}>
                <article
                  id={area.id}
                  className="scroll-mt-20 overflow-hidden rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-5 sm:p-7 shadow-sm shadow-[#0F2E26]/[0.05]"
                >
                  <div
                    className={`grid grid-cols-1 items-center gap-6 md:gap-8 ${
                      isImageLeft
                        ? 'md:grid-cols-[45fr_55fr]'
                        : 'md:grid-cols-[55fr_45fr]'
                    }`}
                  >
                    {/* Mobile: text always first (order-1); Tablet/Desktop: alternates left/right */}
                    <div
                      className={`order-1 ${
                        isImageLeft ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${theme.badgeBg} ${theme.iconColor}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums ${theme.numberColor}`}
                        >
                          Area {area.number}
                        </span>
                      </div>

                      <h2 className="mt-3.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#14231E]">
                        {area.title}
                      </h2>

                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4A5A53]">
                        {area.description}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#E6EBDD]">
                        <h3 className={`font-display text-xs font-bold uppercase tracking-wider ${theme.labelColor}`}>
                          Core Focus
                        </h3>
                        <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#14231E]">
                          {area.focusAreas.join('  ·  ')}
                        </p>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-5 pt-4 border-t border-[#E6EBDD] sm:grid-cols-2">
                        <div>
                          <h3 className="font-display text-sm font-bold text-[#1B4D3E]">
                            What Learners Develop
                          </h3>
                          <ul className="mt-2.5 space-y-1.5">
                            {area.outcomes.map((outcome) => (
                              <li
                                key={outcome}
                                className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-[#4A5A53]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4D3E]"
                                  aria-hidden="true"
                                />
                                <span>{outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-display text-sm font-bold text-[#A4482B]">
                            How You Learn
                          </h3>
                          <ul className="mt-2.5 space-y-1.5">
                            {area.activities.map((activity) => (
                              <li
                                key={activity}
                                className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-[#4A5A53]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8694A]"
                                />
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Mobile: image below text (order-2); Tablet/Desktop: alternates right/left */}
                    <div
                      className={`order-2 ${
                        isImageLeft ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <div className="overflow-hidden rounded-xl border border-[#D3DDD1] bg-[#E6EBDD]">
                        <MediaFrame
                          src={area.image}
                          alt={area.imageAlt}
                          fallbackTitle={area.title}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <FinalCtaBand
        eyebrow="Structured Capability Building"
        title={
          <>
            See How Every{' '}
            <span className="text-[#C9A24B]">Learning Area Connects.</span>
          </>
        }
        description="Explore our six-stage learning methodology or connect with our team to discuss how Reinvent Career supports your development goals."
        primaryLabel="Explore Methodology"
        primaryTo="/methodology"
        secondaryLabel="Connect With Reinvent Career"
        secondaryTo="/contact"
      />
    </>
  );
}
