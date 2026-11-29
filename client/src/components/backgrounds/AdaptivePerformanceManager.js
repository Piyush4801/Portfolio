import { useEffect, useMemo, useState } from 'react';

const detectWebGLSupport = () => {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
};

export const useAdaptivePerformance = (animationsEnabled = true) => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true
  );
  const [supportsWebGL] = useState(() => detectWebGLSupport());

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mobileMq = window.matchMedia('(max-width: 768px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onMobileChange = (e) => setIsMobile(e.matches);
    const onMotionChange = (e) => setPrefersReducedMotion(e.matches);
    const onVisibilityChange = () => setIsTabVisible(document.visibilityState !== 'hidden');

    mobileMq.addEventListener('change', onMobileChange);
    motionMq.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      mobileMq.removeEventListener('change', onMobileChange);
      motionMq.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return useMemo(() => {
    const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
    const memory = typeof navigator !== 'undefined' ? navigator.deviceMemory || 4 : 4;
    const isLowEnd = cores <= 2 || memory <= 2;

    let tier = 'high';
    if (isMobile || isLowEnd) {
      tier = 'low';
    } else if (cores <= 4 || memory <= 4) {
      tier = 'medium';
    }

    const shouldAnimate = animationsEnabled && !prefersReducedMotion && isTabVisible;
    const dpr =
      typeof window !== 'undefined'
        ? Math.min(window.devicePixelRatio || 1, tier === 'high' ? 1.75 : tier === 'medium' ? 1.5 : 1)
        : 1;

    const particleMultiplier = tier === 'high' ? 1 : tier === 'medium' ? 0.65 : 0.38;

    return {
      tier,
      isMobile,
      prefersReducedMotion,
      supportsWebGL,
      isTabVisible,
      shouldAnimate,
      dpr,
      particleMultiplier,
      enableMouseParallax: shouldAnimate && !isMobile,
    };
  }, [animationsEnabled, isMobile, prefersReducedMotion, supportsWebGL, isTabVisible]);
};
