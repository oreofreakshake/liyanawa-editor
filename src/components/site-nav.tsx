"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { type Brand, BrandLogo, brandColors } from "@/components/brand-logos";
import { LogoMark } from "@/components/logo";
import { pillDark } from "@/components/pill";
import { Backdrop, type Tone } from "@/components/visuals";
import { links } from "@/links";

const glyphs = {
  word: "M7 3h7l4 4v14H7zM14 3v4h4M9.5 12h6M9.5 15h6M9.5 18h4",
  browser:
    "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 9h18M6 7h.01M8.5 7h.01",
  windows:
    "M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM9 20h6M12 16v4",
  mac: "M6 5h12a1 1 0 0 1 1 1v9H5V6a1 1 0 0 1 1-1zM3 18h18l-1.5-3h-15z",
  download: "M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14",
  install: "M4 8h16v11H4zM7 8l2-4h6l2 4M9.5 13h5",
  check: "M5 12.5l4 4L19 7",
  book: "M6 4h11a1 1 0 0 1 1 1v15H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM5 18a2 2 0 0 1 2-2h11",
  shield: "M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z",
  pen: "M15 5l4 4L9 19H5v-4zM13 7l4 4",
};

type Glyph = keyof typeof glyphs;
type Item = [string, string];
type Entry = { label: string; href: string; glyph: Glyph | Brand };
type Tile = {
  label: string;
  href: string;
  tone: Tone;
  note?: string;
  art?: "apps" | "editor";
};
type Menu = {
  id: string;
  label: string;
  tiles: Tile[];
  title?: string;
  entries?: Entry[];
  footer?: Item[];
};

