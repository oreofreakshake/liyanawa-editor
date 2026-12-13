import type { Metadata } from "next";
import Link from "next/link";
import { AppRotator } from "@/components/app-rotator";
import { AppsInAction } from "@/components/apps-in-action";
import { CheckerFeatures, CheckerTools } from "@/components/checker-cards";
import { buttonDark, buttonLight } from "@/components/pill";
import { Showcase } from "@/components/showcase";
import {
  Card,
  Container,
  display,
  Faq,
  Hero,
  heading,
  Section,
  SectionTitle,
  Shell,
} from "@/components/site";
import { LineArt, Paper, Stage, Suggestion } from "@/components/visuals";
import { faqs } from "@/content";
import { links } from "@/links";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <Shell>
      <Hero
        title={
          <>
            Write Dhivehi
            <br />
            without mistakes
          </>
        }
        text="Liyanawa checks your spelling and grammar in Dhivehi and English as you type, and shows you how to fix each mistake. It works in Word, in your browser and in every app on Windows and Mac."
        actions={
          <>
            <Link href={links.waitlist} className={buttonDark}>
              Join the waitlist
            </Link>
            <Link href={links.contact} className={buttonLight}>
              Contact sales
            </Link>
          </>
        }
      />
      <Container lines={false} className="px-1.5 pb-24 sm:px-8 md:pb-32">
        <Showcase />
      </Container>

      <Section id="features" className="border-t border-black/5">
        <SectionTitle
          title="Everything you need to write Dhivehi well"
          text="From a single typo to a whole report, Liyanawa finds what is wrong and suggests what to write instead. Fix it with one click and keep writing."
          more="/docs/checking"
        />
        <CheckerFeatures />
        <AppRotator />
      </Section>

      <Section id="tools">
        <SectionTitle
          title="Say it clearly, in the right tone"
          text="Beyond mistakes, Liyanawa helps you sound right. Open the Liyanawa panel to change the tone, make a paragraph clearer, rewrite it or translate it."
        />
        <CheckerTools />
      </Section>

      <Section id="apps">
        <SectionTitle
          title="In the apps you already use"
          text="Install Liyanawa once for each app. Spelling is free in all of them."
        />
        <AppsInAction />
      </Section>

      <Section>
        <SectionTitle
          title="One checker, and a free editor"
          text="Install Liyanawa in the apps you already use, or write your documents in Liyanawa Editor, which has the checker built in."
        />
        <div className="grid gap-3 md:grid-cols-2">
          <Link
            href={links.waitlist}
            className="row-span-3 grid grid-rows-subgrid"
          >
            <Card
              title="Liyanawa"
              text="Checks Dhivehi and English in Word, your browser and every app on Windows and Mac."
              visual={
                <Stage tone="lagoon">
                  <Suggestion />
                </Stage>
              }
            />
          </Link>
          <Link href="/editor" className="row-span-3 grid grid-rows-subgrid">
            <Card
              title="Liyanawa Editor"
              text="A free, open-source editor for Dhivehi documents, with the checker built in."
              visual={
                <Stage tone="sunset" className="items-end overflow-hidden pb-0">
                  <Paper />
                </Stage>
              }
            />
          </Link>
        </div>
      </Section>

      <Section id="privacy">
        <div className="flex flex-wrap items-end justify-between gap-6 px-2 pb-10 sm:px-5">
          <h2 className={heading}>Privacy, built in</h2>
          <Link href="/docs/privacy" className={buttonLight}>
            Learn more
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <Card
            title="Checked on your device"
            text="Spelling is checked on your computer, so your writing does not leave it."
            visualClass="h-[16rem]"
            visual={<LineArt kind="device" />}
          />
          <Card
            title="Off until you turn it on"
            text="Grammar and style send text to our servers only after you turn them on."
            visualClass="h-[16rem]"
            visual={<LineArt kind="switch" />}
          />
          <Card
            title="Open editor"
            text="Liyanawa Editor is open source, so anyone can read what it does."
            visualClass="h-[16rem]"
            visual={<LineArt kind="code" />}
          />
        </div>
      </Section>

      <Faq items={faqs.slice(0, 3)} className="" />

      <Section className="pb-32 md:pb-40">
        <div className="px-2 text-center sm:px-5">
          <h2
            className={`text-[32px] leading-[36px] md:text-[44px] md:leading-[48px] ${display}`}
          >
            Start writing without mistakes
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[15px] leading-[22px] text-[#777169]">
            Join the waitlist for Liyanawa in the apps you use, or open the free
            editor in your browser.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Link href={links.waitlist} className={buttonDark}>
              Join the waitlist
            </Link>
            <Link href="/write" className={buttonLight}>
              Try the editor
            </Link>
          </div>
        </div>
      </Section>
    </Shell>
  );
}
