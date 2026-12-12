import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, TAG_WEB_URL } from '../data/tagWebData';
import { TagWebLogo } from './TagWebLogo';

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen);
    if (menuOpen) {
      closeBtnRef.current?.focus();
    }
    return () => {
      document.documentElement.classList.remove('menu-open');
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        openBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b-2 border-[#0A0A0A] flex items-center"
        data-surface="paper"
      >
        <div className="tw-container flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark & Swappable Logo */}
          <a
            href="#top"
            aria-label="Tag Web home"
            className="whitespace-nowrap shrink-0 py-1"
          >
            <TagWebLogo size={34} />
          </a>

          {/* Zone 2: Single-line Text Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="tw-u-anim py-1 text-sm font-semibold text-[#0A0A0A] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={TAG_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex nb-btn bg-[#0A0A0A] text-white hover:bg-[#1D5FD6] hover:text-white px-4 py-2 text-sm"
            >
              <span>Start Learning</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              ref={openBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="md:hidden nb-btn bg-white text-[#0A0A0A] min-w-[44px] min-h-[44px] px-3 text-sm"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-white text-[#0A0A0A] flex flex-col justify-between p-6 border-t-4 border-[#0A0A0A] overflow-y-auto md:hidden"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b-2 border-[#0A0A0A]">
              <TagWebLogo size={32} />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openBtnRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="nb-btn bg-white text-[#0A0A0A] min-w-[44px] min-h-[44px] px-3 text-sm"
              >
                <X className="w-5 h-5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="mt-8 flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-3xl font-bold tracking-tight py-3 border-b border-[#0A0A0A]/20 flex items-baseline justify-between hover:pl-2 transition-all"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-code text-sm font-medium text-[#404040]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8">
            <a
              href={TAG_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn w-full bg-[#0A0A0A] text-white py-4 px-5 text-base"
            >
              <span>Start Learning on Tag Web</span>
              <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};
