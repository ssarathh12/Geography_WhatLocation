import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';

const NAV_LINKS = [
  {href: '#engine', label: 'The Engine'},
  {href: '#survival', label: 'Survival'},
  {href: '#history', label: 'History'},
  {href: '#economics', label: 'Economics'},
  {href: '#challenge', label: 'Challenge'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {stiffness: 240, damping: 32, restDelta: 0.001});

  return (
    <header className="sticky top-0 z-40 bg-[#071426]/95 backdrop-blur-md border-b border-[#1E3A5F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
        >
          WhatLocation
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CBD5E1]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white hover:underline underline-offset-4 decoration-[#38BDF8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#engine"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#071426] bg-[#38BDF8] rounded-lg hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            Simulate Engine
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-[#1E3A5F]/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Bar */}
      <motion.div
        style={{scaleX, transformOrigin: '0% 50%'}}
        className="h-[2px] bg-[#38BDF8] w-full"
        aria-hidden="true"
      />

      {mobileOpen && (
        <nav className="md:hidden border-t border-[#1E3A5F] bg-[#0B1D36] px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#CBD5E1] rounded-lg hover:bg-[#1E3A5F]/60 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#engine"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-4 py-2.5 text-sm font-semibold text-center text-[#071426] bg-[#38BDF8] rounded-lg"
          >
            Simulate Engine
          </a>
        </nav>
      )}
    </header>
  );
}
