"use client";

import { motion } from "motion/react";

export function MathBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Top-right self-drawing Circle Theorem & Trigonometric Construction */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="absolute -top-12 -right-12 hidden h-[420px] w-[420px] opacity-80 lg:block"
      >
        {/* Outer coordinate ring */}
        <motion.circle
          cx="220"
          cy="200"
          r="138"
          stroke="rgba(15, 76, 76, 0.14)"
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "220px 200px" }}
        />
        {/* Inscribed circle */}
        <motion.circle
          cx="220"
          cy="200"
          r="98"
          stroke="rgba(18, 21, 28, 0.08)"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Inscribed angle triangle AOC & ABC */}
        <motion.path
          d="M 136 250 L 220 102 L 304 250 M 136 250 L 220 200 L 304 250"
          stroke="rgba(15, 76, 76, 0.24)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Axis crosshairs */}
        <motion.path
          d="M 60 200 L 380 200 M 220 40 L 220 360"
          stroke="rgba(18, 21, 28, 0.06)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.1 }}
        />
      </svg>

      {/* Bottom-left subtle parametric wave */}
      <svg
        viewBox="0 0 600 120"
        fill="none"
        className="absolute bottom-28 -left-10 hidden h-28 w-[520px] lg:block"
      >
        <motion.path
          d="M 0 60 Q 75 10, 150 60 T 300 60 T 450 60 T 600 60"
          stroke="rgba(15, 76, 76, 0.14)"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.4, ease: "easeOut" }}
        />
        <motion.path
          d="M 0 60 Q 75 100, 150 60 T 300 60 T 450 60 T 600 60"
          stroke="rgba(18, 21, 28, 0.08)"
          strokeWidth="1"
          strokeDasharray="3 5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, delay: 0.6, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}

export function MathDivider({ symbol = "∑" }: { symbol?: string }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-1 sm:px-6 lg:px-8"
    >
      <motion.div
        className="h-px flex-1 bg-hairline"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "right center" }}
      />
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-canvas font-mono text-xs text-accent"
      >
        {symbol}
      </motion.span>
      <motion.div
        className="h-px flex-1 bg-hairline"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "left center" }}
      />
    </div>
  );
}
