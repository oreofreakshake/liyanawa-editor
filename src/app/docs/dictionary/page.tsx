import type { Metadata } from "next";

export const metadata: Metadata = { title: "Personal dictionary | Liyanawa" };

export default function Dictionary() {
  return (
    <>
      <h1>Personal dictionary</h1>
      <p className="lead">Words you add are never marked again, in any app.</p>

      <h2>Add a word</h2>
      <p>
        Click an underlined word and choose <strong>Add to dictionary</strong>.
        Use it for names, places and terms from your work.
      </p>

      <h2>See or remove words</h2>
      <p>
        Open Liyanawa&apos;s settings and go to <strong>Dictionary</strong>.
        Remove a word there to have it checked again.
      </p>

      <h2>Where it is kept</h2>
      <p>
        Your dictionary is saved on your computer. If you sign in, it is also
        kept in your account so every device uses the same words.
      </p>
    </>
  );
}
