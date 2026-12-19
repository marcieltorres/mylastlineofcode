/**
 * All user-facing copy for the site lives here, so it can be reviewed in one place
 * and translated later (i18n). Example farewells are fictional and satirical.
 */

const repoUrl = "https://github.com/marcieltorres/mylastlineofcode";

export const links = {
  repo: repoUrl,
  contributing: `${repoUrl}/blob/main/CONTRIBUTING.md`,
  codeOfConduct: `${repoUrl}/blob/main/CODE_OF_CONDUCT.md`,
  security: `${repoUrl}/blob/main/SECURITY.md`,
  license: `${repoUrl}/blob/main/LICENSE`,
  issues: `${repoUrl}/issues`,
} as const;

export const site = {
  name: "MyLastLineOfCode",
  url: "https://mylastlineofcode.vercel.app",
  description:
    "Share when, where and what was the last line of code you wrote by hand, before AI took over the keyboard.",
  hashtag: "#MyLastLineOfCode",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Manifesto", href: "/manifesto" },
] as const;

export const auth = {
  signIn: "Sign in with GitHub",
  signInDev: "Sign in as dev user",
  signOut: "Sign out",
  menuLabel: "Account menu",
  signInError: "Sign-in failed. The keyboard is still warm, try again.",
  signOutError: "Sign-out failed. Your session refuses to retire, try again.",
} as const;

export type TokenKind = "keyword" | "string" | "function" | "number" | "comment" | "plain";

export type CodeSegment = { kind: TokenKind; text: string };

export type Farewell = {
  handle: string;
  language: string;
  when: string;
  where: string;
  editor: string;
  line: CodeSegment[];
  reason: string;
  note: string;
};

export const hero = {
  eyebrow: "A farewell party for hand-written code",
  title: "MyLastLineOfCode",
  quote: "My hands have retired. So has my reduce.",
  subtitle:
    "Register when, where and what was the last line of code you wrote by hand, before AI took over the keyboard. Then share your farewell card with the world.",
  primaryCta: "Star on GitHub",
  secondaryCta: "Read the manifesto",
  comingSoon: "Farewell form coming soon",
} as const;

export const howItWorks = {
  title: "How it works",
  steps: [
    {
      title: "Write your last line",
      description:
        "The last line you typed without Copilot, Claude or ChatGPT. Approximate dates are fine: mid 2023 counts.",
    },
    {
      title: "Tell us where and why",
      description:
        "The place, the editor, the reason you retired and a short farewell note. Thirty seconds, tops.",
    },
    {
      title: "Share your card",
      description:
        "Get a farewell card made for social media and let your network pay their respects. Salutes and toasts welcome.",
    },
  ],
} as const;

export const examples: { title: string; disclaimer: string; farewells: Farewell[] } = {
  title: "Recent farewells",
  disclaimer:
    "Fictional examples. Any resemblance to your own commit history is purely coincidental.",
  farewells: [
    {
      handle: "@regex_reluctant",
      language: "JavaScript",
      when: "Mid 2023",
      where: "Home office, 11:47 PM, third coffee",
      editor: "VS Code",
      line: [
        { kind: "function", text: "console" },
        { kind: "plain", text: "." },
        { kind: "function", text: "log" },
        { kind: "plain", text: "(" },
        { kind: "string", text: '"here"' },
        { kind: "plain", text: ");" },
      ],
      reason: "Too lazy to write regex",
      note: "It printed here. I never found out where.",
    },
    {
      handle: "@friday_deployer",
      language: "Python",
      when: "March 2023",
      where: "Coworking, Friday, 5:58 PM",
      editor: "PyCharm",
      line: [
        { kind: "keyword", text: "except" },
        { kind: "plain", text: " Exception: " },
        { kind: "keyword", text: "pass" },
        { kind: "plain", text: "  " },
        { kind: "comment", text: "# TODO: fix on Monday" },
      ],
      reason: "Friday deadline",
      note: "Monday never came. The AI did.",
    },
    {
      handle: "@vim_without_plugins",
      language: "C",
      when: "Late 2022",
      where: "University lab, terminal 7",
      editor: "Vim, no plugins, like the old days",
      line: [
        { kind: "keyword", text: "for" },
        { kind: "plain", text: " (" },
        { kind: "keyword", text: "int" },
        { kind: "plain", text: " i = " },
        { kind: "number", text: "0" },
        { kind: "plain", text: "; i < n; i++) {" },
      ],
      reason: "Copilot suggested it and I accepted",
      note: "I still know how to exit Vim. That is my legacy.",
    },
    {
      handle: "@centered_a_div_once",
      language: "CSS",
      when: "January 2024",
      where: "Kitchen table, Sunday morning",
      editor: "Sublime Text",
      line: [
        { kind: "plain", text: "margin: " },
        { kind: "number", text: "0" },
        { kind: "plain", text: " " },
        { kind: "keyword", text: "auto" },
        { kind: "plain", text: ";" },
      ],
      reason: "I was just going to ask the AI to explain...",
      note: "I centered divs with my bare hands. Remember me.",
    },
    {
      handle: "@boilerplate_survivor",
      language: "Java",
      when: "Somewhere in 2023",
      where: "Open space, between two meetings",
      editor: "IntelliJ IDEA",
      line: [
        { kind: "keyword", text: "public" },
        { kind: "plain", text: " " },
        { kind: "keyword", text: "static" },
        { kind: "plain", text: " " },
        { kind: "keyword", text: "void" },
        { kind: "plain", text: " " },
        { kind: "function", text: "main" },
        { kind: "plain", text: "(String[] args) {" },
      ],
      reason: "Too much boilerplate",
      note: "Typed it ten thousand times. Ten thousand and one felt excessive.",
    },
    {
      handle: "@productivity_mandate",
      language: "Bash",
      when: "Q3 2023",
      where: "Standup call, camera off",
      editor: "nano, do not judge",
      line: [
        { kind: "function", text: "git" },
        { kind: "plain", text: " commit -m " },
        { kind: "string", text: '"final final v2"' },
      ],
      reason: 'The boss asked for "more productivity"',
      note: "It was not final.",
    },
  ],
};

