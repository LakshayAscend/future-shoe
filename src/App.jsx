import { useRef, useMemo } from 'react';
import useScrollAnimation from './hooks/useScrollAnimation';
import Navbar from './components/Navbar';
import ShoeCanvas from './components/ShoeCanvas';
import HeroSection from './components/HeroSection';
import AirCushionSection from './components/AirCushionSection';
import RubberOutsoleSection from './components/RubberOutsoleSection';
import ExplodedViewSection from './components/ExplodedViewSection';
import SpecificationsSection from './components/SpecificationsSection';
import CTASection from './components/CTASection';

/**
 * Main App — Orchestrates the scroll-driven cinematic experience.
 *
 * Architecture:
 *   - A tall scrollable container drives the animation
 *   - ShoeCanvas is sticky-positioned and reads currentFrame
 *   - Section overlays are positioned over the canvas
 *   - After section 4, canvas fades and sections 5-6 scroll normally
 */
function App() {
  const containerRef = useRef(null);
  const { subscribeToFrame, scrollProgress, activeSection, canvasOpacity } =
    useScrollAnimation(containerRef);

  // Determine which overlay sections are active
  const sectionVisibility = useMemo(() => ({
    hero:
      activeSection === 'hero',
    airCushion:
      activeSection === 'air-cushion',
    rubberOutsole:
      activeSection === 'rubber-outsole',
    explodedView:
      activeSection === 'exploded-view',
  }), [activeSection]);

  const getOverlayOpacity = (sectionName) => {
    const transitions = {
      hero: { fadeIn: null, fadeOut: [0.08, 0.12] }, // Hero starts fully visible
      airCushion: { fadeIn: [0.18, 0.22], fadeOut: [0.33, 0.37] },
      rubberOutsole: { fadeIn: [0.43, 0.47], fadeOut: [0.58, 0.62] },
      explodedView: { fadeIn: [0.68, 0.72], fadeOut: [0.83, 0.87] },
    };

    const t = transitions[sectionName];
    if (!t) return 0;

    // Fade in (if applicable)
    if (t.fadeIn) {
      if (scrollProgress < t.fadeIn[0]) return 0;
      if (scrollProgress < t.fadeIn[1]) {
        return (scrollProgress - t.fadeIn[0]) / (t.fadeIn[1] - t.fadeIn[0]);
      }
    }

    // Visible
    if (scrollProgress < t.fadeOut[0]) return 1;
    // Fade out
    if (scrollProgress < t.fadeOut[1]) {
      return 1 - (scrollProgress - t.fadeOut[0]) / (t.fadeOut[1] - t.fadeOut[0]);
    }
    return 0;
  };

  const scrollToSection = (sectionId) => {
    if (sectionId === 'specs' || sectionId === 'cta') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const scrollTargetMap = {
      'hero': 0,
      'air-cushion': 0.275, // center of 0.20 - 0.35
      'rubber-outsole': 0.525, // center of 0.45 - 0.60
      'exploded-view': 0.775, // center of 0.70 - 0.85
    };

    const progress = scrollTargetMap[sectionId];
    if (progress !== undefined && containerRef.current) {
      const scrollableHeight = containerRef.current.scrollHeight - window.innerHeight;
      const targetY = containerRef.current.offsetTop + scrollableHeight * progress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar onNavClick={scrollToSection} activeSection={activeSection} />

      {/* Floating Particles — subtle background effect */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-500"
        style={{
          opacity: canvasOpacity === 0 ? 1 : 0,
        }}
      >
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="particle absolute"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${6 + i * 0.8}s`,
            }}
          />
        ))}
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SCROLL-DRIVEN ANIMATION CONTAINER
          The tall height creates the scroll range
          that drives the frame animation.
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div
        ref={containerRef}
        className="relative h-[800vh]"
      >
        {/* Sticky wrapper for canvas and overlays */}
        <div className="sticky top-0 left-0 h-screen w-full overflow-hidden">
          {/* Pinned Canvas */}
          <ShoeCanvas
            subscribeToFrame={subscribeToFrame}
            opacity={canvasOpacity}
          />

          {/* Section Overlays */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {/* Hero */}
            <div
              className="absolute inset-0 transition-opacity duration-150"
              style={{
                opacity: getOverlayOpacity('hero'),
                pointerEvents: sectionVisibility.hero ? 'auto' : 'none',
              }}
            >
              <HeroSection isActive={sectionVisibility.hero} />
            </div>

            {/* Air Cushion */}
            <div
              className="absolute inset-0 transition-opacity duration-150"
              style={{
                opacity: getOverlayOpacity('airCushion'),
                pointerEvents: sectionVisibility.airCushion ? 'auto' : 'none',
              }}
            >
              <AirCushionSection isActive={sectionVisibility.airCushion} />
            </div>

            {/* Rubber Outsole */}
            <div
              className="absolute inset-0 transition-opacity duration-150"
              style={{
                opacity: getOverlayOpacity('rubberOutsole'),
                pointerEvents: sectionVisibility.rubberOutsole ? 'auto' : 'none',
              }}
            >
              <RubberOutsoleSection isActive={sectionVisibility.rubberOutsole} />
            </div>

            {/* Exploded View */}
            <div
              className="absolute inset-0 transition-opacity duration-150"
              style={{
                opacity: getOverlayOpacity('explodedView'),
                pointerEvents: sectionVisibility.explodedView ? 'auto' : 'none',
              }}
            >
              <ExplodedViewSection isActive={sectionVisibility.explodedView} />
            </div>
          </div>
        </div>
      </div>

      {/* Normal Sections */}
      <SpecificationsSection />
      <CTASection />

      {/* Footer */}
      <footer className="relative z-20 flex items-center justify-between border-t border-[var(--color-border)] bg-black px-16 py-10">
        <span className="text-xs text-[var(--color-text-secondary)] opacity-50">
          © 2026 AIRMAX FLUX. Concept Experience.
        </span>

        <span className="text-xs text-[var(--color-text-secondary)] opacity-30">
          Built with React + Canvas
        </span>
      </footer>
    </>
  );
}

export default App;