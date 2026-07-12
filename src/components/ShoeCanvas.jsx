import { useRef, useEffect, useState, useCallback } from 'react';

const TOTAL_FRAMES = 300;
const PRELOAD_RANGE = 50; // Preload ±50 frames from current

/**
 * ShoeCanvas — Renders shoe image sequence on canvas.
 * Frames are lazily loaded and preloaded around the current frame.
 */
export default function ShoeCanvas({ subscribeToFrame, opacity = 1 }) {
  const canvasRef = useRef(null);
  const imagesRef = useRef(new Map());
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const loadingRef = useRef(new Set());
  const lastDrawnFrame = useRef(-1);

  // Generate frame URL
  const getFrameUrl = useCallback((index) => {
    const paddedIndex = String(index + 1).padStart(3, '0');
    return new URL(
      `../assets/ezgif-418177896ac8d231-jpg/ezgif-frame-${paddedIndex}.jpg`,
      import.meta.url
    ).href;
  }, []);

  // Load a single frame
  const loadFrame = useCallback((index) => {
    if (index < 0 || index >= TOTAL_FRAMES) return Promise.resolve(null);
    if (imagesRef.current.has(index)) return Promise.resolve(imagesRef.current.get(index));
    if (loadingRef.current.has(index)) return Promise.resolve(null);

    loadingRef.current.add(index);

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        imagesRef.current.set(index, img);
        loadingRef.current.delete(index);
        resolve(img);
      };
      img.onerror = () => {
        loadingRef.current.delete(index);
        resolve(null);
      };
      img.src = getFrameUrl(index);
    });
  }, [getFrameUrl]);

  // Preload frames around current
  const preloadFrames = useCallback((centerFrame) => {
    const start = Math.max(0, centerFrame - PRELOAD_RANGE);
    const end = Math.min(TOTAL_FRAMES - 1, centerFrame + PRELOAD_RANGE);

    // Prioritize current frame, then nearby ones
    const framesToLoad = [centerFrame];
    for (let offset = 1; offset <= PRELOAD_RANGE; offset++) {
      if (centerFrame + offset < TOTAL_FRAMES) framesToLoad.push(centerFrame + offset);
      if (centerFrame - offset >= 0) framesToLoad.push(centerFrame - offset);
    }

    framesToLoad.forEach((i) => {
      if (i >= start && i <= end) loadFrame(i);
    });
  }, [loadFrame]);

  // Handle resize
  useEffect(() => {
    const updateSize = () => {
      setCanvasSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Initial preload — load first batch + key freeze frames
  useEffect(() => {
    const criticalFrames = [0, 1, 2, 3, 4, 5, 89, 134, 225];
    Promise.all(criticalFrames.map(loadFrame)).then(() => {
      // Preload ALL frames in the background for buttery smooth scrolling
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        loadFrame(i);
      }
    });
  }, [loadFrame]);

  // Subscribe to frame changes and draw immediately
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = (frameIndex) => {
      // Preload around current frame
      preloadFrames(frameIndex);

      const img = imagesRef.current.get(frameIndex);
      if (!img) {
        // Try to load and draw when ready
        loadFrame(frameIndex).then((loadedImg) => {
          if (loadedImg && frameIndex === lastDrawnFrame.current) {
            requestAnimationFrame(() => drawOnCanvas(ctx, loadedImg, canvas));
          }
        });
        // Draw the closest available frame
        let closest = null;
        let closestDist = Infinity;
        for (const [key, val] of imagesRef.current.entries()) {
          const dist = Math.abs(key - frameIndex);
          if (dist < closestDist) {
            closest = val;
            closestDist = dist;
          }
        }
        if (closest) drawOnCanvas(ctx, closest, canvas);
        return;
      }
      drawOnCanvas(ctx, img, canvas);
    };

    const unsubscribe = subscribeToFrame((frameIndex) => {
      if (frameIndex !== lastDrawnFrame.current) {
        lastDrawnFrame.current = frameIndex;
        // Fast draw directly on the canvas without React render overhead
        requestAnimationFrame(() => drawFrame(frameIndex));
      }
    });

    return unsubscribe;
  }, [canvasSize, loadFrame, preloadFrames, subscribeToFrame]);

  return (
    <div
      className="canvas-container"
      style={{ opacity, transition: 'opacity 0.8s ease' }}
    >
      <canvas
        ref={canvasRef}
        width={canvasSize.width}
        height={canvasSize.height}
        style={{
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
}

function drawOnCanvas(ctx, img, canvas) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Calculate cover-fit dimensions centered in canvas
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvas.width / canvas.height;

  let drawWidth, drawHeight, drawX, drawY;

  if (canvasRatio > imgRatio) {
    // Canvas is wider — fit to width to cover fully
    drawWidth = canvas.width;
    drawHeight = drawWidth / imgRatio;
  } else {
    // Canvas is taller — fit to height to cover fully
    drawHeight = canvas.height;
    drawWidth = drawHeight * imgRatio;
  }

  drawX = (canvas.width - drawWidth) / 2;
  drawY = (canvas.height - drawHeight) / 2;

  ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
}
