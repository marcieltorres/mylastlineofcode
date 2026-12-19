/**
 * Closed catalog for the farewell form. Cards store only these ids, so ids are append-only:
 * never remove or rename one, or existing cards stop rendering. Lines are fictional and satirical.
 */

import type { CodeSegment } from "./site";

export type CatalogOption<Id extends string = string> = { id: Id; label: string };

export type CatalogLine = { id: string; language: string; segments: CodeSegment[] };

export type PeriodId = "early" | "mid" | "late";

export const FIRST_YEAR = 2020;

export const MAX_LINE_LENGTH = 60;

export const lines: CatalogLine[] = [
  {
    id: "js-console-log-here",
    language: "JavaScript",
    segments: [
      { kind: "function", text: "console" },
      { kind: "plain", text: "." },
      { kind: "function", text: "log" },
      { kind: "plain", text: "(" },
      { kind: "string", text: '"here"' },
      { kind: "plain", text: ");" },
    ],
  },
  {
    id: "js-refactor-later",
    language: "JavaScript",
    segments: [{ kind: "comment", text: "// I'll refactor this later" }],
  },
  {
    id: "js-loose-equality",
    language: "JavaScript",
    segments: [
      { kind: "keyword", text: "if" },
      { kind: "plain", text: " (value == " },
      { kind: "keyword", text: "null" },
      { kind: "plain", text: ") " },
      { kind: "keyword", text: "return" },
      { kind: "plain", text: ";" },
    ],
  },
  {
    id: "js-set-timeout-zero",
    language: "JavaScript",
    segments: [
      { kind: "function", text: "setTimeout" },
      { kind: "plain", text: "(fix, " },
      { kind: "number", text: "0" },
      { kind: "plain", text: ");  " },
      { kind: "comment", text: "// do not touch" },
    ],
  },
  {
    id: "ts-as-any",
    language: "TypeScript",
    segments: [
      { kind: "keyword", text: "const" },
      { kind: "plain", text: " data = response " },
      { kind: "keyword", text: "as any" },
      { kind: "plain", text: ";" },
    ],
  },
  {
    id: "ts-ts-ignore",
    language: "TypeScript",
    segments: [{ kind: "comment", text: "// @ts-ignore trust me" }],
  },
  {
    id: "py-except-pass",
    language: "Python",
    segments: [
      { kind: "keyword", text: "except" },
      { kind: "plain", text: " Exception: " },
      { kind: "keyword", text: "pass" },
      { kind: "plain", text: "  " },
      { kind: "comment", text: "# TODO" },
    ],
  },
  {
    id: "py-import-pdb",
    language: "Python",
    segments: [
      { kind: "keyword", text: "import" },
      { kind: "plain", text: " pdb; pdb." },
      { kind: "function", text: "set_trace" },
      { kind: "plain", text: "()" },
    ],
  },
  {
    id: "py-print-debug",
    language: "Python",
    segments: [
      { kind: "function", text: "print" },
      { kind: "plain", text: "(" },
      { kind: "string", text: '"why is this None"' },
      { kind: "plain", text: ")" },
    ],
  },
  {
    id: "java-catch-print-stack",
    language: "Java",
    segments: [
      { kind: "keyword", text: "catch" },
      { kind: "plain", text: " (Exception e) { e." },
      { kind: "function", text: "printStackTrace" },
      { kind: "plain", text: "(); }" },
    ],
  },
  {
    id: "java-factory-factory",
    language: "Java",
    segments: [
      { kind: "keyword", text: "new" },
      { kind: "plain", text: " " },
      { kind: "function", text: "AbstractSingletonProxyFactory" },
      { kind: "plain", text: "();" },
    ],
  },
  {
    id: "c-for-loop",
    language: "C",
    segments: [
      { kind: "keyword", text: "for" },
      { kind: "plain", text: " (" },
      { kind: "keyword", text: "int" },
      { kind: "plain", text: " i = " },
      { kind: "number", text: "0" },
      { kind: "plain", text: "; i < n; i++) {" },
    ],
  },
  {
    id: "c-goto-cleanup",
    language: "C",
    segments: [
      { kind: "keyword", text: "goto" },
      { kind: "plain", text: " cleanup;  " },
      { kind: "comment", text: "/* just this once */" },
    ],
  },
  {
    id: "cpp-using-namespace-std",
    language: "C++",
    segments: [
      { kind: "keyword", text: "using namespace" },
      { kind: "plain", text: " std;" },
    ],
  },
  {
    id: "go-if-err",
    language: "Go",
    segments: [
      { kind: "keyword", text: "if" },
      { kind: "plain", text: " err != " },
      { kind: "keyword", text: "nil" },
      { kind: "plain", text: " { " },
      { kind: "keyword", text: "return" },
      { kind: "plain", text: " err }" },
    ],
  },
  {
    id: "go-ignore-error",
    language: "Go",
    segments: [
      { kind: "plain", text: "result, _ := " },
      { kind: "function", text: "doSomething" },
      { kind: "plain", text: "()" },
    ],
  },
  {
    id: "rust-unwrap",
    language: "Rust",
    segments: [
      { kind: "keyword", text: "let" },
      { kind: "plain", text: " config = " },
      { kind: "function", text: "load" },
      { kind: "plain", text: "()." },
      { kind: "function", text: "unwrap" },
      { kind: "plain", text: "();" },
    ],
  },
  {
    id: "rust-clone-everything",
    language: "Rust",
    segments: [
      { kind: "plain", text: "data." },
      { kind: "function", text: "clone" },
      { kind: "plain", text: "()." },
      { kind: "function", text: "clone" },
      { kind: "plain", text: "()  " },
      { kind: "comment", text: "// borrow checker won" },
    ],
  },
  {
    id: "php-var-dump-die",
    language: "PHP",
    segments: [
      { kind: "function", text: "var_dump" },
      { kind: "plain", text: "($user); " },
      { kind: "function", text: "die" },
      { kind: "plain", text: "();" },
    ],
  },
  {
    id: "php-error-suppression",
    language: "PHP",
    segments: [
      { kind: "plain", text: "$result = @" },
      { kind: "function", text: "file_get_contents" },
      { kind: "plain", text: "($url);" },
    ],
  },
  {
    id: "ruby-binding-pry",
    language: "Ruby",
    segments: [
      { kind: "function", text: "binding" },
      { kind: "plain", text: "." },
      { kind: "function", text: "pry" },
    ],
  },
  {
    id: "ruby-rescue-nil",
    language: "Ruby",
    segments: [
      { kind: "plain", text: "user.name " },
      { kind: "keyword", text: "rescue nil" },
    ],
  },
  {
    id: "sql-select-star",
    language: "SQL",
    segments: [
      { kind: "keyword", text: "SELECT" },
      { kind: "plain", text: " * " },
      { kind: "keyword", text: "FROM" },
      { kind: "plain", text: " users; " },
      { kind: "comment", text: "-- just checking" },
    ],
  },
  {
    id: "sql-delete-no-where",
    language: "SQL",
    segments: [
      { kind: "keyword", text: "DELETE FROM" },
      { kind: "plain", text: " sessions; " },
      { kind: "comment", text: "-- WHERE was implied" },
    ],
  },
  {
    id: "css-important",
    language: "CSS",
    segments: [
      { kind: "plain", text: "color: red " },
      { kind: "keyword", text: "!important" },
      { kind: "plain", text: ";" },
    ],
  },
  {
    id: "css-z-index",
    language: "CSS",
    segments: [
      { kind: "plain", text: "z-index: " },
      { kind: "number", text: "999999" },
      { kind: "plain", text: ";" },
    ],
  },
  {
    id: "css-margin-auto",
    language: "CSS",
    segments: [
      { kind: "plain", text: "margin: " },
      { kind: "number", text: "0" },
      { kind: "plain", text: " " },
      { kind: "keyword", text: "auto" },
      { kind: "plain", text: ";" },
    ],
  },
  {
    id: "shell-rm-node-modules",
    language: "Shell",
    segments: [
      { kind: "function", text: "rm" },
      { kind: "plain", text: " -rf node_modules && " },
      { kind: "function", text: "npm" },
      { kind: "plain", text: " install" },
    ],
  },
  {
    id: "shell-chmod-777",
    language: "Shell",
    segments: [
      { kind: "function", text: "sudo chmod" },
      { kind: "plain", text: " -R " },
      { kind: "number", text: "777" },
      { kind: "plain", text: " ." },
    ],
  },
  {
    id: "shell-works-on-my-machine",
    language: "Shell",
    segments: [
      { kind: "function", text: "echo" },
      { kind: "plain", text: " " },
      { kind: "string", text: '"works on my machine"' },
    ],
  },
  {
    id: "git-push-force",
    language: "Git",
    segments: [
      { kind: "function", text: "git push" },
      { kind: "plain", text: " --force origin main" },
    ],
  },
  {
    id: "git-commit-fix",
    language: "Git",
    segments: [
      { kind: "function", text: "git commit" },
      { kind: "plain", text: " -m " },
      { kind: "string", text: '"fix"' },
    ],
  },
  {
    id: "git-commit-final",
    language: "Git",
    segments: [
      { kind: "function", text: "git commit" },
      { kind: "plain", text: " -m " },
      { kind: "string", text: '"final final v2"' },
    ],
  },
];

