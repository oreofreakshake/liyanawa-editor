import type { Metadata } from "next";
import Link from "next/link";
import { buttonDark, buttonLight } from "@/components/pill";
import { Shell } from "@/components/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Shell>
      <div className="mx-auto flex min-h-[70vh] max-w-[1244px] flex-col items-center justify-center border-x border-black/5 px-5 py-32 text-center">
        <h1 className="text-[64px] leading-[64px] font-semibold tracking-[-0.03em] md:text-[80px] md:leading-[80px]">
          404
        </h1>
        <p className="mt-4 text-[18px] leading-[26px]">
          This page could not be found
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Link href="/" className={buttonDark}>
            Go home
          </Link>
          <Link href="/write" className={buttonLight}>
            Open the editor
          </Link>
        </div>
      </div>
    </Shell>
  );
}
