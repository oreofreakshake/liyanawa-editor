import type { ReactNode } from "react";
import { DocsNav, DocsPager } from "@/components/docs-nav";
import { Container, Shell } from "@/components/site";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <Shell>
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-12 px-5 pb-24 md:grid-cols-[13rem_minmax(0,1fr)] md:px-8 md:pt-16">
        <DocsNav />
        <div className="docs min-w-0 pt-8 md:pt-0">
          <article className="mx-auto max-w-[680px]">
            {children}
            <DocsPager />
          </article>
        </div>
      </Container>
    </Shell>
  );
}
