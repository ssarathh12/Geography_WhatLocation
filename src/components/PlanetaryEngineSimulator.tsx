import {useEffect, useMemo, useState} from 'react';
import {Pause, Play, RotateCcw, AlertTriangle, CheckCircle2, Info} from 'lucide-react';
import {ENGINE_PRESETS} from '../data/geographyData';
import {trackEvent} from '../utils/analytics';

interface EngineState {
  mountainHeight: number;
  monsoonStrength: number;
  oceanCurrentHeat: number;
  straitOpenness: number;
  deltaSiltFlow: number;
}

const DEFAULT_STATE: EngineState = {
  mountainHeight: ENGINE_PRESETS[0].mountainHeight,
  monsoonStrength: ENGINE_PRESETS[0].monsoonStrength,
  oceanCurrentHeat: ENGINE_PRESETS[0].oceanCurrentHeat,
  straitOpenness: ENGINE_PRESETS[0].straitOpenness,
  deltaSiltFlow: ENGINE_PRESETS[0].deltaSiltFlow,
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function PlanetaryEngineSimulator() {
  const [state, setState] = useState<EngineState>(DEFAULT_STATE);
  const [activePreset, setActivePreset] = useState<string>('balanced');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [tick, setTick] = useState<number>(0);
  const [selectedNode, setSelectedNode] = useState<string>('watershed');

  useEffect(() => {
    if (!isPlaying) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let frameId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const delta = now - lastTime;
      if (delta >= 40) {
        setTick((t) => (t + 1) % 3600);
        lastTime = now;
      }
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying]);

  const metrics = useMemo(() => {
    // Orographic capture peaks when mountain height catches ocean monsoon moisture,
    // while excessive height starves the leeward interior (rain shadow).
    const evaporation = (state.oceanCurrentHeat * 0.55 + state.monsoonStrength * 0.45) / 100;
    const orographicCapture = clamp((state.mountainHeight / 4500) * evaporation, 0.15, 1.15);
    const rainShadowSeverity = clamp(
      ((state.mountainHeight - 2200) / 4300) * (1.15 - state.monsoonStrength / 140),
      0.08,
      0.95
    );

    const freshwaterScore = Math.round(
      clamp(
        orographicCapture * 55 + (state.deltaSiltFlow * 0.35) + (state.monsoonStrength * 0.25) - rainShadowSeverity * 22,
        12,
        98
      )
    );

    const cropYieldScore = Math.round(
      clamp(
        freshwaterScore * 0.55 + state.deltaSiltFlow * 0.38 - rainShadowSeverity * 18 + (state.oceanCurrentHeat * 0.12),
        10,
        98
      )
    );

    const freightMultiplier = Number(
      (1 + ((100 - state.straitOpenness) / 100) * 1.85).toFixed(2)
    );

    const tradeThroughput = Math.round(clamp(state.straitOpenness * 0.92 + 8, 8, 100));

    const waterStatus =
      freshwaterScore >= 65
        ? {label: 'NOMINAL', tone: 'text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]'}
        : freshwaterScore >= 40
          ? {label: 'STRESSED', tone: 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]'}
          : {label: 'CRITICAL', tone: 'text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]'};

    const foodStatus =
      cropYieldScore >= 65
        ? {label: 'SURPLUS', tone: 'text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]'}
        : cropYieldScore >= 40
          ? {label: 'TIGHT', tone: 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]'}
          : {label: 'DEFICIT', tone: 'text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]'};

    const tradeStatus =
      freightMultiplier <= 1.35
        ? {label: 'OPEN FLOW', tone: 'text-[#0284C7] bg-[#F0F9FF] border-[#BAE6FD]'}
        : freightMultiplier <= 1.95
          ? {label: 'CONGESTED', tone: 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]'}
          : {label: 'BOTTLENECKED', tone: 'text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]'};

    // Dynamic causal takeaway
    let causalExplanation =
      'Ocean warmth drives evaporation, mountain elevation condenses rainfall into rivers, and open sea lanes distribute the surplus globally.';
    if (state.straitOpenness < 35) {
      causalExplanation =
        'Even with abundant harvests, closing a single maritime strait forces global vessels onto long oceanic detours—spiking food, fertilizer, and energy prices worldwide.';
    } else if (rainShadowSeverity > 0.68) {
      causalExplanation =
        'Extreme mountain uplift captures moisture on the coastal slope while starving the leeward interior, turning downstream plains arid regardless of digital irrigation tech.';
    } else if (state.monsoonStrength < 35) {
      causalExplanation =
        'When seasonal ocean-to-land pressure gradients weaken, monsoon rain fails to recharge mountain glaciers and aquifers—shrinking drinking water and river shipping depth simultaneously.';
    }

    return {
      evaporation,
      orographicCapture,
      rainShadowSeverity,
      freshwaterScore,
      cropYieldScore,
      freightMultiplier,
      tradeThroughput,
      waterStatus,
      foodStatus,
      tradeStatus,
      causalExplanation,
    };
  }, [state]);

  const applyPreset = (presetId: string) => {
    const found = ENGINE_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePreset(found.id);
    trackEvent('simulator_preset', {preset_id: found.id});
    setState({
      mountainHeight: found.mountainHeight,
      monsoonStrength: found.monsoonStrength,
      oceanCurrentHeat: found.oceanCurrentHeat,
      straitOpenness: found.straitOpenness,
      deltaSiltFlow: found.deltaSiltFlow,
    });
  };

  const updateSlider = (key: keyof EngineState, value: number) => {
    setActivePreset('custom');
    setState((prev) => ({...prev, [key]: value}));
  };

  // Visual geometry computed from live state
  const peakY = 235 - ((state.mountainHeight - 500) / 6000) * 145; // range ~235 down to 90
  const snowLineY = peakY + 34;
  const cloudOpacity = clamp(state.monsoonStrength / 100, 0.2, 0.95);
  const rainCount = Math.max(2, Math.round((state.monsoonStrength / 100) * 8));
  const riverWidth = 4 + (metrics.freshwaterScore / 100) * 9;
  const phase = (tick % 120) / 120;
  const shipOffset = state.straitOpenness > 25 ? phase * 110 : 12 + Math.sin(phase * Math.PI * 2) * 3;
  const valleyGreenMix = clamp(metrics.cropYieldScore / 100, 0.1, 1);

  const nodeNotes: Record<string, {title: string; body: string}> = {
    ocean: {
      title: '1. Oceanic Thermal Engine',
      body: 'Oceans absorb 90%+ of Earth’s excess solar heat. Warm surface currents evaporate freshwater into atmospheric rivers that carry rain thousands of kilometers inland.',
    },
    mountain: {
      title: '2. Orographic Uplift & Rain Shadow',
      body: 'Mountains act as planetary water towers. Moist air forced uphill cools and condenses into snowpack; once over the crest, dry air descends to carve deserts on the leeward side.',
    },
    watershed: {
      title: '3. Alluvial Silt & River Corridors',
      body: 'Meltwater and monsoon runoff carry eroded rock minerals downstream, building fertile floodplains where civilizations grow dense calorie surpluses without synthetic fertilizers.',
    },
    strait: {
      title: '4. Maritime Chokepoints & Global Economics',
      body: 'Moving cargo over water costs ~18× less than highway trucking. Narrow tectonic straits funnel global grain, fuel, and microchips through corridors only kilometers wide.',
    },
  };

  return (
    <section id="engine" className="py-16 lg:py-24 border-b border-[#E2E8F0] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-wider uppercase text-[#0284C7] mb-2">
            01. Interactive Planetary System
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] tracking-tight">
            Pull One Geographic Lever, Watch Every Human System Shift
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Mountains, ocean heat, monsoon winds, river silt, and narrow sea straits operate as a single connected machine. Adjust the physical variables below to see how topography governs survival and trade before technology enters the picture.
          </p>
        </div>

        {/* Preset Switcher & Playback Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E2E8F0]">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F1F5F9] rounded-lg">
            {ENGINE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePreset === preset.id
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  Pause Flow
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  Resume Flow
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => applyPreset('balanced')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#475569] bg-white border border-[#E2E8F0] rounded-lg hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Two-Zone Sandbox Layout (62% Interactive Stage / 38% Control & Readout Deck) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Zone: Live Cross-Section Diagram */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between gap-4 bg-white">
                <span className="text-xs font-medium text-[#334155]">
                  Live Continental Cross-Section &amp; Maritime Corridor
                </span>
                <span className="text-xs font-mono tabular-nums text-[#64748B]">
                  Click any node to inspect mechanics
                </span>
              </div>

              <div className="p-3 sm:p-5">
                <svg
                  viewBox="0 0 820 390"
                  className="w-full h-auto block rounded-lg bg-[#EFF6FF]"
                  role="img"
                  aria-label="Interactive planetary engine cross-section showing ocean currents, monsoon rainfall, mountain elevation, river delta crops, and maritime shipping strait"
                >
                  <defs>
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#DBEAFE" />
                      <stop offset="100%" stopColor="#F8FAFC" />
                    </linearGradient>
                    <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0284C7" />
                      <stop offset="100%" stopColor="#0F3D5E" />
                    </linearGradient>
                    <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#475569" />
                      <stop offset="100%" stopColor="#334155" />
                    </linearGradient>
                  </defs>

                  {/* Sky backdrop */}
                  <rect x="0" y="0" width="820" height="390" fill="url(#skyGrad)" />

                  {/* Subtle coordinate grid */}
                  <g stroke="#CBD5E1" strokeWidth="0.6" strokeDasharray="3 4" opacity="0.6">
                    <line x1="0" y1="90" x2="820" y2="90" />
                    <line x1="0" y1="180" x2="820" y2="180" />
                    <line x1="0" y1="270" x2="820" y2="270" />
                    <line x1="205" y1="0" x2="205" y2="390" />
                    <line x1="410" y1="0" x2="410" y2="390" />
                    <line x1="615" y1="0" x2="615" y2="390" />
                  </g>

                  {/* Left Ocean Basin */}
                  <path
                    d="M 0 285 Q 110 278 210 286 L 210 390 L 0 390 Z"
                    fill="url(#oceanGrad)"
                  />

                  {/* Ocean Thermal Current Arrows */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setSelectedNode('ocean')}
                  >
                    {[0, 1, 2].map((i) => {
                      const x = 25 + ((i * 65 + phase * 180) % 165);
                      const y = 325 + (i % 2) * 22;
                      return (
                        <g key={i} transform={`translate(${x}, ${y})`}>
                          <path
                            d="M 0 0 L 22 0 M 16 -4 L 22 0 L 16 4"
                            stroke={state.oceanCurrentHeat > 55 ? '#FDE047' : '#BAE6FD'}
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </g>
                      );
                    })}
                    {/* Evaporation Plumes */}
                    {[0, 1, 2, 3].map((i) => {
                      const x = 42 + i * 42;
                      const yOffset = ((phase * 60 + i * 18) % 55);
                      return (
                        <path
                          key={i}
                          d={`M ${x} ${275 - yOffset} Q ${x + 7} ${258 - yOffset} ${x} ${242 - yOffset}`}
                          stroke="#0284C7"
                          strokeWidth="1.8"
                          strokeDasharray="3 3"
                          fill="none"
                          opacity={clamp(state.oceanCurrentHeat / 100, 0.25, 0.85)}
                        />
                      );
                    })}
                  </g>

                  {/* Leeward / Coastal Landmass & Alluvial Plain */}
                  <path
                    d={`M 200 290 L 250 285 L 335 ${peakY} L 425 274 L 645 278 L 655 390 L 200 390 Z`}
                    fill="#E2E8F0"
                  />

                  {/* Mountain Massif */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setSelectedNode('mountain')}
                  >
                    <polygon
                      points={`245,286 335,${peakY} 430,275`}
                      fill="url(#mountainGrad)"
                    />
                    {/* Snowcap scales dynamically above snowLineY */}
                    {state.mountainHeight >= 2200 && (
                      <polygon
                        points={`${335 - (snowLineY - peakY) * 0.6},${snowLineY} 335,${peakY} ${335 + (snowLineY - peakY) * 0.62},${snowLineY} 350,${snowLineY - 6} 335,${snowLineY + 4} 318,${snowLineY - 5}`}
                        fill="#F8FAFC"
                      />
                    )}
                  </g>

                  {/* Leeward Plain / Fertility Surface (green to arid ochre) */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setSelectedNode('watershed')}
                  >
                    <path
                      d="M 418 274 Q 530 268 646 280 L 646 296 L 418 296 Z"
                      fill={
                        valleyGreenMix > 0.62
                          ? '#10B981'
                          : valleyGreenMix > 0.36
                            ? '#84CC16'
                            : '#D97706'
                      }
                      opacity="0.72"
                    />
                    {/* River Path descending from snowpack to delta */}
                    <path
                      d={`M 362 ${Math.min(248, peakY + 60)} Q 405 268 465 276 T 648 286`}
                      stroke="#0284C7"
                      strokeWidth={riverWidth}
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Animated river pulse particles */}
                    {[0, 1, 2, 3].map((idx) => {
                      const t = (phase + idx * 0.25) % 1;
                      const rx = 385 + t * 255;
                      const ry = 266 + Math.sin(t * Math.PI * 2) * 4 + t * 18;
                      return (
                        <circle
                          key={idx}
                          cx={rx}
                          cy={ry}
                          r={Math.max(2, riverWidth * 0.28)}
                          fill="#E0F2FE"
                        />
                      );
                    })}
                  </g>

                  {/* Right Maritime Chokepoint Strait */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setSelectedNode('strait')}
                  >
                    <path
                      d="M 642 283 L 820 283 L 820 390 L 642 390 Z"
                      fill="url(#oceanGrad)"
                    />
                    {/* Strait Headland / Chokepoint Barrier representation */}
                    <polygon
                      points={`728,283 746,244 762,283`}
                      fill="#64748B"
                      opacity={clamp((100 - state.straitOpenness) / 100 + 0.2, 0.2, 0.95)}
                    />
                    {state.straitOpenness < 45 && (
                      <line
                        x1="744"
                        y1="258"
                        x2="744"
                        y2="310"
                        stroke="#EF4444"
                        strokeWidth="2.5"
                        strokeDasharray="4 3"
                      />
                    )}

                    {/* Container Ship transiting the maritime corridor */}
                    <g transform={`translate(${655 + shipOffset}, 270)`}>
                      <polygon points="0,12 36,12 41,5 2,5" fill="#0F172A" />
                      <rect x="6" y="0" width="8" height="5" fill="#DC2626" />
                      <rect x="15" y="-2" width="9" height="7" fill="#0284C7" />
                      <rect x="25" y="0" width="7" height="5" fill="#D97706" />
                    </g>
                  </g>

                  {/* Monsoon Wind & Clouds moving toward Mountain */}
                  <g opacity={cloudOpacity}>
                    {[0, 1, 2].map((i) => {
                      const cx = 80 + ((i * 85 + phase * 140) % 235);
                      const cy = 78 + (i % 2) * 26;
                      return (
                        <g key={i} transform={`translate(${cx}, ${cy})`}>
                          <ellipse cx="0" cy="0" rx="28" ry="12" fill="#FFFFFF" />
                          <ellipse cx="16" cy="-5" rx="20" ry="11" fill="#FFFFFF" />
                          <ellipse cx="-14" cy="-3" rx="18" ry="9" fill="#F1F5F9" />
                        </g>
                      );
                    })}
                  </g>

                  {/* Orographic Rainfall Drops on Windward Slope */}
                  <g>
                    {Array.from({length: rainCount}).map((_, i) => {
                      const rx = 245 + (i * 11) % 85;
                      const ry = 105 + ((phase * 140 + i * 24) % 130);
                      return (
                        <line
                          key={i}
                          x1={rx}
                          y1={ry}
                          x2={rx - 3}
                          y2={ry + 9}
                          stroke="#0284C7"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          opacity={clamp(state.monsoonStrength / 100, 0.2, 0.9)}
                        />
                      );
                    })}
                  </g>

                  {/* Interactive System Labels */}
                  <g fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedNode('ocean')}
                    >
                      <rect x="18" y="346" width="142" height="26" rx="5" fill="#0F172A" fillOpacity="0.72" />
                      <text x="89" y="363" textAnchor="middle" fill="#FFFFFF">
                        Ocean Heat Current
                      </text>
                    </g>

                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedNode('mountain')}
                    >
                      <rect x="262" y="36" width="148" height="26" rx="5" fill="#FFFFFF" fillOpacity="0.92" stroke="#CBD5E1" />
                      <text x="336" y="53" textAnchor="middle" fill="#0F172A">
                        Mountain Barrier ({state.mountainHeight.toLocaleString()} m)
                      </text>
                    </g>

                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedNode('watershed')}
                    >
                      <rect x="448" y="218" width="150" height="26" rx="5" fill="#FFFFFF" fillOpacity="0.92" stroke="#CBD5E1" />
                      <text x="523" y="235" textAnchor="middle" fill="#0F172A">
                        Alluvial Plain &amp; Delta
                      </text>
                    </g>

                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedNode('strait')}
                    >
                      <rect x="665" y="346" width="140" height="26" rx="5" fill="#0F172A" fillOpacity="0.72" />
                      <text x="735" y="363" textAnchor="middle" fill="#FFFFFF">
                        Strait ({state.straitOpenness}% open)
                      </text>
                    </g>
                  </g>
                </svg>
              </div>

              {/* Selected Node Concept Inspector */}
              <div className="px-5 py-4 bg-white border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-start gap-3">
                <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {nodeNotes[selectedNode].title}
                  </p>
                  <p className="text-sm text-[#475569] mt-0.5 leading-relaxed">
                    {nodeNotes[selectedNode].body}
                  </p>
                </div>
              </div>
            </div>

            {/* Live Causal Summary Callout */}
            <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <p className="text-xs font-medium uppercase tracking-wider text-[#64748B] mb-1.5">
                System Reaction
              </p>
              <p className="text-sm text-[#0F172A] leading-relaxed">
                {metrics.causalExplanation}
              </p>
            </div>
          </div>

          {/* Right Zone: Parameter Controls & Real-Time Outputs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Parameter Sliders Card */}
            <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-5">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                  Physical Controls
                </h3>
                <span className="text-xs font-mono text-[#64748B]">5 coupled variables</span>
              </div>

              {/* Slider 1 */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="slider-mountain" className="font-medium text-[#1E293B]">
                    Mountain Range Elevation
                  </label>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#0F3D5E]">
                    {state.mountainHeight.toLocaleString()} m
                  </span>
                </div>
                <input
                  id="slider-mountain"
                  type="range"
                  min={500}
                  max={6500}
                  step={100}
                  value={state.mountainHeight}
                  onChange={(e) => updateSlider('mountainHeight', Number(e.target.value))}
                  className="engine-slider w-full"
                />
                <div className="flex justify-between text-[11px] text-[#64748B] mt-1 font-mono">
                  <span>500 m (Low Hills)</span>
                  <span>6,500 m (Himalayan)</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="slider-monsoon" className="font-medium text-[#1E293B]">
                    Monsoon Moisture Transport
                  </label>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#0F3D5E]">
                    {state.monsoonStrength}%
                  </span>
                </div>
                <input
                  id="slider-monsoon"
                  type="range"
                  min={10}
                  max={100}
                  step={2}
                  value={state.monsoonStrength}
                  onChange={(e) => updateSlider('monsoonStrength', Number(e.target.value))}
                  className="engine-slider w-full"
                />
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="slider-ocean" className="font-medium text-[#1E293B]">
                    Ocean Thermal Current
                  </label>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#0F3D5E]">
                    {state.oceanCurrentHeat}%
                  </span>
                </div>
                <input
                  id="slider-ocean"
                  type="range"
                  min={10}
                  max={100}
                  step={2}
                  value={state.oceanCurrentHeat}
                  onChange={(e) => updateSlider('oceanCurrentHeat', Number(e.target.value))}
                  className="engine-slider w-full"
                />
              </div>

              {/* Slider 4 */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="slider-silt" className="font-medium text-[#1E293B]">
                    Alluvial River Silt Recharge
                  </label>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#0F3D5E]">
                    {state.deltaSiltFlow}%
                  </span>
                </div>
                <input
                  id="slider-silt"
                  type="range"
                  min={10}
                  max={100}
                  step={2}
                  value={state.deltaSiltFlow}
                  onChange={(e) => updateSlider('deltaSiltFlow', Number(e.target.value))}
                  className="engine-slider w-full"
                />
              </div>

              {/* Slider 5 */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="slider-strait" className="font-medium text-[#1E293B]">
                    Maritime Strait Chokepoint Width
                  </label>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#0F3D5E]">
                    {state.straitOpenness}% open
                  </span>
                </div>
                <input
                  id="slider-strait"
                  type="range"
                  min={0}
                  max={100}
                  step={2}
                  value={state.straitOpenness}
                  onChange={(e) => updateSlider('straitOpenness', Number(e.target.value))}
                  className="engine-slider w-full"
                />
              </div>
            </div>

            {/* Real-Time Output Metrics */}
            <div className="p-6 rounded-xl bg-white border border-[#E2E8F0] space-y-4">
              <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                Downstream Impact
              </h3>

              <div className="divide-y divide-[#E2E8F0]">
                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#0F172A]">Freshwater Survival Supply</p>
                    <p className="text-xs text-[#64748B]">Aquifer &amp; meltwater runoff</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-mono tabular-nums text-base font-semibold text-[#0F172A]">
                      {metrics.freshwaterScore} / 100
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono font-medium rounded border ${metrics.waterStatus.tone}`}
                    >
                      {metrics.freshwaterScore >= 65 ? (
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                      )}
                      {metrics.waterStatus.label}
                    </span>
                  </div>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#0F172A]">Alluvial Crop Yield</p>
                    <p className="text-xs text-[#64748B]">Soil fertility minus rain shadow</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-mono tabular-nums text-base font-semibold text-[#0F172A]">
                      {metrics.cropYieldScore} / 100
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono font-medium rounded border ${metrics.foodStatus.tone}`}
                    >
                      {metrics.cropYieldScore >= 65 ? (
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                      )}
                      {metrics.foodStatus.label}
                    </span>
                  </div>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#0F172A]">Maritime Freight Multiplier</p>
                    <p className="text-xs text-[#64748B]">Rerouting penalty on global trade</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-mono tabular-nums text-base font-semibold text-[#0F172A]">
                      {metrics.freightMultiplier.toFixed(2)}× cost
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono font-medium rounded border ${metrics.tradeStatus.tone}`}
                    >
                      {metrics.freightMultiplier <= 1.35 ? (
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                      )}
                      {metrics.tradeStatus.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
