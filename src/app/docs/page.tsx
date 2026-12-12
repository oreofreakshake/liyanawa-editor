import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Help | Liyanawa" };

export default function GettingStarted() {
  return (
    <>
      <h1>Getting started</h1>
      <p className="lead">
        Liyanawa checks your Dhivehi and English as you type, in the apps you
        already use.
      </p>

      <h2>1. Install it</h2>
      <p>
        Pick the app you write in most: Microsoft Word, Chrome or Edge, or the
        Windows or Mac app, which works in every other app.{" "}
        <Link href="/docs/install">How to install</Link>.
      </p>

      <h2>2. Write as usual</h2>
      <p>
        There is nothing to turn on. Words with a mistake get a red line once
        you finish typing them.
      </p>
      <p className="example" lang="dv" dir="rtl">
        އަހަރެން <span className="spelling-error">ދިވެހް</span> ބަހުން ލިޔަމެވެ
      </p>

      <h2>3. Fix it</h2>
      <p>
        Click the underlined word and pick a suggestion.{" "}
        <Link href="/docs/checking">More on fixing mistakes</Link>.
      </p>

      <h2>Next</h2>
      <ul>
        <li>
          <Link href="/docs/dictionary">Personal dictionary</Link>: stop names
          and terms from being marked.
        </li>
        <li>
          <Link href="/docs/privacy">Privacy and offline use</Link>: what stays
          on your computer.
        </li>
        <li>
          <Link href="/docs/editor">Liyanawa Editor</Link>: the free editor with
          the checker built in.
        </li>
      </ul>
    </>
  );
}
