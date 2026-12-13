"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandLogo, brandColors } from "@/components/brand-logos";
import { buttonLight } from "@/components/pill";
import { appPages } from "@/content";
import { appsLive, links } from "@/links";

const duration = 5000;

export function AppRotator() {
  const [active, setActive] = useState(0);
  const app = appPages[active];

  return (
    <div className="group flex flex-col gap-6 px-2 pt-10 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-5">
        <div role="tablist" aria-label="Apps" className="flex flex-none gap-3">
          {appPages.map((item, index) => {
            const selected = index === active;
            const color = brandColors[item.brand];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={item.name}
                onClick={() => setActive(index)}
                className="relative flex size-11 items-center justify-center rounded-[12px] text-white transition-colors duration-300"
                style={{ backgroundColor: selected ? color : "#e0dfdd" }}
              >
                {selected && (
                  <svg
                    key={active}
                    viewBox="0 0 54 54"
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[5px] size-[54px]"
                  >
                    <rect
                      x="0.75"
                      y="0.75"
                      width="52.5"
                      height="52.5"
                      rx="16"
                      pathLength={1}
                      fill="none"
                      stroke={color}
                      strokeWidth="1.5"
                      strokeDasharray="1 1"
                      className="trace group-hover:[animation-play-state:paused]"
                      style={{ animationDuration: `${duration}ms` }}
                      onAnimationEnd={() =>
                        setActive((active + 1) % appPages.length)
                      }
                    />
                  </svg>
                )}
                <BrandLogo brand={item.brand} className="size-6" />
              </button>
            );
          })}
        </div>
        <div key={app.id} className="menu-fade" role="tabpanel">
          {appsLive ? (
            <Link
              href={`/apps/${app.id}`}
              className="text-[15px] leading-[22px] tracking-[0.01em] hover:underline"
            >
              {app.name}
            </Link>
          ) : (
            <p className="text-[15px] leading-[22px] tracking-[0.01em]">
              {app.name}
            </p>
          )}
          <p className="text-[15px] leading-[22px] tracking-[0.01em] text-[#777169]">
            {app.line}
          </p>
        </div>
      </div>
      <Link
        href={appsLive ? `/apps/${app.id}` : links.waitlist}
        className={`${buttonLight} self-start sm:self-auto`}
      >
        {appsLive ? "Get started" : "Join the waitlist"}
      </Link>
    </div>
  );
}
