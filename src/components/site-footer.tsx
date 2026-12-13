import Link from "next/link";
import { Wordmark } from "@/components/logo";
import { appsLive, links } from "@/links";

const groups: [string, [string, string][]][] = [
  [
    "Liyanawa",
    [
      ["Spelling", "/#features"],
      ["Grammar", "/#features"],
      ["Clarity and tone", "/#tools"],
      ["Rewrites", "/#tools"],
      ["Translation", "/#tools"],
      ["Personal dictionary", "/docs/dictionary"],
      ["Enterprise and API", "/teams"],
    ],
  ],
  [
    "Liyanawa Editor",
    [
      ["Open in browser", "/write"],
      ["Windows app", links.editorWindows],
      ["Mac app", links.editorMac],
      ["Templates", "/docs/editor/templates"],
      ["Thaana keyboard", "/docs/editor/keyboard"],
      ["Source code", links.editorSource],
    ],
  ],
  [
    "Get Liyanawa",
    [
      ["Microsoft Word", "/apps/word"],
      ["Chrome", "/apps/chrome"],
      ["Edge", "/apps/edge"],
      ["Windows", "/apps/windows"],
      ["macOS", "/apps/mac"],
    ],
  ],
  [
    "Resources",
    [
      ["Help centre", "/docs"],
      ["Install", "/docs/install"],
      ["Fix mistakes", "/docs/checking"],
      ["Privacy and offline use", "/docs/privacy"],
      ["Editor help", "/docs/editor"],
    ],
  ],
  [
    "Company",
    [
      ["Company", links.stoneOcean],
      ["Contact", links.contact],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  ],
];

const link =
  "-mx-1.5 block w-fit rounded px-1.5 py-[3.5px] text-[14px] leading-[21px] font-medium tracking-[0.01em] transition-colors";

export function SiteFooter() {
  return (
    <footer className="site px-2 sm:px-5 lg:px-10">
      <div className="mx-auto grid max-w-[1244px] gap-y-16 border-x border-t border-black/5 px-3.5 py-[120px] sm:px-[52px] lg:grid-cols-4 lg:gap-x-3">
        <Link
          href="/"
          aria-label="Liyanawa"
          className="-m-2 w-fit self-start rounded p-2 transition-colors hover:text-[#777169]"
        >
          <Wordmark size="text-[19px]" />
        </Link>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 lg:col-span-3">
          {groups.map(([title, items]) => (
            <li key={title}>
              <p className="py-[5px] text-[13px] leading-[18px] font-medium tracking-[0.01em] text-[#777169]">
                {title}
              </p>
              <ul className="mt-0.5">
                {items.map(([label, href]) => (
                  <li key={label}>
                    {!appsLive && href.startsWith("/apps/") ? (
                      <span className={`${link} text-[#a8a29e]`}>{label}</span>
                    ) : (
                      <Link
                        href={href}
                        className={`${link} hover:text-[#777169]`}
                      >
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
