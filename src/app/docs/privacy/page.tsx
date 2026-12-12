import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy and offline use | Liyanawa",
};

export default function PrivacyDocs() {
  return (
    <>
      <h1>Privacy and offline use</h1>
      <p className="lead">Spelling is checked on your computer.</p>

      <h2>What stays on your computer</h2>
      <p>
        Spell check runs on your device, with or without internet. Your writing
        is not sent anywhere for it.
      </p>

      <h2>What is sent</h2>
      <p>
        Grammar and style checks need our servers. Text is sent only after you
        turn them on.
      </p>

      <h2>Turn it off</h2>
      <p>
        Switch off grammar and style in Liyanawa&apos;s settings at any time.
        Spelling keeps working offline.
      </p>

      <p>
        The full details are in the <Link href="/privacy">privacy policy</Link>.
      </p>
    </>
  );
}
