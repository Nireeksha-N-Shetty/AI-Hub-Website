import { useState } from 'react';
import { Bookmark, ExternalLink, Filter, Layers, Lightbulb, Scale } from 'lucide-react';

import featuresImage from '../assets/images/features_curated_grid_1797613958121.jpg';

const FEATURES_IMAGE_SRC = featuresImage;

const SECONDARY_FEATURES = [
  {
    icon: Scale,
    title: '02. Side-by-Side Comparison',
    description:
      'Pick up to three tools in the directory to inspect pricing models, supported platforms, ideal audiences, and capabilities in one view.',
  },
  {
    icon: Bookmark,
    title: '03. Personal Saved Stack',
    description:
      'Bookmark your go-to writing, coding, or research tools directly in your browser so you can return to them anytime without signing up.',
  },
  {
    icon: Lightbulb,
    title: '04. Practical Starter Guidance',
    description:
      'Every tool profile includes plain-language overviews, everyday use cases, and a quick tip to help beginners get meaningful results faster.',
  },
  {
    icon: ExternalLink,
    title: '05. Direct Official Links',
    description:
      'Jump straight to each tool’s verified official website in a new tab—no confusing redirect chains or cluttered third-party download pages.',
  },
];

export function Features() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="features"
      className="py-20 lg:py-28 section-band border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-indigo-600">
            <span className="w-5 h-[2px] rounded-full bg-indigo-500" aria-hidden="true" />
            <span>Platform Features</span>
          </div>
          <h2 className="text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-slate-950 leading-tight">
            Designed to make AI discovery simple
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every feature inside AI Hub focuses on helping you spend less time browsing scattered lists
            and more time using the right tool for the task.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Marquee Feature Card */}
          <div className="lg:col-span-7 surface-card rounded-[24px] overflow-hidden flex flex-col justify-between">
            <div className="p-7 sm:p-9 space-y-3.5">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 shadow-sm flex items-center justify-center">
                <Filter className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-slate-950">
                01. Multi-Factor Search & Filtering
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.7] max-w-xl">
                Combine instant keyword search with category, pricing tier (Free, Freemium, Paid),
                and target audience filters to narrow the catalog to the exact tools that fit your
                study, coding, creative, or business requirements.
              </p>
            </div>

            <div className="relative h-56 sm:h-72 w-full border-t border-slate-100 bg-slate-50 overflow-hidden">
              {!imageError ? (
                <img
                  src={FEATURES_IMAGE_SRC}
                  alt="Neatly arranged frosted indigo and white architectural tiles representing structured AI tool curation"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center">
                  <Layers className="w-10 h-10 text-indigo-400" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          {/* 4 Structured Feature Tiles */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {SECONDARY_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="group surface-card rounded-2xl p-6 flex items-start gap-4 hover:border-indigo-300/80 tool-card-hover"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50/70 border border-indigo-100/80 text-indigo-600 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-[1.02rem] font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-[13.5px] text-slate-600 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
