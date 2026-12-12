import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TECHNOLOGIES, type TechId, type TechnologyTrack } from '../data/tagWebData';

interface TechnologiesSectionProps {
  onTryInSandbox: (techId: TechId) => void;
}

const TechVisualMotif: React.FC<{ tech: TechnologyTrack }> = ({ tech }) => {
  if (tech.id === 'html') {
    return (
      <div
        className="border-b-2 border-[#0A0A0A] p-5 bg-white text-[#0A0A0A]"
        aria-hidden="true"
      >
        <div className="font-mono-code text-xs font-bold mb-2">DOM Hierarchy</div>
        <div className="space-y-1.5 font-mono-code text-xs">
          <div className="border-2 border-[#0A0A0A] bg-[#FF6B35] px-2.5 py-1 font-bold">
            &lt;main&gt;
          </div>
          <div className="ml-4 border-2 border-[#0A0A0A] bg-[#F5F5F2] px-2.5 py-1">
            &lt;article&gt;
          </div>
          <div className="ml-8 border-2 border-[#0A0A0A] bg-white px-2.5 py-1">
            &lt;h1&gt; · &lt;p&gt; · &lt;button&gt;
          </div>
        </div>
      </div>
    );
  }

  if (tech.id === 'css') {
    return (
      <div
        className="border-b-2 border-[#0A0A0A] p-5 bg-white text-[#0A0A0A]"
        aria-hidden="true"
      >
        <div className="font-mono-code text-xs font-bold mb-2">CSS Box Model</div>
        <div className="border-2 border-dashed border-[#0A0A0A] p-2 bg-[#F5F5F2]">
          <div className="border-2 border-[#0A0A0A] p-2 bg-[#1D5FD6] text-white">
            <div className="border-2 border-white/80 bg-white text-[#0A0A0A] px-2 py-1.5 font-mono-code text-xs font-bold text-center">
              content · padding · border
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="border-b-2 border-[#0A0A0A] p-5 bg-white text-[#0A0A0A]"
      aria-hidden="true"
    >
      <div className="font-mono-code text-xs font-bold mb-2">Event Loop &amp; State</div>
      <div className="grid grid-cols-3 gap-2 font-mono-code text-xs text-center">
        <div className="border-2 border-[#0A0A0A] bg-[#F5F5F2] py-2.5 px-1 font-semibold">
          Event
        </div>
        <div className="border-2 border-[#0A0A0A] bg-[#F5C400] py-2.5 px-1 font-bold">
          fn()
        </div>
        <div className="border-2 border-[#0A0A0A] bg-[#0A0A0A] text-white py-2.5 px-1 font-semibold">
          DOM
        </div>
      </div>
    </div>
  );
};

export const TechnologiesSection: React.FC<TechnologiesSectionProps> = ({
  onTryInSandbox,
}) => {
  const [selectedTopics, setSelectedTopics] = useState<Record<TechId, string>>({
    html: TECHNOLOGIES[0].topics[0].id,
    css: TECHNOLOGIES[1].topics[0].id,
    js: TECHNOLOGIES[2].topics[0].id,
  });

  const handleSelectTopic = (techId: TechId, topicId: string) => {
    setSelectedTopics((prev) => ({ ...prev, [techId]: topicId }));
  };

  return (
    <section
      id="technologies"
      data-surface="ink"
      className="bg-[#0A0A0A] text-white tw-grid-bg-ink border-b-2 border-[#0A0A0A] py-16 md:py-24"
    >
      <div className="tw-container">
        {/* Section Heading Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-white/25">
          <div className="lg:col-span-4">
            <p className="font-mono-code text-xs md:text-sm font-semibold text-white/80">
              Core Technologies
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mt-2 text-white">
              Three languages. One web.
            </h2>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-base md:text-lg text-white/85 max-w-[60ch] leading-relaxed">
              Every modern webpage rests on three distinct layers. Tag Web keeps
              each layer clear on its own while showing how they work together in
              real projects.
            </p>
          </div>
        </div>

        {/* Three Distinct Technology Columns */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {TECHNOLOGIES.map((tech) => {
            const activeTopicId = selectedTopics[tech.id];
            const activeTopic =
              tech.topics.find((t) => t.id === activeTopicId) ?? tech.topics[0];

            return (
              <article
                key={tech.id}
                className="flex flex-col border-2 border-white bg-white text-[#0A0A0A]"
                style={{ boxShadow: '6px 6px 0 rgba(255, 255, 255, 0.22)' }}
              >
                {/* Colored Header Banner */}
                <div
                  className="p-5 md:p-6 border-b-2 border-[#0A0A0A]"
                  style={{
                    backgroundColor: tech.accentBg,
                    color: tech.accentFg,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-2 font-mono-code text-xs font-bold">
                    <span>{tech.surfaceTag}</span>
                    <span>{tech.role}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mt-3">
                    {tech.code} — {tech.name}
                  </h3>
                </div>

                {/* Technology-Specific Architectural Motif */}
                <TechVisualMotif tech={tech} />

                {/* Description + Interactive Topic Breakdown */}
                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-sm md:text-base text-[#262626] leading-relaxed">
                      {tech.description}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono-code text-xs font-bold text-[#404040] mb-2">
                        Explore core concepts
                      </p>
                      <div
                        role="tablist"
                        aria-label={`${tech.code} concepts`}
                        className="flex flex-col border-2 border-[#0A0A0A]"
                      >
                        {tech.topics.map((topic, i) => {
                          const isSelected = topic.id === activeTopic.id;
                          return (
                            <button
                              key={topic.id}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => handleSelectTopic(tech.id, topic.id)}
                              className={`text-left px-3 py-2.5 text-sm font-semibold flex items-center justify-between gap-2 min-h-[44px] transition-colors ${
                                i > 0 ? 'border-t-2 border-[#0A0A0A]' : ''
                              }`}
                              style={{
                                backgroundColor: isSelected
                                  ? tech.accentBg
                                  : '#FFFFFF',
                                color: isSelected ? tech.accentFg : '#0A0A0A',
                              }}
                            >
                              <span>{topic.title}</span>
                              <span className="font-mono-code text-xs">
                                {isSelected ? 'Active' : 'Inspect'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Selected Concept Summary & Code Preview */}
                    <div className="mt-4 border-2 border-[#0A0A0A] bg-[#F5F5F2] p-3.5">
                      <p className="text-xs md:text-sm text-[#0A0A0A] leading-relaxed">
                        {activeTopic.summary}
                      </p>
                      <pre className="mt-3 p-3 bg-[#0A0A0A] text-white font-mono-code text-xs overflow-x-auto leading-relaxed">
                        <code>{activeTopic.snippet}</code>
                      </pre>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onTryInSandbox(tech.id)}
                    className="nb-btn w-full bg-[#0A0A0A] text-white hover:bg-[#F5C400] hover:text-[#0A0A0A] py-3 px-4 text-sm"
                  >
                    <span>Try {tech.code} in Sandbox</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
