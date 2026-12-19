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
  { label: "Wall", href: "/wall" },
  { label: "Manifesto", href: "/manifesto" },
] as const;

export const mobileNav = {
  open: "Open menu",
  title: "Menu",
  description: "Pick a page. Your fingers still remember how to tap.",
  close: "Close menu",
  repo: "GitHub repository",
} as const;

export const auth = {
  signIn: "Sign in with GitHub",
  signInShort: "Sign in",
  signInDev: "Sign in as dev user",
  signOut: "Sign out",
  yourFarewell: "Your farewell",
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
  note?: string;
};

export const farewellForm = {
  errors: {
    lineId: "Pick the last line you wrote by hand.",
    year: "Pick a year from the list.",
    period: "Pick early, mid or late.",
    placeId: "Pick where it happened.",
    editorId: "Pick the editor you used.",
    reasonId: "Pick why you retired.",
    signedOut: "Sign in with GitHub to publish your farewell.",
    saveFailed: "Could not save your farewell. The keyboard is still warm, try again.",
    removeFailed: "Could not remove your farewell. It refuses to retire, try again.",
  },
  title: "Write your farewell",
  intro:
    "Pick your last hand-written line, when and where it happened, and why your hands retired. Thirty seconds, tops.",
  comingSoon: "Coming soon: write your own last line. For now, pick a classic from the catalog.",
  disclaimer:
    "Never paste real code, secrets or anything from work here. Your last line is a memory, not a commit.",
  line: {
    legend: "Your last line",
    filterLabel: "Filter by language",
    allLanguages: "All",
  },
  year: { label: "Year", placeholder: "Pick a year" },
  period: { legend: "Part of the year" },
  place: { legend: "Where" },
  editor: { legend: "Editor" },
  reason: { legend: "Why you retired" },
  preview: {
    title: "Preview",
    placeholders: {
      language: "???",
      when: "Sometime",
      where: "Somewhere",
      editor: "Still choosing",
      reason: "Still deciding",
      line: "// your last line goes here",
    },
  },
  submit: "Publish my farewell",
  submitting: "Publishing...",
  remove: "Remove my farewell",
  removeConfirm: {
    title: "Retire this card for good?",
    description:
      "Your farewell leaves the wall and its public page. There is no undo, but you can always write a new one.",
    confirm: "Yes, remove it",
    cancel: "Keep it",
  },
  own: {
    edit: "Edit my farewell",
    cancel: "Keep it as it is",
  },
  removing: "Removing...",
  signedOut: {
    title: "Sign in to write your farewell",
    description:
      "We keep your GitHub login, avatar and email from the sign-in, plus the choices on your card. No passwords, no free text, no real code.",
    unavailable: "Sign-in is not available right now. The farewell party will reopen soon.",
  },
  loadFailed: "Could not load your farewell. The keyboard is still warm, try again in a moment.",
} as const;

export const farewellPage = {
  title: (login: string) => `@${login}'s last line`,
  description: (login: string) =>
    `The last line of code @${login} wrote by hand, before AI took over.`,
  githubProfile: (login: string) => `@${login} on GitHub`,
  shareTitle: "Share your farewell",
  shareText: (login: string) => `@${login}'s last line of code written by hand. ${site.hashtag}`,
  copyLink: "Copy link",
  copied: "Link copied",
  copyFailed: "Could not copy. Select the address bar like it is 2010.",
  shareOnX: "Share on X",
  shareOnLinkedIn: "Share on LinkedIn",
  writeYours: "Write your own farewell",
  loading: "Loading the farewell...",
} as const;

export const ogImage = {
  siteAlt: "MyLastLineOfCode: a farewell party for hand-written code",
  cardAlt: "A farewell card with the last line of code written by hand, on MyLastLineOfCode",
  editor: "Editor",
  reason: "Reason",
} as const;

export const hero = {
  eyebrow: "A farewell party for hand-written code",
  title: "MyLastLineOfCode",
  quote: "My hands have retired. So has my reduce.",
  subtitle:
    "Register when, where and what was the last line of code you wrote by hand, before AI took over the keyboard. Then share your farewell card with the world.",
  primaryCta: "Write your farewell",
  secondaryCta: "Star on GitHub",
  manifestoCta: "Read the manifesto",
} as const;

export const howItWorks = {
  title: "How it works",
  steps: [
    {
      title: "Pick your last line",
      description:
        "Sign in with GitHub and pick the classic closest to the last line you typed without Copilot, Claude or ChatGPT. Approximate dates are fine: mid 2023 counts.",
    },
    {
      title: "Tell us where and why",
      description:
        "The place, the editor and the reason you retired, all from a list. Thirty seconds, tops.",
    },
    {
      title: "Share your card",
      description:
        "Your card gets its own page to share on social media. Let your network raise a toast. Salutes welcome.",
    },
  ],
} as const;

export const examples: {
  title: string;
  disclaimer: string;
  seeAll: string;
  viewFarewell: (login: string) => string;
  farewells: Farewell[];
} = {
  title: "Recent farewells",
  seeAll: "See all farewells",
  viewFarewell: (login) => `See @${login}'s farewell`,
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

export const wall = {
  title: "The farewell wall",
  intro:
    "Every last line, newest first. A long goodbye to semicolons typed by hand, one card at a time.",
  description:
    "Every farewell to hand-written code, newest first. Browse the last lines developers typed before AI took over the keyboard.",
  filterLabel: "Filter by language",
  allLanguages: "All",
  loadMore: "Load more",
  loading: "Loading the wall...",
  empty: {
    title: "The wall is still empty.",
    description: "Nobody has retired yet. Be the first to say goodbye to the keyboard.",
    cta: "Write your farewell",
  },
  emptyLanguage: {
    title: (language: string) => `No ${language} farewells yet.`,
    description: "Those hands are still typing, apparently.",
    cta: "Show all languages",
  },
  loadFailed: "Could not load the wall. The keyboard is still warm, try again in a moment.",
} as const;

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
        "Your GitHub login, avatar and email (from the sign-in), plus the choices on your card. No city, no free text. You can remove your card at any time.",
    },
  ],
} as const;

export const closingCta = {
  title: "Your last line deserves a proper farewell.",
  description:
    "Pick your last line, share your card and join the farewell party. The form was written by AI, obviously.",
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
