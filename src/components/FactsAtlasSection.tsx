import {useState} from 'react';
import {ChevronDown, ChevronUp} from 'lucide-react';
import {ATLAS_FACTS, FactCategory} from '../data/geographyData';
import {ResilientImage} from './ResilientImage';
import {trackEvent} from '../utils/analytics';

const CATEGORIES: FactCategory[] = ['All', 'Survival', 'History', 'Economics', 'Planetary Loops'];

export function FactsAtlasSection() {
  const [filter, setFilter] = useState<FactCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>('sahara-amazon');

  const filteredFacts =
    filter === 'All'
      ? ATLAS_FACTS
      : ATLAS_FACTS.filter((fact) => fact.category === filter);

  return (
    <section id="atlas-facts" className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Featured Planetary Loop Lead Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16 pb-16 border-b border-[#E2E8F0]">
          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative flex-1 min-h-[280px] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0F172A]">
                <ResilientImage
                  src="/src/assets/images/facts_sahara_amazon_dust_1797009314988.jpg"
                  alt="Orbital satellite photograph of golden Sahara mineral dust plumes sweeping westward across the Atlantic Ocean"
                  fallbackTitle="Sahara-Atlantic Mineral Dust Plume"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#64748B] mt-2.5">
                Fig. 4 — Trade winds transport ~27.7 million tons of Sahara phosphorus dust across the Atlantic to nourish Amazon rainforest soils every year.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-[#0284C7] mb-2">
              05. Connected Earth Facts
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] tracking-tight">
              A Desert in Africa Keeps the Amazon Rainforest Alive
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Every year, winds sweeping across Chad’s dried Bodélé lakebed lift millions of tons of phosphorus-rich dust high into the atmosphere and carry it 4,800 kilometers across the Atlantic Ocean. Without that distant desert, heavy tropical rain would wash vital nutrients out of the Amazon canopy faster than trees could replace them.
            </p>
            <p className="mt-3 text-base text-[#334155] leading-relaxed">
              Earth does not obey human borders. Deserts feed rainforests, glaciers feed megacities, and ocean currents regulate harvests an entire hemisphere away.
            </p>
          </div>
        </div>

        {/* Filterable Facts Archive */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              Field Atlas of Geographic Truths
            </h3>
            <p className="text-sm text-[#475569] mt-1">
              Filter surprising facts and counterintuitive planetary mechanics by theme.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg self-start">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setFilter(category);
                  trackEvent('filter_atlas_facts', {category});
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === category
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Clean 2-Column Editorial Fact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFacts.map((fact) => {
            const isExpanded = expandedId === fact.id;
            return (
              <article
                key={fact.id}
                className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#64748B] mb-2">
                    <span className="font-medium text-[#0284C7]">{fact.category}</span>
                    <span className="font-mono tabular-nums">{fact.headlineMetric}</span>
                  </div>

                  <h4 className="font-serif text-xl font-semibold text-[#0F172A] leading-snug">
                    {fact.title}
                  </h4>

                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {fact.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : fact.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D5E] hover:text-[#0284C7] transition-colors cursor-pointer"
                  >
                    {isExpanded ? 'Hide underlying mechanism' : 'See why the engine works this way'}
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <p className="mt-3 text-sm text-[#0F172A] leading-relaxed bg-white p-3.5 rounded-lg border border-[#E2E8F0]">
                      {fact.engineMechanism}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
