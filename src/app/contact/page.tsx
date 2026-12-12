import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { LogoMark } from "@/components/logo";
import { AppIcon } from "@/components/surface-cards";
import type { Icon } from "@/content";

export const metadata: Metadata = {
  title: "Contact sales | Liyanawa",
  description:
    "Talk to the Liyanawa team about Liyanawa for teams, Enterprise or the API.",
  alternates: { canonical: "/contact" },
};

const points: [string, string][] = [
  [
    "M5 12.5l4 4L19 7",
    "Dhivehi and English checking for everyone in your organisation",
  ],
  [
    "M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z",
    "Spelling is checked on each computer, so documents stay with you",
  ],
  [
    "M4 7h16v12H4zM8 7V5h8v2",
    "Help with rolling it out to Word, browsers, Windows and Mac",
  ],
];

const apps: Icon[] = ["word", "browser", "windows", "mac"];

export default function Contact() {
  return (
    <div className="site grid min-h-dvh lg:grid-cols-2">
      <aside className="relative isolate order-2 flex flex-col overflow-hidden bg-[#1c1917] px-6 py-10 text-white sm:px-14 lg:order-1 lg:py-12">
        <div className="grain absolute inset-0 -z-10 opacity-40" />
        <Link
          href="/"
          aria-label="Liyanawa home"
          className="flex w-fit items-center gap-2 max-lg:hidden"
        >
          <LogoMark className="h-6 w-auto invert" />
          <span className="text-[19px] font-semibold tracking-[-0.03em]">
            Liyanawa
          </span>
        </Link>
        <div className="my-auto max-w-[34rem] lg:py-16">
          <h2 className="text-[28px] leading-[32px] font-light text-balance md:text-[32px] md:leading-[36px]">
            Dhivehi writing, checked across your whole organisation
          </h2>
          <ul className="mt-6 space-y-3">
            {points.map(([d, text]) => (
              <li
                key={text}
                className="flex items-start gap-3 text-[14px] leading-[21px] text-white/80"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0"
                >
                  <path
                    d={d}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {text}
              </li>
            ))}
          </ul>
          <div className="mt-12 border-t border-dashed border-white/20 pt-10">
            <div>
              <p className="text-[13px] leading-[18px] text-white/60">
                Works where your team writes
              </p>
              <div className="mt-5 flex gap-2 text-black">
                {apps.map((icon) => (
                  <AppIcon key={icon} icon={icon} small />
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>
      <main className="order-1 flex flex-col px-6 py-10 sm:px-14 lg:order-2 lg:py-12">
        <Link
          href="/"
          aria-label="Liyanawa home"
          className="flex w-fit items-center gap-2 lg:hidden"
        >
          <LogoMark className="h-6 w-auto" />
          <span className="text-[19px] font-semibold tracking-[-0.03em]">
            Liyanawa
          </span>
        </Link>
        <div className="mx-auto my-auto w-full max-w-[29rem] py-12 lg:py-16">
          <ContactForm />
        </div>
      </main>
    </div>
  );
}
