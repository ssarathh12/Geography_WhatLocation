import {useState} from 'react';
import {CheckCircle2, XCircle} from 'lucide-react';
import {SURVIVAL_TERRAINS} from '../data/geographyData';
import {ResilientImage} from './ResilientImage';

export function SurvivalVsTechSection() {
  const [selectedTerrainId, setSelectedTerrainId] = useState<string>(SURVIVAL_TERRAINS[0].id);
  const [lensMode, setLensMode] = useState<'reality' | 'illusion'>('reality');
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const terrain =
    SURVIVAL_TERRAINS.find((t) => t.id === selectedTerrainId) ?? SURVIVAL_TERRAINS[0];
  const chosenOptionId = answers[terrain.id];
  const chosenOption = terrain.options.find((o) => o.id === chosenOptionId);

  return (
    <section id="survival" className="py-16 lg:py-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Editorial Intro + Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-14">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#0284C7] mb-2">
                02. Survival vs. Technology
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] tracking-tight">
                Technology Hides Geography. Survival Still Obeys It.
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                GPS apps, refrigerated freight, and climate-controlled buildings make modern life feel detached from the ground beneath us. Yet technology is only an abstraction layer built on top of physical terrain. It cannot create freshwater where watersheds fail, grow grain without mineral soil, or defy elevation, slope drainage, and wind exposure.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E2E8F0]">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                  What Tech Provides
                </p>
                <p className="mt-1.5 text-sm text-[#334155] leading-relaxed">
                  Routing predictions, battery heat, desalination plants, and rapid supply delivery—all contingent on fragile power grids and fuel chains.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#047857]">
                  What Geography Governs
                </p>
                <p className="mt-1.5 text-sm text-[#0F172A] leading-relaxed">
                  Where rainwater pools underground, which slope catches morning sun, which soil holds nutrients, and how far human energy stretches without fuel.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative flex-1 min-h-[300px] rounded-xl overflow-hidden border border-[#E2E8F0] bg-white">
                <ResilientImage
                  src="/src/assets/images/survival_watershed_basin_1797009314081.jpg"
                  alt="Stone agricultural terraces carved into steep green mountain slopes catching mist and meltwater streams"
                  fallbackTitle="Mountain Terrace Watershed"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#64748B] mt-2.5">
                Fig. 1 — High-altitude stone terracing converts steep erosion slopes into horizontal water-retaining soil beds without mechanical pumps.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Interactive Strip-Away-The-Grid Survival Decoder */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
                Strip Away the Grid: Field Survival Decoder
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                Select a terrain below, compare technological assumptions against geographic mechanics, and test your survival instinct.
              </p>
            </div>

            {/* Lens Toggle */}
            <div className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-lg self-start shrink-0">
              <button
                type="button"
                onClick={() => setLensMode('reality')}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lensMode === 'reality'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Geographic Reality
              </button>
              <button
                type="button"
                onClick={() => setLensMode('illusion')}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lensMode === 'illusion'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                When Tech Fails
              </button>
            </div>
          </div>

          {/* Terrain Selector Tabs */}
          <div className="flex flex-wrap gap-2 py-5 border-b border-[#E2E8F0]">
            {SURVIVAL_TERRAINS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedTerrainId(item.id)}
                className={`px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedTerrainId === item.id
                    ? 'bg-[#0F3D5E] text-white border-[#0F3D5E]'
                    : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                }`}
              >
                {item.biome}
              </button>
            ))}
          </div>

          {/* Two-Column Terrain Analysis + Quiz */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] font-mono">
                <span>{terrain.biome}</span>
                <span aria-hidden="true">·</span>
                <span>Elevation {terrain.elevation}</span>
                <span aria-hidden="true">·</span>
                <span>{terrain.coordinates}</span>
              </div>

              {lensMode === 'reality' ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#047857] mb-1">
                      Physical Mechanism
                    </p>
                    <p className="text-sm text-[#0F172A] leading-relaxed">
                      {terrain.geographicReality}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E2E8F0]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] mb-1">
                      Core Survival Principle
                    </p>
                    <p className="text-sm font-medium text-[#0F172A] leading-relaxed">
                      {terrain.survivalRule}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309] mb-1">
                      Digital / Industrial Assumption
                    </p>
                    <p className="text-sm font-medium text-[#0F172A] leading-relaxed">
                      {terrain.techIllusion}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E2E8F0]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C] mb-1">
                      Where Technology Breaks Down
                    </p>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {terrain.techFailurePoint}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-[#E2E8F0] lg:pl-8">
              <p className="text-xs font-medium uppercase tracking-wider text-[#64748B] mb-2">
                Field Decision Check
              </p>
              <p className="text-base font-medium text-[#0F172A] mb-4 leading-snug">
                {terrain.question}
              </p>

              <div className="space-y-2.5">
                {terrain.options.map((option) => {
                  const isSelected = chosenOptionId === option.id;
                  let buttonStyle =
                    'bg-[#F8FAFC] border-[#E2E8F0] text-[#1E293B] hover:bg-[#F1F5F9]';
                  if (isSelected && option.isCorrect) {
                    buttonStyle = 'bg-[#ECFDF5] border-[#059669] text-[#064E3B]';
                  } else if (isSelected && !option.isCorrect) {
                    buttonStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#7F1D1D]';
                  }

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({...prev, [terrain.id]: option.id}))
                      }
                      className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors flex items-start justify-between gap-3 cursor-pointer ${buttonStyle}`}
                    >
                      <span>{option.label}</span>
                      {isSelected && option.isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      {isSelected && !option.isCorrect && (
                        <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {chosenOption && (
                <div className="mt-4 p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#334155] leading-relaxed">
                  {chosenOption.explanation}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
