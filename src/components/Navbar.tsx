import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onExploreClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'AI Tools', href: '#tools' },
  { label: 'Categories', href: '#categories' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onExploreClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/88 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_6px_28px_-12px_rgba(15,23,42,0.1)]'
          : 'bg-[#fcfdff]/85 backdrop-blur-md border-b border-slate-200/45'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-17 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label="AI Hub Home"
        >
          <span
            className="w-8.5 h-8.5 rounded-[10px] btn-primary-elevated flex items-center justify-center text-white shrink-0"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4.5 h-4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
              <path d="M12 12l7-4M12 12v9M12 12L5 8" />
            </svg>
          </span>
          <span className="font-display text-[1.15rem] font-extrabold tracking-[-0.03em] text-slate-900 group-hover:text-indigo-700 transition-colors">
            AI Hub
          </span>
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-1.5"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-[13.5px] font-medium text-slate-600 hover:text-indigo-700 hover:bg-indigo-50/60 transition-all duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onExploreClick}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[10px] text-[13.5px] font-semibold text-white btn-primary-elevated whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span>Explore Tools</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-700 hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white/98 backdrop-blur-xl px-4 pt-3 pb-5 shadow-xl">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleMobileNavClick(link.href)}
                className="text-left px-3.5 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-700 hover:bg-indigo-50/60 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 pt-3.5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onExploreClick();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold text-white btn-primary-elevated cursor-pointer"
            >
              <span>Explore Tools</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
