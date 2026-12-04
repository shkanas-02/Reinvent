import { useId } from 'react';
import { Link } from 'react-router-dom';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ variant = 'dark', className = '' }: BrandMarkProps) {
  const isLight = variant === 'light';
  const uid = useId().replace(/:/g, '');
  const bgGradId = `rc-bg-${uid}`;
  const goldGradId = `rc-gold-${uid}`;

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:rounded-md ${className}`}
      aria-label="Reinvent Career Home"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
      >
        <defs>
          <linearGradient id={bgGradId} x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#23614E' : '#1B4D3E'} />
            <stop offset="100%" stopColor={isLight ? '#12392F' : '#0B221C'} />
          </linearGradient>
          <linearGradient id={goldGradId} x1="12" y1="24" x2="27" y2="11" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C9A24B" />
            <stop offset="100%" stopColor="#E7C673" />
          </linearGradient>
        </defs>

        {/* Institutional Emerald Crest with Subtle Gold Rim */}
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9.5"
          fill={`url(#${bgGradId})`}
          stroke={isLight ? '#DFBA61' : '#C9A24B'}
          strokeOpacity={isLight ? 0.58 : 0.45}
          strokeWidth="1.25"
        />

        {/* Continuous Reinvention Arc (Stylized C) */}
        <path
          d="M10.5 24.5C7.6 19.6 9.1 12.6 15.1 9.8C18.3 8.3 21.8 8.6 24.5 10.3"
          stroke="#FFFBF0"
          strokeOpacity="0.92"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Ascending Career Trajectory & Forward Arrow */}
        <path
          d="M12.5 23.5L16.8 18.6L20.3 21L26.2 12.5"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21.4 12.5H26.2V17.3"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Potential Origin Node */}
        <circle cx="12.5" cy="23.5" r="2.1" fill="#C8694A" />
      </svg>

      <span
        className={`font-display text-[1.125rem] font-extrabold tracking-tight whitespace-nowrap shrink-0 ${
          isLight ? 'text-[#F7F1E3]' : 'text-[#14231E]'
        }`}
      >
        Reinvent{' '}
        <span className={`font-bold ${isLight ? 'text-[#DFBA61]' : 'text-[#1B4D3E]'}`}>
          Career
        </span>
      </span>
    </Link>
  );
}
