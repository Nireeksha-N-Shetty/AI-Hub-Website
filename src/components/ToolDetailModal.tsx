import { useEffect } from 'react';
import { ArrowUpRight, Bookmark, Check, Lightbulb, Scale, X } from 'lucide-react';
import { getCategoryById } from '../data/tools';
import type { AITool } from '../types/tool';

interface ToolDetailModalProps {
  tool: AITool | null;
  isBookmarked: boolean;
  isCompared: boolean;
  compareDisabled: boolean;
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
  onToggleCompare: (id: string) => void;
}

export function ToolDetailModal({
  tool,
  isBookmarked,
  isCompared,
  compareDisabled,
  onClose,
  onToggleBookmark,
  onToggleCompare,
}: ToolDetailModalProps) {
  useEffect(() => {
    if (!tool) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [tool, onClose]);

  if (!tool) return null;

  const category = getCategoryById(tool.category);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-detail-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-[24px] border border-slate-200/90 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.32)] overflow-x-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with subtle gradient wash */}
        <div
          className="px-6 sm:px-8 pt-6 sm:pt-7 pb-5 border-b border-slate-100 flex items-start justify-between gap-4"
          style={{
            background: `linear-gradient(135deg, ${tool.accentHex}0f 0%, #ffffff 65%)`,
          }}
        >
          <div className="flex items-center gap-4 min-w-0">
            <div
              className="w-13 h-13 rounded-2xl flex items-center justify-center text-white font-display font-bold text-xl shrink-0 ring-1 ring-inset ring-white/25"
              style={{
                background: `linear-gradient(135deg, ${tool.accentHex}, #4f46e5)`,
                boxShadow: `0 10px 22px -8px ${tool.accentHex}99`,
              }}
              aria-hidden="true"
            >
              {tool.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h2
                id="tool-detail-title"
                className="font-display text-2xl font-extrabold tracking-[-0.025em] text-slate-950 truncate"
              >
                {tool.name}
              </h2>
              <p className="text-sm font-medium text-slate-500 mt-0.5">
                {tool.maker} · {category?.name ?? tool.category} · {tool.pricing}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close tool details"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-8 py-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-950 mb-2">Overview</h3>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.7]">
              {tool.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#f6f8fc] border border-slate-200/80">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">Pricing Model</p>
              <p className="text-sm font-bold text-slate-900">{tool.pricing}</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{tool.pricingNote}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">Available Platforms</p>
              <p className="text-sm text-slate-800 font-semibold">
                {tool.platforms.join(', ')}
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Best suited for {tool.audiences.join(', ')}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-950 mb-3">Key Capabilities</h3>
            <ul className="space-y-2.5">
              {tool.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <span className="mt-0.5 w-5 h-5 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-950 mb-2">Common Use Cases</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {tool.useCases.join(' · ')}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-50/90 to-blue-50/60 border border-indigo-100 flex items-start gap-3">
            <Lightbulb
              className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold text-indigo-950">Tip for getting started</p>
              <p className="text-sm text-indigo-900/85 mt-1 leading-relaxed">
                {tool.gettingStarted}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-8 py-5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleBookmark(tool.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-indigo-600' : ''}`} />
              {isBookmarked ? 'Saved' : 'Save Tool'}
            </button>
            <button
              type="button"
              onClick={() => onToggleCompare(tool.id)}
              disabled={!isCompared && compareDisabled}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                isCompared
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  : compareDisabled
                  ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <Scale className="w-4 h-4" />
              {isCompared ? 'In Compare' : 'Compare'}
            </button>
          </div>

          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white btn-primary-elevated whitespace-nowrap"
          >
            Visit Official Website
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
