"use client";

import { useId, useState } from "react";

export function FaqList({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <div>
      {items.map(([question, answer], index) => {
        const shown = open === index;
        return (
          <div key={question} className="faq-row">
            <h3>
              <button
                type="button"
                aria-expanded={shown}
                aria-controls={`${id}-${index}`}
                onClick={() => setOpen(shown ? null : index)}
                className="flex w-full cursor-pointer items-start justify-between gap-6 py-4 text-start text-[15px] leading-[22px] tracking-[0.01em]"
              >
                {question}
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className={`mt-[3px] size-4 shrink-0 text-[#777169] transition-transform duration-300 ${
                    shown ? "rotate-180" : ""
                  }`}
                >
                  <path
                    d="m4 6 4 4 4-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </h3>
            <section
              id={`${id}-${index}`}
              aria-label={question}
              inert={!shown}
              className={`faq-answer grid ${shown ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <p className="overflow-hidden text-[15px] leading-[22px] tracking-[0.01em] text-[#777169] text-pretty">
                <span className="block pb-5">{answer}</span>
              </p>
            </section>
          </div>
        );
      })}
    </div>
  );
}
