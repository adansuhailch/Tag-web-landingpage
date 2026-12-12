import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CURRICULUM_MODULES, TAG_WEB_URL } from '../data/tagWebData';

export const CurriculumSection: React.FC = () => {
  return (
    <section
      id="curriculum"
      data-surface="paper"
      className="bg-[#F5F5F2] text-[#0A0A0A] border-b-2 border-[#0A0A0A] py-16 md:py-24"
    >
      <div className="tw-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b-2 border-[#0A0A0A]">
          <div className="lg:col-span-4">
            <p className="font-mono-code text-xs md:text-sm font-semibold text-[#404040]">
              Organized Topics
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-2">
              A clear map of what you will learn.
            </h2>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-base md:text-lg text-[#262626] max-w-[60ch] leading-relaxed">
              Topics are sequenced so each concept builds naturally on the last—from
              your first HTML heading to CSS Grid and interactive JavaScript DOM
              handlers.
            </p>
          </div>
        </div>

        {/* 3-Column Ruled Curriculum Grid inspired by reference Three Days columns */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CURRICULUM_MODULES.map((group, idx) => (
            <div key={group.track} className="flex flex-col">
              <div className="flex items-end justify-between pb-4 border-b-2 border-[#0A0A0A]">
                <div>
                  <span
                    className="inline-block font-mono-code text-2xl font-bold px-3 py-1 border-2 border-[#0A0A0A]"
                    style={{
                      backgroundColor: group.color,
                      color: group.textColor,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mt-4">
                    {group.track}
                  </h3>
                </div>
                <span className="font-mono-code text-xs text-[#404040]">
                  {group.items.length} topics
                </span>
              </div>

              <ol className="divide-y divide-[#0A0A0A]/25 border-b border-[#0A0A0A]/25">
                {group.items.map((item, itemIdx) => (
                  <li
                    key={item}
                    className="py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <span className="text-sm md:text-base font-medium text-[#0A0A0A]">
                      {item}
                    </span>
                    <span className="font-mono-code text-xs text-[#404040] shrink-0">
                      0{idx + 1}.0{itemIdx + 1}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-4">
                <a
                  href={TAG_WEB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tw-u-anim inline-flex items-center gap-1.5 py-1 font-mono-code text-xs font-bold text-[#0A0A0A]"
                >
                  <span>Explore {group.track} on Tag Web</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
