import React from 'react';
import { APPROACH_PILLARS } from '../data/tagWebData';

export const WhyTagWebSection: React.FC = () => {
  return (
    <section
      id="approach"
      data-surface="paper"
      className="bg-[#F5F5F2] text-[#0A0A0A] border-b-2 border-[#0A0A0A] py-16 md:py-24"
    >
      <div className="tw-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky-Friendly Editorial Anchor */}
          <div className="lg:col-span-4">
            <p className="font-mono-code text-xs md:text-sm font-semibold text-[#404040]">
              Why Tag Web
            </p>
            <h2
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.05] mt-2"
              style={{ textWrap: 'balance' }}
            >
              Built for understanding, not rushing through syntax.
            </h2>

            <div className="mt-6 pt-6 border-t-2 border-[#0A0A0A] space-y-4 text-base text-[#262626] leading-relaxed">
              <p>
                Many tutorials hand you finished code and move on before you know
                why it works. Tag Web slows down where beginners usually get stuck.
              </p>
              <p className="font-semibold text-[#0A0A0A]">
                Learn the fundamentals, understand the concepts, and build things
                yourself.
              </p>
            </div>

            {/* Clean Typographic Rule Card */}
            <div className="mt-8 nb-box bg-white p-5">
              <div className="font-mono-code text-xs font-bold text-[#0A0A0A] pb-2 border-b border-[#0A0A0A]">
                Learning Loop
              </div>
              <ol className="mt-3 space-y-2.5 text-sm font-medium">
                <li className="flex items-baseline justify-between gap-2">
                  <span>01. Read the core concept</span>
                  <span className="font-mono-code text-xs text-[#404040]">Theory</span>
                </li>
                <li className="flex items-baseline justify-between gap-2">
                  <span>02. Inspect a focused example</span>
                  <span className="font-mono-code text-xs text-[#404040]">Clarity</span>
                </li>
                <li className="flex items-baseline justify-between gap-2">
                  <span>03. Edit it live in the sandbox</span>
                  <span className="font-mono-code text-xs text-[#404040]">Practice</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Right Asymmetric 2x2 Pillar Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {APPROACH_PILLARS.map((pillar, idx) => {
              const highlightMap = ['#FF6B35', '#1D5FD6', '#F5C400', '#22C98A'];
              const fgMap = ['#0A0A0A', '#FFFFFF', '#0A0A0A', '#0A0A0A'];
              const badgeBg = highlightMap[idx % highlightMap.length];
              const badgeFg = fgMap[idx % fgMap.length];

              return (
                <article
                  key={pillar.index}
                  className={`nb-box bg-white p-6 md:p-7 flex flex-col justify-between ${
                    idx % 2 === 1 ? 'md:translate-y-4' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b-2 border-[#0A0A0A]">
                      <span
                        className="font-mono-code text-sm font-bold px-2.5 py-1 border-2 border-[#0A0A0A]"
                        style={{ backgroundColor: badgeBg, color: badgeFg }}
                      >
                        {pillar.index}
                      </span>
                      <span className="font-mono-code text-xs text-[#404040]">
                        {pillar.contrastNote}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm md:text-base text-[#262626] leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
