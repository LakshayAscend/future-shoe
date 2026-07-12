import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * useScrollAnimation — Maps scroll position to frame index
 * with zone-based timeline and smooth interpolation.
 *
 * Timeline:
 *   Hero:          scroll 0%–10%   → frames 0–45
 *   Transition:    scroll 10%–20%  → frames 46–88
 *   Air Cushion:   scroll 20%–35%  → freeze frame 89
 *   Transition:    scroll 35%–45%  → frames 90–133
 *   Rubber Outsole: scroll 45%–60% → freeze frame 134
 *   Transition:    scroll 60%–70%  → frames 135–224
 *   Exploded View: scroll 70%–85%  → freeze frame 225
 *   Final Anim:    scroll 85%–100% → frames 226–299
 */

const TOTAL_FRAMES = 300;

const TIMELINE = [
  { scrollStart: 0,    scrollEnd: 0.10, frameStart: 45,  frameEnd: 45  }, // Hero rests at 45 after intro
  { scrollStart: 0.10, scrollEnd: 0.20, frameStart: 46,  frameEnd: 88  },
  { scrollStart: 0.20, scrollEnd: 0.35, frameStart: 89,  frameEnd: 89  }, // freeze
  { scrollStart: 0.35, scrollEnd: 0.45, frameStart: 90,  frameEnd: 133 },
  { scrollStart: 0.45, scrollEnd: 0.60, frameStart: 134, frameEnd: 134 }, // freeze
  { scrollStart: 0.60, scrollEnd: 0.70, frameStart: 135, frameEnd: 224 },
  { scrollStart: 0.70, scrollEnd: 0.85, frameStart: 225, frameEnd: 225 }, // freeze
  { scrollStart: 0.85, scrollEnd: 1.00, frameStart: 226, frameEnd: 299 },
];

// Determine which section is active based on scroll progress
function getActiveSection(scrollProgress) {
  if (scrollProgress <= 0.10) return 'hero';
  if (scrollProgress <= 0.20) return 'transition-1';
  if (scrollProgress <= 0.35) return 'air-cushion';
  if (scrollProgress <= 0.45) return 'transition-2';
  if (scrollProgress <= 0.60) return 'rubber-outsole';
  if (scrollProgress <= 0.70) return 'transition-3';
  if (scrollProgress <= 0.85) return 'exploded-view';
  return 'final';
}

// Calculate section-local progress (0 to 1) for content animations
function getSectionProgress(scrollProgress, sectionName) {
  const sections = {
    'hero':           { start: 0,    end: 0.10 },
    'air-cushion':    { start: 0.20, end: 0.35 },
    'rubber-outsole': { start: 0.45, end: 0.60 },
    'exploded-view':  { start: 0.70, end: 0.85 },
  };
  
  const section = sections[sectionName];
  if (!section) return 0;
  
  if (scrollProgress < section.start) return 0;
  if (scrollProgress > section.end) return 1;
  
  return (scrollProgress - section.start) / (section.end - section.start);
}

export function useScrollAnimation(containerRef) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [canvasOpacity, setCanvasOpacity] = useState(1);
  const animFrameRef = useRef(null);
  const currentFrameRef = useRef(0);
  const frameListeners = useRef(new Set());
  const introFinishedRef = useRef(false);
  const introFrameRef = useRef(0);

  // Intro Animation: 0 to 45 on mount
  useEffect(() => {
    let startTime = null;
    const duration = 1500; // 1.5 seconds intro
    let animationFrameId;

    const animateIntro = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min(1, (timestamp - startTime) / duration);
      
      // easeOutQuart
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const frame = Math.round(easeOut * 45);
      
      introFrameRef.current = frame;
      
      // Only broadcast if we haven't scrolled past the hero section
      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        const scrollableHeight = container.scrollHeight - window.innerHeight;
        const scrolled = -rect.top;
        const currentProgress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
        
        if (currentProgress < 0.10) {
          if (frame !== currentFrameRef.current) {
            currentFrameRef.current = frame;
            frameListeners.current.forEach(fn => fn(frame));
          }
        }
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateIntro);
      } else {
        introFinishedRef.current = true;
      }
    };

    animationFrameId = requestAnimationFrame(animateIntro);

    return () => cancelAnimationFrame(animationFrameId);
  }, [containerRef]);

  const subscribeToFrame = useCallback((fn) => {
    frameListeners.current.add(fn);
    // Call immediately with current frame
    fn(currentFrameRef.current);
    return () => frameListeners.current.delete(fn);
  }, []);

  const getFrameForScroll = useCallback((progress) => {
    const clampedProgress = Math.max(0, Math.min(1, progress));

    for (const zone of TIMELINE) {
      if (clampedProgress >= zone.scrollStart && clampedProgress <= zone.scrollEnd) {
        if (zone.frameStart === zone.frameEnd) {
          return zone.frameStart;
        }
        const zoneProgress = (clampedProgress - zone.scrollStart) / (zone.scrollEnd - zone.scrollStart);
        return Math.round(zone.frameStart + zoneProgress * (zone.frameEnd - zone.frameStart));
      }
    }

    return TOTAL_FRAMES - 1;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }

      animFrameRef.current = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const scrollableHeight = container.scrollHeight - window.innerHeight;
        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

        setScrollProgress(progress);
        
        let frame = getFrameForScroll(progress);
        
        // If intro is still playing and we're in the hero section, use intro frame
        if (!introFinishedRef.current && progress < 0.10) {
          frame = introFrameRef.current;
        }

        if (frame !== currentFrameRef.current) {
          currentFrameRef.current = frame;
          // Notify listeners directly instead of triggering a React re-render
          frameListeners.current.forEach((fn) => fn(frame));
        }

        setActiveSection(getActiveSection(progress));

        // Fade out canvas in the final stretch
        if (progress > 0.95) {
          setCanvasOpacity(Math.max(0, 1 - (progress - 0.95) / 0.05));
        } else {
          setCanvasOpacity(1);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [containerRef, getFrameForScroll]);

  return {
    subscribeToFrame,
    scrollProgress,
    activeSection,
    canvasOpacity,
    getSectionProgress: (sectionName) => getSectionProgress(scrollProgress, sectionName),
  };
}

export default useScrollAnimation;