export const periods: CatalogOption<PeriodId>[] = [
  { id: "early", label: "Early" },
  { id: "mid", label: "Mid" },
  { id: "late", label: "Late" },
];

export const places: CatalogOption[] = [
  { id: "home-office", label: "Home office" },
  { id: "office", label: "The office" },
  { id: "coworking", label: "Coworking space" },
  { id: "university", label: "University lab" },
  { id: "cafe", label: "Coffee shop" },
  { id: "commute", label: "On the commute" },
  { id: "standup-camera-off", label: "Standup call, camera off" },
  { id: "bed-3am", label: "In bed at 3 AM" },
  { id: "kitchen-table", label: "Kitchen table" },
  { id: "airport", label: "Airport gate, 4% battery" },
];

export const editors: CatalogOption[] = [
  { id: "vscode", label: "VS Code" },
  { id: "vim", label: "Vim" },
  { id: "neovim", label: "Neovim" },
  { id: "emacs", label: "Emacs" },
  { id: "intellij", label: "IntelliJ IDEA" },
  { id: "pycharm", label: "PyCharm" },
  { id: "visual-studio", label: "Visual Studio" },
  { id: "xcode", label: "Xcode" },
  { id: "eclipse", label: "Eclipse" },
  { id: "sublime", label: "Sublime Text" },
  { id: "notepad-plus-plus", label: "Notepad++" },
  { id: "nano", label: "nano" },
];

