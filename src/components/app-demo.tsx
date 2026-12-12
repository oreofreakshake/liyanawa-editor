"use client";

import { MiniEditor } from "editor";
import { type CSSProperties, type ReactNode, useState } from "react";
import { getChecker } from "@/checker";
import {
  Browser,
  Notepad,
  PcWindow,
  thaana,
  WordWindow,
} from "@/components/showcase";
import { Backdrop } from "@/components/visuals";
import { type AppPage, demoTexts } from "@/content";

const frames: Record<
  AppPage["window"],
  { frame: (props: { children: ReactNode }) => ReactNode; text: string }
> = {
  word: { frame: WordWindow, text: demoTexts.editor },
  browser: { frame: Browser, text: demoTexts.browser },
  pc: { frame: PcWindow, text: demoTexts.notepad },
  notes: { frame: Notepad, text: demoTexts.notepad },
};

export function AppDemo({ app }: { app: AppPage }) {
  const [checker] = useState(getChecker);
  const { frame: Frame, text } = frames[app.window];
  return (
    <div
      style={{ "--d": "360ms" } as CSSProperties}
      className="rise relative isolate flex min-h-[26rem] flex-col justify-center overflow-hidden rounded-2xl px-3 py-10 sm:min-h-[32rem] sm:px-12 sm:py-14 md:px-20"
    >
      <Backdrop tone={app.tone} />
      <div className="frame-in relative">
        <Frame>
          <MiniEditor
            content={text}
            checker={checker}
            label={`${app.name} example`}
            className={`min-h-[7.5rem] ${thaana}`}
          />
        </Frame>
      </div>
    </div>
  );
}
