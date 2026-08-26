"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// ─── Charset ────────────────────────────────────────────────────────────────
// Uppercase + special symbols matching the "hacking terminal" look
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!?*^~";

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

// ─── Core scramble hook ─────────────────────────────────────────────────────
// Returns the currently-displayed text. Characters lock in left-to-right.
// `active`  — set true to trigger the animation
// `text`    — the final target text
// `speed`   — ms per frame tick (lower = faster)
// `lockRate` — how many chars to lock per tick (1 = slow, 2 = faster)
export function useTextScramble(
  text: string,
  active: boolean,
  speed = 40,
  lockRate = 1
) {
  const [output, setOutput] = useState<string>(text);
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lockedRef = useRef(0);

  const scramble = useCallback(() => {
    if (!active) return;
    lockedRef.current = 0;

    const tick = () => {
      // Build the displayed string:
      // — locked chars show the real character
      // — unlocked chars show a random char (preserve spaces)
      const next = text
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < lockedRef.current) return ch;
          return randomChar();
        })
        .join("");

      setOutput(next);

      if (lockedRef.current < text.length) {
        // Lock in `lockRate` characters per tick
        lockedRef.current = Math.min(
          lockedRef.current + lockRate,
          text.length
        );
        frameRef.current = setTimeout(tick, speed);
      } else {
        // Fully locked — ensure final text is set
        setOutput(text);
      }
    };

    tick();
  }, [active, text, speed, lockRate]);

  useEffect(() => {
    if (active) {
      scramble();
    }
    return () => {
      if (frameRef.current) clearTimeout(frameRef.current);
    };
  }, [active, scramble]);

  return output;
}

// ─── Props ──────────────────────────────────────────────────────────────────
interface TextScrambleProps {
  /** Final text to display */
  text: string;
  /** Additional class names applied to the outer span */
  className?: string;
  /** Delay before animation starts (ms) */
  delay?: number;
  /** ms per frame — lower = faster scramble */
  speed?: number;
  /** Characters locked per frame tick */
  lockRate?: number;
  /** If true, fires on mount. If false, fires when element enters viewport */
  immediate?: boolean;
  /** Preserve original casing for space chars (spaces are always preserved) */
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function TextScramble({
  text,
  className = "",
  delay = 0,
  speed = 38,
  lockRate = 1,
  immediate = true,
}: TextScrambleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    if (immediate) {
      // Fire after `delay` ms from mount
      timeoutId = setTimeout(() => setActive(true), delay);
    } else {
      // Fire when element scrolls into view (once)
      const el = ref.current;
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            timeoutId = setTimeout(() => setActive(true), delay);
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
      return () => {
        observer.disconnect();
        clearTimeout(timeoutId);
      };
    }

    return () => clearTimeout(timeoutId);
  }, [delay, immediate]);

  const displayed = useTextScramble(text, active, speed, lockRate);

  return (
    <span
      ref={ref}
      className={`font-display ${className}`}
      aria-label={text}
      style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
    >
      {displayed}
    </span>
  );
}
