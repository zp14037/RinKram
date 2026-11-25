import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Btn, Eyebrow, Reveal } from "@/components/ui/kit";
import { useReducedMotion } from "@/store";
import { cn } from "@/lib/fmt";

const COMPLAINTS = [
  { t: "They pulled my CIBIL just to show me a list. Now the hard enquiry is sitting on my report.", pos: "lg:left-[2%] lg:top-[12%]", r: -2.2, dx: 14, dy: -14, dur: 9 },
  { t: "I asked once. By evening I had dozens of calls from numbers I never gave.", pos: "lg:right-[2%] lg:top-[19%]", r: 2, dx: -12, dy: -10, dur: 11 },
  { t: "Same PAN, same salary slips, same OTP — I filled five forms and still got ‘rejected’ with no reason.", pos: "lg:left-[6%] lg:top-[39%]", r: 1.4, dx: 10, dy: 12, dur: 10 },
  { t: "The rate on the ad was not the rate on the Key Fact Statement. The fees appeared later.", pos: "lg:right-[4%] lg:top-[46%]", r: -1.6, dx: -14, dy: 12, dur: 12 },
  { t: "Recovery calls started before I had even missed a paying date I recognised.", pos: "lg:left-[2%] lg:top-[66%]", r: -1, dx: 12, dy: -12, dur: 10.5 },
  { t: "Every portal fetched the report again. I was shopping for a rate, not collecting hits.", pos: "lg:right-[3%] lg:top-[73%]", r: 2.2, dx: -10, dy: -12, dur: 9.5 },
];

const Mk = ({ children }) => <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>;
const POINTS = [
  ["One form", "Fill once; the file travels with consent.", <Mk key="a"><rect x="9" y="6" width="22" height="28" rx="3" /><path d="M14 14h12M14 20h12M14 26h7" /></Mk>],
  ["Soft check first", "Matching on a consumer or soft pull; a hard enquiry only after you choose, and an enquiry-count screen first.", <Mk key="b"><path d="M20 5l13 5v9c0 8-5.5 13-13 16C12.500 32 7 27 7 19v-9z" /><path d="M14 20l4 4 8-8" /></Mk>],
  ["Masked number", "Lenders and DSAs see a RinKram line until you release your number to one named firm.", <Mk key="c"><rect x="12" y="5" width="16" height="30" rx="4" /><path d="M17 11h6" /><circle cx="20" cy="26" r="3" /></Mk>],
  ["The honest rank", "A published metric; listing spend never buys a place.", <Mk key="d"><path d="M8 30V18M16 30V10M24 30V22M32 30V14" /><path d="M6 33h28" /></Mk>],
];

function Illustration() {
  return (
    <svg viewBox="0 0 400 420" className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-60 lg:block" aria-hidden preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="#B8AE9C" strokeWidth="1.2">
        <rect x="110" y="70" width="150" height="190" rx="8" transform="rotate(-6 185 165)" />
        <rect x="130" y="85" width="150" height="190" rx="8" transform="rotate(3 205 180)" />
        <rect x="150" y="100" width="150" height="190" rx="8" />
        <path d="M168 135h110M168 160h110M168 185h80M168 210h95" />
        <rect x="262" y="250" width="70" height="120" rx="12" transform="rotate(8 297 310)" />
        <path d="M272 262h50M285 355h24" transform="rotate(8 297 310)" />
        <path d="M60 330c40-30 70 20 110-6" strokeDasharray="4 6" />
      </g>
    </svg>
  );
}

function Complaint({ c, i, settle, fade, rm }) {
  const rotate = useTransform(settle, [0, 1], [0, c.r]);
  const x = useTransform(settle, [0, 1], [0, c.dx * 1.5]);
  return (
    <motion.li style={rm ? undefined : { rotate, x, opacity: fade }} className={cn("lg:absolute lg:w-[46%]", c.pos)}>
      <div className="drift rounded-2xl border border-ink/10 bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:p-5" tabIndex={0}
        style={{ "--dx": `${c.dx}px`, "--dy": `${c.dy}px`, "--dr": `${c.r / 3}deg`, "--dur": `${c.dur}s`, "--del": `${i * -1.3}s` }}>
        <p className="text-[15px] leading-relaxed text-ink">“{c.t}”</p>
        <p className="mt-3 text-sm font-semibold text-v600">Paraphrased from public forums and app reviews</p>
      </div>
    </motion.li>
  );
}

export function BeforeAfter() {
  const rm = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.9", "end 0.35"] });
  const settle = useTransform(p, [0.2, 0.62], [1, 0]);
  const fade = useTransform(p, [0.5, 0.9], [1, 0.82]);
  const newOp = useTransform(p, [0.35, 0.7], [0.35, 1]);
  const newY = useTransform(p, [0.35, 0.7], [24, 0]);
  const ruleH = useTransform(p, [0.3, 0.65], ["0%", "100%"]);
  return (
    <section ref={ref} className="section bg-navy" data-testid="before-after" aria-labelledby="ba-title">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <Eyebrow>What borrowers already feel</Eyebrow>
          <h2 id="ba-title" className="h1 mt-4">The old way. The RinKram way.</h2>
          <p className="mt-4 text-lg text-ink2">Six things borrowers keep describing, and the four quiet rules we are building against them.</p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_auto_1fr] lg:gap-8">
          <div className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-[#F3EFE7] p-4 sm:p-6 lg:min-h-[44rem]" data-testid="old-way">
            <Illustration />
            <p className="eyebrow relative z-10">The old way</p>
            <p className="relative z-10 mt-1 text-sm text-ink2">Paraphrased from public forums and app reviews.</p>
            <ul className="relative z-10 mt-5 grid gap-3 lg:static lg:mt-0 lg:block">
              {COMPLAINTS.map((c, i) => <Complaint key={c.t} c={c} i={i} settle={settle} fade={fade} rm={rm} />)}
            </ul>
          </div>

          <div className="relative flex items-center justify-center lg:flex-col" aria-hidden>
            <div className="h-px w-full bg-ink/10 lg:h-full lg:w-px"><motion.div style={rm ? { height: "100%" } : { height: ruleH }} className="hidden w-px bg-v500 lg:block" /></div>
            <span className="absolute rounded-full border border-v500/40 bg-white px-4 py-1.5 text-sm font-semibold text-v600">Instead</span>
          </div>

          <motion.div style={rm ? undefined : { opacity: newOp, y: newY }} className="rounded-[28px] border border-ink/10 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-8" data-testid="new-way">
            <p className="eyebrow">The RinKram way</p>
            <ul className="mt-6 space-y-7">
              {POINTS.map(([t, d, icon], i) => (
                <motion.li key={t} initial={rm ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: i * 0.08 }} className="flex gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-v800 text-v600">{icon}</span>
                  <span><span className="block text-lg font-semibold">{t}</span><span className="mt-1 block text-ink2">{d}</span></span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="/directory" data-testid="ba-explore">Explore the directory</Btn>
              <Btn to="/demo/personalised-rank" variant="ghost" data-testid="ba-preview">Preview personalised rank</Btn>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
