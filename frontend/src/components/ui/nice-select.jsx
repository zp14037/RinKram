import React, { useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const textOf = (n) => React.Children.toArray(n).map((c) => (typeof c === "string" || typeof c === "number" ? String(c) : "")).join("");

function parse(children) {
  const items = [];
  React.Children.toArray(children).forEach((ch) => {
    if (!React.isValidElement(ch)) return;
    if (ch.type === "optgroup") {
      items.push({ group: ch.props.label });
      React.Children.toArray(ch.props.children).forEach((o) => {
        if (React.isValidElement(o)) items.push({ value: String(o.props.value ?? textOf(o.props.children)), label: textOf(o.props.children) });
      });
    } else {
      items.push({ value: String(ch.props.value ?? textOf(ch.props.children)), label: textOf(ch.props.children) });
    }
  });
  return items;
}

/** Drop-in replacement for a native <select> using <option>/<optgroup> children. */
export function NiceSelect({ value, onChange, children, className, triggerClassName, "aria-label": ariaLabel, id, "data-testid": testId, bare = false }) {
  const [open, setOpen] = useState(false);
  const listRef = useRef(null);
  const items = useMemo(() => parse(children), [children]);
  const current = items.find((i) => !i.group && i.value === String(value));

  const pick = (v) => {
    onChange?.({ target: { value: v } });
    setOpen(false);
  };

  const onKey = (e) => {
    if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const btns = [...(listRef.current?.querySelectorAll("[role=option]") || [])];
    const i = btns.indexOf(document.activeElement);
    const next = e.key === "ArrowDown" ? btns[(i + 1) % btns.length] : btns[(i - 1 + btns.length) % btns.length];
    next?.focus();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          id={id}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          data-testid={testId}
          data-value={value}
          className={cn(
            bare ? "inline-flex items-center gap-1.5 bg-transparent focus:outline-none" : "input flex items-center justify-between gap-2 text-left",
            "cursor-pointer",
            className,
            triggerClassName
          )}
        >
          <span className="truncate">{current?.label ?? ""}</span>
          <ChevronDown size={14} aria-hidden className={cn("shrink-0 text-[#64748B] transition-transform duration-200", open && "rotate-180")} />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        onKeyDown={onKey}
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (listRef.current?.querySelector("[aria-selected=true]") || listRef.current?.querySelector("[role=option]"))?.focus();
        }}
        className="z-[200] max-h-72 w-auto min-w-[var(--radix-popover-trigger-width)] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.22)]"
      >
        <div ref={listRef} role="listbox" aria-label={ariaLabel} data-testid={testId ? `${testId}-menu` : undefined}>
          {items.map((it, i) =>
            it.group ? (
              <div key={`g${i}`} className="px-3 pb-1 pt-2.5 text-[10.5px] font-bold uppercase tracking-wider text-[#94A3B8]">{it.group}</div>
            ) : (
              <button
                key={`${it.value}-${i}`}
                type="button"
                role="option"
                aria-selected={it.value === String(value)}
                onClick={() => pick(it.value)}
                data-testid={testId ? `${testId}-option-${it.value}` : undefined}
                className={cn(
                  "flex w-full items-center justify-between gap-6 whitespace-nowrap rounded-xl px-3 py-2 text-left text-[13.5px] font-medium text-[#0F172A] transition-colors focus:outline-none",
                  "hover:bg-[#F1F5F9] focus-visible:bg-[#F1F5F9]",
                  it.value === String(value) && "bg-[#EFF6FF] font-semibold text-[#2563EB] hover:bg-[#EFF6FF]"
                )}
              >
                {it.label}
                {it.value === String(value) && <Check size={14} aria-hidden />}
              </button>
            )
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
