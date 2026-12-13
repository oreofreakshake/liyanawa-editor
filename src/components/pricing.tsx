"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { buttonDark } from "@/components/pill";
import { Container, heading } from "@/components/site";
import { Backdrop, type Tone } from "@/components/visuals";
import { type Plan, plans } from "@/content";

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-4 shrink-0 ${className}`}
    >
      <path
        d="m3.5 8.5 3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const tones: Record<string, Tone> = {
  Free: "reef",
  Pro: "sunset",
  Enterprise: "storm",
};

function Column({ plan }: { plan: Plan }) {
  const { price, note } = plan;

  return (
    <div
      className={`plan row-span-4 grid grid-rows-subgrid gap-0 border-black/5 p-3 max-lg:border-t sm:p-4 lg:border-s ${
        plan.featured ? "plan-featured" : ""
      }`}
    >
      <div className="plan-head relative isolate flex h-[200px] flex-col justify-between overflow-hidden rounded-2xl bg-[#f5f3f1] p-5">
        <Backdrop tone={tones[plan.name] ?? "sand"} className="tint -z-10" />
        <div>
          <h3 className="text-[24px] leading-[32px] font-light">{plan.name}</h3>
          {plan.badge && (
            <span className="mt-2 inline-flex h-6 items-center rounded-lg px-2.5 text-[13px] font-medium shadow-[inset_0_0_0_1px_currentColor]">
              {plan.badge}
            </span>
          )}
        </div>
        <div>
          <p>
            <span className="inline-block text-[20px] leading-[27px] tracking-[-0.01em]">
              {price}
            </span>
            {plan.unit && (
              <span className="ms-1 text-[14px] leading-[21px]">
                {plan.unit}
              </span>
            )}
          </p>
          <p className="text-[14px] leading-[21px] opacity-75">{note}</p>
        </div>
      </div>
      <div className="pt-4">
        <Link href={plan.action.href} className={`${buttonDark} w-full`}>
          {plan.action.label}
        </Link>
      </div>
      <p className="px-1 pt-8 text-[15px] leading-[22px] tracking-[0.01em] text-[#59544f]">
        {plan.intro}
      </p>
      <ul className="px-1 pt-1 pb-6">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 border-b border-dashed border-black/10 py-3 text-[15px] leading-[22px] tracking-[0.01em]"
          >
            <Check className="mt-[3px] text-[#59544f]" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({
  title,
  text,
  items,
}: {
  title: string;
  text: string;
  items: Plan[];
}) {
  return (
    <Container className="plans grid border-t border-black/5 sm:grid-cols-2 lg:grid-cols-4">
      <div className="px-3.5 pt-10 pb-8 sm:col-span-2 sm:px-[52px] lg:col-span-1 lg:row-span-4 lg:pe-4 lg:pt-7">
        <h2 className={heading}>{title}</h2>
        <p className="mt-3 max-w-[30ch] text-[15px] leading-[22px] tracking-[0.01em] text-[#777169]">
          {text}
        </p>
      </div>
      {items.map((plan) => (
        <Column key={plan.name} plan={plan} />
      ))}
    </Container>
  );
}

export function Pricing() {
  return (
    <>
      <Container className="px-1.5 pt-16 pb-12 sm:px-8 md:pt-32">
        <div className="px-2 sm:px-5">
          <h1
            style={{ "--d": "0ms" } as CSSProperties}
            className="rise text-[36px] leading-[40px] font-normal tracking-[-0.02em] md:text-[44px] md:leading-[48px]"
          >
            Pricing for every writer
          </h1>
          <div
            style={{ "--d": "120ms" } as CSSProperties}
            className="rise mt-10 flex flex-wrap items-center justify-between gap-4"
          >
            <p className="max-w-[46ch] text-[15px] leading-[22px] tracking-[0.01em]">
              Spelling is free in every app. Pro adds grammar, tone and rewrites
              for $10 a month, and Enterprise brings Liyanawa to your whole
              organisation.
            </p>
          </div>
        </div>
      </Container>
      <Row
        title="Plans"
        text="Start free, and upgrade when you need more than spelling."
        items={plans}
      />
    </>
  );
}
