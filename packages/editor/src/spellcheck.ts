import { Extension } from "@tiptap/core";
import type { Node } from "@tiptap/pm/model";
import { Plugin, PluginKey, type Transaction } from "@tiptap/pm/state";
import { Decoration, DecorationSet, type EditorView } from "@tiptap/pm/view";
import { type Checker, type CheckerIssue, normalizeWord } from "./checker";

export type SpellcheckStorage = {
  available: boolean;
  enabled: boolean;
  ignored: Set<string>;
  personal: Set<string>;
  refresh: () => void;
};

export type SpellcheckOptions = {
  checker: Checker | null;
  personal?: { load(): string[]; save(words: string[]): void };
};

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    spellcheck: {
      setSpellcheck: (enabled: boolean) => ReturnType;
      ignoreWord: (word: string) => ReturnType;
      addToDictionary: (word: string) => ReturnType;
    };
  }
  interface Storage {
    spellcheck: SpellcheckStorage;
  }
}

export const spellcheckKey = new PluginKey<DecorationSet>("spellcheck");

const DELAY = 400;

type Block = { pos: number; text: string };

function blocks(doc: Node) {
  const found: Block[] = [];
  doc.descendants((node, pos) => {
    if (!node.isTextblock) return true;
    if (node.type.spec.code) return false;
    const text = node.textBetween(0, node.content.size, undefined, "￼");
    if (text) found.push({ pos: pos + 1, text });
    return false;
  });
  return found;
}

function mapThrough(set: DecorationSet, tr: Transaction) {
  let next = set.map(tr.mapping, tr.doc);
  tr.mapping.maps.forEach((map, i) => {
    const rest = tr.mapping.slice(i + 1);
    map.forEach((_from, _to, start, end) => {
      const from = rest.map(start, -1);
      const to = rest.map(end, 1);
      next = next.remove(next.find(from, to));
    });
  });
  return next;
}

export const Spellcheck = Extension.create<
  SpellcheckOptions,
  SpellcheckStorage
>({
  name: "spellcheck",

  addOptions: () => ({ checker: null }),

  addStorage() {
    return {
      available: false,
      enabled: true,
      ignored: new Set<string>(),
      personal: new Set(this.options.personal?.load() ?? []),
      refresh: () => {},
    };
  },

  addCommands() {
    const refresh = () => {
      this.storage.refresh();
      return true;
    };
    return {
      setSpellcheck: (enabled) => () => {
        this.storage.enabled = enabled;
        return refresh();
      },
      ignoreWord: (word) => () => {
        this.storage.ignored.add(normalizeWord(word));
        return refresh();
      },
      addToDictionary: (word) => () => {
        this.storage.personal.add(normalizeWord(word));
        this.options.personal?.save([...this.storage.personal]);
        return refresh();
      },
    };
  },

  addProseMirrorPlugins() {
    const { checker } = this.options;
    const storage = this.storage;
    if (!checker) return [];
    const checked = new Map<string, CheckerIssue[]>();

    const run = async (view: EditorView) => {
      const { doc } = view.state;
      const found = storage.enabled ? blocks(doc) : [];
      const texts = new Set(found.map((b) => b.text));
      for (const text of checked.keys()) {
        if (!texts.has(text)) checked.delete(text);
      }
      const missing = [...texts].filter((text) => !checked.has(text));
      if (missing.length > 0) {
        const results = await Promise.all(
          missing.map((text) => checker.check(text, { suggestions: false })),
        );
        for (const [i, text] of missing.entries()) {
          checked.set(text, results[i]);
        }
        if (view.isDestroyed || view.state.doc !== doc) return;
      }
      const { empty, head } = view.state.selection;
      const decorations: Decoration[] = [];
      for (const block of found) {
        for (const issue of checked.get(block.text) ?? []) {
          const word = normalizeWord(block.text.slice(issue.start, issue.end));
          const from = block.pos + issue.start;
          const to = block.pos + issue.end;
          if (storage.ignored.has(word) || storage.personal.has(word)) continue;
          if (empty && head >= from && head <= to) continue;
          decorations.push(
            Decoration.inline(
              from,
              to,
              { class: "spelling-error" },
              {
                word,
                suggestions: issue.suggestions?.length
                  ? issue.suggestions
                  : undefined,
              },
            ),
          );
        }
      }
      view.dispatch(
        view.state.tr
          .setMeta(spellcheckKey, DecorationSet.create(doc, decorations))
          .setMeta("addToHistory", false),
      );
    };

    return [
      new Plugin<DecorationSet>({
        key: spellcheckKey,
        state: {
          init: () => DecorationSet.empty,
          apply: (tr, set) =>
            tr.getMeta(spellcheckKey) ??
            (tr.docChanged ? mapThrough(set, tr) : set),
        },
        props: {
          decorations: (state) => spellcheckKey.getState(state),
        },
        view(view) {
          let timer: ReturnType<typeof setTimeout> | undefined;
          const schedule = (delay = DELAY) => {
            clearTimeout(timer);
            timer = setTimeout(() => run(view), delay);
          };
          storage.refresh = () => schedule(0);
          checker.ready.then((ok) => {
            storage.available = ok;
            if (!view.isDestroyed) schedule(0);
          });
          return {
            update(view, previous) {
              if (
                view.state.doc !== previous.doc ||
                !view.state.selection.eq(previous.selection)
              ) {
                schedule();
              }
            },
            destroy() {
              clearTimeout(timer);
              storage.refresh = () => {};
            },
          };
        },
      }),
    ];
  },
});

export function misspellingAt(
  state: Parameters<typeof spellcheckKey.getState>[0],
  pos: number,
) {
  const found = spellcheckKey.getState(state)?.find(pos, pos)[0];
  if (!found) return null;
  return {
    from: found.from,
    to: found.to,
    word: found.spec.word as string,
    suggestions: found.spec.suggestions as string[] | undefined,
  };
}
