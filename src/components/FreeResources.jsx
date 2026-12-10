import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search, Copy, Check, ArrowLeft, ArrowUpRight, X, Download, ExternalLink, ChevronDown,
  Code2, TerminalSquare, Workflow, Image as ImageIcon, Puzzle, FileText,
} from 'lucide-react';
import { FREE_RESOURCES } from '../data/freeResources';
import { buildLibrary, formatNumber } from '../data/resourceAdapter';

// One icon per category (line icons, one size and stroke). A category added later in Notion
// falls back to FileText; add its icon here when convenient.
const CATEGORY_ICONS = {
  'Vibe Coding': Code2,
  'Prompt Engineering': TerminalSquare,
  Automation: Workflow,
  'AI Visual': ImageIcon,
  'Claude Skills': Puzzle,
};
const iconFor = (category) => CATEGORY_ICONS[category] || FileText;

// "PROMPT TEMPLATE & SYSTEM" -> "Prompt template & system"; "01. DESCRIBE" -> "Describe"
const sentence = (s = '') => {
  const t = s.replace(/^\d+\.?\s*/, '');
  return /^[A-Z0-9 &/+\-.,]+$/.test(t) ? t.charAt(0) + t.slice(1).toLowerCase() : t;
};

const INK = 'text-[#111]';
const MUTED = 'text-[#6F6C63]';
const HAIRLINE = 'border-[#111]/10';
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]';

function CoverTile({ item, className = '' }) {
  const Icon = iconFor(item.category);
  return item.coverImage ? (
    <img
      src={item.coverImage}
      alt=""
      loading="lazy"
      className={`object-cover bg-[#EFEDE6] border ${HAIRLINE} ${className}`}
    />
  ) : (
    <div className={`bg-[#EFEDE6] border ${HAIRLINE} flex items-center justify-center ${MUTED} ${className}`}>
      <Icon size={24} strokeWidth={1.25} aria-hidden="true" />
    </div>
  );
}

