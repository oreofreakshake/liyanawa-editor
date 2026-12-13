import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { LogoMark } from "@/components/logo";
import {
  Container,
  Hero,
  Section,
  SectionTitle,
  Shell,
} from "@/components/site";
import {
  AppIcon,
  DownloadButtons,
  SurfaceCards,
} from "@/components/surface-cards";
import { Stage } from "@/components/visuals";
import { editorDownloads, type Icon, surfaces } from "@/content";

export const metadata: Metadata = {
  title: "Download | Liyanawa",
  alternates: { canonical: "/download" },
};

const apps: [string, Icon][] = [
  ["Word", "word"],
  ["Chrome", "browser"],
  ["Outlook", "windows"],
  ["Notes", "mac"],
];

export default function Download() {
  return (
    <Shell>
      <Hero
        title={
          <>
            Liyanawa, in every
            <br />
            app you write in
          </>
        }
        text="Install Liyanawa once and it checks your Dhivehi and English in Word, in your browser and in every app on Windows and Mac. Spelling is free."
        actions={<DownloadButtons />}
      />
      <Container lines={false} className="px-1.5 pb-8 sm:px-8">
        <div
          className="rise h-[22rem] overflow-hidden rounded-2xl md:h-[28rem]"
          style={{ "--d": "360ms" } as CSSProperties}
        >
          <Stage tone="lagoon">
            <div className="w-full max-w-[22rem] rounded-2xl bg-white p-5 shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_24px_60px_-12px_rgba(0,0,0,0.18)]">
              <div className="flex items-center gap-2.5 border-b border-black/5 pb-4">
                <LogoMark className="h-5 w-auto" />
                <p className="text-[15px] leading-[22px]">Liyanawa</p>
                <span className="ms-auto rounded-md bg-[#e9f6ef] px-2 text-[12px] leading-[20px] text-[#1a7f52]">
                  Checking
                </span>
              </div>
              <ul className="pt-2">
                {apps.map(([name, icon]) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 py-2 text-[14px] leading-[21px]"
                  >
                    <AppIcon icon={icon} small />
                    {name}
                    <span className="ms-auto text-[#777169]">On</span>
                  </li>
                ))}
              </ul>
            </div>
          </Stage>
        </div>
      </Container>
      <Section id="apps">
        <SectionTitle
          title="Liyanawa"
          text="Checks Dhivehi and English as you type, with a fix for every mistake. Install it in the apps you use most."
          more="/docs/install"
        />
        <SurfaceCards items={surfaces} />
      </Section>
      <Section id="editor" className="pb-32 md:pb-40">
        <SectionTitle
          title="Liyanawa Editor"
          text="A free, open-source editor for Dhivehi documents, with the checker built in. Use it in your browser or install it."
          more="/editor"
        />
        <SurfaceCards items={editorDownloads} />
      </Section>
    </Shell>
  );
}
