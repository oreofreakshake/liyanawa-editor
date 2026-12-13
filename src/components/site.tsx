import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { FaqList } from "@/components/faq-list";
import { buttonDark } from "@/components/pill";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export const display = "font-normal tracking-[-0.02em]";
export const heading =
  "text-[28px] leading-[32px] font-light tracking-normal text-balance md:text-[32px] md:leading-[36px]";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <SiteNav />
      <main className="px-2 sm:px-5 lg:px-10">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function Container({
  children,
  className = "",
  id,
  lines = true,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  lines?: boolean;
}) {
  return (
    <div
      id={id}
      className={`relative mx-auto max-w-[1244px] ${lines ? "border-x border-black/5" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <Container
      id={id}
      className={`scroll-mt-10 px-1.5 pt-24 pb-10 sm:px-8 md:pt-40 ${className}`}
    >
      <Reveal>{children}</Reveal>
    </Container>
  );
}

export function SectionTitle({
  title,
  text,
  more,
}: {
  title: string;
  text?: string;
  more?: string;
}) {
  return (
    <div className="grid gap-6 px-2 pb-10 sm:px-5 md:grid-cols-2 md:gap-12">
      <div>
        <h2 className={`${heading} max-w-[20ch]`}>{title}</h2>
        {more && (
          <Link href={more} className={`${buttonDark} mt-8`}>
            Learn more
          </Link>
        )}
      </div>
      {text && (
        <p className="text-[15px] leading-[22px] tracking-[0.01em] text-pretty md:-me-5 md:pt-1">
          {text}
        </p>
      )}
    </div>
  );
}

export function Hero({
  title,
  text,
  actions,
}: {
  title: ReactNode;
  text: string;
  actions: ReactNode;
}) {
  return (
    <Container lines={false} className="px-1.5 pt-16 pb-8 sm:px-8 md:pt-32">
      <div className="grid gap-6 px-2 sm:px-5 md:grid-cols-2 md:items-end md:gap-12">
        <h1
          style={{ "--d": "0ms" } as CSSProperties}
          className={`rise text-[36px] leading-[40px] md:text-[44px] md:leading-[48px] ${display}`}
        >
          {title}
        </h1>
        <p
          style={{ "--d": "120ms" } as CSSProperties}
          className="rise text-[15px] leading-[22px] tracking-[0.01em] text-pretty md:-me-5"
        >
          {text}
        </p>
      </div>
      <div
        style={{ "--d": "240ms" } as CSSProperties}
        className="rise mt-8 flex flex-wrap gap-2 px-2 sm:px-5"
      >
        {actions}
      </div>
    </Container>
  );
}

export function Card({
  title,
  text,
  visual,
  visualClass = "h-[22rem] md:h-[26rem]",
}: {
  title: string;
  text: string;
  visual?: ReactNode;
  visualClass?: string;
}) {
  return (
    <div className="row-span-3 grid grid-rows-subgrid gap-0 overflow-hidden rounded-2xl bg-[#f5f3f1]">
      <div className={`flex items-center justify-center ${visualClass}`}>
        {visual}
      </div>
      <h3 className="px-5 pt-4 text-[17px] leading-[25px] tracking-[0.01em]">
        {title}
      </h3>
      <p className="px-5 pt-1 pb-5 text-[15px] leading-[22px] tracking-[0.01em] text-[#777169] text-pretty">
        {text}
      </p>
    </div>
  );
}

export function Faq({
  items,
  className = "pb-32 md:pb-40",
}: {
  items: [string, string][];
  className?: string;
}) {
  return (
    <Section id="faq" className={className}>
      <div className="grid gap-8 px-2 sm:px-5 md:grid-cols-[1fr_2fr] md:gap-12">
        <h2 className={heading}>FAQs</h2>
        <FaqList items={items} />
      </div>
    </Section>
  );
}