export default function FreeResources({ lineLink, onBackToHome }) {
  const { list, categories, latest } = useMemo(() => buildLibrary(FREE_RESOURCES), []);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState(null);
  const [open, setOpen] = useState(null);
  const [copied, setCopied] = useState(false);
  const lastFocus = useRef(null);
  const panelRef = useRef(null);

  const q = query.trim().toLowerCase();
  const shown = list.filter((it) => {
    if (category !== 'All' && it.category !== category) return false;
    if (activeTag && !it.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase())) return false;
    if (!q) return true;
    return (
      it.title.toLowerCase().includes(q) ||
      it.summary.toLowerCase().includes(q) ||
      it.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const openItem = (item) => {
    lastFocus.current = document.activeElement;
    setCopied(false);
    setOpen(item);
  };
  const closeItem = () => {
    setOpen(null);
    if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') closeItem(); };
    window.addEventListener('keydown', onKey);
    panelRef.current && panelRef.current.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const copyPrompt = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const tab = (name, label, count) => (
    <button
      key={name}
      onClick={() => setCategory(name)}
      aria-pressed={category === name}
      className={`relative py-3 text-sm whitespace-nowrap transition-colors ${FOCUS} ${
        category === name ? `${INK} font-medium` : `${MUTED} hover:text-[#111]`
      }`}
    >
      {label}
      <span className="ml-1.5 font-mono text-xs tabular-nums text-[#8A877E]">{count}</span>
      <span
        className={`absolute left-0 right-0 -bottom-px h-0.5 transition-opacity ${
          category === name ? 'bg-[#FF6A2A] opacity-100' : 'bg-[#111] opacity-0'
        }`}
      />
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-[#111] pt-28 pb-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={onBackToHome}
          className={`inline-flex items-center gap-2 text-sm ${MUTED} hover:text-[#111] transition-colors ${FOCUS} rounded`}
        >
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> หน้าหลัก
        </button>

        <header className="mt-10 grid md:grid-cols-[1fr_auto] gap-6 items-end">
          <div>
            <h1 className="font-display font-medium text-5xl md:text-7xl leading-none tracking-tight">Free Resources</h1>
            <p className="mt-6 max-w-xl text-lg font-kanit font-light text-[#55534D] leading-relaxed">
              Prompt, workflow และ skill ที่ Modty.ai ใช้เองจริง เปิดอ่านแล้วคัดลอกไปใช้ได้เลย
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-[#6F6C63]">
            {list.length} รายการ{latest ? ` · อัปเดต ${latest}` : ''}
          </p>
        </header>

        <div className={`mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b ${HAIRLINE}`}>
          <div className="flex gap-6 overflow-x-auto -mb-px" role="group" aria-label="หมวดหมู่">
            {tab('All', 'ทั้งหมด', list.length)}
            {categories.map((c) => tab(c.name, c.name, c.count))}
          </div>
          <div className="flex items-center gap-2 pb-3 md:pb-2">
            {activeTag && (
              <button
                onClick={() => setActiveTag(null)}
                className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border ${HAIRLINE} bg-white text-xs font-mono ${FOCUS}`}
              >
                {activeTag} <X size={12} strokeWidth={1.5} aria-label="ล้างแท็ก" />
              </button>
            )}
            <label className="relative block w-full md:w-64">
              <span className="sr-only">ค้นหา</span>
              <Search size={16} strokeWidth={1.5} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A877E]" aria-hidden="true" />
              <input
                type="search"
                placeholder="ค้นหา"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={`w-full h-9 pl-9 pr-3 rounded-lg bg-white border ${HAIRLINE} text-sm placeholder:text-[#8A877E] focus:outline-none focus:border-[#111]/40`}
              />
            </label>
          </div>
        </div>

        <ul>
          {shown.map((item) => {
            const Icon = iconFor(item.category);
            return (
              <li key={item.id} className={`group relative border-b ${HAIRLINE} py-6 md:py-7 hover:bg-[#111]/[0.025] transition-colors`}>
                <div className="grid grid-cols-[1fr_auto] md:grid-cols-[64px_1fr_auto] gap-x-6 gap-y-3 items-start px-0 md:px-2">
                  <span className="hidden md:block font-mono text-sm tabular-nums text-[#8A877E] pt-1">{formatNumber(item.number)}</span>

                  <div className="min-w-0">
                    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${MUTED}`}>
                      <span className="md:hidden font-mono tabular-nums text-[#8A877E]">{formatNumber(item.number)}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Icon size={14} strokeWidth={1.5} aria-hidden="true" /> {item.category}
                      </span>
                      {item.readTime && <span>อ่าน {item.readTime}</span>}
                    </div>
                    <h2 className="mt-2 font-display font-medium text-xl md:text-2xl leading-snug">
                      <button
                        onClick={() => openItem(item)}
                        className={`text-left after:absolute after:inset-0 ${FOCUS} rounded`}
                      >
                        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-left-bottom bg-no-repeat group-hover:bg-[length:100%_1px] transition-[background-size] duration-300">
                          {item.title}
                        </span>
                      </button>
                    </h2>
                    {item.summary && <p className="mt-2 max-w-2xl text-sm text-[#55534D] leading-relaxed line-clamp-2">{item.summary}</p>}
                    {item.tags.length > 0 && (
                      <div className="relative z-10 mt-3 flex flex-wrap gap-x-4 gap-y-1">
                        {item.tags.slice(0, 4).map((tag) => (
                          <button
                            key={tag}
                            onClick={() => setActiveTag((p) => (p === tag ? null : tag))}
                            className={`font-mono text-xs text-[#6F6C63] hover:text-[#111] transition-colors ${FOCUS} rounded`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-4">
                    <CoverTile item={item} className="hidden sm:flex w-28 aspect-[1200/630] rounded-lg" />
                    <ArrowUpRight size={18} strokeWidth={1.5} className="hidden md:block mt-1 text-[#8A877E] group-hover:text-[#111] transition-colors" aria-hidden="true" />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {shown.length === 0 && (
          <p className={`py-20 text-center ${MUTED}`}>ไม่พบรายการที่ตรงกับ “{query || activeTag}”</p>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-[120] flex justify-end" role="dialog" aria-modal="true" aria-label={open.title}>
          <button className="absolute inset-0 bg-[#111]/50" onClick={closeItem} aria-label="ปิด" tabIndex={-1} />
          <div
            ref={panelRef}
            tabIndex={-1}
            className="relative w-full max-w-3xl h-full overflow-y-auto bg-[#F9F8F4] focus:outline-none"
          >
            <div className={`sticky top-0 z-10 flex items-center justify-between px-6 md:px-10 h-16 bg-[#F9F8F4] border-b ${HAIRLINE}`}>
              <p className={`text-xs ${MUTED} flex items-center gap-3`}>
                <span className="font-mono tabular-nums">No. {formatNumber(open.number)}</span>
                <span>{sentence(open.badge) || open.category}</span>
              </p>
              <button onClick={closeItem} aria-label="ปิด" className={`p-2 -mr-2 rounded-lg ${MUTED} hover:text-[#111] ${FOCUS}`}>
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <article className="px-6 md:px-10 py-10 space-y-12">
              <header className="space-y-4">
                <h2 className="font-display font-medium text-3xl md:text-4xl leading-tight">{open.title}</h2>
                {open.subtitle && <p className="text-lg font-kanit font-light text-[#55534D] leading-relaxed">{open.subtitle}</p>}
              </header>

              {open.intro && (
                <section>
                  <h3 className="font-display font-medium text-lg">ภาพรวม</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#3A3833]">{open.intro}</p>
                </section>
              )}

              {open.steps.length > 0 && (
                <section>
                  <h3 className="font-display font-medium text-lg">ขั้นตอน</h3>
                  <ol className={`mt-4 border-t ${HAIRLINE}`}>
                    {open.steps.map((s, i) => (
                      <li key={i} className={`grid grid-cols-[40px_1fr] gap-x-4 py-4 border-b ${HAIRLINE}`}>
                        <span className="font-mono text-sm tabular-nums text-[#8A877E]">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <p className="text-sm font-medium">{sentence(s.step)}</p>
                          <p className="mt-1 text-sm text-[#55534D] leading-relaxed">{s.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {open.directory && (
                <section>
                  <h3 className="font-display font-medium text-lg">
                    {open.directory.label} directory
                    <span className="ml-2 font-mono text-sm tabular-nums text-[#8A877E]">
                      {open.directory.groups.reduce((a, g) => a + g.items.length, 0)}
                    </span>
                  </h3>
                  <div className={`mt-4 border-t ${HAIRLINE}`}>
                    {open.directory.groups.map((g, gi) => (
                      <details key={gi} className={`group/d border-b ${HAIRLINE}`}>
                        <summary className={`flex items-center justify-between py-4 cursor-pointer list-none text-sm font-medium ${FOCUS}`}>
                          <span>
                            {g.name}
                            <span className="ml-2 font-mono text-xs tabular-nums text-[#8A877E]">{g.items.length}</span>
                          </span>
                          <ChevronDown size={16} strokeWidth={1.5} className="text-[#8A877E] group-open/d:rotate-180 transition-transform" aria-hidden="true" />
                        </summary>
                        <ul className="pb-3">
                          {g.items.map((sk, si) => (
                            <li key={si} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-2">
                              <div>
                                <p className="text-sm">{sk.name}</p>
                                <p className="text-xs text-[#6F6C63]">{sk.desc}</p>
                              </div>
                              {sk.href && (
                                <a href={sk.href} target="_blank" rel="noreferrer" className={`shrink-0 inline-flex items-center gap-1 text-xs ${MUTED} hover:text-[#111] ${FOCUS} rounded`}>
                                  {sk.label} <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              {open.prompt && (
                <section>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display font-medium text-lg">Prompt</h3>
                    <button
                      onClick={() => copyPrompt(open.prompt)}
                      className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#FF6A2A] text-[#111] text-sm font-medium hover:bg-[#FF7D45] active:scale-[0.98] transition-[background-color,transform] ${FOCUS}`}
                    >
                      {copied ? <Check size={16} strokeWidth={1.75} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.75} aria-hidden="true" />}
                      <span aria-live="polite">{copied ? 'คัดลอกแล้ว' : 'คัดลอก'}</span>
                    </button>
                  </div>
                  <pre className="mt-4 rounded-xl bg-[#171614] text-[#E8E5DC] p-5 md:p-6 text-[13px] leading-relaxed font-mono whitespace-pre-wrap overflow-x-auto selection:bg-[#FF6A2A] selection:text-[#111]">
                    {open.prompt}
                  </pre>
                </section>
              )}

              {open.takeaways.length > 0 && (
                <section>
                  <h3 className="font-display font-medium text-lg">ที่ได้จากบทนี้</h3>
                  <ul className="mt-4 space-y-3">
                    {open.takeaways.map((t, i) => (
                      <li key={i} className="flex gap-3 text-sm text-[#3A3833] leading-relaxed">
                        <Check size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#6F6C63]" aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {(open.demo || open.download) && (
                <section className={`border-t ${HAIRLINE} pt-6 flex flex-wrap gap-3`}>
                  {open.demo && (
                    <a href={open.demo.href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#111]/20 text-sm hover:bg-[#111] hover:text-[#F9F8F4] transition-colors ${FOCUS}`}>
                      <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" /> {open.demo.label}
                    </a>
                  )}
                  {open.download && (
                    <a href={open.download.href} download className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#111]/20 text-sm hover:bg-[#111] hover:text-[#F9F8F4] transition-colors ${FOCUS}`}>
                      <Download size={16} strokeWidth={1.5} aria-hidden="true" /> {open.download.label}
                    </a>
                  )}
                </section>
              )}

              {open.cta && (
                <section className="rounded-xl bg-[#171614] text-[#F9F8F4] p-6 md:p-8">
                  <h3 className="font-display font-medium text-xl leading-snug">{open.cta.title}</h3>
                  {open.cta.description && <p className="mt-3 max-w-xl text-sm text-[#B9B5AA] leading-relaxed">{open.cta.description}</p>}
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    {open.cta.primary && (
                      <a href={lineLink} target="_blank" rel="noreferrer" className={`inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#F9F8F4] text-[#111] text-sm font-medium hover:bg-white active:scale-[0.98] transition-[background-color,transform] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9F8F4]`}>
                        {open.cta.primary.replace(/\s*→\s*$/, '')}
                      </a>
                    )}
                    {open.cta.secondary && (
                      <a href={lineLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-white/25 text-sm hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9F8F4]">
                        {open.cta.secondary}
                      </a>
                    )}
                  </div>
                </section>
              )}
            </article>
          </div>
        </div>
      )}
    </div>
  );
}
