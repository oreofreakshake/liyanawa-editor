import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Install | Liyanawa" };

export default function Install() {
  return (
    <>
      <h1>Install</h1>
      <p className="lead">
        Install Liyanawa once for each place you write. The apps are not out
        yet: <Link href="/waitlist">join the waitlist</Link> to hear first.
      </p>

      <h2>Microsoft Word</h2>
      <p>
        Add the Liyanawa add-in from the download page. It works in Word on
        Windows and Mac. Open a document and Liyanawa starts checking.
      </p>

      <h2>Chrome and Edge</h2>
      <p>
        Add the extension from the download page. It checks what you type in
        email, forms, posts and online documents.
      </p>

      <h2>Windows and Mac</h2>
      <p>
        The desktop app checks every other app on your computer, like Notepad,
        Notes or Outlook. Download it, open it once, and it keeps running in the
        background.
      </p>
      <p className="hint">
        On a Mac, allow Liyanawa in{" "}
        <strong>System Settings, Privacy and Security, Accessibility</strong> so
        it can see what you type.
      </p>
    </>
  );
}
