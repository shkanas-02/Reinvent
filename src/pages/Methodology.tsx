import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Hammer,
  Presentation,
  Repeat,
  SearchCheck,
  TrendingUp,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { MethodologyStageIllustration } from '../components/Artwork';
import { METHODOLOGY_STAGES } from '../data/methodology';

const STAGE_ICONS = {
  searchCheck: SearchCheck,
  bookOpen: BookOpen,
  repeat: Repeat,
  hammer: Hammer,
  presentation: Presentation,
  trendingUp: TrendingUp,
};

export default function Methodology() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  const activeStage = METHODOLOGY_STAGES[activeIndex];
  const ActiveIcon = STAGE_ICONS[activeStage.iconName];

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(METHODOLOGY_STAGES.length - 1, prev + 1));
  };

  return (
    <>
      <PageMeta
        title="Our Learning Methodology"
        description="Discover Reinvent Career's six-stage development framework: Assess, Learn, Practise, Build, Demonstrate, and Improve."
      />

      {/* Compact Institutional Header (#E6EBDD) */}
      <section className="border-b border-[#D3DDD1] bg-[#E6EBDD] py-8 lg:py-9">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#A4482B]">
                Our Learning Methodology
              </p>
              <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#14231E] sm:text-3xl lg:text-4xl">
                A Structured Journey.{' '}
                <span className="text-[#1B4D3E]">Measurable Growth.</span>
              </h1>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4A5A53]">
                Our development framework transforms learning into demonstrated professional capability through six interconnected stages.
              </p>
            </div>
            <p className="font-display text-sm font-bold sm:whitespace-nowrap shrink-0">
              <span className="text-[#14231E]">Learn.</span>{' '}
              <span className="text-[#8B6718]">Lead.</span>{' '}
              <span className="text-[#A4482B]">Build.</span>{' '}
              <span className="text-[#1B4D3E]">Become Employable.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Compact Interactive Stepper & Panel (#F7F1E3) */}
      <section className="bg-[#F7F1E3] py-8 lg:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Desktop / Tablet Horizontal Stepper + Single Active Panel */}
          <div className="hidden md:block">
            {/* Horizontal Stepper Bar */}
            <div className="relative mb-5">
              <div
                aria-hidden="true"
                className="absolute top-5 left-12 right-12 h-0.5 bg-[#D3DDD1]"
              >
                <div
                  className="h-full bg-[#C9A24B] transition-all duration-300"
                  style={{
                    width: `${(activeIndex / (METHODOLOGY_STAGES.length - 1)) * 100}%`,
                  }}
                />
              </div>

              <div
                role="tablist"
                aria-label="Methodology stages"
                className="relative grid grid-cols-6 gap-2"
              >
                {METHODOLOGY_STAGES.map((stage, index) => {
                  const Icon = STAGE_ICONS[stage.iconName];
                  const isActive = index === activeIndex;
                  const isCompleted = index < activeIndex;

                  return (
                    <button
                      key={stage.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(index)}
                      className="group flex flex-col items-center text-center cursor-pointer focus-visible:rounded-xl p-1"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                          isActive
                            ? 'border-[#C9A24B] bg-[#1B4D3E] text-[#F7F1E3] shadow-sm shadow-[#0F2E26]/20 scale-105'
                            : isCompleted
                            ? 'border-[#C9A24B] bg-[#FFFBF0] text-[#1B4D3E]'
                            : 'border-[#D3DDD1] bg-[#FFFBF0] text-[#4A5A53] group-hover:border-[#C9A24B] group-hover:text-[#14231E]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`mt-2 font-mono text-[11px] font-semibold tabular-nums ${
                          isActive ? 'text-[#8B6718]' : 'text-[#4A5A53]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span
                        className={`mt-0.5 font-display text-xs lg:text-sm font-bold tracking-tight ${
                          isActive ? 'text-[#1B4D3E]' : 'text-[#4A5A53] group-hover:text-[#14231E]'
                        }`}
                      >
                        {stage.verb}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Detail Panel */}
            <div className="rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-6 lg:p-7 shadow-sm shadow-[#0F2E26]/[0.05]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-[55fr_45fr] md:items-center lg:gap-8">
                    <div>
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]">
                          <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-mono text-xs font-semibold tabular-nums text-[#A4482B]">
                            {activeStage.step} &ndash; {activeStage.verb}
                          </p>
                          <h2 className="font-display text-xl lg:text-2xl font-bold text-[#14231E]">
                            {activeStage.title}
                          </h2>
                        </div>
                      </div>

                      <p className="mt-3.5 text-sm sm:text-base font-medium leading-relaxed text-[#1B4D3E]">
                        {activeStage.summary}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5A53]">
                        {activeStage.description}
                      </p>

                      <div className="mt-4 rounded-xl border border-[#D3DDD1] bg-[#E6EBDD]/60 px-4 py-3">
                        <p className="text-xs font-semibold text-[#A4482B]">
                          Stage Outcome
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#14231E]">
                          {activeStage.outcome}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Distinct Stage SVG Illustration */}
                      <MethodologyStageIllustration step={activeStage.step} />

                      <div className="rounded-xl border border-[#D3DDD1] bg-[#E6EBDD]/65 p-4 sm:p-5">
                        <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#1B4D3E]">
                          Key Focus Points
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {activeStage.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#14231E]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4D3E]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Previous / Next Controls */}
              <div className="mt-6 flex items-center justify-between border-t border-[#E6EBDD] pt-4">
                <span className="font-mono text-xs font-medium tabular-nums text-[#4A5A53]">
                  Stage <span className="font-bold text-[#8B6718]">{activeStage.step}</span> of 0{METHODOLOGY_STAGES.length}
                </span>

                <div className="flex items-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handlePrev}
                    disabled={activeIndex === 0}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={handleNext}
                    disabled={activeIndex === METHODOLOGY_STAGES.length - 1}
                  >
                    Next
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Compact Accordion */}
          <div className="space-y-3 md:hidden">
            {METHODOLOGY_STAGES.map((stage, index) => {
              const Icon = STAGE_ICONS[stage.iconName];
              const isOpen = mobileOpenIndex === index;

              return (
                <div
                  key={stage.step}
                  className="overflow-hidden rounded-xl border border-[#D3DDD1] bg-[#FFFBF0] shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mobile-stage-panel-${stage.step}`}
                    onClick={() => setMobileOpenIndex(isOpen ? null : index)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          isOpen
                            ? 'border-[#C9A24B] bg-[#1B4D3E] text-[#F7F1E3]'
                            : 'border-[#D3DDD1] bg-[#E6EBDD] text-[#1B4D3E]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#8B6718]">
                          {stage.step}
                        </span>
                        <p className="font-display text-sm font-bold text-[#14231E]">
                          <span className="text-[#1B4D3E]">{stage.verb}</span> &mdash; {stage.title}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#4A5A53] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1B4D3E]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`mobile-stage-panel-${stage.step}`}
                      className="border-t border-[#E6EBDD] bg-[#F7F1E3] px-4 py-4 space-y-3"
                    >
                      <MethodologyStageIllustration step={stage.step} />

                      <p className="text-sm font-medium text-[#1B4D3E]">
                        {stage.summary}
                      </p>
                      <p className="text-sm leading-relaxed text-[#4A5A53]">
                        {stage.description}
                      </p>
                      <ul className="space-y-2 pt-1">
                        {stage.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#14231E]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4D3E]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="rounded-lg border border-[#D3DDD1] bg-[#FFFBF0] p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A4482B]">
                          Outcome
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#14231E]">
                          {stage.outcome}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaBand
        eyebrow="The Reinvent Career Standard"
        title={
          <>
            Learn. <span className="text-[#C9A24B]">Lead.</span>{' '}
            <span className="text-[#E4896A]">Build.</span> Become Employable.
          </>
        }
        description="Explore the four development areas powered by this six-stage framework or connect with our team."
        primaryLabel="Explore Programs"
        primaryTo="/programs"
        secondaryLabel="Connect With Us"
        secondaryTo="/contact"
      />
    </>
  );
}
