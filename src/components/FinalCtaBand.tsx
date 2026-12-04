import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { Reveal } from './Reveal';

interface FinalCtaBandProps {
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function FinalCtaBand({
  eyebrow = 'Learn. Lead. Build. Become Employable.',
  title = (
    <>
      Your Next Chapter <span className="text-[#C9A24B]">Starts Here.</span>
    </>
  ),
  description = 'Take the next step toward becoming a confident, capable, and future-ready professional.',
  primaryLabel = 'Connect With Reinvent Career',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
}: FinalCtaBandProps) {
  return (
    <section className="bg-[#0F2E26] py-10 sm:py-12 text-[#F7F1E3]">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#E4896A]">
            {eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#F7F1E3] sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#C5D1C9]">
            {description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Button to={primaryTo} variant="primary" size="lg">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {secondaryLabel && secondaryTo && (
              <Button to={secondaryTo} variant="outlineDark" size="lg">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
