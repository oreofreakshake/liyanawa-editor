import type { Brand } from "@/components/brand-logos";
import type { Tone } from "@/components/visuals";
import { links } from "@/links";

export type Action = { label: string; href: string };

export type Icon = "word" | "browser" | "windows" | "mac" | "web";

export type Surface = {
  name: string;
  icon: Icon;
  text: string;
  needs: string;
  actions: Action[];
  also?: Action;
  edge?: { action: Action; also: Action };
};

export const surfaces: Surface[] = [
  {
    name: "Microsoft Word",
    icon: "word",
    text: "Checks documents in Word on Windows and Mac.",
    needs: "Microsoft 365, or Word 2016 or later",
    actions: [{ label: "Get the add-in", href: links.wordAddIn }],
  },
  {
    name: "Chrome and Edge",
    icon: "browser",
    text: "Checks email, forms and posts in your browser.",
    needs: "The latest Chrome or Edge",
    actions: [{ label: "Add to Chrome", href: links.chrome }],
    also: { label: "Add to Edge", href: links.edge },
    edge: {
      action: { label: "Add to Edge", href: links.edge },
      also: { label: "Add to Chrome", href: links.chrome },
    },
  },
  {
    name: "Windows",
    icon: "windows",
    text: "Checks text in any app, from Outlook to Notepad.",
    needs: "Windows 10 or later",
    actions: [{ label: "Download", href: links.windows }],
  },
  {
    name: "macOS",
    icon: "mac",
    text: "Checks text in any app on your Mac.",
    needs: "macOS 11 or later",
    actions: [{ label: "Download", href: links.mac }],
  },
];

export const editorDownloads: Surface[] = [
  {
    name: "In your browser",
    icon: "web",
    text: "Open it and start writing. Nothing to install.",
    needs: "Any modern browser",
    actions: [{ label: "Open the editor", href: "/write" }],
  },
  {
    name: "Windows",
    icon: "windows",
    text: "The editor as a desktop app, with your files on your computer.",
    needs: "Windows 10 or later",
    actions: [{ label: "Download", href: links.editorWindows }],
  },
  {
    name: "macOS",
    icon: "mac",
    text: "The editor as a desktop app, with your files on your Mac.",
    needs: "macOS 11 or later",
    actions: [{ label: "Download", href: links.editorMac }],
  },
];

export type Plan = {
  name: string;
  badge?: string;
  price: string;
  unit?: string;
  note: string;
  action: Action;
  intro?: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    unit: "/mo",
    note: "Free forever",
    action: { label: "Get started", href: "/download" },
    intro: "Everything you need to start",
    features: [
      "Dhivehi and English spelling",
      "Word, Chrome, Edge, Windows and Mac",
      "Liyanawa Editor",
      "Personal dictionary",
      "Works offline",
    ],
  },
  {
    name: "Pro",
    badge: "Popular",
    price: "$10",
    unit: "/mo",
    note: "Per person, billed monthly",
    action: { label: "Join the waitlist", href: links.waitlist },
    intro: "Everything in Free, plus",
    features: [
      "Grammar and punctuation",
      "Clarity and tone",
      "Rewrites",
      "Dhivehi and English translation",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom pricing",
    note: "For teams, ministries and companies",
    action: { label: "Contact sales", href: links.contact },
    intro: "Everything in Pro, plus",
    features: [
      "Shared team dictionary",
      "Team style guide",
      "Admin and invoice billing",
      "Usage reports",
      "API for your own product",
      "Priority support",
    ],
  },
];

export const comparison: { group: string; rows: [string, boolean[]][] }[] = [
  {
    group: "Checking",
    rows: [
      ["Dhivehi spelling", [true, true, true]],
      ["English spelling", [true, true, true]],
      ["Personal dictionary", [true, true, true]],
      ["Works offline", [true, true, true]],
      ["Grammar and punctuation", [false, true, true]],
      ["Clarity and tone", [false, true, true]],
      ["Rewrites", [false, true, true]],
      ["Translation", [false, true, true]],
    ],
  },
  {
    group: "Apps",
    rows: [
      ["Microsoft Word", [true, true, true]],
      ["Chrome and Edge", [true, true, true]],
      ["Windows and Mac", [true, true, true]],
      ["Liyanawa Editor", [true, true, true]],
    ],
  },
  {
    group: "Enterprise",
    rows: [
      ["Shared team dictionary", [false, false, true]],
      ["Team style guide", [false, false, true]],
      ["Admin and invoice billing", [false, false, true]],
      ["Usage reports", [false, false, true]],
      ["API for your own product", [false, false, true]],
      ["Priority support", [false, false, true]],
    ],
  },
];