const menus: Menu[] = [
  {
    id: "products",
    label: "Products",
    tiles: [
      {
        label: "Liyanawa",
        href: "/",
        tone: "lagoon",
        note: "Works in every app you write in",
        art: "apps",
      },
      {
        label: "Liyanawa Editor",
        href: "/editor",
        tone: "sunset",
        note: "Free and open source",
        art: "editor",
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    tiles: [{ label: "Help centre", href: "/docs", tone: "dusk" }],
    title: "Help",
    entries: [
      { label: "Install", href: "/docs/install", glyph: "install" },
      { label: "Fix mistakes", href: "/docs/checking", glyph: "check" },
      { label: "Personal dictionary", href: "/docs/dictionary", glyph: "book" },
      {
        label: "Privacy and offline use",
        href: "/docs/privacy",
        glyph: "shield",
      },
      { label: "Editor help", href: "/docs/editor", glyph: "pen" },
    ],
    footer: [
      ["Company", links.stoneOcean],
      ["Contact", links.contact],
    ],
  },
];

const plain: Item[] = [];

const item =
  "relative inline-flex h-9 items-center rounded-full px-3 text-[15px]";

const ease = "cubic-bezier(0.2, 0.7, 0.2, 1)";

function Logo() {
  return (
    <Link
      href="/"
      aria-label="Liyanawa home"
      className="-mx-2 flex h-9 items-center gap-2 rounded-full px-2"
    >
      <LogoMark className="h-6 w-auto" />
      <span className="text-[19px] font-semibold tracking-[-0.03em]">
        Liyanawa
      </span>
    </Link>
  );
}

function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={onClick}
      className="flex size-9 items-center justify-center rounded-full hover:bg-[#f5f3f1] md:hidden"
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
        <path
          d={open ? "M5 5l10 10M15 5 5 15" : "M3 7h14M3 13h14"}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-4 ${className}`}
    >
      <path
        d="M3.5 8h9M8.5 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Icon({ glyph }: { glyph: Glyph | Brand }) {
  const brand = glyph in brandColors ? (glyph as Brand) : null;
  return (
    <span
      className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)] transition-transform duration-200 group-hover:scale-105"
      style={brand ? { color: brandColors[brand] } : undefined}
    >
      {brand ? (
        <BrandLogo brand={brand} className="size-[18px]" />
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
          <path
            d={glyphs[glyph as Glyph]}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}

const marquee: Brand[] = ["word", "chrome", "edge", "windows", "apple"];

function AppsArt() {
  return (
    <div className="marquee-mask -mx-4 overflow-hidden">
      <div className="marquee flex w-max">
        {[0, 1].map((round) =>
          marquee.map((brand) => (
            <span
              key={`${round}-${brand}`}
              aria-hidden={round === 1}
              className="me-2.5 flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)]"
              style={{ color: brandColors[brand] }}
            >
              <BrandLogo brand={brand} className="size-6" />
            </span>
          )),
        )}
      </div>
    </div>
  );
}

function EditorArt() {
  return (
    <div
      dir="rtl"
      lang="dv"
      className="mx-auto w-[10.5rem] rounded-t-lg bg-white px-4 pt-3 pb-5 text-black shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
    >
      <p className="font-thaana text-[13px] leading-[1.9]">
        ސިޓީ{" "}
        <span className="underline decoration-[#e5484d] decoration-wavy decoration-1 underline-offset-4">
          ފޮނުވާށެވ
        </span>
      </p>
      <div className="mt-2 space-y-1.5">
        <div className="h-1.5 w-full rounded-full bg-[#ebe8e4]" />
        <div className="h-1.5 w-3/4 rounded-full bg-[#ebe8e4]" />
      </div>
    </div>
  );
}

function TileLink({ tile, tall }: { tile: Tile; tall: boolean }) {
  const big = Boolean(tile.art);
  return (
    <Link
      href={tile.href}
      className={`group relative isolate flex flex-col overflow-hidden rounded-xl p-4 text-white ${
        big ? "h-[15rem]" : tall ? "h-full min-h-[13rem]" : "h-[6.25rem]"
      }`}
    >
      <Backdrop
        tone={tile.tone}
        className="-z-10 transition-transform duration-700 group-hover:scale-110"
      />
      {tile.art && (
        <div className="my-auto">
          {tile.art === "apps" ? <AppsArt /> : <EditorArt />}
        </div>
      )}
      <span className="mt-auto flex w-full items-end justify-between gap-3">
        <span>
          <span className="block text-[16px] leading-[22px]">{tile.label}</span>
          {tile.note && (
            <span className="block text-[13px] leading-[18px] text-white/75">
              {tile.note}
            </span>
          )}
        </span>
        <Arrow className="mb-0.5 shrink-0 -translate-x-1 opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
      </span>
    </Link>
  );
}

function Panel({ menu }: { menu: Menu }) {
  if (!menu.entries) {
    return (
      <div className="grid w-max grid-cols-[17rem_17rem] gap-2 p-2">
        {menu.tiles.map((tile) => (
          <TileLink key={tile.label} tile={tile} tall={false} />
        ))}
      </div>
    );
  }
  const tall = menu.tiles.length === 1;
  return (
    <div className="w-max">
      <div className="grid grid-cols-[13.5rem_14.5rem] gap-4 p-3">
        <div className="grid gap-2">
          {menu.tiles.map((tile) => (
            <TileLink key={tile.label} tile={tile} tall={tall} />
          ))}
        </div>
        <div className="py-2">
          <p className="px-2 text-[13px] leading-[18px] text-[#777169]">
            {menu.title}
          </p>
          <ul className="mt-2">
            {menu.entries.map((entry) => (
              <li key={entry.label}>
                <Link
                  href={entry.href}
                  className="group flex h-10 items-center gap-3 rounded-lg px-2 text-[14px] whitespace-nowrap transition-colors hover:bg-[#f5f3f1]"
                >
                  <Icon glyph={entry.glyph} />
                  {entry.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {menu.footer && (
        <div className="flex gap-1 border-t border-black/5 bg-[#fbfaf9] px-3 py-2">
          {menu.footer.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="group flex h-8 items-center gap-1.5 rounded-lg px-2 text-[13px] text-[#57534e] transition-colors hover:bg-[#f5f3f1] hover:text-black"
            >
              {label}
              <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <div className="site menu-in fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-black/5 bg-[#fdfcfc] px-5 pt-2 pb-10 md:hidden">
      {menus.map((menu) => (
        <div key={menu.id} className="border-b border-black/5">
          <button
            type="button"
            aria-expanded={open.includes(menu.id)}
            aria-controls={`mobile-${menu.id}`}
            onClick={() =>
              setOpen((ids) =>
                ids.includes(menu.id)
                  ? ids.filter((id) => id !== menu.id)
                  : [...ids, menu.id],
              )
            }
            className="flex h-14 w-full cursor-pointer items-center justify-between text-[18px]"
          >
            {menu.label}
            <svg
              viewBox="0 0 12 12"
              aria-hidden="true"
              className={`size-3 transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                open.includes(menu.id) ? "rotate-180" : ""
              }`}
            >
              <path
                d="m3 4.5 3 3 3-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div
            id={`mobile-${menu.id}`}
            inert={!open.includes(menu.id)}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
              open.includes(menu.id)
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="space-y-2 pb-6">
                <div className="grid grid-cols-2 gap-2">
                  {menu.tiles.map((tile) => (
                    <TileLink key={tile.label} tile={tile} tall={false} />
                  ))}
                </div>
                <ul>
                  {[
                    ...(menu.entries ?? []),
                    ...(menu.footer ?? []).map(([label, href]) => ({
                      label,
                      href,
                      glyph: null,
                    })),
                  ].map((entry) => (
                    <li key={entry.label}>
                      <Link
                        href={entry.href}
                        onClick={onClose}
                        className="group flex h-11 items-center gap-3 text-[15px]"
                      >
                        {entry.glyph && <Icon glyph={entry.glyph} />}
                        {entry.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
      {plain.map(([label, href]) => (
        <Link
          key={label}
          href={href}
          onClick={onClose}
          className="flex h-14 items-center border-b border-black/5 text-[18px]"
        >
          {label}
        </Link>
      ))}
      <div className="mt-8 grid">
        <Link href={links.waitlist} className={pillDark}>
          Join the waitlist
        </Link>
      </div>
    </div>
  );
}

type Phase = "top" | "bar";
type Rect = { x: number; w: number };
type Box = { x: number; w: number; h: number; morph: boolean };

export function SiteNav() {
  const [phase, setPhase] = useState<Phase>("top");
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [hover, setHover] = useState<Rect | null>(null);
  const [anchor, setAnchor] = useState<Rect | null>(null);
  const [box, setBox] = useState<Box | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const nav = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    const update = () => {
      const y = window.scrollY;
      setPhase(y < 72 ? "top" : "bar");
      if (y >= 72) setOpen(null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  useEffect(() => {
    if (!pathname) return;
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      setMobile(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useLayoutEffect(() => {
    const node = content.current;
    if (!open || !node || !anchor) {
      setBox(null);
      return;
    }
    const measure = () => {
      const w = node.offsetWidth;
      const h = node.offsetHeight;
      const limit = (nav.current?.clientWidth ?? w) - w - 8;
      const start = anchor.x + (list.current?.offsetLeft ?? 0) - 12;
      const x = Math.max(8, Math.min(start, limit));
      setBox((prev) => ({ x, w, h, morph: prev !== null }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [open, anchor]);

  const rect = (el: HTMLElement): Rect => ({
    x: el.offsetLeft,
    w: el.offsetWidth,
  });

  const show = (id: string, from: HTMLElement) => {
    clearTimeout(timer.current);
    setAnchor(rect(from));
    setOpen(id);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 150);
  };

  const active = menus.find((menu) => menu.id === open);
  const pill = hover ?? (open ? anchor : null);
  const bar = phase === "bar" || (mobile && phase !== "top");
  const motion = `${ease} 320ms`;

  return (
    <>
      <header className="site relative z-30 px-2 sm:px-5 lg:px-10">
        <nav
          ref={nav}
          className="relative mx-auto flex h-16 max-w-[1244px] items-center px-3.5 sm:px-[52px]"
          onMouseLeave={hide}
        >
          <Logo />
          <ul
            ref={list}
            className="relative ms-6 flex items-center gap-1 max-md:hidden"
            onMouseLeave={() => setHover(null)}
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-9 rounded-full bg-[#f5f3f1]"
              style={{
                width: pill?.w ?? 0,
                transform: `translateX(${pill?.x ?? 0}px)`,
                opacity: pill ? 1 : 0,
                transition: pill
                  ? `transform ${motion}, width ${motion}, opacity 150ms`
                  : "opacity 150ms",
              }}
            />
            {menus.map((menu) => (
              <li key={menu.id}>
                <button
                  type="button"
                  aria-expanded={open === menu.id}
                  aria-controls="site-menu"
                  onMouseEnter={(event) => {
                    setHover(rect(event.currentTarget));
                    show(menu.id, event.currentTarget);
                  }}
                  onClick={(event) => {
                    if (open === menu.id) setOpen(null);
                    else show(menu.id, event.currentTarget);
                  }}
                  className={item}
                >
                  {menu.label}
                  <svg
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                    className={`ms-1 size-2.5 text-[#777169] transition-transform duration-300 ${
                      open === menu.id ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      d="m3 4.5 3 3 3-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
            ))}
            {plain.map(([label, href]) => (
              <li key={label}>
                <Link
                  href={href}
                  onMouseEnter={(event) => {
                    setHover(rect(event.currentTarget));
                    hide();
                  }}
                  className={item}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="ms-auto flex items-center gap-2">
            <Link href={links.waitlist} className={`${pillDark} max-md:hidden`}>
              Join the waitlist
            </Link>
            <MenuButton open={mobile} onClick={() => setMobile(!mobile)} />
          </div>
          {active && (
            <div
              id="site-menu"
              className="menu-in absolute top-14 left-0 pt-2 max-md:hidden"
              style={{
                transform: `translateX(${box?.x ?? 0}px)`,
                transition: box?.morph ? `transform ${motion}` : undefined,
                visibility: box ? "visible" : "hidden",
              }}
            >
              <div
                className="relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
                style={{
                  width: box?.w,
                  height: box?.h,
                  transition: box?.morph
                    ? `width ${motion}, height ${motion}`
                    : undefined,
                }}
              >
                <div
                  ref={content}
                  key={active.id}
                  className="menu-fade absolute top-0 left-0"
                >
                  <Panel menu={active} />
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>

      <div
        aria-hidden={!bar}
        inert={!bar}
        className={`site fixed inset-x-0 top-0 z-30 h-16 bg-white px-2 transition-transform sm:px-5 lg:px-10 duration-300 ease-in-out ${
          bar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-black/[0.08]" />
        <div className="mx-auto flex h-full max-w-[1244px] items-center px-3.5 sm:px-[52px]">
          <Logo />
          <div className="ms-auto flex items-center gap-2">
            <Link href={links.waitlist} className={`${pillDark} max-md:hidden`}>
              Join the waitlist
            </Link>
            <MenuButton open={mobile} onClick={() => setMobile(!mobile)} />
          </div>
        </div>
      </div>

      {mobile && <MobileMenu onClose={() => setMobile(false)} />}
    </>
  );
}
