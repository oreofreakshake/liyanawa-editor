import type { Metadata } from "next";
import Link from "next/link";
import { Comparison } from "@/components/comparison";
import { Features } from "@/components/features";
import { GithubMark } from "@/components/github";
import { pillDark, pillLight } from "@/components/pill";
import { ProductPreview } from "@/components/product-preview";
import {
  Container,
  Hero,
  Section,
  SectionTitle,
  Shell,
} from "@/components/site";
import { SurfaceCards } from "@/components/surface-cards";
import { Backdrop } from "@/components/visuals";
import { editorDownloads } from "@/content";
import { links } from "@/links";

export const metadata: Metadata = {
  title: "Liyanawa Editor",
  description: "A free, open-source editor for Dhivehi documents.",
  alternates: { canonical: "/editor" },
};

export default function Editor() {
  return (
    <Shell>
      <Hero
        title="Liyanawa Editor"
        text="A free, open-source editor for Dhivehi documents. English, numbers and symbols stay where you typed them, and the checker is built in."
        actions={
          <>
            <Link href="/write" className={pillDark}>
              Open in your browser
            </Link>
            <a href={links.editorSource} className={`${pillLight} gap-2`}>
              <GithubMark className="size-4" />
              View source
            </a>
          </>
        }
      />
      <Container lines={false} className="px-1.5 pb-24 sm:px-8 md:pb-32">
        <div className="relative isolate overflow-hidden rounded-2xl px-3 pt-6 sm:px-10 sm:pt-12 md:px-16 md:pt-16">
          <Backdrop tone="reef" />
          <div className="relative">
            <ProductPreview />
          </div>
        </div>
      </Container>
      <Section className="border-t border-black/5 md:pt-24">
        <SectionTitle
          title="Use it in your browser or on your computer"
          text="The browser version saves documents in your browser. The desktop apps save them as files on your computer."
        />
        <SurfaceCards items={editorDownloads} />
      </Section>
      <Section>
        <SectionTitle
          title="Text that stays in order"
          text="Most editors move brackets, numbers and symbols around English inside Dhivehi. Liyanawa Editor keeps them where you typed them."
        />
        <Comparison />
      </Section>
      <Section className="pb-32">
        <SectionTitle
          title="Made for Dhivehi documents"
          text="A Thaana keyboard, templates for Maldivian documents and exports to Word and PDF that stay right to left."
        />
        <Features />
      </Section>
    </Shell>
  );
}
