import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function BackBar({ fallback = "/", label = "Back", meta = null, className = "" }) {
  const navigate = useNavigate();
  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(fallback);
    }
  };

  return (
    <div className={`mb-6 flex flex-wrap items-center justify-between gap-3 ${className}`}>
      <button
        type="button"
        onClick={handleBack}
        data-testid="reading-back-btn"
        className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#BFD9FF] bg-white px-4 py-1.5 text-sm font-semibold text-[#0066FF] shadow-sm transition-colors hover:bg-[#F2F7FF]"
      >
        <ArrowLeft size={16} />
        <span>{label}</span>
      </button>
      {meta && <span className="mono text-xs text-ink3">{meta}</span>}
    </div>
  );
}
