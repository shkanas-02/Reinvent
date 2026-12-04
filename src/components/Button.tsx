import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'outlineDark' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#C9A24B] text-[#0F2E26] font-bold hover:bg-[#D5B15E] shadow-sm shadow-[#0F2E26]/15 active:scale-[0.99]',
  secondary:
    'bg-[#1B4D3E] text-[#F7F1E3] font-semibold hover:bg-[#143B2F] shadow-sm active:scale-[0.99]',
  outline:
    'bg-[#FFFBF0] text-[#14231E] border border-[#D3DDD1] font-semibold hover:border-[#1B4D3E]/45 hover:bg-[#E6EBDD] active:scale-[0.99]',
  outlineDark:
    'bg-transparent text-[#F7F1E3] border border-[#F7F1E3]/30 font-semibold hover:border-[#C9A24B] hover:bg-[#1B4D3E]/60 active:scale-[0.99]',
  ghost:
    'bg-transparent text-[#4A5A53] hover:text-[#14231E] hover:bg-[#E6EBDD] active:scale-[0.99]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[46px] px-6 py-2.5 text-sm sm:text-base',
};

export function Button({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  ariaLabel,
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combined} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
