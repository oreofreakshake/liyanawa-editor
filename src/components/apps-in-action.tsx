"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AppIcon } from "@/components/surface-cards";
import { Backdrop } from "@/components/visuals";
import { appPages } from "@/content";
import { appsLive } from "@/links";

const before = "ސިޓީ ";
const wrong = "ފޮނުވާށެވ";
const fix = "ފޮނުވާށެވެ";

const key = 70;

type Phase = "type" | "mark" | "suggest" | "pick" | "fixed";

const steps: [Phase, number][] = [
  ["mark", 500],
  ["suggest", 700],
  ["pick", 900],
  ["fixed", 350],
];

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

export function AppsInAction() {
  const [typed, setTyped] = useState(before.length + wrong.length);
  const [phase, setPhase] = useState<Phase>("suggest");
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setRunning(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    const play = async () => {
      while (!cancelled) {
        setTyped(0);
        setPhase("type");
        for (let i = 1; i <= before.length + wrong.length; i++) {
          await wait(key);
          if (cancelled) return;
          setTyped(i);
        }
        for (const [next, ms] of steps) {
          await wait(ms);
          if (cancelled) return;
          setPhase(next);
        }
        await wait(2200);
      }
    };
    play();
    return () => {
      cancelled = true;
    };
  }, [running]);

  const word = Math.max(0, typed - before.length);
  const open = phase === "suggest" || phase === "pick";

  return (
    <div ref={root}>
      <div className="relative isolate flex h-[22rem] items-center justify-center overflow-hidden rounded-2xl sm:h-[26rem]">
        <Backdrop tone="lagoon" />
        <div
          dir="rtl"
          lang="dv"
          aria-hidden="true"
          className="relative -mt-16 w-[16rem] rounded-xl bg-white px-6 py-4 font-thaana text-[24px] leading-[2] shadow-[0_0_0_0.5px_rgba(0,0,0,0.12),0_20px_50px_-20px_rgba(30,30,50,0.35)]"
        >
          {before.slice(0, typed)}
          {word > 0 && (
            <span className="relative">
              <span
                className={
                  phase === "fixed"
                    ? "fixed-word"
                    : phase === "type"
                      ? ""
                      : "spelling-error"
                }
              >
                {phase === "fixed" ? fix : wrong.slice(0, word)}
              </span>
              {open && (
                <span className="menu-in absolute start-0 top-full z-10 mt-4 flex w-max min-w-[10rem] flex-col rounded-xl bg-white p-1.5 text-[20px] leading-[1.9] shadow-[0_0_0_0.5px_rgba(0,0,0,0.12),0_12px_32px_-8px_rgba(30,30,50,0.3)]">
                  <span
                    className={`rounded-lg px-3 transition-colors duration-300 ${
                      phase === "pick" ? "bg-[#e7e3de]" : "bg-[#f5f3f1]"
                    }`}
                  >
                    {fix}
                  </span>
                  <span
                    dir="ltr"
                    className="px-3 pt-0.5 pb-1 text-start font-sans text-[13px] leading-[22px] text-[#777169]"
                  >
                    Ignore
                  </span>
                </span>
              )}
            </span>
          )}
          {running && <span className="caret" />}
        </div>
      </div>

      <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1">
        {appPages.map((app) => (
          <li key={app.id}>
            {appsLive ? (
              <Link
                href={`/apps/${app.id}`}
                className="app-link flex items-center gap-2.5 rounded-xl py-2 ps-2 pe-4 text-[15px] leading-[22px] tracking-[0.01em] text-[#59544f] transition-colors hover:bg-[#f5f3f1] hover:text-black"
              >
                <AppIcon icon={app.icon} logo={app.brand} small />
                {app.name}
              </Link>
            ) : (
              <span className="flex items-center gap-2.5 py-2 ps-2 pe-4 text-[15px] leading-[22px] tracking-[0.01em] text-[#59544f]">
                <AppIcon icon={app.icon} logo={app.brand} small />
                {app.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
