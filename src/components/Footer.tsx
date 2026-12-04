import { Link } from 'react-router-dom';
import { Globe, Linkedin, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { DEVELOPMENT_AREAS } from '../data/services';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/programs', label: 'Programs & Learning' },
  { to: '/methodology', label: 'Our Learning Methodology' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/inquiries', label: 'Manage Inquiries' },
];

export function Footer() {
  return (
    <footer className="bg-[#0F2E26] text-[#F7F1E3] border-t border-[#C9A24B]/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <BrandMark variant="light" />
            <p className="font-display text-sm font-semibold text-[#C9A24B]">
              Transforming Potential into Professional Excellence
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#C5D1C9]">
              Reinvent Career equips students and professionals with the technology capabilities, communication clarity, leadership mindset, and practical experience needed to thrive in modern workplaces.
            </p>
            <p className="text-xs font-semibold tracking-wide text-[#F7F1E3]">
              Learn. <span className="text-[#C9A24B]">Lead.</span>{' '}
              <span className="text-[#E4896A]">Build.</span> Become Employable.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#C9A24B]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#C5D1C9] transition-colors duration-200 hover:text-[#F7F1E3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#C9A24B]">
              Core Development Areas
            </h3>
            <ul className="mt-4 space-y-2.5">
              {DEVELOPMENT_AREAS.map((area) => (
                <li key={area.id}>
                  <Link
                    to={`/programs#${area.id}`}
                    className="text-sm text-[#C5D1C9] transition-colors duration-200 hover:text-[#F7F1E3]"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#C9A24B]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C5D1C9]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]" aria-hidden="true" />
                <span>contact@reinventcareer.example</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]" aria-hidden="true" />
                <span>+1 (000) 000-0000 (Placeholder)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E4896A]" aria-hidden="true" />
                <span>Campus &amp; Studio Location (Placeholder)</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2.5">
              <Link
                to="/contact"
                aria-label="LinkedIn social channel placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F7F1E3]/15 bg-[#1B4D3E] text-[#F7F1E3] transition-colors hover:border-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0F2E26]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                aria-label="Web community channel placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F7F1E3]/15 bg-[#1B4D3E] text-[#F7F1E3] transition-colors hover:border-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0F2E26]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                aria-label="Share Reinvent Career"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F7F1E3]/15 bg-[#1B4D3E] text-[#F7F1E3] transition-colors hover:border-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0F2E26]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#F7F1E3]/15 pt-6 text-xs text-[#C5D1C9] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Reinvent Career. All rights reserved.</p>
          <p className="text-[#C9A24B]">Professional Development &amp; Career Readiness Institution</p>
        </div>
      </div>
    </footer>
  );
}
