import { useMemo, useState } from 'react';
import { Bookmark, ChevronDown, RotateCcw, Scale, Search, X } from 'lucide-react';
import { AUDIENCE_OPTIONS, CATEGORIES, PRICING_OPTIONS, getCategoryById } from '../data/tools';
import type { AITool, AudienceType, CategoryId, PricingModel } from '../types/tool';
import { ToolCard } from './ToolCard';

interface ToolsDirectoryProps {
  tools: AITool[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedCategory: 'All' | CategoryId;
  onCategoryChange: (val: 'All' | CategoryId) => void;
  selectedPricing: 'All' | PricingModel;
  onPricingChange: (val: 'All' | PricingModel) => void;
  selectedAudience: 'All' | AudienceType;
  onAudienceChange: (val: 'All' | AudienceType) => void;
  savedIds: string[];
  showSavedOnly: boolean;
  onShowSavedOnlyChange: (val: boolean) => void;
  compareIds: string[];
  onToggleBookmark: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onOpenCompareModal: () => void;
  onClearCompare: () => void;
  onOpenDetails: (tool: AITool) => void;
  onResetFilters: () => void;
}

type SortMode = 'featured' | 'name-asc' | 'category';

const INITIAL_VISIBLE_COUNT = 12;

export function ToolsDirectory({
  tools,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedPricing,
  onPricingChange,
  selectedAudience,
  onAudienceChange,
  savedIds,
  showSavedOnly,
  onShowSavedOnlyChange,
  compareIds,
  onToggleBookmark,
  onToggleCompare,
  onOpenCompareModal,
  onClearCompare,
  onOpenDetails,
  onResetFilters,
}: ToolsDirectoryProps) {
  const [sortBy, setSortBy] = useState<SortMode>('featured');
  const [showAll, setShowAll] = useState(false);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = tools.filter((tool) => {
      if (showSavedOnly && !savedIds.includes(tool.id)) return false;
      if (selectedCategory !== 'All' && tool.category !== selectedCategory) return false;
      if (selectedPricing !== 'All' && tool.pricing !== selectedPricing) return false;
      if (selectedAudience !== 'All' && !tool.audiences.includes(selectedAudience)) return false;

      if (q) {
        const category = getCategoryById(tool.category);
        const haystack = [
          tool.name,
          tool.maker,
          tool.shortDescription,
          tool.fullDescription,
          tool.pricing,
          category?.name ?? '',
          category?.shortName ?? '',
          ...tool.useCases,
          ...tool.audiences,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'category') {
        const catA = getCategoryById(a.category)?.shortName ?? '';
        const catB = getCategoryById(b.category)?.shortName ?? '';
        return catA.localeCompare(catB) || a.name.localeCompare(b.name);
      }
      const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      return featDiff !== 0 ? featDiff : a.name.localeCompare(b.name);
    });
  }, [
    tools,
    searchQuery,
    selectedCategory,
    selectedPricing,
    selectedAudience,
    savedIds,
    showSavedOnly,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedPricing !== 'All' ||
    selectedAudience !== 'All' ||
    showSavedOnly;

  const visibleTools =
    showAll || hasActiveFilters
      ? filteredTools
      : filteredTools.slice(0, INITIAL_VISIBLE_COUNT);

  const canExpand = !showAll && !hasActiveFilters && filteredTools.length > INITIAL_VISIBLE_COUNT;

  const comparedToolNames = useMemo(
    () =>
      compareIds
        .map((id) => tools.find((t) => t.id === id)?.name)
        .filter((n): n is string => Boolean(n)),
    [compareIds, tools]
  );

  return (
    <section id="tools" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-indigo-600">
              <span className="w-5 h-[2px] rounded-full bg-indigo-500" aria-hidden="true" />
              <span>AI Tools Directory</span>
            </div>
            <h2 className="text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-slate-950 leading-tight">
              Explore curated AI tools
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Search, filter, bookmark, or compare tools side by side to choose the right match
              for study, software, design, or everyday work.
            </p>
          </div>

          {/* All vs Saved Toggle */}
          <div className="inline-flex items-center p-1 bg-slate-100/90 border border-slate-200/70 rounded-xl shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => onShowSavedOnlyChange(false)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                !showSavedOnly
                  ? 'bg-white text-slate-900 shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Tools ({tools.length})
            </button>
            <button
              type="button"
              onClick={() => onShowSavedOnlyChange(true)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                showSavedOnly
                  ? 'bg-white text-indigo-700 shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              Saved ({savedIds.length})
            </button>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="rounded-2xl bg-[#f6f8fc] border border-slate-200/80 p-4 sm:p-5 space-y-4 mb-8 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.06)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search */}
            <div className="md:col-span-5 relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search tools, capabilities, or use cases..."
                aria-label="Filter AI tools"
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200/90 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.02)] focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear filter search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Pricing Select */}
            <div className="md:col-span-2 relative">
              <label htmlFor="pricing-filter" className="sr-only">
                Filter by pricing
              </label>
              <select
                id="pricing-filter"
                value={selectedPricing}
                onChange={(e) => onPricingChange(e.target.value as 'All' | PricingModel)}
                className="w-full appearance-none pl-3.5 pr-9 py-2.5 bg-white border border-slate-200/90 rounded-xl text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.02)] focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none cursor-pointer"
              >
                {PRICING_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? 'All Pricing' : option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Audience Select */}
            <div className="md:col-span-3 relative">
              <label htmlFor="audience-filter" className="sr-only">
                Filter by audience
              </label>
              <select
                id="audience-filter"
                value={selectedAudience}
                onChange={(e) => onAudienceChange(e.target.value as 'All' | AudienceType)}
                className="w-full appearance-none pl-3.5 pr-9 py-2.5 bg-white border border-slate-200/90 rounded-xl text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.02)] focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none cursor-pointer"
              >
                {AUDIENCE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? 'All Audiences' : `For ${option}`}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Sort Select */}
            <div className="md:col-span-2 relative">
              <label htmlFor="sort-tools" className="sr-only">
                Sort tools
              </label>
              <select
                id="sort-tools"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="w-full appearance-none pl-3.5 pr-9 py-2.5 bg-white border border-slate-200/90 rounded-xl text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.02)] focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="name-asc">Sort: Name A–Z</option>
                <option value="category">Sort: Category</option>
              </select>
              <ChevronDown
                className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Interactive Category Filter Row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            <button
              type="button"
              onClick={() => onCategoryChange('All')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200/90 hover:border-indigo-300 hover:text-indigo-700'
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange(category.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category.id
                    ? 'btn-primary-elevated text-white'
                    : 'bg-white text-slate-600 border border-slate-200/90 hover:border-indigo-300 hover:text-indigo-700'
                }`}
              >
                {category.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Status / Compare Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <p className="text-sm text-slate-600 tabular-nums">
            Showing{' '}
            <span className="font-bold text-slate-950">{visibleTools.length}</span> of{' '}
            <span className="font-bold text-slate-950">{filteredTools.length}</span> matching{' '}
            {filteredTools.length === 1 ? 'tool' : 'tools'}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  onResetFilters();
                  setShowAll(false);
                }}
                className="ml-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset filters
              </button>
            )}
          </p>

          {compareIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 px-4 py-2.5 bg-indigo-50/90 border border-indigo-200/90 rounded-xl shadow-[0_6px_20px_-10px_rgba(79,70,229,0.28)]">
              <Scale className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-indigo-950 truncate max-w-[260px]">
                Compare ({compareIds.length}/3): {comparedToolNames.join(', ')}
              </span>
              <button
                type="button"
                onClick={onOpenCompareModal}
                disabled={compareIds.length < 2}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  compareIds.length >= 2
                    ? 'btn-primary-elevated text-white'
                    : 'bg-indigo-200/70 text-indigo-400 cursor-not-allowed'
                }`}
              >
                Compare Now
              </button>
              <button
                type="button"
                onClick={onClearCompare}
                aria-label="Clear comparison list"
                className="text-xs font-semibold text-indigo-700 hover:text-indigo-950 px-1 cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Tools Grid or Empty State */}
        {visibleTools.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {visibleTools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  isBookmarked={savedIds.includes(tool.id)}
                  isCompared={compareIds.includes(tool.id)}
                  compareDisabled={compareIds.length >= 3}
                  onToggleBookmark={onToggleBookmark}
                  onToggleCompare={onToggleCompare}
                  onOpenDetails={onOpenDetails}
                />
              ))}
            </div>

            {canExpand && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="px-7 py-3 rounded-xl text-sm font-semibold text-slate-900 bg-white border border-slate-200/90 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50/30 transition-all cursor-pointer"
                >
                  Show all {filteredTools.length} AI tools
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-18 px-6 text-center bg-[#f6f8fc] border border-slate-200/90 rounded-2xl">
            <p className="font-display text-lg font-bold text-slate-900">
              {showSavedOnly ? 'No saved AI tools yet' : 'No matching tools found'}
            </p>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              {showSavedOnly
                ? 'Click the bookmark icon on any tool card to build your personal quick-access list.'
                : 'Try broadening your search keywords or resetting the category, pricing, or audience filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onResetFilters();
                setShowAll(false);
              }}
              className="mt-6 px-6 py-2.5 rounded-xl text-sm font-semibold text-white btn-primary-elevated cursor-pointer"
            >
              {showSavedOnly ? 'Browse All Tools' : 'Reset All Filters'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
