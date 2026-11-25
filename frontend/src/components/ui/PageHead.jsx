import React from "react";
import { Eyebrow, MaskLines } from "@/components/ui/kit";

export function PageHead({ eyebrow, title, lead, children, lines }) {
  return (
    <section className="wash grain relative overflow-hidden pt-32 pb-14 lg:pt-44 lg:pb-20">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full border border-gold/15" aria-hidden />
      <div className="container-x relative z-10">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="display mt-5 max-w-4xl">{lines ? <MaskLines lines={lines} /> : title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink2">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