export const faqs: [string, string][] = [
  [
    "Is Liyanawa free?",
    "Yes. Spelling for Dhivehi and English is free in every app, with no time limit. Pro adds grammar, clarity, tone, rewrites and translation.",
  ],
  [
    "Does my writing leave my computer?",
    "Spelling is checked on your computer, so your writing stays there. Grammar, tone, rewrites and translation send text to our servers, and only after you turn them on.",
  ],
  [
    "Which apps does Liyanawa work in?",
    "Microsoft Word, Chrome and Edge, and every app on Windows and Mac. Liyanawa Editor has the checker built in.",
  ],
  [
    "Is Liyanawa Editor really free?",
    "Yes. Liyanawa Editor is free and open source, and it checks your spelling as you write.",
  ],
  [
    "How much does Pro cost?",
    "Pro is $10 a month per person. You can cancel at any time.",
  ],
  [
    "How do I get Liyanawa for my team?",
    "Contact sales for Enterprise. It covers teams of any size, and the API for your own product.",
  ],
];

export const demoTexts = {
  browser:
    "<p>އައްސަލާމު ޢަލައިކުމް،</p><p>މާދަމާގެ ބައްދަލުވުމުގެ އެޖެންޑާ މި ފޮނުވީ. ސުވާލެއް އޮތްނަމ ގުޅުއްވާށެވެ.</p><p>ޝުކުރިއްޔ</p>",
  editor:
    "<p>މި ސިޓީ ފޮނުވަނީ ތަޢުލީމީ ވުޒާރާގެ މުވައްޒަފުންގެ ސެކްޝަނަށް. ވަޒީފާއަށް ހުށަހެޅުމަށ ބޭނުންވާ ލިޔުންތައް 15 ޑިސެމްބަރު 2026 ގެ ކުރިން ފޮނުވާށެވ.</p>",
  notepad:
    "<p>މިއަދުގެ ބައްދަލުވުމުގައި 2027 ވަނަ އަހަރުގެ ބަޖެޓުގެ މައްސަލަތައް މަޝްވަރާކުރެވުނެވ.</p><p>ކުރިއަށް އޮތް ހަފްތާގައި ޓީމުގެ ހުރިހާ މެމްބަރުން އޮންލައިންކޮށް ބައްދަލުވާނެއެވ.</p>",
};

export type AppId = "word" | "chrome" | "edge" | "windows" | "mac";

export type AppPage = {
  id: AppId;
  name: string;
  brand: Brand;
  line: string;
  title: string;
  text: string;
  icon: Icon;
  tone: Tone;
  window: "word" | "browser" | "pc" | "notes";
  action: Action;
  needs: string;
  steps: [string, string][];
  faqs: [string, string][];
};

const sharedFaqs: [string, string][] = [
  [
    "Is it free?",
    "Yes. Dhivehi and English spelling is free, with no time limit. Pro adds grammar, clarity, tone, rewrites and translation.",
  ],
  [
    "Does my writing leave my computer?",
    "Spelling is checked on your computer, so your writing stays there. Grammar, tone, rewrites and translation send text to our servers, and only after you turn them on.",
  ],
];

