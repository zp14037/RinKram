import React from "react";
import { motion } from "framer-motion";
import { CURRENCY_SYMBOLS } from "@/data/international";
import { useReducedMotion } from "@/store";

export function CurrencyLoader({ active = false, compact = false }) {
  const rm = useReducedMotion();
  if (!active) return null;

  const ringSymbols = CURRENCY_SYMBOLS.slice(0, 8);

  return (
    <div
      role="status"
      aria-label="RinKram"
      data-testid="currency-ring-loader"
      className={
        compact
          ? "relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl bg-[#0F172A]"
          : "fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/95 backdrop-blur-sm"
      }
    >
      <div className="relative flex h-32 w-32 items-center justify-center">
        {/* Counter-rotating inner gyro ball-ring */}
        <motion.div
          animate={rm ? undefined : { rotate: -360 }}
          transition={rm ? undefined : { duration: 3.6, repeat: Infinity, ease: "linear" }}
          className="absolute inset-3 rounded-full border border-[#60A5FA]/35"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#2563EB]" />
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#93C5FD]" />
        </motion.div>

        {/* Smaller outer rotating currency ball-ring */}
        <motion.div
          animate={rm ? undefined : { rotate: 360 }}
          transition={rm ? undefined : { duration: 5.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-white/20"
        >
          {ringSymbols.map((sym, i) => {
            const angle = (i / ringSymbols.length) * Math.PI * 2;
            const x = 50 + 49 * Math.cos(angle);
            const y = 50 + 49 * Math.sin(angle);
            return (
              <span
                key={`c-${sym}-${i}`}
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                className="mono absolute flex h-5 w-5 items-center justify-center rounded-full border border-[#BFDBFE]/40 bg-[#1E293B] text-[10px] font-bold text-[#93C5FD]"
              >
                {sym}
              </span>
            );
          })}
        </motion.div>

        {/* Center RinKram medallion */}
        <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#BFDBFE] bg-white shadow-sm">
          <span className="font-serif text-[13px] font-bold tracking-tight text-[#0F172A]">
            Rin<span className="text-[#2563EB]">Kram</span>
          </span>
        </div>
      </div>
    </div>
  );
}
