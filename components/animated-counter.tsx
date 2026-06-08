"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let frame = 0;
        const totalFrames = 90;
        const timer = window.setInterval(() => {
          frame += 1;
          const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
          setCount(Math.round(value * progress));
          if (frame >= totalFrames) window.clearInterval(timer);
        }, 16);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
