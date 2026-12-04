import { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowTone?: 'forest' | 'gold' | 'terracotta';
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowTone = 'forest',
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  const lightEyebrowClass =
    eyebrowTone === 'terracotta'
      ? 'text-[#A4482B]'
      : eyebrowTone === 'gold'
      ? 'text-[#8B6718]'
      : 'text-[#1B4D3E]';

  const darkEyebrowClass =
    eyebrowTone === 'terracotta' ? 'text-[#E4896A]' : 'text-[#DFBA61]';

  return (
    <div
      className={`${
        isCenter ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'
      } ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-2.5 text-xs sm:text-sm font-semibold tracking-wide ${
            isDark ? darkEyebrowClass : lightEyebrowClass
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-2xl font-bold tracking-tight sm:text-3xl leading-[1.2] ${
          isDark ? 'text-[#F7F1E3]' : 'text-[#14231E]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-[#C5D1C9]' : 'text-[#4A5A53]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
