import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Monitor, Play, RotateCcw, Smartphone } from 'lucide-react';
import { SANDBOX_PRESETS, TAG_WEB_URL, type TechId } from '../data/tagWebData';

type CodeTab = 'html' | 'css' | 'js';

interface ExploreSandboxSectionProps {
  requestedTech?: TechId | null;
}

export const ExploreSandboxSection: React.FC<ExploreSandboxSectionProps> = ({
  requestedTech,
}) => {
  const [presetId, setPresetId] = useState<string>(SANDBOX_PRESETS[0].id);
  const activePreset = useMemo(
    () => SANDBOX_PRESETS.find((p) => p.id === presetId) ?? SANDBOX_PRESETS[0],
    [presetId]
  );

  const [activeTab, setActiveTab] = useState<CodeTab>('html');
  const [htmlCode, setHtmlCode] = useState(activePreset.html);
  const [cssCode, setCssCode] = useState(activePreset.css);
  const [jsCode, setJsCode] = useState(activePreset.js);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [runVersion, setRunVersion] = useState(0);

  // Sync preset if user clicked "Try HTML/CSS/JS in Sandbox" above
  useEffect(() => {
    if (!requestedTech) return;
    const match = SANDBOX_PRESETS.find((p) => p.focus === requestedTech);
    if (match) {
      setPresetId(match.id);
      setHtmlCode(match.html);
      setCssCode(match.css);
      setJsCode(match.js);
      setActiveTab(requestedTech);
      setRunVersion((v) => v + 1);
    }
  }, [requestedTech]);

  const selectPreset = (id: string) => {
    const next = SANDBOX_PRESETS.find((p) => p.id === id);
    if (!next) return;
    setPresetId(next.id);
    setHtmlCode(next.html);
    setCssCode(next.css);
    setJsCode(next.js);
    setActiveTab(next.focus);
    setRunVersion((v) => v + 1);
  };

  const resetCode = () => {
    setHtmlCode(activePreset.html);
    setCssCode(activePreset.css);
    setJsCode(activePreset.js);
    setRunVersion((v) => v + 1);
  };

  const srcDoc = useMemo(() => {
    const safeJs = jsCode.replace(/<\/script>/gi, '<\\/script>');
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>${cssCode}</style>
</head>
<body>
${htmlCode}
<script>
try {
${safeJs}
} catch (err) {
  const errBox = document.createElement('pre');
  errBox.style.cssText = 'margin:16px 0 0;padding:10px 12px;border:2px solid #0A0A0A;background:#FF6B35;color:#0A0A0A;font-family:monospace;font-size:12px;white-space:pre-wrap;';
  errBox.textContent = 'JS Error: ' + (err && err.message ? err.message : String(err));
  document.body.appendChild(errBox);
}
</script>
</body>
</html>`;
  }, [htmlCode, cssCode, jsCode, runVersion]);

  const currentCode =
    activeTab === 'html' ? htmlCode : activeTab === 'css' ? cssCode : jsCode;

  const updateCurrentCode = (val: string) => {
    if (activeTab === 'html') setHtmlCode(val);
    else if (activeTab === 'css') setCssCode(val);
    else setJsCode(val);
  };

  const tabMeta: Record<CodeTab, { label: string; bg: string; fg: string }> = {
    html: { label: 'index.html', bg: '#FF6B35', fg: '#0A0A0A' },
    css: { label: 'styles.css', bg: '#1D5FD6', fg: '#FFFFFF' },
    js: { label: 'script.js', bg: '#F5C400', fg: '#0A0A0A' },
  };

  const lineCount = currentCode.split('\n').length;

  return (
    <section
      id="sandbox"
      data-surface="paper"
      className="bg-white tw-grid-bg text-[#0A0A0A] border-b-2 border-[#0A0A0A] py-16 md:py-24"
    >
      <div className="tw-container">
        {/* Section Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b-2 border-[#0A0A0A]">
          <div className="lg:col-span-5">
            <p className="font-mono-code text-xs md:text-sm font-semibold text-[#404040]">
              Explore Tag Web
            </p>
            <h2
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mt-2"
              style={{ textWrap: 'balance' }}
            >
              Try a live sandbox right here.
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-base md:text-lg text-[#262626] max-w-[60ch] leading-relaxed">
              Tag Web lets beginners experiment directly in the browser with zero
              installation or sign-in. Pick an example below, edit the HTML, CSS,
              or JavaScript, and watch the output update immediately.
            </p>
          </div>
        </div>

        {/* Preset Lesson Selector */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Sandbox lesson presets"
            className="flex flex-wrap gap-2"
          >
            {SANDBOX_PRESETS.map((preset) => {
              const selected = preset.id === activePreset.id;
              const focusColors: Record<TechId, { bg: string; fg: string }> = {
                html: { bg: '#FF6B35', fg: '#0A0A0A' },
                css: { bg: '#1D5FD6', fg: '#FFFFFF' },
                js: { bg: '#F5C400', fg: '#0A0A0A' },
              };
              const c = focusColors[preset.focus];

              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectPreset(preset.id)}
                  className="nb-btn px-4 py-2.5 text-xs md:text-sm min-h-[44px]"
                  style={{
                    backgroundColor: selected ? c.bg : '#FFFFFF',
                    color: selected ? c.fg : '#0A0A0A',
                  }}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[#404040]">{activePreset.summary}</p>
        </div>

        {/* Two-Zone Neo-Brutalist Workbench */}
        <div className="mt-6 nb-box-lg bg-white grid grid-cols-1 lg:grid-cols-12">
          {/* Left Zone: Code Editor */}
          <div className="lg:col-span-6 flex flex-col border-b-2 lg:border-b-0 lg:border-r-2 border-[#0A0A0A] bg-[#0A0A0A] text-white">
            {/* Editor Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#0A0A0A] bg-white text-[#0A0A0A]">
              <div className="flex" role="tablist" aria-label="Code file tabs">
                {(['html', 'css', 'js'] as CodeTab[]).map((tab, idx) => {
                  const isActive = activeTab === tab;
                  const meta = tabMeta[tab];
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-3 font-mono-code text-xs font-bold min-h-[44px] whitespace-nowrap transition-colors ${
                        idx > 0 ? 'border-l-2 border-[#0A0A0A]' : ''
                      }`}
                      style={{
                        backgroundColor: isActive ? meta.bg : '#F5F5F2',
                        color: isActive ? meta.fg : '#0A0A0A',
                      }}
                    >
                      {meta.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setRunVersion((v) => v + 1)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#0A0A0A] bg-[#22C98A] text-[#0A0A0A] font-mono-code text-xs font-bold hover:bg-[#0A0A0A] hover:text-white transition-colors min-h-[34px]"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Run</span>
                </button>
                <button
                  type="button"
                  onClick={resetCode}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#0A0A0A] bg-white text-[#0A0A0A] font-mono-code text-xs font-semibold hover:bg-[#F5F5F2] transition-colors min-h-[34px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Editable Textarea */}
            <label htmlFor="sandbox-code-editor" className="sr-only">
              Edit {tabMeta[activeTab].label}
            </label>
            <textarea
              id="sandbox-code-editor"
              value={currentCode}
              onChange={(e) => updateCurrentCode(e.target.value)}
              spellCheck={false}
              className="w-full flex-1 min-h-[320px] md:min-h-[380px] p-4 md:p-5 bg-[#0A0A0A] text-white font-mono-code text-xs md:text-sm leading-relaxed resize-y focus:outline-none"
            />

            {/* Editor Footer Status */}
            <div className="px-4 py-2.5 border-t border-white/20 flex items-center justify-between font-mono-code text-xs text-white/75">
              <span>Editing {tabMeta[activeTab].label}</span>
              <span>
                {lineCount} lines · {currentCode.length} chars
              </span>
            </div>
          </div>

          {/* Right Zone: Live Preview Stage */}
          <div className="lg:col-span-6 flex flex-col bg-[#F5F5F2]">
            <div className="flex items-center justify-between gap-3 px-4 py-2 border-b-2 border-[#0A0A0A] bg-white min-h-[46px]">
              <span className="font-mono-code text-xs font-bold text-[#0A0A0A]">
                Live Browser Output
              </span>

              <div
                role="group"
                aria-label="Preview viewport width"
                className="flex border border-[#0A0A0A]"
              >
                <button
                  type="button"
                  aria-pressed={previewMode === 'desktop'}
                  onClick={() => setPreviewMode('desktop')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-code text-xs font-semibold min-h-[32px] ${
                    previewMode === 'desktop'
                      ? 'bg-[#0A0A0A] text-white'
                      : 'bg-white text-[#0A0A0A]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Full</span>
                </button>
                <button
                  type="button"
                  aria-pressed={previewMode === 'mobile'}
                  onClick={() => setPreviewMode('mobile')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-code text-xs font-semibold border-l border-[#0A0A0A] min-h-[32px] ${
                    previewMode === 'mobile'
                      ? 'bg-[#0A0A0A] text-white'
                      : 'bg-white text-[#0A0A0A]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Narrow</span>
                </button>
              </div>
            </div>

            <div className="flex-1 p-4 md:p-6 flex items-stretch justify-center min-h-[340px] md:min-h-[380px]">
              <div
                className={`bg-white border-2 border-[#0A0A0A] transition-all duration-150 ${
                  previewMode === 'mobile' ? 'w-full max-w-[340px]' : 'w-full'
                }`}
              >
                <iframe
                  key={`${activePreset.id}-${runVersion}`}
                  title="Tag Web live HTML, CSS, and JavaScript preview"
                  sandbox="allow-scripts"
                  srcDoc={srcDoc}
                  className="w-full h-full min-h-[320px] border-0 bg-white block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Platform Link Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#404040]">
            Want guided lessons and structured modules alongside the sandbox?
          </p>
          <a
            href={TAG_WEB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn bg-[#1D5FD6] text-white hover:bg-[#0A0A0A] px-5 py-3 text-sm"
          >
            <span>Open Full Platform</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
