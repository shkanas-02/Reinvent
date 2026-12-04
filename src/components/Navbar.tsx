import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Button } from './Button';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/methodology', label: 'Methodology' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="pointer-events-none sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 lg:px-8">
      <div
        className={`pointer-events-auto mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 rounded-2xl px-4 sm:px-6 lg:px-7 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled || mobileOpen
            ? 'border border-[#FFFBF0]/80 bg-[#FFFBF0]/72 ring-1 ring-[#14231E]/12 shadow-[0_12px_36px_rgba(15,46,38,0.14),inset_0_1px_0_rgba(255,255,255,0.75)]'
            : 'border border-[#FFFBF0]/65 bg-[#FFFBF0]/55 ring-1 ring-[#14231E]/10 shadow-[0_8px_30px_rgba(15,46,38,0.08),inset_0_1px_0_rgba(255,255,255,0.65)]'
        }`}
      >
        <BrandMark variant="dark" />

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#14231E] font-semibold'
                    : 'text-[#14231E]/80 hover:text-[#14231E]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#C9A24B] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <Button to="/contact" variant="primary" size="sm">
              Get Started
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#14231E]/15 bg-[#FFFBF0]/60 backdrop-blur-md text-[#14231E] transition-colors hover:bg-[#FFFBF0]/85"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="pointer-events-auto mx-auto mt-2 max-w-7xl rounded-2xl border border-[#FFFBF0]/80 bg-[#FFFBF0]/85 ring-1 ring-[#14231E]/12 backdrop-blur-2xl backdrop-saturate-150 px-4 pb-5 pt-3 shadow-[0_16px_40px_rgba(15,46,38,0.16)] md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E6EBDD]/85 text-[#1B4D3E] font-semibold'
                      : 'text-[#14231E] hover:bg-[#E6EBDD]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#D3DDD1]/70">
            <Button to="/contact" variant="primary" size="md" className="w-full">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