export const appPages: AppPage[] = [
  {
    id: "word",
    name: "Microsoft Word",
    brand: "word",
    line: "Check letters, reports and minutes right inside Word",
    title: "Liyanawa for Microsoft Word",
    text: "Check Dhivehi and English in your Word documents. Liyanawa underlines each mistake and shows the fix in a panel next to your document.",
    icon: "word",
    tone: "lagoon",
    window: "word",
    action: { label: "Get the add-in", href: links.wordAddIn },
    needs: "Microsoft 365, or Word 2016 or later",
    steps: [
      [
        "Get the add-in",
        "Open the add-in page and choose Add. Sign in to Microsoft if Word asks you to.",
      ],
      [
        "Open Liyanawa in Word",
        "On the Home tab, choose Liyanawa. The panel opens next to your document.",
      ],
      [
        "Fix your mistakes",
        "Click an underlined word, or choose a fix in the panel.",
      ],
    ],
    faqs: [
      [
        "Which versions of Word does it work in?",
        "Word in Microsoft 365, and Word 2016 or later, on Windows and Mac.",
      ],
      [
        "Can my organisation install it for everyone?",
        "Yes. An admin can deploy the add-in from the Microsoft 365 admin centre. Contact us for help with rollout.",
      ],
      ...sharedFaqs,
    ],
  },
  {
    id: "chrome",
    name: "Chrome",
    brand: "chrome",
    line: "Check email, forms and posts on any website in Chrome",
    title: "Liyanawa for Chrome",
    text: "Check Dhivehi and English in email, forms, posts and documents in Chrome. Liyanawa works on the websites you already use.",
    icon: "browser",
    tone: "sunset",
    window: "browser",
    action: { label: "Add to Chrome", href: links.chrome },
    needs: "The latest version of Chrome",
    steps: [
      [
        "Add the extension",
        "Open the Chrome Web Store page and choose Add to Chrome.",
      ],
      [
        "Pin Liyanawa",
        "Pin Liyanawa to the toolbar so you can turn it on or off for each website.",
      ],
      [
        "Write as usual",
        "Mistakes are underlined as you type. Click one to fix it.",
      ],
    ],
    faqs: [
      [
        "Which websites does it work on?",
        "Most websites with a text box, including Gmail, Outlook, Google Docs and social media.",
      ],
      [
        "Can I turn it off for a website?",
        "Yes. Click Liyanawa in the toolbar and turn it off for the website you are on.",
      ],
      ...sharedFaqs,
    ],
  },
  {
    id: "edge",
    name: "Edge",
    brand: "edge",
    line: "Check email, forms and posts on any website in Edge",
    title: "Liyanawa for Edge",
    text: "Check Dhivehi and English in email, forms, posts and documents in Microsoft Edge. Liyanawa works on the websites you already use.",
    icon: "browser",
    tone: "reef",
    window: "browser",
    action: { label: "Add to Edge", href: links.edge },
    needs: "The latest version of Microsoft Edge",
    steps: [
      ["Add the extension", "Open the Edge Add-ons page and choose Get."],
      [
        "Pin Liyanawa",
        "Pin Liyanawa to the toolbar so you can turn it on or off for each website.",
      ],
      [
        "Write as usual",
        "Mistakes are underlined as you type. Click one to fix it.",
      ],
    ],
    faqs: [
      [
        "Which websites does it work on?",
        "Most websites with a text box, including Gmail, Outlook, Google Docs and social media.",
      ],
      [
        "Can I turn it off for a website?",
        "Yes. Click Liyanawa in the toolbar and turn it off for the website you are on.",
      ],
      ...sharedFaqs,
    ],
  },
  {
    id: "windows",
    name: "Windows",
    brand: "windows",
    line: "Check Dhivehi in Outlook, Teams, Notepad and every app on your PC",
    title: "Liyanawa for Windows",
    text: "Check Dhivehi and English in every app on your PC, from Outlook and Teams to Notepad. Install it once and it runs in the background.",
    icon: "windows",
    tone: "dusk",
    window: "pc",
    action: { label: "Download for Windows", href: links.windows },
    needs: "Windows 10 or later",
    steps: [
      [
        "Download Liyanawa",
        "Download the installer and open it. It takes about a minute.",
      ],
      [
        "Choose your apps",
        "Liyanawa checks every app by default. Turn off any app you want to skip.",
      ],
      [
        "Write as usual",
        "Mistakes are underlined as you type. Click one to fix it.",
      ],
    ],
    faqs: [
      [
        "Which apps does it work in?",
        "Almost every app where you type, including Outlook, Teams, Notepad and WhatsApp.",
      ],
      [
        "Does it slow down my computer?",
        "No. Spelling is checked as you type, and Liyanawa uses very little memory in the background.",
      ],
      ...sharedFaqs,
    ],
  },
  {
    id: "mac",
    name: "macOS",
    brand: "apple",
    line: "Check Dhivehi in Mail, Notes, Pages and every app on your Mac",
    title: "Liyanawa for Mac",
    text: "Check Dhivehi and English in every app on your Mac, from Mail and Pages to Notes. Install it once and it runs from the menu bar.",
    icon: "mac",
    tone: "sand",
    window: "notes",
    action: { label: "Download for Mac", href: links.mac },
    needs: "macOS 11 or later",
    steps: [
      [
        "Download Liyanawa",
        "Download the app and move it to your Applications folder.",
      ],
      [
        "Allow access",
        "Open Liyanawa and allow it in Accessibility settings so it can see what you type.",
      ],
      [
        "Write as usual",
        "Mistakes are underlined as you type. Click one to fix it.",
      ],
    ],
    faqs: [
      [
        "Which apps does it work in?",
        "Almost every app where you type, including Mail, Notes, Pages, Slack and WhatsApp.",
      ],
      [
        "Why does it need Accessibility access?",
        "macOS asks for it so Liyanawa can read the text you type and underline mistakes. Spelling is still checked on your Mac.",
      ],
      ...sharedFaqs,
    ],
  },
];
