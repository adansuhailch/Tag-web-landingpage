import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { TAG_WEB_URL, type TechId } from '../data/tagWebData';
import { TagWebLogo } from './TagWebLogo';

interface NodeMeta {
  id: TechId;
  label: string;
  role: string;
  accent: string;
  text: string;
  sampleLabel: string;
  sampleCode: string;
  explanation: string;
}

const STRAND_NODES: Record<TechId, NodeMeta> = {
  html: {
    id: 'html',
    label: 'HTML',
    role: 'Structure',
    accent: '#FF6B35',
    text: '#0A0A0A',
    sampleLabel: 'Semantic Document Tag',
    sampleCode: '<article>\n  <h2>Why Structure Matters</h2>\n  <p>Meaning before styling.</p>\n</article>',
    explanation: 'Defines headings, paragraphs, links, and forms as a clean, meaningful tree.',
  },
  css: {
    id: 'css',
    label: 'CSS',
    role: 'Styling',
    accent: '#1D5FD6',
    text: '#FFFFFF',
    sampleLabel: 'Layout & Box Model Rule',
    sampleCode: 'article {\n  border: 2px solid #0A0A0A;\n  padding: 24px;\n  display: grid;\n}',
    explanation: 'Controls typography, color contrast, spacing, Flexbox, and responsive grids.',
  },
  js: {
    id: 'js',
    label: 'JavaScript',
    role: 'Logic',
    accent: '#F5C400',
    text: '#0A0A0A',
    sampleLabel: 'Interactive Event Handler',
    sampleCode: 'button.addEventListener("click", () => {\n  panel.classList.toggle("is-open");\n});',
    explanation: 'Responds to clicks, inputs, and state changes directly inside the browser.',
  },
};

