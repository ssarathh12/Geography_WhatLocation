import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {trackEvent} from '../utils/analytics';

interface RippleTrigger {
  id: string;
  label: string;
  cause: string;
  impacts: {
    domain: string;
    effect: string;
    severity: string;
  }[];
}

const TRIGGERS: RippleTrigger[] = [
  {
    id: 'strait',
    label: 'Close a 3 km Sea Strait',
    cause: 'Bottlenecks one narrow maritime pass (e.g. Malacca or Suez).',
    impacts: [
      {domain: 'Global Economics', effect: '+10 to 14 days ocean detour around continents', severity: '2.4× freight cost'},
      {domain: 'Daily Survival', effect: 'Fertilizer & grain shipments stall before harvest', severity: 'Food inflation'},
      {domain: 'Technology', effect: 'Just-in-time semiconductor supply lines freeze', severity: 'Factory halts'},
    ],
  },
  {
    id: 'monsoon',
    label: 'Stall Seasonal Monsoon',
    cause: 'Ocean-to-land pressure differential weakens across Asia.',
    impacts: [
      {domain: 'Freshwater Supply', effect: 'Mountain snowpack & aquifers fail to recharge', severity: 'Reservoir deficit'},
      {domain: 'River Shipping', effect: 'Inland river drafts drop too shallow for barges', severity: 'Cargo stranded'},
      {domain: 'History Lesson', effect: 'Weak monsoons historically toppled agrarian dynasties', severity: 'Famine risk'},
    ],
  },
  {
    id: 'rain-shadow',
    label: 'Raise a Mountain Barrier',
    cause: 'Tectonic uplift forces ocean winds upward along coastal slopes.',
    impacts: [
      {domain: 'Windward Coast', effect: 'Orographic cooling dumps torrential rain & snow', severity: 'Flash flooding'},
      {domain: 'Leeward Interior', effect: 'Descending bone-dry air carves vast desert basins', severity: 'Arid shadow'},
      {domain: 'Human Settlement', effect: 'Populations crowd narrow coastal river deltas', severity: '90% coastal density'},
    ],
  },
  {
    id: 'dust-loop',
    label: 'Connect Desert to Forest',
    cause: 'Sahara trade winds lift mineral dust 4,800 km across the Atlantic.',
    impacts: [
      {domain: 'Amazon Canopy', effect: '27.7M tons of dust replenish leached phosphorus soil', severity: 'Nutrient lifeline'},
      {domain: 'Atmospheric Moisture', effect: 'Healthy rainforest transpires flying rivers of rain', severity: 'Regional climate'},
      {domain: 'Key Realization', effect: 'Borders are invisible to wind, silt, and ocean currents', severity: '1 connected engine'},
    ],
  },
];

export function HeroRipplePanel() {
  const [activeId, setActiveId] = useState<string>(TRIGGERS[0].id);
  const current = TRIGGERS.find((t) => t.id === activeId) ?? TRIGGERS[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    trackEvent('hero_ripple_trigger', {trigger_id: id});
  };

  return (
    <div className="bg-[#0C213D]/90 border border-[#1E3A5F] rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1E3A5F]">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
          Pull a Thread on Earth’s Engine
        </p>
        <span className="text-xs font-mono text-[#94A3B8]">Instant ripple preview</span>
      </div>

      <div className="flex flex-wrap gap-2 py-4">
        {TRIGGERS.map((trigger) => {
          const isActive = trigger.id === activeId;
          return (
            <button
              key={trigger.id}
              type="button"
              onClick={() => handleSelect(trigger.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#38BDF8] text-[#071426] border-[#38BDF8] font-semibold'
                  : 'bg-[#071426]/60 text-[#CBD5E1] border-[#1E3A5F] hover:border-[#38BDF8]/60 hover:text-white'
              }`}
            >
              {trigger.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{opacity: 0, y: 6}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: -6}}
          transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
          className="space-y-3"
        >
          <p className="text-sm text-[#E2E8F0] leading-relaxed">{current.cause}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {current.impacts.map((impact) => (
              <div
                key={impact.domain}
                className="p-3.5 rounded-lg bg-[#071426]/80 border border-[#1E3A5F]"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-medium text-[#94A3B8]">
                    {impact.domain}
                  </span>
                  <span className="text-[11px] font-mono text-[#F59E0B] shrink-0">
                    {impact.severity}
                  </span>
                </div>
                <p className="text-xs text-white leading-relaxed">{impact.effect}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
