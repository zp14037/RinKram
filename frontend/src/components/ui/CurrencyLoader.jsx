import React from "react";
import { motion } from "framer-motion";
import { CURRENCY_SYMBOLS } from "@/data/international";
import { useReducedMotion } from "@/store";

export function CurrencyLoader({ active = false, compact = false }) {
  const rm = useReducedMotion();
  if (!active) return null;

  const outer = CURRENCY_SYMBOLS.slice(0, 12);
  const inner = CURRENCY_SYMBOLS.slice(0, 8);

  return (
    <div
      role="status"
      aria-label="Processing"
      data-testid="currency-ring-loader"
      className={
        compact
          ? "relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#0F172A] shadow-xl"
          : "fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/95 backdrop-blur-md"
      }
    >
      <div className="relative h-44 w-44 sm:h-52 sm:w-52">
        {/* 3D Ring-Ball Sphere Core */}
        <div className="absolute inset-8 rounded-full bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#0F172A] shadow-[0_0_50px_rgba(37,99,235,0.45)] border border-white/20" />

        {/* Outer rotating currency ring */}
        <motion.div
          animate={rm ? undefined : { rotate: 360 }}
          transition={rm ? undefined : { duration: 4.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-white/25"
        >
          {outer.map((sym, i) => {
            const angle = (i / outer.length) * Math.PI * 2;
            const x = 50 + 48 * Math.cos(angle);
            const y = 50 + 48 * Math.sin(angle);
            return (
              <span
                key={`o-${sym}-${i}`}
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                className="mono absolute flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0F172A] shadow"
              >
                {sym}
              </span>
            );
          })}
        </motion.div>

        {/* Inner counter-rotating currency ring */}
        <motion.div
          animate={rm ? undefined : { rotate: -360 }}
          transition={rm ? undefined : { duration: 3.2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-6 rounded-full border border-[#60A5FA]/50"
        >
          {inner.map((sym, i) => {
            const angle = (i / inner.length) * Math.PI * 2;
            const x = 50 + 48 * Math.cos(angle);
            const y = 50 + 48 * Math.sin(angle);
            return (
              <span
                key={`i-${sym}-${i}`}
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                className="mono absolute flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-[11px] font-bold text-white shadow"
              >
                {sym}
              </span>
            );
          })}
        </motion.div>

        {/* Center crisp emblem — no "Loading" text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg">
            <span className="font-display text-lg font-bold text-[#0F172A]">RK</span>
          </div>
        </div>
      </div>
    </div>
  );
}