export const HeroSection: React.FC = () => {
  const [activeNode, setActiveNode] = useState<TechId>('html');
  const current = STRAND_NODES[activeNode];

  return (
    <section
      id="top"
      data-surface="paper"
      className="tw-grid-bg border-b-2 border-[#0A0A0A] pt-8 pb-16 md:pt-12 md:pb-24"
    >
      <div className="tw-container">
        {/* Top editorial metadata strip — unboxed typography with separators */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b-2 border-[#0A0A0A] text-xs md:text-sm font-mono-code font-medium text-[#0A0A0A]">
          <div className="flex flex-wrap items-center gap-2">
            <span>Open Web Education</span>
            <span aria-hidden="true">·</span>
            <span>HTML, CSS &amp; JavaScript</span>
          </div>
          <a
            href={TAG_WEB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tw-u-anim inline-flex items-center gap-1"
          >
            <span>app-tagweb.vercel.app</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric 12-col Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Primary Statement & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1
                className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-[#0A0A0A]"
                style={{
                  fontSize: 'clamp(2.75rem, 5.2vw, 5.15rem)',
                  textWrap: 'balance',
                }}
              >
                Learn the Web.
                <br />
                Build It Yourself.
              </h1>

              <p className="mt-6 text-lg md:text-xl text-[#262626] max-w-[54ch] leading-relaxed">
                Tag Web helps beginners, students, and curious builders understand how
                websites actually work—through organized HTML, CSS, and JavaScript
                topics, clear explanations, and hands-on browser examples.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0A0A0A]/25">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={TAG_WEB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-btn bg-[#0A0A0A] text-white hover:bg-[#FF6B35] hover:text-[#0A0A0A] px-6 py-3.5 text-base"
                >
                  <span>Start Learning</span>
                  <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#technologies"
                  className="nb-btn bg-white text-[#0A0A0A] hover:bg-[#F5C400] px-6 py-3.5 text-base"
                >
                  <span>Explore Technologies</span>
                  <ArrowDownRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-5 text-xs md:text-sm font-mono-code text-[#404040]">
                Free to explore · No account required · Built for learning fundamentals
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Interconnected Web-Strands Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="nb-box-lg bg-white flex-1 flex flex-col justify-between p-5 md:p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b-2 border-[#0A0A0A]">
                <span className="font-mono-code text-xs font-semibold uppercase tracking-wider">
                  Core Foundation Map
                </span>
                <span className="font-mono-code text-xs text-[#404040]">
                  Select a strand
                </span>
              </div>

              {/* Interactive SVG Strand Graph */}
              <div className="relative my-5">
                <svg
                  viewBox="0 0 360 210"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Diagram showing HTML, CSS, and JavaScript strands connecting to Tag Web at the centre"
                >
                  {/* Background architectural grid lines */}
                  <rect
                    x="1"
                    y="1"
                    width="358"
                    height="208"
                    fill="#F5F5F2"
                    stroke="#0A0A0A"
                    strokeWidth="2"
                  />

                  {/* Connecting strands from outer tech nodes to center Tag Web hub */}
                  <line
                    x1="64"
                    y1="44"
                    x2="180"
                    y2="105"
                    stroke={activeNode === 'html' ? '#FF6B35' : '#0A0A0A'}
                    strokeWidth={activeNode === 'html' ? '4' : '2'}
                    strokeDasharray={activeNode === 'html' ? undefined : '4 4'}
                  />
                  <line
                    x1="296"
                    y1="44"
                    x2="180"
                    y2="105"
                    stroke={activeNode === 'css' ? '#1D5FD6' : '#0A0A0A'}
                    strokeWidth={activeNode === 'css' ? '4' : '2'}
                    strokeDasharray={activeNode === 'css' ? undefined : '4 4'}
                  />
                  <line
                    x1="180"
                    y1="172"
                    x2="180"
                    y2="105"
                    stroke={activeNode === 'js' ? '#F5C400' : '#0A0A0A'}
                    strokeWidth={activeNode === 'js' ? '4' : '2'}
                    strokeDasharray={activeNode === 'js' ? undefined : '4 4'}
                  />

                  {/* Cross-strand perimeter connecting the three technologies */}
                  <polygon
                    points="64,44 296,44 180,172"
                    fill="none"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                  />

                  {/* Central Tag Web Hub */}
                  <rect
                    x="132"
                    y="82"
                    width="96"
                    height="46"
                    fill="#0A0A0A"
                    stroke="#0A0A0A"
                    strokeWidth="2"
                  />
                  <text
                    x="180"
                    y="109"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Bricolage Grotesque, sans-serif"
                    fontWeight="700"
                    fontSize="15"
                  >
                    TAG WEB
                  </text>

                  {/* Node 1: HTML */}
                  <g
                    onClick={() => setActiveNode('html')}
                    className="cursor-pointer"
                  >
                    <rect
                      x="22"
                      y="22"
                      width="84"
                      height="40"
                      fill={activeNode === 'html' ? '#FF6B35' : '#FFFFFF'}
                      stroke="#0A0A0A"
                      strokeWidth="2.5"
                    />
                    <text
                      x="64"
                      y="47"
                      textAnchor="middle"
                      fill="#0A0A0A"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                      fontSize="13"
                    >
                      &lt;HTML&gt;
                    </text>
                  </g>

                  {/* Node 2: CSS */}
                  <g
                    onClick={() => setActiveNode('css')}
                    className="cursor-pointer"
                  >
                    <rect
                      x="254"
                      y="22"
                      width="84"
                      height="40"
                      fill={activeNode === 'css' ? '#1D5FD6' : '#FFFFFF'}
                      stroke="#0A0A0A"
                      strokeWidth="2.5"
                    />
                    <text
                      x="296"
                      y="47"
                      textAnchor="middle"
                      fill={activeNode === 'css' ? '#FFFFFF' : '#0A0A0A'}
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                      fontSize="13"
                    >
                      {`{CSS}`}
                    </text>
                  </g>

                  {/* Node 3: JavaScript */}
                  <g
                    onClick={() => setActiveNode('js')}
                    className="cursor-pointer"
                  >
                    <rect
                      x="130"
                      y="152"
                      width="100"
                      height="40"
                      fill={activeNode === 'js' ? '#F5C400' : '#FFFFFF'}
                      stroke="#0A0A0A"
                      strokeWidth="2.5"
                    />
                    <text
                      x="180"
                      y="177"
                      textAnchor="middle"
                      fill="#0A0A0A"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                      fontSize="13"
                    >
                      JS()
                    </text>
                  </g>
                </svg>
              </div>

              {/* Accessible Selector Buttons for the 3 Strands */}
              <div
                role="tablist"
                aria-label="Inspect core web technology"
                className="grid grid-cols-3 border-2 border-[#0A0A0A]"
              >
                {(['html', 'css', 'js'] as TechId[]).map((id, index) => {
                  const node = STRAND_NODES[id];
                  const selected = activeNode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveNode(id)}
                      className={`py-2.5 px-2 font-mono-code text-xs md:text-sm font-bold transition-colors min-h-[44px] whitespace-nowrap ${
                        index > 0 ? 'border-l-2 border-[#0A0A0A]' : ''
                      }`}
                      style={{
                        backgroundColor: selected ? node.accent : '#FFFFFF',
                        color: selected ? node.text : '#0A0A0A',
                      }}
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>

              {/* Live Readout Box */}
              <div className="mt-4 border-2 border-[#0A0A0A] bg-[#0A0A0A] text-white p-4">
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/20">
                  <span className="font-mono-code text-xs font-semibold">
                    {current.sampleLabel}
                  </span>
                  <span
                    className="font-mono-code text-xs font-bold px-2 py-0.5 border border-white/30"
                    style={{ backgroundColor: current.accent, color: current.text }}
                  >
                    {current.role}
                  </span>
                </div>
                <pre className="font-mono-code text-xs leading-relaxed overflow-x-auto text-white/95">
                  <code>{current.sampleCode}</code>
                </pre>
                <p className="mt-3 pt-2 border-t border-white/15 text-xs text-white/80">
                  {current.explanation}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-[#404040]">
                <TagWebLogo size={20} showWordmark={false} />
                <span className="font-mono-code">
                  Three strands · One coherent foundation
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
