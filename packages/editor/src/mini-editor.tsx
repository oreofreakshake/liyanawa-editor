"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import type { Checker } from "./checker";
import { coreExtensionOptions, editorExtensions } from "./extensions";
import { SpellMenu } from "./spell-menu";
import { Spellcheck } from "./spellcheck";

export function MiniEditor({
  content,
  checker,
  className = "",
  label,
}: {
  content: string;
  checker: Checker | null;
  className?: string;
  label?: string;
}) {
  const editor = useEditor({
    extensions: [...editorExtensions(), Spellcheck.configure({ checker })],
    enableCoreExtensions: coreExtensionOptions,
    content,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: className,
        ...(label ? { "aria-label": label } : {}),
      },
    },
  });
  if (!editor) return null;
  return (
    <>
      <EditorContent editor={editor} />
      {checker && <SpellMenu editor={editor} checker={checker} openOnClick />}
    </>
  );
}
