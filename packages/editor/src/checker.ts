export type CheckerIssue = {
  start: number;
  end: number;
  suggestions?: string[];
};

export type Checker = {
  check(
    text: string,
    options?: { suggestions?: boolean },
  ): Promise<CheckerIssue[]>;
  suggest(word: string): Promise<string[]>;
  ready: Promise<boolean>;
};

const INVISIBLE = /[​-‏⁠⁦-⁩﻿]/g;

export function normalizeWord(word: string) {
  return word.normalize("NFC").replace(INVISIBLE, "");
}
