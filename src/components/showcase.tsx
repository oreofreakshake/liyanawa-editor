"use client";

import { MiniEditor } from "editor";
import { type CSSProperties, type ReactNode, useState } from "react";
import { getChecker } from "@/checker";
import { LogoMark } from "@/components/logo";
import { Backdrop, type Tone } from "@/components/visuals";
import { demoTexts } from "@/content";

type Tab = keyof typeof demoTexts;

const tabs: { id: Tab; label: string; tone: Tone }[] = [
  { id: "browser", label: "Browser", tone: "lagoon" },
  { id: "editor", label: "Editor", tone: "sunset" },
  { id: "notepad", label: "Notepad", tone: "reef" },
];

const hint = "Click an underlined word to fix it.";

export const thaana =
  "font-thaana text-[clamp(1.0625rem,1.9vw,1.3125rem)] leading-[2] outline-none";

function Lights() {
  return (
    <span className="flex shrink-0 gap-2">
      <span className="size-3 rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
      <span className="size-3 rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
      <span className="size-3 rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
    </span>
  );
}

function Icon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`size-4 shrink-0 text-[#8a8a8e] ${className}`}
    >
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Window({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      dir="ltr"
      className={`overflow-hidden rounded-[12px] bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.18),0_1px_1px_rgba(0,0,0,0.04),0_30px_70px_-20px_rgba(30,30,50,0.35)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Browser({ children }: { children: ReactNode }) {
  return (
    <Window>
      <div className="flex h-12 items-center gap-4 border-b border-black/[0.07] bg-[#f6f6f6] px-4">
        <Lights />
        <span className="flex gap-3 max-sm:hidden">
          <Icon d="M12 5l-5 5 5 5" />
          <Icon d="M8 5l5 5-5 5" className="opacity-50" />
        </span>
        <span className="mx-auto flex h-7 w-full max-w-[22rem] items-center justify-center gap-1.5 rounded-md bg-black/[0.05] text-[12px] text-[#4a4a4f]">
          <Icon
            d="M6.5 9V7a3.5 3.5 0 0 1 7 0v2M5.5 9h9v6.5h-9z"
            className="size-3"
          />
          mail.example.com
        </span>
        <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]">
          <LogoMark className="h-3.5 w-auto" />
        </span>
      </div>
      <div className="grid sm:grid-cols-[10rem_1fr]">
        <div className="border-e border-black/[0.06] bg-[#fafafa] p-3 text-[12px] text-[#4a4a4f] max-sm:hidden">
          <span className="flex h-8 items-center rounded-lg bg-[#e8f0fe] px-3 text-[#1a1a1a]">
            Inbox
          </span>
          <span className="flex h-8 items-center px-3">Sent</span>
          <span className="flex h-8 items-center px-3">Drafts</span>
        </div>
        <div>
          <div className="space-y-2 border-b border-black/[0.06] px-6 py-4 text-[12px] text-[#6e6e73]">
            <p className="text-[13px] font-medium text-[#1a1a1a]">
              New message
            </p>
            <p>To&nbsp;&nbsp;hr@example.mv</p>
            <p>Subject&nbsp;&nbsp;Agenda</p>
          </div>
          <div dir="rtl" lang="dv" className="px-6 py-5 sm:px-8">
            {children}
          </div>
        </div>
      </div>
    </Window>
  );
}

export function EditorWindow({ children }: { children: ReactNode }) {
  return (
    <Window>
      <div className="relative flex h-12 items-center border-b border-black/[0.07] bg-[#f6f6f6] px-4">
        <Lights />
        <span className="absolute inset-x-0 text-center text-[13px] font-medium text-[#3a3a3c]">
          Letter.liy
        </span>
      </div>
      <div className="flex h-10 items-center gap-1 border-b border-black/[0.06] bg-white px-4 text-[13px] text-[#3a3a3c]">
        <span className="rounded-md px-2 py-1 font-semibold">B</span>
        <span className="rounded-md px-2 py-1 italic">I</span>
        <span className="rounded-md px-2 py-1 underline">U</span>
        <span className="mx-2 h-4 w-px bg-black/10" />
        <Icon d="M4 6h12M8 10h8M4 14h12" />
        <span className="ms-auto flex items-center gap-1.5 rounded-full bg-[#f5f3f1] px-2.5 py-1 text-[12px]">
          <LogoMark className="h-3 w-auto" />
          Thaana
        </span>
      </div>
      <div className="bg-[#f2f2f4] px-4 pt-6 sm:px-12">
        <div
          dir="rtl"
          lang="dv"
          className="mx-auto max-w-[36rem] rounded-t-md bg-white px-8 pt-8 pb-4 shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.05)] sm:px-12"
        >
          {children}
        </div>
      </div>
    </Window>
  );
}

export function Notepad({ children }: { children: ReactNode }) {
  return (
    <Window>
      <div className="grid sm:grid-cols-[11rem_1fr]">
        <div className="bg-[#f2f1f0] max-sm:hidden">
          <div className="flex h-12 items-center px-4">
            <Lights />
          </div>
          <div className="space-y-1 px-2 pb-4 text-[12px]">
            <div className="rounded-lg bg-[#fdd65c]/70 px-3 py-2">
              <p className="font-medium">Meeting notes</p>
              <p className="text-[#6e6e73]">Today</p>
            </div>
            <div className="px-3 py-2">
              <p className="font-medium">Shopping</p>
              <p className="text-[#6e6e73]">Yesterday</p>
            </div>
            <div className="px-3 py-2">
              <p className="font-medium">Ideas</p>
              <p className="text-[#6e6e73]">Monday</p>
            </div>
          </div>
        </div>
        <div className="border-black/[0.06] sm:border-s">
          <div className="flex h-12 items-center gap-4 px-5 text-[#8a8a8e]">
            <span className="sm:hidden">
              <Lights />
            </span>
            <span className="ms-auto flex gap-4">
              <Icon d="M4 6h12M4 10h12M4 14h8" />
              <Icon d="M10 4v12M4 10h12" />
            </span>
          </div>
          <p className="px-6 text-center text-[11px] text-[#8a8a8e] sm:px-10">
            10 December 2026
          </p>
          <div dir="rtl" lang="dv" className="px-6 pt-3 pb-6 sm:px-10">
            {children}
          </div>
        </div>
      </div>
    </Window>
  );
}

export function WordWindow({ children }: { children: ReactNode }) {
  return (
    <Window>
      <div className="relative flex h-11 items-center bg-[#f3f2f1] px-4">
        <Lights />
        <span className="absolute inset-x-0 text-center text-[13px] font-medium text-[#3a3a3c]">
          Letter.docx
        </span>
      </div>
      <div className="flex h-9 items-center gap-5 border-b border-black/[0.07] bg-[#f3f2f1] px-4 text-[12px] text-[#4a4a4f]">
        <span className="border-b-2 border-[#2f7fb5] pb-1.5 pt-2 text-[#1a1a1a]">
          Home
        </span>
        <span>Insert</span>
        <span>Layout</span>
        <span className="max-sm:hidden">Review</span>
        <span className="ms-auto flex items-center gap-1.5 rounded-md bg-white px-2 py-1 text-[#1a1a1a] shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]">
          <LogoMark className="h-3 w-auto" />
          Liyanawa
        </span>
      </div>
      <div className="grid bg-[#eeedec] md:grid-cols-[1fr_13rem]">
        <div className="px-4 pt-6 sm:px-10">
          <div
            dir="rtl"
            lang="dv"
            className="mx-auto max-w-[34rem] rounded-t-sm bg-white px-8 pt-8 pb-4 shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.05)] sm:px-12"
          >
            {children}
          </div>
        </div>
        <div className="border-s border-black/[0.07] bg-white p-4 text-[12px] max-md:hidden">
          <p className="flex items-center gap-2 text-[13px] font-medium">
            <LogoMark className="h-3.5 w-auto" />
            Liyanawa
          </p>
          <p className="mt-4 text-[#6e6e73]">Spelling</p>
          <div className="mt-2 rounded-lg bg-[#f5f3f1] p-3">
            <p dir="rtl" lang="dv" className="font-thaana text-[15px]">
              <span className="text-[#a8a29e] line-through">ޝުކުރިއްޔ</span> ޝުކުރިއްޔާ
            </p>
            <p className="mt-2 text-[#6e6e73]">Missing fili</p>
          </div>
          <p className="mt-4 text-[#6e6e73]">Grammar</p>
          <div className="mt-2 rounded-lg bg-[#f5f3f1] p-3 text-[#6e6e73]">
            Unfinished sentence ending
          </div>
        </div>
      </div>
    </Window>
  );
}

export function PcWindow({ children }: { children: ReactNode }) {
  return (
    <Window className="rounded-[8px]">
      <div className="flex h-10 items-center bg-[#f3f3f3] ps-4 text-[12px] text-[#1a1a1a]">
        <span className="flex items-center gap-2">
          <span className="size-3.5 rounded-sm bg-[#2f7fb5]/80" />
          Notes.txt - Notepad
        </span>
        <span className="ms-auto flex h-full text-[#4a4a4f]">
          <span className="flex w-11 items-center justify-center">
            <Icon d="M5 10h10" className="size-3.5" />
          </span>
          <span className="flex w-11 items-center justify-center">
            <Icon d="M5.5 5.5h9v9h-9z" className="size-3.5" />
          </span>
          <span className="flex w-11 items-center justify-center">
            <Icon d="M5.5 5.5l9 9M14.5 5.5l-9 9" className="size-3.5" />
          </span>
        </span>
      </div>
      <div className="flex h-8 items-center gap-4 border-b border-black/[0.07] px-4 text-[12px] text-[#4a4a4f]">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
      </div>
      <div dir="rtl" lang="dv" className="px-6 pt-5 pb-8 sm:px-10">
        {children}
      </div>
    </Window>
  );
}

const windows: Record<Tab, (props: { children: ReactNode }) => ReactNode> = {
  browser: Browser,
  editor: EditorWindow,
  notepad: Notepad,
};

export function Showcase() {
  const [checker] = useState(getChecker);
  const [tab, setTab] = useState<Tab>("browser");
  const AppWindow = windows[tab];
  const index = tabs.findIndex((t) => t.id === tab);

  return (
    <div
      id="checker"
      style={{ "--d": "360ms" } as CSSProperties}
      className="rise scroll-mt-24 rounded-2xl bg-[#f5f3f1] p-1.5"
    >
      <div role="tablist" className="relative grid grid-cols-3">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/3 rounded-[10px] bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.125),0_1px_1px_rgba(0,0,0,0.04),0_2px_4px_rgba(0,0,0,0.04)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
          style={{ transform: `translateX(${index * 100}%)` }}
        />
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => {
              setTab(id);
            }}
            className={`relative flex h-11 items-center justify-center rounded-[10px] px-2 text-[15px] sm:text-[18px] ${
              tab === id ? "" : "text-[#57534e] hover:text-black"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="relative mt-1.5 flex min-h-[27rem] flex-col justify-center overflow-hidden rounded-xl px-3 py-10 sm:min-h-[32rem] sm:px-12 sm:py-14 md:px-20">
        {tabs.map(({ id, tone }) => (
          <Backdrop
            key={id}
            tone={tone}
            className="transition-opacity duration-700"
            style={{ opacity: tab === id ? 1 : 0 }}
          />
        ))}
        <div key={tab} className="frame-in relative">
          <AppWindow>
            <MiniEditor
              key={tab}
              content={demoTexts[tab]}
              checker={checker}
              label={hint}
              className={`min-h-[7.5rem] ${thaana}`}
            />
          </AppWindow>
        </div>
      </div>
    </div>
  );
}
