import { useState } from 'react';
import { Check, Compass, Target } from 'lucide-react';

import aboutImage from '../assets/images/about_ai_studio_1797613957960.jpg';

const ABOUT_IMAGE_SRC = aboutImage;

const WHY_AI_HUB = [
  {
    title: 'Discover useful AI tools',
    description: 'Browse verified, widely adopted tools with clear descriptions of what each one actually does.',
  },
  {
    title: 'Save time searching across multiple websites',
    description: 'Find, compare, and jump straight to official platforms from one clean starting point.',
  },
  {
    title: 'Explore tools based on different needs',
    description: 'Filter quickly by category, pricing model, or audience—from students to engineering teams.',
  },
  {
    title: 'Learn about AI applications',
    description: 'Review practical use cases, supported platforms, and starter tips before signing up.',
  },
  {
    title: 'Find suitable tools faster',
    description: 'Compare up to three tools side by side and bookmark your personal stack for future sessions.',
  },
];

export function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative p-2 rounded-[26px] bg-slate-50 border border-slate-200/80 shadow-[0_18px_46px_-22px_rgba(15,23,42,0.16)] h-full min-h-[340px]">
              <div className="relative rounded-[18px] overflow-hidden bg-slate-100 h-full">
                {!imageError ? (
                  <img
                    src={ABOUT_IMAGE_SRC}
                    alt="Students and professionals working in a bright modern study space with laptops"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center p-10 text-center">
                    <div>
                      <p className="font-display text-xl font-bold text-slate-900">Built for Clarity</p>
                      <p className="text-sm text-slate-600 mt-2 max-w-xs">
                        Helping learners, creators, and teams navigate Artificial Intelligence confidently.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-9">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-indigo-600">
                <span className="w-5 h-[2px] rounded-full bg-indigo-500" aria-hidden="true" />
                <span>About Us</span>
              </div>
              <h2 className="text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-slate-950 leading-tight">
                About AI Hub
              </h2>
              <p className="text-base sm:text-[1.06rem] text-slate-600 leading-[1.7] max-w-2xl">
                AI Hub is a platform created to make discovering and exploring Artificial
                Intelligence tools easier for everyone. Whether you are a student preparing
                research, a developer shipping software, a creator designing visuals, or a
                beginner taking your first steps with AI, AI Hub organizes dependable tools in
                one approachable directory.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50/75 via-white to-white border border-indigo-100/90 shadow-[0_8px_24px_-16px_rgba(79,70,229,0.25)] space-y-3">
                <div className="w-11 h-11 rounded-xl bg-white border border-indigo-100 text-indigo-600 shadow-sm flex items-center justify-center">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Our Mission</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To make AI tools accessible and understandable by bringing useful AI resources
                  together in one organized platform.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50/75 via-white to-white border border-blue-100/90 shadow-[0_8px_24px_-16px_rgba(37,99,235,0.25)] space-y-3">
                <div className="w-11 h-11 rounded-xl bg-white border border-blue-100 text-blue-600 shadow-sm flex items-center justify-center">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Our Vision</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To help people discover the potential of Artificial Intelligence and use it to
                  improve learning, creativity and productivity.
                </p>
              </div>
            </div>

            {/* Why AI Hub */}
            <div className="pt-4 border-t border-slate-100 space-y-5">
              <h3 className="text-xl font-bold text-slate-950">Why AI Hub?</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {WHY_AI_HUB.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="text-[13px] text-slate-600 leading-relaxed mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
