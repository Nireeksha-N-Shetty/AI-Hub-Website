import { ArrowRight } from 'lucide-react';
import { CATEGORIES, getCategoryToolCount } from '../data/tools';
import type { AITool, CategoryId } from '../types/tool';
import { CategoryIcon } from './CategoryIcon';

interface CategoriesProps {
  tools: AITool[];
  selectedCategory: 'All' | CategoryId;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function Categories({ tools, selectedCategory, onSelectCategory }: CategoriesProps) {
  return (
    <section
      id="categories"
      className="py-20 lg:py-28 section-band border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-indigo-600">
              <span className="w-5 h-[2px] rounded-full bg-indigo-500" aria-hidden="true" />
              <span>Categories</span>
            </div>
            <h2 className="text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-slate-950 leading-tight">
              Browse AI tools by purpose
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Select any discipline to filter the directory and inspect tools matched to your workflow.
            </p>
          </div>
          <p className="text-sm font-medium text-slate-500 tabular-nums shrink-0 pb-1">
            {CATEGORIES.length} categories · {tools.length} total tools
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((category) => {
            const count = getCategoryToolCount(category.id, tools);
            const isSelected = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`group relative overflow-hidden text-left p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between tool-card-hover cursor-pointer ${
                  isSelected
                    ? 'bg-white border-indigo-500 ring-4 ring-indigo-100/70 shadow-[0_12px_30px_-14px_rgba(79,70,229,0.28)]'
                    : 'surface-card hover:border-indigo-300/90'
                }`}
              >
                {/* Top subtle gradient edge reveal on hover */}
                <span
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] accent-gradient-bg transition-opacity duration-200 ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl ${category.surfaceClass} ${category.accentClass} border border-slate-200/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105`}
                    >
                      <CategoryIcon name={category.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums pt-1">
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>

                  <h3 className="text-[1.02rem] font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug">
                    {category.name}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] text-slate-600 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
                  <span>Explore {category.shortName}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
