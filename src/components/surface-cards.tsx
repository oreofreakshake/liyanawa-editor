"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useState } from "react";
import { type Brand, BrandLogo, brandColors } from "@/components/brand-logos";
import { buttonDark, buttonLight } from "@/components/pill";
import { Backdrop, type Tone } from "@/components/visuals";
import type { Icon, Surface } from "@/content";
import { links } from "@/links";

type Browser = { name: string; brand: Brand; desktop: boolean };

const browsers: [RegExp, string, Brand][] = [
  [/\bEdg(iOS|A)?\//, "Edge", "edge"],
  [/\bOPR\//, "Opera", "opera"],
  [/\bSamsungBrowser\//, "Samsung Internet", "samsung"],
  [/\b(Firefox|FxiOS)\//, "Firefox", "firefox"],
  [/\b(Chrome|CriOS)\//, "Chrome", "chrome"],
  [/\bSafari\//, "Safari", "safari"],
];

function useBrowser() {
  const [browser, setBrowser] = useState<Browser | null>(null);
  useEffect(() => {
    const agent = navigator.userAgent;
    const desktop = !/Mobi|Android|iPhone|iPad/.test(agent);
    if ("brave" in navigator) {
      setBrowser({ name: "Brave", brand: "brave", desktop });
      return;
    }
    const match = browsers.find(([pattern]) => pattern.test(agent));
    setBrowser(match ? { name: match[1], brand: match[2], desktop } : null);
  }, []);
  return browser;
}

const icons: Record<Icon, { d: string; tone: Tone }> = {
  word: {
    d: "M7 3h7l4 4v14H7zM14 3v4h4M9.5 12h6M9.5 15h6M9.5 18h4",
    tone: "lagoon",
  },
  browser: {
    d: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 9h18M6 7h.01M8.5 7h.01",
    tone: "sunset",
  },
  windows: {
    d: "M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM9 20h6M12 16v4",
    tone: "reef",
  },
  mac: {
    d: "M6 5h12a1 1 0 0 1 1 1v9H5V6a1 1 0 0 1 1-1zM3 18h18l-1.5-3h-15z",
    tone: "dusk",
  },
  web: {
    d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    tone: "sand",
  },
};

const brands: Partial<Record<Icon, Brand>> = {
  word: "word",
  browser: "chrome",
  windows: "windows",
  mac: "apple",
};

export function AppIcon({
  icon,
  small,
  logo,
}: {
  icon: Icon;
  small?: boolean;
  logo?: Brand;
}) {
  const brand = logo ?? brands[icon];
  return (
    <span
      className={`flex shrink-0 items-center justify-center bg-white ${
        small
          ? "size-8 rounded-lg shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]"
          : "size-16 rounded-2xl"
      }`}
      style={
        brand ? ({ "--brand": brandColors[brand] } as CSSProperties) : undefined
      }
    >
      {brand ? (
        <BrandLogo
          brand={brand}
          className={`brand-icon ${small ? "size-[18px]" : "size-8"}`}
        />
      ) : (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={small ? "size-4" : "size-7"}
        >
          <path
            d={icons[icon].d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}

export function SurfaceCards({ items: list }: { items: Surface[] }) {
  const browser = useBrowser();
  const store =
    browser?.desktop && (browser.brand === "chrome" || browser.brand === "edge")
      ? browser
      : null;
  const items = list.map((item) => {
    if (item.icon === "web" && browser) {
      return { ...item, name: `In ${browser.name}`, logo: browser.brand };
    }
    if (item.icon === "browser" && store) {
      const edge = store.brand === "edge" && item.edge;
      return {
        ...item,
        name: store.name,
        logo: store.brand,
        actions: edge ? [edge.action] : item.actions,
        also: edge ? edge.also : item.also,
      };
    }
    return { ...item, logo: undefined };
  });
  return (
    <div
      className={`grid gap-3 sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
    >
      {items.map((item) => (
        <div
          key={item.icon}
          className="tint-card relative isolate row-span-5 grid min-w-0 grid-rows-subgrid gap-0 overflow-hidden rounded-2xl bg-[#f5f3f1]"
        >
          <span className="tint absolute inset-x-0 top-0 -z-20 h-[12rem]">
            <Backdrop tone={icons[item.icon].tone} />
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[11rem] bottom-0 -z-10 rounded-t-2xl bg-[#f5f3f1]"
          />
          <div className="flex h-[11rem] items-center justify-center">
            <AppIcon icon={item.icon} logo={item.logo} />
          </div>
          <h3 className="px-5 pt-4 text-[17px] leading-[25px] tracking-[0.01em]">
            {item.name}
          </h3>
          <p className="px-5 pt-1 text-[15px] leading-[22px] tracking-[0.01em] text-[#777169] text-pretty">
            {item.text}
          </p>
          <div className="self-end px-5 pt-6">
            {item.actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className={`${buttonDark} w-full`}
              >
                {action.label}
              </Link>
            ))}
          </div>
          <p className="px-5 pt-3 pb-5 text-[13px] leading-[18px] text-[#a8a29e]">
            {item.needs}
            {item.also && (
              <>
                {". "}
                <Link
                  href={item.also.href}
                  className="text-black underline underline-offset-2 hover:text-[#777169]"
                >
                  {item.also.label}
                </Link>
              </>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}

export function DownloadButtons() {
  const [mac, setMac] = useState(false);
  useEffect(() => setMac(/Mac/.test(navigator.userAgent)), []);
  return (
    <>
      <Link href={mac ? links.mac : links.windows} className={buttonDark}>
        {mac ? "Download for Mac" : "Download for Windows"}
      </Link>
      <Link href="/write" className={buttonLight}>
        Open the editor
      </Link>
    </>
  );
}
