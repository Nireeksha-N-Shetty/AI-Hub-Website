import { ArrowUpRight, Bookmark, Check, Scale } from 'lucide-react';
import { getCategoryById } from '../data/tools';
import type { AITool } from '../types/tool';

interface ToolCardProps {
  tool: AITool;
  isBookmarked: boolean;
  isCompared: boolean;
  compareDisabled: boolean;
  onToggleBookmark: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onOpenDetails: (tool: AITool) => void;
}

export function ToolCard({
  tool,
  isBookmarked,
  isCompared,
  compareDisabled,
  onToggleBookmark,
  onToggleCompare,
  onOpenDetails,
}: ToolCardProps) {
  const category = getCategoryById(tool.category);
  const initial = tool.name.charAt(0).toUpperCase();

  return (
    <article className="group relative overflow-hidden flex flex-col justify-between surface-card rounded-2xl p-6 hover:border-indigo-300/90 tool-card-hover h-full">
      {/* Subtle top edge highlight on hover */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          background: `linear-gradient(90deg, ${tool.accentHex}, #7c3aed)`,
        }}
        aria-hidden="true"
      />

      <div>
        {/* Card Header: Monogram mark + Name + Save button */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-display font-bold text-base shrink-0 ring-1 ring-inset ring-white/25"
              style={{
                background: `linear-gradient(135deg, ${tool.accentHex}, #4f46e5)`,
                boxShadow: `0 6px 14px -6px ${tool.accentHex}88`,
              }}
              aria-hidden="true"
            >
              {initial}
            </div>
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => onOpenDetails(tool)}
                className="text-left font-display text-[1.08rem] font-bold tracking-[-0.02em] text-slate-900 group-hover:text-indigo-700 transition-colors truncate block max-w-full cursor-pointer"
              >
                {tool.name}
              </button>
              <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                {tool.maker}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(tool.id)}
            aria-label={isBookmarked ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
            aria-pressed={isBookmarked}
            className={`p-2 rounded-lg transition-all shrink-0 cursor-pointer ${
              isBookmarked
                ? 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200/80'
                : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-100'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-indigo-600' : ''}`} />
          </button>
        </div>

        {/* Quiet unboxed metadata line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 mb-3">
          <span>{category?.shortName ?? tool.category}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className={tool.pricing === 'Free' ? 'text-blue-700 font-semibold' : ''}>
            {tool.pricing}
          </span>
        </div>

        {/* Concise description */}
        <p className="text-[13.5px] text-slate-600 leading-[1.6] line-clamp-3">
          {tool.shortDescription}
        </p>

        {/* Quiet use-case line */}
        <p className="mt-4 text-xs text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700">Best for:</span>{' '}
          {tool.audiences.slice(0, 3).join(', ')}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenDetails(tool)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-indigo-700 hover:bg-indigo-50/80 transition-colors whitespace-nowrap cursor-pointer"
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => onToggleCompare(tool.id)}
            disabled={!isCompared && compareDisabled}
            title={!isCompared && compareDisabled ? 'Compare limit reached (3 tools max)' : 'Add to comparison'}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              isCompared
                ? 'bg-indigo-50 text-indigo-700 font-semibold'
                : compareDisabled
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <Scale className="w-3.5 h-3.5" />
                Compare
              </>
            )}
          </button>
        </div>

        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50/60 transition-colors whitespace-nowrap shrink-0 group/link"
        >
          <span>Visit Site</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      </div>
    </article>
  );
}
