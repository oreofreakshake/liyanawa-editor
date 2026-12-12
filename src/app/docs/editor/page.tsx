import { Shortcut } from "editor/ui/shortcut";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Liyanawa Editor help" };

export default function EditorDocs() {
  return (
    <>
      <h1>Liyanawa Editor</h1>
      <p className="lead">
        Liyanawa Editor is a free, open-source editor for Dhivehi documents that
        also contain English, numbers and symbols. It runs in your browser, and
        there are desktop apps for Windows and Mac. The checker is built in.
      </p>

      <h2>Where your documents are</h2>
      <p>
        Documents are saved in this browser as you type. There is no account and
        nothing is sent to a server. Clearing your browser data deletes them, so
        keep a copy of anything important: <strong>File, Download</strong>.
      </p>

      <h2>Thaana and English</h2>
      <p>
        The keyboard starts in Thaana. Switch with the keyboard menu in the
        toolbar or press <Shortcut keys={["alt", "shift"]} />
      </p>

      <h2>Next</h2>
      <ul>
        <li>
          <Link href="/docs/editor/writing">Writing mixed text</Link>: how the
          editor keeps English and numbers in place.
        </li>
        <li>
          <Link href="/docs/editor/keyboard">Thaana keyboard</Link>: the full
          key map.
        </li>
        <li>
          <Link href="/docs/checking">Fix mistakes</Link>: the same checker as
          in every other app.
        </li>
      </ul>
    </>
  );
}
