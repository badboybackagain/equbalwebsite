"use client";

import { useEffect, useRef, useState } from "react";

type NumberTickerProps = {
  end: number;
  start?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export function NumberTicker({
  end,
  start = 0,
  duration = 0.9,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const [value, setValue] = useState(end);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    hasAnimatedRef.current = false;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      let frame = 0;
      let startTime: number | null = null;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percent = Math.min(progress / (duration * 1000), 1);
        const eased = 1 - Math.pow(1 - percent, 3);

        if (percent < 1) {
          setValue(start + (end - start) * eased);
          frame = requestAnimationFrame(animate);
        } else {
          setValue(end);
        }
      };

      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
    };

    let cleanupFrame: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          cleanupFrame = startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cleanupFrame?.();
    };
  }, [start, end, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const NumberTickerDemo = () => {
  return (
    <div>
      <NumberTicker
        end={100}
        duration={2}
        className="text-3xl font-medium text-foreground sm:text-4xl lg:text-5xl"
      />
    </div>
  );
};

export default NumberTickerDemo;
