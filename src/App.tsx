import {useEffect} from 'react';
import {ArrowRight, Mail, ExternalLink} from 'lucide-react';
import {motion} from 'motion/react';
import {Navbar} from './components/Navbar';
import {ResilientImage} from './components/ResilientImage';
import {HeroRipplePanel} from './components/HeroRipplePanel';
import {PlanetaryEngineSimulator} from './components/PlanetaryEngineSimulator';
import {SurvivalVsTechSection} from './components/SurvivalVsTechSection';
import {HistorySection} from './components/HistorySection';
import {EconomicsSection} from './components/EconomicsSection';
import {FactsAtlasSection} from './components/FactsAtlasSection';
import {EarthChallengeSection} from './components/EarthChallengeSection';
import {initAnalytics, trackEvent} from './utils/analytics';

const PLANETARY_METRICS = [
  {
    value: '~80%',
    label: 'Global Trade Volume by Sea',
    detail: 'Buoyancy beats land friction',
  },
  {
    value: '27.7M t',
    label: 'Annual Sahara Dust to Amazon',
    detail: 'Phosphorus crossing 4,800 km',
  },
  {
    value: '90%',
    label: 'Humanity in Northern Hemisphere',
    detail: 'Clustered on low fertile plains',
  },
  {
    value: '18.0×',
    label: 'Highway vs. Ocean Freight Cost',
    detail: 'Why coastlines drive wealth',
  },
];

export default function App() {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section: Deep Abyssal Cartographic Navy Canvas */}
        <section className="pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-[#1E3A5F] bg-[#071426] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Hero Copy */}
              <motion.div
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                className="lg:col-span-6 flex flex-col justify-center"
              >
                <p className="text-xs font-medium tracking-wider uppercase text-[#38BDF8] mb-3">
                  whatlocation.com · Survival · History · Economics
                </p>

                <h1 className="font-serif text-[clamp(2.2rem,3.9vw,3.65rem)] font-semibold leading-[1.08] tracking-tight text-white">
                  Geography Isn’t Just Borders on a Map. It’s One Giant, Connected Engine.
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl">
                  Digital apps can route a parcel or predict tomorrow’s weather, yet every sip of water, harvested calorie, sea lane, and historic empire still obeys Earth’s physical machinery.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a
                    href="#engine"
                    onClick={() => trackEvent('hero_cta_click', {target: 'simulator'})}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#071426] bg-[#38BDF8] rounded-lg hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    Launch Planetary Simulator
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#challenge"
                    onClick={() => trackEvent('hero_cta_click', {target: 'challenge'})}
                    className="text-sm font-medium text-[#E2E8F0] hover:text-[#38BDF8] underline underline-offset-4 decoration-[#1E3A5F] hover:decoration-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
                  >
                    Take the 5-Question Earth Check
                  </a>
                </div>
              </motion.div>

              {/* Hero Editorial Visual */}
              <motion.div
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
                className="lg:col-span-6"
              >
                <figure className="h-full flex flex-col">
                  <div className="relative flex-1 min-h-[290px] lg:min-h-[380px] rounded-xl overflow-hidden border border-[#1E3A5F] bg-[#0C213D]">
                    <ResilientImage
                      src="/src/assets/images/hero_living_earth_topography_1797009315155.jpg"
                      alt="Aerial photograph of a glacial river delta branching through fertile green valleys into a deep indigo ocean beneath snow-capped mountain ridges"
                      fallbackTitle="Connected Watershed & Coastal System"
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#071426]/65 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                  <figcaption className="text-xs font-serif italic text-[#94A3B8] mt-2.5">
                    Snowpack, braided river deltas, alluvial farmland, and open ocean currents operate as one continuous planetary circuit.
                  </figcaption>
                </figure>
              </motion.div>
            </div>

            {/* Interactive Hook Right Inside Hero */}
            <div className="mt-10">
              <HeroRipplePanel />
            </div>

            {/* 4-Column Quantitative Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-10 border-t border-[#1E3A5F]">
              {PLANETARY_METRICS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#38BDF8]">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                  <p className="text-xs text-[#94A3B8]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PlanetaryEngineSimulator />
        <SurvivalVsTechSection />
        <HistorySection />
        <EconomicsSection />
        <FactsAtlasSection />
        <EarthChallengeSection />
      </main>

      {/* Editorial Footer with whatlocation.com, LinkedIn, and Email */}
      <footer className="bg-[#050E1B] text-[#CBD5E1] border-t border-[#1E3A5F] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#1E3A5F]">
            <div className="md:col-span-5">
              <p className="font-serif text-xl font-semibold text-white">WhatLocation</p>
              <p className="text-xs font-mono text-[#38BDF8] mt-1">whatlocation.com</p>
              <p className="text-sm text-[#94A3B8] mt-3 max-w-md leading-relaxed">
                Geography isn’t just borders on a map. Explore how terrain, climate, water, and sea lanes shape human survival, history, and global economics.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
                Explore Sections
              </p>
              <nav className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#94A3B8]">
                <a href="#engine" className="hover:text-white transition-colors">
                  Planetary Engine
                </a>
                <a href="#survival" className="hover:text-white transition-colors">
                  Survival vs. Tech
                </a>
                <a href="#history" className="hover:text-white transition-colors">
                  History &amp; Terrain
                </a>
                <a href="#economics" className="hover:text-white transition-colors">
                  Global Economics
                </a>
                <a href="#atlas-facts" className="hover:text-white transition-colors">
                  Atlas Facts
                </a>
                <a href="#challenge" className="hover:text-white transition-colors">
                  Earth Challenge
                </a>
              </nav>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
                Connect &amp; Follow
              </p>
              <div className="space-y-3 text-sm">
                <a
                  href="mailto:whatlocationhasemail@gmail.com"
                  onClick={() => trackEvent('contact_click', {channel: 'email'})}
                  className="flex items-center gap-2 text-[#CBD5E1] hover:text-[#38BDF8] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>whatlocationhasemail@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/whatlocation"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('contact_click', {channel: 'linkedin'})}
                  className="inline-flex items-center gap-2 text-[#CBD5E1] hover:text-[#38BDF8] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>linkedin.com/in/whatlocation</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
            <p>© {new Date().getFullYear()} WhatLocation (whatlocation.com). All rights reserved.</p>
            <p>Built to illuminate Earth’s connected physical systems.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
