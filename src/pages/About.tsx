import {
  ArrowRight,
  Compass,
  Hammer,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Sprout,
  Target,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';
import { MediaFrame } from '../components/MediaFrame';
import { SectionHeading } from '../components/SectionHeading';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { Reveal } from '../components/Reveal';
import { AboutBridgeDiagram } from '../components/Artwork';
import { BRAND_VALUES } from '../data/methodology';

const VALUE_ICONS = {
  sparkles: Sparkles,
  lightbulb: Lightbulb,
  sprout: Sprout,
  shieldCheck: ShieldCheck,
  handshake: Handshake,
  hammer: Hammer,
};

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Reinvent Career exists to transform potential into professional capability through structured learning, practical experience, and continuous development."
      />

      {/* Institutional Header — Soft Sage (#E6EBDD): Text Left (55%), Bridge Diagram Right (45%) */}
      <section className="border-b border-[#D3DDD1] bg-[#E6EBDD] py-10 md:py-11">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[55fr_45fr] lg:gap-10">
            <div className="order-1">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#A4482B]">
                About Reinvent Career
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-extrabold tracking-tight text-[#14231E] leading-[1.12]">
                Empowering People to{' '}
                <span className="text-[#1B4D3E]">Become More.</span>
              </h1>
              <p className="mt-3.5 max-w-xl text-base sm:text-lg leading-relaxed text-[#4A5A53]">
                Reinvent Career exists to transform{' '}
                <span className="font-semibold text-[#14231E]">potential</span> into{' '}
                <span className="font-semibold text-[#8B6718]">professional capability</span>{' '}
                through structured learning, practical experience, and continuous development.
              </p>
              <div className="mt-6 flex flex-wrap gap-3.5">
                <Button to="/programs" variant="primary" size="md">
                  Explore Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/methodology" variant="outline" size="md">
                  Our Methodology
                </Button>
              </div>
            </div>

            <div className="order-2">
              <AboutBridgeDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story — Warm Cream (#F7F1E3): Image Left (45%), Text Right (55%) */}
      <section className="border-b border-[#D3DDD1] bg-[#F7F1E3] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[45fr_55fr] lg:gap-10">
            {/* Mobile: text first (order-1); Tablet/Desktop: text right (md:order-2) */}
            <Reveal className="order-1 md:order-2">
              <SectionHeading
                eyebrow="Our Story"
                eyebrowTone="gold"
                title={
                  <>
                    Bridging Academic Knowledge and{' '}
                    <span className="text-[#1B4D3E]">Workplace Expectations.</span>
                  </>
                }
              />

              <div className="mt-4 space-y-3.5 text-sm sm:text-base leading-relaxed text-[#4A5A53]">
                <p>
                  Too many talented students and early-career professionals enter the workforce with theoretical knowledge yet feel unprepared for real workplace demands. Knowing concepts on paper is rarely enough when real teams expect{' '}
                  <span className="font-semibold text-[#14231E]">clear communication</span>,{' '}
                  <span className="font-semibold text-[#1B4D3E]">independent problem-solving</span>,{' '}
                  <span className="font-semibold text-[#A4482B]">ownership</span>, and practical execution.
                </p>
                <p>
                  Reinvent Career was created to close that gap deliberately. Rather than treating technical literacy, communication confidence, and leadership habits as separate afterthoughts, we bring them together into a single cohesive development ecosystem.
                </p>
                <p>
                  Through structured pathways, hands-on projects, public demonstrations, and honest feedback, individuals build the composure and demonstrated capability needed to step into professional environments with confidence.
                </p>
              </div>
            </Reveal>

            {/* Mobile: image below (order-2); Tablet/Desktop: image left (md:order-1) */}
            <Reveal delay={0.05} className="order-2 md:order-1">
              <div className="overflow-hidden rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] shadow-sm shadow-[#0F2E26]/[0.06]">
                <MediaFrame
                  src="/src/assets/images/career_mentor_coaching_1796375497644.jpg"
                  alt="Experienced mentor coaching two learners over a digital portfolio and resume on a laptop"
                  fallbackTitle="Mentorship & Guidance"
                  priority
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision — Soft Sage (#E6EBDD) */}
      <section className="border-b border-[#D3DDD1] bg-[#E6EBDD] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-6 sm:p-7 shadow-sm shadow-[#0F2E26]/[0.05]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#1B4D3E]">
                  Our Mission
                </p>
                <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#14231E]">
                  Purpose-Driven <span className="text-[#1B4D3E]">Capability</span>
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5A53]">
                  &ldquo;To empower individuals with relevant skills, confidence, practical experience, and a professional mindset that enables them to achieve their career aspirations.&rdquo;
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-6 sm:p-7 shadow-sm shadow-[#0F2E26]/[0.05]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8694A]/30 bg-[#C8694A]/10 text-[#A4482B]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#A4482B]">
                  Our Vision
                </p>
                <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#14231E]">
                  A Continuous Growth <span className="text-[#8B6718]">Ecosystem</span>
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5A53]">
                  &ldquo;To create a learning ecosystem where individuals continuously grow, demonstrate their capabilities, and become valuable contributors to the professional world.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values — Warm Cream (#F7F1E3) */}
      <section className="border-b border-[#D3DDD1] bg-[#F7F1E3] py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Core Values"
              eyebrowTone="forest"
              title={
                <>
                  Principles That Shape{' '}
                  <span className="text-[#1B4D3E]">Every Learning Experience.</span>
                </>
              }
              description="Our culture and curriculum are anchored in six enduring standards of personal and professional conduct."
            />
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_VALUES.map((value, index) => {
              const Icon = VALUE_ICONS[value.iconName];
              const isTerracotta = index % 2 === 1;
              return (
                <Reveal key={value.title} delay={index * 0.03} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-5 sm:p-6 shadow-xs shadow-[#0F2E26]/[0.04] transition-all duration-200 hover:border-[#C9A24B]">
                    <div className="mb-3.5 flex items-center justify-between">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                          isTerracotta
                            ? 'border-[#C8694A]/30 bg-[#C8694A]/10 text-[#A4482B]'
                            : 'border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isTerracotta ? 'text-[#A4482B]' : 'text-[#8B6718]'
                        }`}
                      >
                        {value.number}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#14231E]">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A5A53]">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Belief — Forest Green Highlight (#1B4D3E) */}
      <section className="border-b border-[#0F2E26]/20 bg-[#1B4D3E] py-10 md:py-11 text-[#F7F1E3]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#E4896A]">
              Our Belief
            </p>
            <blockquote className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#F7F1E3] sm:text-3xl">
              &ldquo;Potential is the beginning.{' '}
              <span className="text-[#DFBA61]">Capability is the achievement.</span>&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </section>

      <FinalCtaBand
        eyebrow="Next Step"
        title={
          <>
            Ready to Build{' '}
            <span className="text-[#C9A24B]">Lasting Capability?</span>
          </>
        }
        description="Explore our four core development areas or connect with Reinvent Career to discuss your development journey."
        primaryLabel="Explore Our Programs"
        primaryTo="/programs"
        secondaryLabel="Connect With Us"
        secondaryTo="/contact"
      />
    </>
  );
}