export const reasons: CatalogOption[] = [
  { id: "copilot-accepted", label: "Copilot suggested it and I accepted" },
  { id: "friday-deadline", label: "Friday deadline" },
  { id: "lazy-regex", label: "Too lazy to write regex" },
  { id: "boss-productivity", label: "The boss asked for more productivity" },
  { id: "tab-key", label: "My Tab key does everything now" },
  { id: "chatbot-faster", label: "The chatbot typed faster than me" },
  { id: "wrist-retired", label: "My wrists asked for retirement" },
  { id: "stack-overflow-quiet", label: "Stack Overflow got too quiet" },
];

function indexById<T extends { id: string }>(items: readonly T[]) {
  const byId = new Map(items.map((item) => [item.id, item]));
  return (id: string): T | undefined => byId.get(id);
}

export const findLine = indexById(lines);
export const findPeriod = indexById(periods);
export const findPlace = indexById(places);
export const findEditor = indexById(editors);
export const findReason = indexById(reasons);

export function lineText(line: CatalogLine) {
  return line.segments.map((segment) => segment.text).join("");
}

/** Unique languages, in catalog order. */
export const languages = [...new Set(lines.map((line) => line.language))];

export function isLanguage(value: string) {
  return languages.includes(value);
}

export function lineIdsByLanguage(language: string) {
  return lines.filter((line) => line.language === language).map((line) => line.id);
}
