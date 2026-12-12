"use client";

import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "editor/ui/dropdown-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const docsSections: { title: string; pages: [string, string][] }[] = [
  {
    title: "Liyanawa",
    pages: [
      ["/docs", "Getting started"],
      ["/docs/install", "Install"],
      ["/docs/checking", "Fix mistakes"],
      ["/docs/dictionary", "Personal dictionary"],
      ["/docs/privacy", "Privacy and offline use"],
    ],
  },
  {
    title: "Liyanawa Editor",
    pages: [
      ["/docs/editor", "Overview"],
      ["/docs/editor/writing", "Writing mixed text"],
      ["/docs/editor/keyboard", "Thaana keyboard"],
      ["/docs/editor/templates", "Templates"],
      ["/docs/editor/export", "Files and export"],
    ],
  },
];

export const docsPages = docsSections.flatMap((section) => section.pages);

export function useDocsPath() {
  return (usePathname() ?? "/docs").replace(/(\.html)?\/?$/, "") || "/docs";
}

export function DocsNav() {
  const path = useDocsPath();
  const current = docsPages.find(([href]) => href === path) ?? docsPages[0];

  return (
    <>
      <div className="sticky top-16 z-20 -mx-5 border-b border-black/5 bg-[#fdfcfc]/90 px-5 py-2.5 backdrop-blur-md md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex h-10 w-full items-center justify-between rounded-xl border border-border bg-card px-4 text-[15px] outline-none data-[state=open]:bg-panel">
            {current[1]}
            <HugeiconsIcon
              icon={ArrowDown01Icon}
              strokeWidth={1.6}
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-[var(--radix-dropdown-menu-trigger-width)]"
          >
            {docsPages.map(([href, label]) => (
              <DropdownMenuItem key={href} asChild>
                <Link
                  href={href}
                  aria-current={href === path ? "page" : undefined}
                  className="aria-[current=page]:font-medium"
                >
                  {label}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <nav
        aria-label="Help"
        className="hidden space-y-8 md:sticky md:top-24 md:block md:self-start"
      >
        {docsSections.map((section) => (
          <div key={section.title}>
            <p className="px-3 text-[13px] text-[#777169]">{section.title}</p>
            <ul className="mt-2 space-y-0.5">
              {section.pages.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={href === path ? "page" : undefined}
                    className="block rounded-lg px-3 py-1.5 text-[14px] text-[#57534e] transition-colors hover:bg-[#f5f3f1] hover:text-black aria-[current=page]:bg-[#f5f3f1] aria-[current=page]:text-black"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}

export function DocsPager() {
  const path = useDocsPath();
  const index = docsPages.findIndex(([href]) => href === path);
  const prev = docsPages[index - 1];
  const next = docsPages[index + 1];

  return (
    <nav
      aria-label="More documentation"
      className="mt-16 grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev[0]}
          className="rounded-2xl bg-panel px-5 py-4 transition-colors hover:bg-panel-strong"
        >
          <span className="block text-[13px] text-muted-foreground">
            Previous
          </span>
          <span className="mt-0.5 block text-[16px]">{prev[1]}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next && (
        <Link
          href={next[0]}
          className="rounded-2xl bg-panel px-5 py-4 text-right transition-colors hover:bg-panel-strong"
        >
          <span className="block text-[13px] text-muted-foreground">Next</span>
          <span className="mt-0.5 block text-[16px]">{next[1]}</span>
        </Link>
      )}
    </nav>
  );
}
