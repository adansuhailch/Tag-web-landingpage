import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, TAG_WEB_URL } from '../data/tagWebData';
import { TagWebLogo } from './TagWebLogo';

const STAIRCASE_COLORS = ['#FF6B35', '#1D5FD6', '#F5C400', '#22C98A'];

export const FinalCtaFooter: React.FC = () => {
  return (
    <>
      {/* Final CTA Section */}
      <section
        data-surface="paper"
        className="bg-white tw-grid-bg text-[#0A0A0A] border-b-2 border-[#0A0A0A] py-16 md:py-24"
      >
        <div className="tw-container">
          <div className="nb-box-lg bg-[#F5C400] text-[#0A0A0A] p-8 md:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="font-mono-code text-xs md:text-sm font-bold">
                Ready to begin?
              </p>
              <h2
                className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.02] mt-3"
                style={{ textWrap: 'balance' }}
              >
                Start with your first tag today.
              </h2>
              <p className="mt-4 text-base md:text-lg text-[#0A0A0A]/90 max-w-[54ch] leading-relaxed">
                Open Tag Web in your browser, pick HTML, CSS, or JavaScript, and
                build real understanding one small example at a time.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-4">
              <a
                href={TAG_WEB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn bg-[#0A0A0A] text-white hover:bg-white hover:text-[#0A0A0A] px-7 py-4 text-base w-full sm:w-auto lg:w-full"
              >
                <span>Start Learning on Tag Web</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#sandbox"
                className="nb-btn bg-white text-[#0A0A0A] hover:bg-[#FF6B35] px-7 py-3.5 text-sm w-full sm:w-auto lg:w-full"
              >
                <span>Back to Live Sandbox</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        data-surface="ink"
        className="bg-[#0A0A0A] text-white pt-16 md:pt-20"
      >
        <div className="tw-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/20">
            <div className="md:col-span-5 space-y-4">
              <a href="#top" aria-label="Tag Web back to top" className="inline-block">
                <TagWebLogo size={40} inverted />
              </a>
              <p className="text-sm md:text-base text-white/80 max-w-[40ch] leading-relaxed">
                An educational web development platform built to help beginners
                understand HTML, CSS, and JavaScript through clear concepts and
                hands-on practice.
              </p>
              <a
                href={TAG_WEB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="tw-u-anim inline-flex items-center gap-1.5 py-1 font-mono-code text-sm font-semibold text-[#F5C400]"
              >
                <span>https://app-tagweb.vercel.app</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono-code text-xs font-bold text-white/60 mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="tw-u-anim inline-block py-0.5 text-white hover:text-[#F5C400]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono-code text-xs font-bold text-white/60 mb-4">
                Core Tracks
              </p>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>HTML — Structure of the Web</li>
                <li>CSS — Design and Styling</li>
                <li>JavaScript — Logic and Interactivity</li>
              </ul>
            </div>
          </div>

          <div className="py-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-code text-white/65">
            <p>
              Tag Web · Learn the fundamentals, understand the concepts, build it
              yourself.
            </p>
            <p>HTML · CSS · JavaScript</p>
          </div>
        </div>

        {/* Neo-Brutalist color-coded orthogonal bar */}
        <div className="w-full h-2.5 grid grid-cols-12" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                backgroundColor: STAIRCASE_COLORS[i % STAIRCASE_COLORS.length],
              }}
            />
          ))}
        </div>
      </footer>
    </>
  );
};
