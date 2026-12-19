import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { getCategoryById } from '../data/tools';
import type { AITool } from '../types/tool';

interface CompareModalProps {
  isOpen: boolean;
  tools: AITool[];
  onClose: () => void;
  onRemoveTool: (id: string) => void;
}

export function CompareModal({ isOpen, tools, onClose, onRemoveTool }: CompareModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen || tools.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-[24px] border border-slate-200/90 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.32)] overflow-x-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-slate-100 bg-gradient-to-r from-indigo-50/55 via-white to-blue-50/40 flex items-start justify-between gap-4">
          <div>
            <h2
              id="compare-modal-title"
              className="font-display text-2xl font-extrabold tracking-[-0.025em] text-slate-950"
            >
              Side-by-Side Tool Comparison
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Review pricing, audience fit, platforms, and core capabilities across your selected tools.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-6 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3.5 pr-4 text-xs font-semibold text-slate-500 w-36 align-top">
                  Attribute
                </th>
                {tools.map((tool) => (
                  <th key={tool.id} className="py-3.5 px-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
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
                          <p className="font-display text-base font-bold text-slate-950 truncate">
                            {tool.name}
                          </p>
                          <p className="text-xs font-medium text-slate-500 truncate">{tool.maker}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveTool(tool.id)}
                        aria-label={`Remove ${tool.name} from comparison`}
                        className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-1 rounded-lg transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-4 pr-4 font-semibold text-slate-800 align-top">Category</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-4 px-4 text-slate-600 align-top">
                    {getCategoryById(tool.category)?.name ?? tool.category}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-4 pr-4 font-semibold text-slate-800 align-top">Pricing</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-4 px-4 align-top">
                    <p className="font-bold text-slate-900">{tool.pricing}</p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{tool.pricingNote}</p>
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-4 pr-4 font-semibold text-slate-800 align-top">Best For</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-4 px-4 text-slate-600 align-top">
                    {tool.audiences.join(', ')}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-4 pr-4 font-semibold text-slate-800 align-top">Platforms</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-4 px-4 text-slate-600 align-top">
                    {tool.platforms.join(', ')}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-4 pr-4 font-semibold text-slate-800 align-top">Use Cases</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-4 px-4 text-slate-600 align-top">
                    {tool.useCases.join(' · ')}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-4 pr-4 font-semibold text-slate-800 align-top">
                  Key Capabilities
                </td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-4 px-4 text-slate-600 align-top">
                    <ul className="space-y-1.5 list-disc list-inside text-xs leading-relaxed">
                      {tool.capabilities.map((cap) => (
                        <li key={cap}>{cap}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="pt-5 pb-2 pr-4 font-semibold text-slate-800 align-top">Official Site</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="pt-5 pb-2 px-4 align-top">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white btn-primary-elevated whitespace-nowrap"
                    >
                      Visit {tool.name}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
