import { useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import type { AITool } from '../types/tool';
import { getCategoryById } from '../data/tools';
import heroImage from '../assets/images/hero_ai_discovery_1797613957172.jpg';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onExploreClick: () => void;
  onLearnMoreClick: () => void;
  onSelectTool: (tool: AITool) => void;
  tools: AITool[];
  stats: {
    toolCount: number;
    categoryCount: number;
    useCaseCount: number;
    freeOrFreemiumCount: number;
  };
}

const HERO_IMAGE_SRC = heroImage;

const QUICK_SEARCH_SUGGESTIONS = ['Coding', 'Writing', 'Image', 'Research', 'Free'];

export function Hero({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onExploreClick,
  onLearnMoreClick,
  onSelectTool,
  tools,
  stats,
}: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const blurTimeoutRef = useRef<number | null>(null);

  const matchingSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return tools
      .filter((tool) => {
        const category = getCategoryById(tool.category);
        return (
          tool.name.toLowerCase().includes(q) ||
          tool.shortDescription.toLowerCase().includes(q) ||
          tool.pricing.toLowerCase().includes(q) ||
          category?.name.toLowerCase().includes(q) ||
          tool.useCases.some((u) => u.toLowerCase().includes(q))
        );
      })
      .slice(0, 5);
  }, [searchQuery, tools]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFocused(false);
    onSearchSubmit();
  };

  const handleInputFocus = () => {
    if (blurTimeoutRef.current) window.clearTimeout(blurTimeoutRef.current);
    setIsFocused(true);
  };

  const handleInputBlur = () => {
    blurTimeoutRef.current = window.setTimeout(() => setIsFocused(false), 160);
  };

  return (
    <section
      id="home"
      className="relative hero-ambient border-b border-slate-200/70 overflow-hidden"
    >
      {/* Subtle architectural dot matrix backdrop */}
      <div className="pointer-events-none absolute inset-0 hero-dot-matrix" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-indigo-600">
                <span className="w-6 h-[2px] rounded-full accent-gradient-bg" aria-hidden="true" />
                <span>AI Hub Directory</span>
              </div>

              <h1 className="text-[2.45rem] sm:text-5xl lg:text-[3.55rem] font-extrabold tracking-[-0.035em] text-slate-950 leading-[1.06]">
                Discover the Best{' '}
                <span className="accent-gradient-text">AI Tools</span> in One Place
              </h1>

              <p className="text-base sm:text-[1.08rem] text-slate-600 leading-[1.68] max-w-xl">
                Explore powerful AI tools that help you learn smarter, create faster, work
                efficiently and unlock new possibilities with Artificial Intelligence.
              </p>
            </div>

            {/* Functional Search Bar with Instant Suggestions */}
            <div className="relative max-w-xl">
              <form
                onSubmit={handleFormSubmit}
                className="flex items-center bg-white border border-slate-200/90 rounded-2xl shadow-[0_2px_6px_rgba(15,23,42,0.03),0_14px_38px_-12px_rgba(79,70,229,0.22)] focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100/80 transition-all duration-150 p-1.5"
              >
                <Search className="w-5 h-5 text-indigo-500/80 ml-3 shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  placeholder="Search by tool, category, or task (e.g., coding, essays, video)"
                  aria-label="Search AI tools"
                  className="w-full px-3 py-2.5 text-sm sm:text-[15px] text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="p-2 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-indigo-600 shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </form>

              {/* Live Dropdown Results */}
              {isFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-2.5 bg-white border border-slate-200 rounded-2xl shadow-[0_20px_50px_-14px_rgba(15,23,42,0.18)] overflow-hidden z-30">
                  {matchingSuggestions.length > 0 ? (
                    <ul className="divide-y divide-slate-100">
                      {matchingSuggestions.map((tool) => {
                        const category = getCategoryById(tool.category);
                        return (
                          <li key={tool.id}>
                            <button
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                onSelectTool(tool);
                                setIsFocused(false);
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-indigo-50/50 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className="w-8 h-8 rounded-lg text-white text-xs font-bold flex items-center justify-center shrink-0"
                                  style={{
                                    background: `linear-gradient(135deg, ${tool.accentHex}, #4f46e5)`,
                                  }}
                                  aria-hidden="true"
                                >
                                  {tool.name.charAt(0).toUpperCase()}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-slate-900 truncate">
                                    {tool.name}
                                  </p>
                                  <p className="text-xs text-slate-500 truncate">
                                    {category?.shortName} · {tool.pricing}
                                  </p>
                                </div>
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
                            </button>
                          </li>
                        );
                      })}
                      <li>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setIsFocused(false);
                            onSearchSubmit();
                          }}
                          className="w-full text-center px-4 py-2.5 text-xs font-semibold text-indigo-600 bg-slate-50/70 hover:bg-indigo-50 transition-colors cursor-pointer"
                        >
                          View all matching tools in directory
                        </button>
                      </li>
                    </ul>
                  ) : (
                    <div className="px-4 py-4 text-sm text-slate-500">
                      No instant matches for &ldquo;{searchQuery}&rdquo;. Try browsing categories below.
                    </div>
                  )}
                </div>
              )}

              {/* Quick filter text shortcuts */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
                <span>Popular searches:</span>
                {QUICK_SEARCH_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      onSearchChange(term);
                      onSearchSubmit();
                    }}
                    className="font-semibold text-slate-700 hover:text-indigo-600 underline decoration-slate-300 hover:decoration-indigo-500 underline-offset-4 transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white btn-primary-elevated whitespace-nowrap cursor-pointer group"
              >
                <span>Explore AI Tools</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={onLearnMoreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-800 bg-white border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50/30 transition-all duration-150 whitespace-nowrap cursor-pointer"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-6 relative">
            <div
              className="pointer-events-none absolute -inset-5 rounded-[32px] bg-gradient-to-tr from-blue-500/12 via-indigo-500/10 to-violet-500/14 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative p-2 rounded-[26px] bg-white/75 border border-white shadow-[0_24px_60px_-20px_rgba(37,99,235,0.22),0_0_0_1px_rgba(226,232,240,0.9)]">
              <div className="relative rounded-[18px] overflow-hidden bg-white aspect-[4/3]">
                {!imageError ? (
                  <img
                    src={HERO_IMAGE_SRC}
                    alt="Minimalist optical glass prisms and layered cards symbolizing organized AI tool discovery"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full soft-grid-bg bg-gradient-to-br from-blue-50 via-white to-violet-50 flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-16 h-16 rounded-2xl accent-gradient-bg shadow-lg mb-4 flex items-center justify-center text-white">
                      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
                        <path d="M12 12l7-4M12 12v9M12 12L5 8" />
                      </svg>
                    </div>
                    <p className="font-display text-lg font-bold text-slate-900">AI Hub Visual Directory</p>
                    <p className="text-sm text-slate-500 mt-1 max-w-xs">
                      Centralized discovery across writing, coding, design, research, and study tools.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Data-Derived Statistics Ribbon */}
        <div className="mt-14 lg:mt-18 rounded-2xl surface-card px-6 py-7 sm:px-8 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8 lg:divide-x lg:divide-slate-200/80">
          <div className="lg:pr-6">
            <p className="font-display text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-slate-950 tabular-nums leading-none">
              {stats.toolCount}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-600">Curated AI Tools Listed</p>
          </div>
          <div className="lg:px-8">
            <p className="font-display text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-slate-950 tabular-nums leading-none">
              {stats.categoryCount}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-600">Organized Categories</p>
          </div>
          <div className="lg:px-8">
            <p className="font-display text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-slate-950 tabular-nums leading-none">
              {stats.useCaseCount}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-600">Supported Use Cases</p>
          </div>
          <div className="lg:pl-8">
            <p className="font-display text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] accent-gradient-text tabular-nums leading-none">
              {stats.freeOrFreemiumCount}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-600">Free or Freemium Options</p>
          </div>
        </div>
      </div>
    </section>
  );
}
