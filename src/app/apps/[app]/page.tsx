import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppDemo } from "@/components/app-demo";
import { CheckerFeatures } from "@/components/checker-cards";
import { buttonDark, buttonLight } from "@/components/pill";
import {
  Container,
  Faq,
  Hero,
  Section,
  SectionTitle,
  Shell,
} from "@/components/site";
import { AppIcon, SurfaceCards } from "@/components/surface-cards";
import { type AppId, appPages, surfaces } from "@/content";

type Props = { params: Promise<{ app: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return appPages.map((app) => ({ app: app.id }));
}

const surfaceFor: Record<AppId, string> = {
  word: "Microsoft Word",
  chrome: "Chrome and Edge",
  edge: "Chrome and Edge",
  windows: "Windows",
  mac: "macOS",
};

async function find({ params }: Props) {
  const { app } = await params;
  return appPages.find((page) => page.id === app);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const app = await find(props);
  if (!app) return {};
  return {
    title: `${app.title} | Liyanawa`,
    description: app.text,
    alternates: { canonical: `/apps/${app.id}` },
  };
}

export default async function AppPageView(props: Props) {
  const app = await find(props);
  if (!app) notFound();
  const others = surfaces.filter(
    (surface) => surface.name !== surfaceFor[app.id],
  );

  return (
    <Shell>
      <Hero
        title={app.title}
        text={app.text}
        actions={
          <>
            <a href={app.action.href} className={buttonDark}>
              {app.action.label}
            </a>
            <Link href="/docs/install" className={buttonLight}>
              How to install
            </Link>
          </>
        }
      />
      <Container lines={false} className="px-1.5 pb-24 sm:px-8 md:pb-32">
        <AppDemo app={app} />
      </Container>

      <Section className="border-t border-black/5 md:pt-24">
        <SectionTitle
          title="Set up in a minute"
          text={`Liyanawa for ${app.name} needs ${app.needs}.`}
        />
        <ol className="grid gap-3 md:grid-cols-3">
          {app.steps.map(([title, text], index) => (
            <li
              key={title}
              className="row-span-3 grid grid-rows-subgrid gap-0 rounded-2xl bg-[#f5f3f1] p-5"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-white text-[15px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]">
                {index + 1}
              </span>
              <h3 className="pt-10 text-[17px] leading-[25px] tracking-[0.01em]">
                {title}
              </h3>
              <p className="pt-1 text-[15px] leading-[22px] tracking-[0.01em] text-[#777169] text-pretty">
                {text}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-3 flex items-center gap-4 rounded-2xl border border-black/5 p-5">
          <AppIcon icon={app.icon} small />
          <p className="text-[15px] leading-[22px] tracking-[0.01em]">
            {app.name}
          </p>
          <a href={app.action.href} className={`${buttonDark} ms-auto`}>
            {app.action.label}
          </a>
        </div>
      </Section>

      <Section>
        <SectionTitle
          title="What Liyanawa checks"
          text="Spelling is free in every app. Pro adds grammar, clarity, tone, rewrites and translation."
          more="/#features"
        />
        <CheckerFeatures />
      </Section>

      <Section>
        <SectionTitle
          title="Liyanawa in your other apps"
          text="Install Liyanawa in the other apps you write in. Spelling is free in all of them."
          more="/download"
        />
        <SurfaceCards items={others} />
      </Section>

      <Faq items={app.faqs} />
    </Shell>
  );
}
