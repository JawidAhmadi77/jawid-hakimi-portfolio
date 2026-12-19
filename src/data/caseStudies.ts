import { projects } from "./projects";

export interface CaseStudy {
  name: string;
  challenge: string;
  users: string;
  role: string;
  decisions: { title: string; text: string }[];
  outcome: string;
  lesson: string;
  image: string;
  alt: string;
  tags: string[];
}

const byName = (name: string) => projects.find((p) => p.name === name)!;

export const caseStudies: CaseStudy[] = [
  {
    name: "Hospital PRO",
    challenge:
      "Hospital teams were tracking patients, OPD queues, pharmacy and billing across paper and disconnected tools — slow, error-prone, and impossible to audit.",
    users: "Reception, doctors, pharmacy, laboratory and billing staff.",
    role: "Designed and built end to end — database, Django backend, React interface, Android companion, installation and training.",
    decisions: [
      {
        title: "Offline-first, online when available",
        text: "A hospital cannot stop when the internet does. The system runs on the hospital's own computer or local network, and on a server when remote access is needed.",
      },
      {
        title: "PIN login and audit logs from day one",
        text: "Medical and billing records demand accountability. Every sensitive action is tied to a person, with backups built in — not added later.",
      },
      {
        title: "Pashto and English, side by side",
        text: "Staff work in the language they think in. Bilingual interfaces cut training time and daily mistakes.",
      },
    ],
    outcome:
      "A complete working system: patient records, OPD queue, pharmacy, laboratory and billing in one dashboard, delivered with installation and team training.",
    lesson:
      "Reliability is a feature, not a detail. In a hospital, software earns trust by working every day — offline, in both languages, with a record of who did what. The next step is deeper reporting and finer role permissions as teams grow.",
    image: byName("Hospital PRO").image,
    alt: byName("Hospital PRO").alt,
    tags: byName("Hospital PRO").tags,
  },
  {
    name: "Institute PRO",
    challenge:
      "Institutes lose fees and attendance in paper registers — who paid, who attended, and what is owed becomes guesswork at month end.",
    users: "Institute owners, administrators and teachers.",
    role: "Designed and built end to end — data model, backend, interface and reporting.",
    decisions: [
      {
        title: "Fees counted live",
        text: "Every payment updates balances instantly, so the owner sees today's collection without asking anyone.",
      },
      {
        title: "Simple enough for any team",
        text: "Screens follow the daily workflow — register, collect, mark attendance — instead of forcing staff to learn software logic.",
      },
    ],
    outcome:
      "Students, courses, fees and attendance in one system, with live totals replacing end-of-month register arithmetic.",
    lesson:
      "Simplicity beats feature count. When screens follow the daily workflow, staff actually use the system — and live totals only matter if every payment is entered. The next step is richer reports for owners who want to plan ahead.",
    image: byName("Institute PRO").image,
    alt: byName("Institute PRO").alt,
    tags: byName("Institute PRO").tags,
  },
  {
    name: "SuperMarket PRO",
    challenge:
      "Shops need fast sales at the till, honest stock counts, and khata credit records customers trust — usually split across notebooks and memory.",
    users: "Shop owners, cashiers and stock staff.",
    role: "Designed and built end to end — POS flow, stock and khata ledger, daily reporting.",
    decisions: [
      {
        title: "Till speed first",
        text: "The sale flow is built for the queue at the counter: few taps, clear totals, no waiting on the network.",
      },
      {
        title: "Khata as a first-class ledger",
        text: "Credit is how Afghan shops run. Customer balances are tracked properly, with a history both sides can check.",
      },
    ],
    outcome:
      "POS sales, stock and khata from till to daily report, with reliable backups protecting the shop's records.",
    lesson:
      "Speed and trust decide adoption. A till flow that slows the queue will be abandoned, and a khata ledger only works if both sides believe it. The next step is stronger stock alerts before items run out.",
    image: byName("SuperMarket PRO").image,
    alt: byName("SuperMarket PRO").alt,
    tags: byName("SuperMarket PRO").tags,
  },
  {
    name: "Restaurant PRO",
    challenge:
      "Orders, tables, kitchen and billing drift apart during busy service — tickets get lost and bills get argued over.",
    users: "Restaurant owners, waiters, kitchen and cashier.",
    role: "Designed and built end to end — table and order flow, kitchen workflow, billing.",
    decisions: [
      {
        title: "One screen for the whole floor",
        text: "Tables, open orders and kitchen status stay visible together, so nothing waits on someone remembering it.",
      },
      {
        title: "Billing tied to the order",
        text: "The bill is generated from what was actually ordered and served — fewer disputes, cleaner closing.",
      },
    ],
    outcome:
      "Tables, orders, kitchen and billing managed in one system built for busy service hours.",
    lesson:
      "Design for the busiest hour, not the quiet one. If tables, kitchen and billing stay clear during full service, the system disappears into the work. The next step is deeper sales reporting for owners.",
    image: byName("Restaurant PRO").image,
    alt: byName("Restaurant PRO").alt,
    tags: byName("Restaurant PRO").tags,
  },
  {
    name: "Maison Élégance",
    challenge:
      "A luxury fashion brand needs a storefront that feels as premium as its products — fast, elegant, and easy to order from on a phone.",
    users: "Fashion shoppers browsing and ordering on mobile and desktop.",
    role: "Designed and built the complete demo storefront — layout, product presentation and ordering flow.",
    decisions: [
      { title: "Editorial, not template", text: "Large imagery, restrained typography and generous space — the design sells the feeling before the product." },
      { title: "Mobile-first ordering", text: "Most shoppers arrive on phones, so browsing and ordering stay effortless on small screens." },
    ],
    outcome:
      "A live luxury storefront demo that shows exactly how a premium brand site can look and feel — open it and judge the quality yourself.",
    lesson:
      "Premium is restraint: fewer elements, better spacing, honest imagery. The next step for a real brand is payments and inventory connected behind the same design.",
    image: byName("Maison Élégance").image,
    alt: byName("Maison Élégance").alt,
    tags: byName("Maison Élégance").tags,
  },
  {
    name: "Notes PRO",
    challenge:
      "Pashto-speaking users deserve note apps in their own language — most apps ignore them or translate poorly.",
    users: "Pashto-speaking students and professionals keeping daily notes.",
    role: "Designed and built the Flutter app end to end — interface, storage and Pashto experience.",
    decisions: [
      { title: "Pashto first", text: "The whole experience is built around Pashto reading and writing, not translated as an afterthought." },
      { title: "Fast and offline", text: "Notes open instantly and work without internet — the way people actually use them." },
    ],
    outcome:
      "A working Pashto notes app proving mobile products can serve local users properly.",
    lesson:
      "Language is a feature. Building in the user's own language builds trust no translation layer can. The next step is sync and sharing between devices.",
    image: byName("Notes PRO").image,
    alt: byName("Notes PRO").alt,
    tags: byName("Notes PRO").tags,
  },
];
