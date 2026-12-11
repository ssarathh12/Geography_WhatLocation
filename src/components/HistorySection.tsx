import {useState} from 'react';
import {HISTORY_CHAPTERS} from '../data/geographyData';
import {ResilientImage} from './ResilientImage';

export function HistorySection() {
  const [activeId, setActiveId] = useState<string>(HISTORY_CHAPTERS[0].id);
  const activeChapter =
    HISTORY_CHAPTERS.find((c) => c.id === activeId) ?? HISTORY_CHAPTERS[0];

  return (
    <section id="history" className="py-16 lg:py-24 border-b border-[#E2E8F0] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-[#0284C7] mb-2">
            03. History Written by Terrain
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] tracking-tight">
            Before Borders Existed, Rivers, Winds, and Passes Decided Where Empires Rose
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Human ambition moved inside corridors carved by geology and atmospheric physics. Explore four turning points where physical geography quietly dictated political structure, trade networks, and cultural reach.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Chapter Index + Visual */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0] overflow-hidden bg-[#F8FAFC]">
              {HISTORY_CHAPTERS.map((chapter, idx) => {
                const isActive = chapter.id === activeChapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveId(chapter.id)}
                    className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0F172A]'
                        : 'bg-[#F8FAFC] text-[#475569] hover:bg-white/70 hover:text-[#0F172A]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#64748B] mb-1">
                      <span>0{idx + 1}. {chapter.region}</span>
                      <span>{chapter.era}</span>
                    </div>
                    <p
                      className={`text-sm font-semibold leading-snug ${
                        isActive ? 'text-[#0F3D5E]' : 'text-[#1E293B]'
                      }`}
                    >
                      {chapter.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <figure className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[240px] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]">
                <ResilientImage
                  src="/src/assets/images/history_monsoon_maritime_1797009315495.jpg"
                  alt="Traditional wooden lateen-sail trading vessels crossing turquoise ocean waters beneath seasonal monsoon clouds"
                  fallbackTitle="Monsoon Maritime Highway"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#64748B] mt-2.5">
                Fig. 2 — Predictable seasonal monsoon reversals linked East Africa, Arabia, India, and Southeast Asia millennia before steam propulsion.
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Curatorial Essay Card */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 sm:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B] pb-4 border-b border-[#E2E8F0]">
                <span>{activeChapter.region}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.era}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] mt-6 leading-snug">
                {activeChapter.title}
              </h3>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                    Geographic Driver
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#0F172A] leading-relaxed">
                    {activeChapter.geographicDriver}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#0284C7]">
                    Scale &amp; Corridor Metric
                  </p>
                  <p className="mt-1.5 text-sm font-mono text-[#0F3D5E] leading-relaxed">
                    {activeChapter.keyMetric}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4 max-w-prose">
                <p className="text-base text-[#1E293B] leading-relaxed first-letter:text-4xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:mt-0.5 first-letter:text-[#0F3D5E]">
                  {activeChapter.humanOutcome}
                </p>
                <p className="text-base text-[#475569] leading-relaxed">
                  {activeChapter.detail}
                </p>
              </div>
            </div>

            <blockquote className="mt-8 pt-6 border-t border-[#E2E8F0]">
              <p className="font-serif italic text-lg sm:text-xl text-[#0F172A] leading-relaxed">
                “{activeChapter.contrastNote}”
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
