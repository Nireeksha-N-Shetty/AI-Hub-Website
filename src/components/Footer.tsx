import { CATEGORIES } from '../data/tools';
import type { CategoryId } from '../types/tool';

interface FooterProps {
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-horizon text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center gap-2.5 text-white group">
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
              <span className="font-display text-lg font-extrabold tracking-[-0.025em]">
                AI Hub
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-[1.7] max-w-sm">
              Discover the Power of Artificial Intelligence. A centralized platform helping
              students, developers, creators, professionals, and beginners find dependable AI tools.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 hover:text-white transition-colors">
                  About AI Hub
                </a>
              </li>
              <li>
                <a href="#tools" className="text-slate-400 hover:text-white transition-colors">
                  AI Tools Directory
                </a>
              </li>
              <li>
                <a href="#categories" className="text-slate-400 hover:text-white transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="#features" className="text-slate-400 hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact & Suggest
                </a>
              </li>
            </ul>
          </div>

          {/* Categories Links */}
          <div className="md:col-span-4 space-y-3.5">
            <h3 className="text-sm font-semibold text-white">Explore Categories</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {cat.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {year} AI Hub. All rights reserved.</p>
          <p>
            Official product names and trademarks belong to their respective owners. Links open directly on official websites.
          </p>
        </div>
      </div>
    </footer>
  );
}
