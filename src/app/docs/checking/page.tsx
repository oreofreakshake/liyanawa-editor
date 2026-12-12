import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Fix mistakes | Liyanawa" };

export default function Checking() {
  return (
    <>
      <h1>Fix mistakes</h1>
      <p className="lead">
        Liyanawa underlines what looks wrong and shows you how to fix it.
      </p>

      <h2>Spelling</h2>
      <p>
        Misspelled words get a red line, including missing fili and sukun. Click
        the word and pick a suggestion.
      </p>
      <p className="example" lang="dv" dir="rtl">
        ސިޓީ <span className="spelling-error">ފޮނުވާށެވ</span>
      </p>
      <p className="hint">Here, the fix is ފޮނުވާށެވެ.</p>

      <h2>Grammar and style</h2>
      <p>
        With Pro, Liyanawa also marks grammar mistakes and unclear wording, and
        shows a clearer way to say it. Turn it on in Liyanawa&apos;s settings.
      </p>

      <h2>Dhivehi and English together</h2>
      <p>
        English words, names, numbers and symbols in a Dhivehi sentence are not
        marked as Dhivehi mistakes. English is checked as English.
      </p>

      <h2>When a word is right</h2>
      <p>
        Names and rare words can be underlined even when they are right. Click
        the word and choose:
      </p>
      <ul>
        <li>
          <strong>Add to dictionary</strong> to accept it from now on. See{" "}
          <Link href="/docs/dictionary">Personal dictionary</Link>.
        </li>
        <li>
          <strong>Ignore</strong> to skip it in this document.
        </li>
      </ul>
    </>
  );
}
