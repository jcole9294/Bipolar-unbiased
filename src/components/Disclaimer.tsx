"use client";

import { useState } from "react";

export default function Disclaimer() {
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-[1120px] mx-auto px-4 mb-8">
      <div
        className="bg-[#F3EDE4] dark:bg-[#282523] rounded-xl p-5 text-sm text-brown leading-relaxed cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div className="font-semibold text-charcoal flex items-center gap-2">
          <span>⚕</span> Medical Disclaimer
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`ml-auto transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path d="M3 4.5l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {open && (
          <p className="mt-2.5">
            Bipolar Unbiased provides educational content and tools for
            informational purposes only. This website is not a substitute for
            professional medical advice, diagnosis, or treatment. Always seek
            the advice of your physician, psychiatrist, or other qualified health
            provider with any questions about a medical condition. If you are in
            crisis, call 988 or go to your nearest emergency room.
          </p>
        )}
      </div>
    </div>
  );
}
