import {
  Delete02Icon,
  LayoutBottomIcon,
  LayoutTopIcon,
  RedoIcon,
  SeparatorHorizontalIcon,
  TableIcon,
  TextBoldIcon,
  TextClearIcon,
  TextItalicIcon,
  TextSelectionIcon,
  TextUnderlineIcon,
  UndoIcon,
} from "@hugeicons/core-free-icons";
import type { Editor } from "@tiptap/core";
import type { ReactNode } from "react";
import { Icon } from "./toolbar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { type Key, useShortcutText } from "./ui/shortcut";

export const triggerClass =
  "inline-flex h-7 shrink-0 items-center rounded-md px-2 text-[14px] whitespace-nowrap text-body outline-none transition-colors hover:bg-panel focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-panel";

function TopMenu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={triggerClass}>
        {label}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-60"
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Item({
  icon,
  label,
  keys,
  disabled,
  onSelect,
}: {
  icon: Parameters<typeof Icon>[0]["icon"];
  label: string;
  keys?: Key[];
  disabled?: boolean;
  onSelect: () => void;
}) {
  const shortcut = useShortcutText();
  return (
    <DropdownMenuItem disabled={disabled} onSelect={onSelect}>
      <Icon icon={icon} />
      {label}
      {keys && <DropdownMenuShortcut>{shortcut(keys)}</DropdownMenuShortcut>}
    </DropdownMenuItem>
  );
}

export function EditMenu({ editor }: { editor: Editor }) {
  const chain = () => editor.chain().focus();
  return (
    <TopMenu label="Edit">
      <Item
        icon={UndoIcon}
        label="Undo"
        keys={["mod", "Z"]}
        disabled={!editor.can().undo()}
        onSelect={() => chain().undo().run()}
      />
      <Item
        icon={RedoIcon}
        label="Redo"
        keys={["mod", "shift", "Z"]}
        disabled={!editor.can().redo()}
        onSelect={() => chain().redo().run()}
      />
      <DropdownMenuSeparator />
      <Item
        icon={TextSelectionIcon}
        label="Select all"
        keys={["mod", "A"]}
        onSelect={() => chain().selectAll().run()}
      />
    </TopMenu>
  );
}

export function InsertMenu({ editor }: { editor: Editor }) {
  const chain = () => editor.chain().focus();
  const { doc } = editor.state;
  const hasHeader = doc.firstChild?.type.name === "pageHeader";
  const hasFooter = doc.lastChild?.type.name === "pageFooter";
  return (
    <TopMenu label="Insert">
      <Item
        icon={TableIcon}
        label="Table"
        disabled={editor.isActive("table")}
        onSelect={() =>
          chain().insertTable({ rows: 3, cols: 3, withHeaderRow: false }).run()
        }
      />
      <Item
        icon={SeparatorHorizontalIcon}
        label="Page break"
        onSelect={() => chain().setPageBreak().run()}
      />
      <DropdownMenuSeparator />
      <Item
        icon={hasHeader ? Delete02Icon : LayoutTopIcon}
        label={hasHeader ? "Remove page header" : "Page header"}
        onSelect={() => chain().togglePageFrame("pageHeader").run()}
      />
      <Item
        icon={hasFooter ? Delete02Icon : LayoutBottomIcon}
        label={hasFooter ? "Remove page footer" : "Page footer"}
        onSelect={() => chain().togglePageFrame("pageFooter").run()}
      />
    </TopMenu>
  );
}

export function FormatMenu({ editor }: { editor: Editor }) {
  const chain = () => editor.chain().focus();
  return (
    <TopMenu label="Format">
      <Item
        icon={TextBoldIcon}
        label="Bold"
        keys={["mod", "B"]}
        onSelect={() => chain().toggleBold().run()}
      />
      <Item
        icon={TextItalicIcon}
        label="Italic"
        keys={["mod", "I"]}
        onSelect={() => chain().toggleItalic().run()}
      />
      <Item
        icon={TextUnderlineIcon}
        label="Underline"
        keys={["mod", "U"]}
        onSelect={() => chain().toggleUnderline().run()}
      />
      <DropdownMenuSeparator />
      <Item
        icon={TextClearIcon}
        label="Clear formatting"
        keys={["mod", "\\"]}
        onSelect={() => chain().unsetAllMarks().clearNodes().run()}
      />
    </TopMenu>
  );
}
