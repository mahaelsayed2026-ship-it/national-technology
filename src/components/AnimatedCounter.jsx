import { useEffect, useRef, useState } from 'react';

export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  durationMs = 1100,
  className = '',
}) {
  const [displayValue, setDisplayValue] = useState(target);
  const elementRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const node = elementRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const startTimestamp = performance.now();
          const startValue = Math.max(1, Math.floor(target * 0.15));
          setDisplayValue(startValue);

          const tick = (now) => {
            const elapsed = now - startTimestamp;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(startValue + (target - startValue) * eased);
            setDisplayValue(current);

            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };

          rafId = requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [target, durationMs]);

  return (
    <span ref={elementRef} className={`tabular-nums ${className}`} dir="ltr">
      {prefix}
      {displayValue.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
