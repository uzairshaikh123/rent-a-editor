"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export interface CountUpProps {
  /** Target numeric value */
  end: number;
  /** Text before number (e.g. "₹") */
  prefix?: string;
  /** Text after number (e.g. "M+", "%", "K+") */
  suffix?: string;
  /** Animation duration in seconds */
  duration?: number;
  /** Decimal places */
  decimals?: number;
  /** Use locale formatting (1,200) */
  format?: boolean;
  className?: string;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 2,
  decimals = 0,
  format = false,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const start = performance.now();
    const durationMs = duration * 1000;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = easeOutCubic(progress);
      setDisplay(end * eased);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplay(end);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, end, duration]);

  const formatted = format
    ? Math.round(display).toLocaleString("en-IN")
    : decimals > 0
      ? display.toFixed(decimals)
      : String(Math.round(display));

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/** Parse stat strings like "80M+", "2B+", "500K+", "73%", "1,200+" */
export function parseStatValue(value: string): {
  end: number;
  prefix: string;
  suffix: string;
  format: boolean;
} {
  const trimmed = value.trim();
  const percent = trimmed.endsWith("%");
  const plus = trimmed.endsWith("+");
  let core = trimmed.replace(/[+%]/g, "").replace(/,/g, "");

  let multiplier = 1;
  let suffix = plus ? "+" : percent ? "%" : "";

  if (core.endsWith("M")) {
    multiplier = 1_000_000;
    core = core.slice(0, -1);
    suffix = "M" + suffix;
  } else if (core.endsWith("B")) {
    multiplier = 1_000_000_000;
    core = core.slice(0, -1);
    suffix = "B" + suffix;
  } else if (core.endsWith("K")) {
    multiplier = 1_000;
    core = core.slice(0, -1);
    suffix = "K" + suffix;
  }

  const num = parseFloat(core) || 0;
  const hasCommas = trimmed.includes(",") && multiplier === 1 && !core.endsWith("M");

  return {
    end: multiplier > 1 ? num : num,
    prefix: "",
    suffix,
    format: hasCommas && multiplier === 1,
  };
}

export function AnimatedStat({
  value,
  className,
  duration = 2,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const { end, prefix, suffix, format } = parseStatValue(value);

  if (suffix.startsWith("M") || suffix.startsWith("B") || suffix.startsWith("K")) {
    const letter = suffix[0];
    const rest = suffix.slice(1);
    return (
      <span className={className}>
        <CountUp end={end} suffix={letter + rest} duration={duration} />
      </span>
    );
  }

  return (
    <CountUp
      end={end}
      prefix={prefix}
      suffix={suffix}
      format={format}
      duration={duration}
      className={className}
    />
  );
}