export const manifestoTeaser = {
  title: "The five stages of the transition",
  description:
    "From denial to acceptance: every developer goes through them. Some of us are still negotiating.",
  cta: "Read the manifesto",
} as const;

export const faq = {
  title: "Questions nobody asked",
  items: [
    {
      question: "Is this an anti-AI project?",
      answer:
        "No. It is a satire about the transition to AI-assisted programming, made with affection by developers who also let AI write their code now.",
    },
    {
      question: "I still write code by hand. Can I join?",
      answer:
        "Of course, rare species. A special holdout badge is on the roadmap. Proof of a quicksort written from memory may be required.",
    },
    {
      question: "Who built this site?",
      answer:
        "AI. The author's hands are officially retired: they now only type prompts, approve pull requests and hold coffee.",
    },
    {
      question: "What data do you collect?",
      answer:
        "Nothing yet. When the farewell form arrives, location will be a city at most, and you should never paste secrets in your last line.",
    },
  ],
} as const;

export const closingCta = {
  title: "Your last line deserves a proper farewell.",
  description:
    "The farewell form is being written right now. By AI, obviously. Star the repository to follow along.",
} as const;

export const manifesto = {
  title: "The Manifesto",
  intro: [
    "There was a time when we typed every semicolon ourselves. We named variables after long debates, we copied answers from forums with dignity, and we knew exactly which line broke production because we wrote it.",
    "Then the autocomplete got smarter. And smarter. Until one day, without ceremony, we wrote our last line of code by hand. Nobody noticed. Not even us.",
    "This is the farewell party we never had.",
  ],
  stagesTitle: "The five stages of the transition",
  stages: [
    {
      name: "Denial",
      quote: "It is just a fancy autocomplete.",
    },
    {
      name: "Outrage",
      quote: "It made up a function that does not exist!",
    },
    {
      name: "Bargaining",
      quote: "I only use it for boilerplate.",
    },
    {
      name: "Nostalgia",
      quote: "git log --author=me has been empty for months.",
    },
    {
      name: "Acceptance",
      quote: 'git commit -m "claude did it"',
    },
  ],
  apeCoding: {
    title: "On ape coding",
    text: "Ape coding is the deliberate practice of writing code by hand, like our ancestors did. We respect the practitioners. We just do not remember how to open a file in Python anymore.",
  },
  closing: [
    "We are not here to mourn. We are here to celebrate: the late nights, the off-by-one errors, the regex that worked on the first try exactly once.",
    "Raise your mug. Salute your keyboard. Write down your last line before you forget it too.",
  ],
  disclaimer:
    "This manifesto is satire. No keyboards were harmed, and every quote above is a feeling, not a real person.",
} as const;

export const footer = {
  madeByAi: "This site was 100% written by AI. No human line was typed.",
  satire: "A satire / humor project. Not affiliated with any AI company.",
  projectTitle: "Project",
  projectLinks: [
    { label: "GitHub", href: links.repo },
    { label: "Contributing", href: links.contributing },
    { label: "Code of Conduct", href: links.codeOfConduct },
    { label: "Security", href: links.security },
    { label: "License (MIT)", href: links.license },
  ],
} as const;

export const notFound = {
  code: "404",
  title: "This line was never written.",
  description: "Maybe it was a hallucination. Let's go back to safety.",
  cta: "Back home",
} as const;
