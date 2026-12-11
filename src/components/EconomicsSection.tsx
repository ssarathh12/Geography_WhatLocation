import {useState} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {CHOKEPOINTS, TRANSPORT_PHYSICS} from '../data/geographyData';
import {ResilientImage} from './ResilientImage';
import {trackEvent} from '../utils/analytics';

export function EconomicsSection() {
  const [selectedChokepointId, setSelectedChokepointId] = useState<string>(CHOKEPOINTS[0].id);
  const [cargoTons, setCargoTons] = useState<number>(10000);
  const [distanceKm, setDistanceKm] = useState<number>(2500);

  const chokepoint =
    CHOKEPOINTS.find((c) => c.id === selectedChokepointId) ?? CHOKEPOINTS[0];

  const baseUnitRate = 0.012;

  const handleSelectChokepoint = (id: string) => {
    setSelectedChokepointId(id);
    trackEvent('select_chokepoint', {chokepoint_id: id});
  };

  return (
    <section id="economics" className="py-16 lg:py-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-[#0284C7] mb-2">
            04. Economic Geography
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] tracking-tight">
            Global Wealth Still Flows Through Narrow Water Corridors and Ancient Geology
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Roughly 80% of global trade volume moves over water because buoyancy eliminates friction. That single physical law turns narrow straits, deep navigable rivers, and ancient mineral basins into the true engines of world economics.
          </p>
        </div>

        {/* Interactive World Maritime Corridor Pin Map */}
        <div className="mb-10 bg-[#071426] border border-[#1E3A5F] rounded-xl p-5 sm:p-7 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#1E3A5F]">
            <div>
              <h3 className="font-serif text-xl font-semibold text-white">
                Global Chokepoint Network
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Click any strategic strait below to trace how a 3–40 km pinch point governs continental supply chains.
              </p>
            </div>
            <span className="font-mono text-xs text-[#38BDF8] shrink-0">
              Active: {chokepoint.name}
            </span>
          </div>

          <div className="w-full overflow-hidden rounded-lg bg-[#0A1D37] border border-[#1E3A5F] p-2 sm:p-4">
            <svg
              viewBox="0 0 800 340"
              className="w-full h-auto block"
              role="img"
              aria-label="Interactive world maritime chokepoint map showing Panama, Suez, Hormuz, and Malacca sea lanes"
            >
              {/* Subtle Latitude & Longitude Grid */}
              <g stroke="#1E3A5F" strokeWidth="0.7" strokeDasharray="3 4" opacity="0.65">
                <line x1="0" y1="170" x2="800" y2="170" />
                <line x1="0" y1="90" x2="800" y2="90" />
                <line x1="0" y1="250" x2="800" y2="250" />
                <line x1="200" y1="0" x2="200" y2="340" />
                <line x1="400" y1="0" x2="400" y2="340" />
                <line x1="600" y1="0" x2="600" y2="340" />
              </g>

              {/* Simplified Continental Mass Silhouettes */}
              <g fill="#163254" stroke="#284C7A" strokeWidth="1">
                {/* North America */}
                <path d="M 70 65 L 185 52 L 235 88 L 210 142 L 196 176 L 164 168 L 126 128 L 86 108 Z" />
                {/* South America */}
                <path d="M 218 186 L 266 200 L 285 245 L 254 304 L 228 312 L 215 248 Z" />
                {/* Europe */}
                <path d="M 365 62 L 452 52 L 478 88 L 444 118 L 385 122 L 368 95 Z" />
                {/* Africa */}
                <path d="M 364 132 L 438 130 L 476 172 L 456 246 L 424 292 L 392 252 L 362 192 Z" />
                {/* Asia */}
                <path d="M 468 58 L 680 54 L 732 108 L 690 156 L 638 182 L 598 188 L 548 168 L 498 142 L 472 114 Z" />
                {/* Maritime Southeast Asia & Australia */}
                <path d="M 612 204 L 664 206 L 656 220 L 614 218 Z" />
                <path d="M 628 242 L 705 240 L 718 286 L 655 296 L 622 272 Z" />
              </g>

              {/* Global Maritime Shipping Artery */}
              <path
                d="M 120 145 Q 170 165 215 184 Q 335 162 452 138 Q 485 152 508 146 Q 565 180 618 196 Q 685 185 745 142"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
                strokeDasharray="6 5"
                opacity="0.7"
              />

              {/* Interactive Chokepoint Nodes */}
              {CHOKEPOINTS.map((cp) => {
                const isActive = cp.id === chokepoint.id;
                return (
                  <g
                    key={cp.id}
                    className="cursor-pointer"
                    onClick={() => handleSelectChokepoint(cp.id)}
                  >
                    {isActive && (
                      <circle
                        cx={cp.mapX}
                        cy={cp.mapY}
                        r="18"
                        fill="#F59E0B"
                        opacity="0.22"
                      />
                    )}
                    <circle
                      cx={cp.mapX}
                      cy={cp.mapY}
                      r={isActive ? 8 : 6}
                      fill={isActive ? '#F59E0B' : '#38BDF8'}
                      stroke="#071426"
                      strokeWidth="2"
                    />
                    <text
                      x={cp.mapX}
                      y={cp.mapY - 14}
                      textAnchor="middle"
                      fill={isActive ? '#FDE68A' : '#CBD5E1'}
                      fontSize="11"
                      fontWeight={isActive ? '700' : '500'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {cp.name.replace('Strait of ', '').replace(' & Bab el-Mandeb', '')}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Part A: Maritime Chokepoints Detail + Documentary Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap gap-2 pb-5 border-b border-[#E2E8F0]">
                {CHOKEPOINTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectChokepoint(item.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedChokepointId === item.id
                        ? 'bg-[#071426] text-white border-[#071426]'
                        : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={chokepoint.id}
                  initial={{opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -6}}
                  transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                  className="mt-6"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B]">
                    <span>{chokepoint.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chokepoint.globalShare}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F172A] mt-2">
                    {chokepoint.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#334155] leading-relaxed">
                    {chokepoint.connectedSystems}
                  </p>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                    {chokepoint.economicMechanism}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-6 border-t border-[#E2E8F0]">
              <div>
                <dt className="text-xs text-[#64748B]">Pinch Width</dt>
                <dd className="text-sm font-mono font-semibold text-[#0F172A] mt-1 tabular-nums">
                  {chokepoint.minWidthKm}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Daily / Annual Volume</dt>
                <dd className="text-sm font-mono font-semibold text-[#0F172A] mt-1 tabular-nums">
                  {chokepoint.dailyTransit}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Bypass Penalty</dt>
                <dd className="text-sm font-mono font-semibold text-[#B45309] mt-1 tabular-nums">
                  {chokepoint.detourPenalty}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <figure className="h-full flex flex-col">
              <div className="relative flex-1 min-h-[280px] rounded-xl overflow-hidden border border-[#E2E8F0] bg-white">
                <ResilientImage
                  src="/src/assets/images/economics_maritime_strait_1797009316183.jpg"
                  alt="Cargo container ships transiting a narrow strategic maritime sea strait flanked by steep rocky coastlines"
                  fallbackTitle="Strategic Maritime Strait"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#64748B] mt-2.5">
                Fig. 3 — Modern just-in-time manufacturing relies on ships threading natural coastal bottlenecks only a few kilometers wide.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Part B: Interactive Transport Physics Calculator */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                  Friction &amp; Elevation Tax
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F172A] mt-1">
                  Why Coastal &amp; River Nations Out-Compete Landlocked Terrain
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Adjust shipment tonnage and haul distance to compare relative freight cost across water, rail, and mountain highways.
                </p>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="cargo-tons" className="font-medium text-[#1E293B]">
                    Bulk Cargo Weight
                  </label>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#071426]">
                    {cargoTons.toLocaleString()} metric tons
                  </span>
                </div>
                <input
                  id="cargo-tons"
                  type="range"
                  min={1000}
                  max={50000}
                  step={1000}
                  value={cargoTons}
                  onChange={(e) => setCargoTons(Number(e.target.value))}
                  className="engine-slider w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="haul-dist" className="font-medium text-[#1E293B]">
                    Corridor Distance
                  </label>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#071426]">
                    {distanceKm.toLocaleString()} km
                  </span>
                </div>
                <input
                  id="haul-dist"
                  type="range"
                  min={500}
                  max={10000}
                  step={250}
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(Number(e.target.value))}
                  className="engine-slider w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {TRANSPORT_PHYSICS.map((item) => {
                const estimatedCost = Math.round(
                  cargoTons * distanceKm * baseUnitRate * item.relativeCostPerTonKm
                );
                const barWidthPct = Math.min(100, (item.relativeCostPerTonKm / 18) * 100);

                return (
                  <div
                    key={item.mode}
                    className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-sm font-semibold text-[#0F172A]">
                        {item.mode}
                      </span>
                      <div className="flex items-center gap-3 font-mono tabular-nums text-xs">
                        <span className="text-[#64748B]">{item.costLabel}</span>
                        <span className="font-semibold text-[#071426]">
                          ${estimatedCost.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full rounded-full transition-all duration-200"
                        style={{
                          width: `${barWidthPct}%`,
                          backgroundColor:
                            item.relativeCostPerTonKm <= 2.5
                              ? '#0284C7'
                              : item.relativeCostPerTonKm <= 7
                                ? '#0F3D5E'
                                : '#D97706',
                        }}
                      />
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">{item.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
