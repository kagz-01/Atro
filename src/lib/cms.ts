import { ABROAD_FAQS } from "@/lib/diaspora/abroad";
import {
  COMPANY,
  PROJECTS,
  SERVICES,
  type Project,
  type ProjectStatus,
  type ProjectType,
  type Service,
} from "@/lib/site";

export type CmsHero = {
  eyebrow: string;
  title: string;
  lede: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  image: string;
};

export type CmsIdentity = {
  tagline: string;
  description: string;
  email: string;
  phoneDisplay: string;
  phoneTel: string;
  address: string;
  registeredName: string;
  registeredAddress: string;
  kraPin: string;
  hours: string;
};

export type CmsFaqItem = {
  q: string;
  a: string;
};

export type CmsReviewItem = {
  quote: string;
  author: string;
  role: string;
};

export type CmsProjectItem = {
  slug: string;
  name: string;
  location: string;
  zone?: string;
  type: ProjectType;
  status: ProjectStatus;
  year?: string;
  area?: string;
  duration?: string;
  scope: string;
  role?: string;
  challenge?: string;
  solution?: string;
  excerpt: string;
  image: string;
  featured?: boolean;
};

export type CmsServiceOverride = {
  slug: string;
  title: string;
  kicker: string;
  lede: string;
  included: string[];
  deliverables: string[];
  deliveryModel: string;
  inputs: string[];
  note?: string;
};

export type CmsSeoEntry = {
  path: string;
  label: string;
  title: string;
  description: string;
  keywords: string;
  noindex: boolean;
};

export type HomeSectionId =
  | "dossier"
  | "work"
  | "liveProject"
  | "services"
  | "ticker"
  | "portal"
  | "reviews"
  | "tools"
  | "myhardware"
  | "faq"
  | "cta";

export type CmsSectionConfig<T extends string = string> = {
  id: T;
  label: string;
  enabled: boolean;
};

export type CmsLiveMoment = {
  date: string;
  title: string;
  caption: string;
  image: string;
};

export type CmsHomeCopy = {
  dossierKicker: string;
  dossierTitle: string;
  dossierBody: string;
  workKicker: string;
  workTitle: string;
  workSubtitle: string;
  liveKicker: string;
  liveTitle: string;
  liveProjectSlug: string;
  liveSubtitle: string;
  liveMoments: CmsLiveMoment[];
  servicesKicker: string;
  servicesTitle: string;
  reviewsKicker: string;
  reviewsTitle: string;
  reviewsSubtitle: string;
  toolsKicker: string;
  toolsTitle: string;
  toolsSubtitle: string;
  myhardwareKicker: string;
  myhardwareTitle: string;
  myhardwareBody: string;
  faqKicker: string;
  faqTitle: string;
  faqSubtitle: string;
  ctaTitle: string;
  ctaBody: string;
  ctaLabel: string;
};

export type DiasporaSectionId =
  | "evidence"
  | "journey"
  | "portal"
  | "projectCircle"
  | "serviceOverview"
  | "tools"
  | "myhardware"
  | "assurance"
  | "faq"
  | "cta";

export type CmsDiasporaContent = {
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    lede: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    image: string;
    highlights: string[];
  };
  sections: CmsSectionConfig<DiasporaSectionId>[];
  evidence: {
    badge: string;
    title: string;
    body: string;
    projectSlug: string;
    designImage: string;
    designCaption: string;
    siteImage: string;
    siteCaption: string;
  };
  projectCircle: {
    kicker: string;
    title: string;
    body: string;
    bullets: string[];
  };
  faqs: CmsFaqItem[];
  cta: {
    title: string;
    body: string;
    ctaLabel: string;
  };
};

export type SiteCmsContent = {
  hero: CmsHero;
  homeSections: CmsSectionConfig<HomeSectionId>[];
  homeCopy: CmsHomeCopy;
  diaspora: CmsDiasporaContent;
  identity: CmsIdentity;
  faqs: CmsFaqItem[];
  reviews: CmsReviewItem[];
  projects: CmsProjectItem[];
  services: CmsServiceOverride[];
  seo: CmsSeoEntry[];
};

export const DEFAULT_HOME_FAQS: CmsFaqItem[] = [
  {
    q: "Do I need drawings or a plot before contacting ATRO?",
    a: "No. You can start at the idea or feasibility stage, with an existing plot, or with completed drawings ready for cost planning and construction.",
  },
  {
    q: "How does ATRO price a project without guessing from square metres?",
    a: "We do not generate instant whole-build totals from floor area alone. Project pricing follows a defined brief, site assessment, measured quantities (BOQ), stated exclusions, and current supplier quotations.",
  },
  {
    q: "How do diaspora clients follow progress and approve payments?",
    a: "Diaspora clients use the same project record with timezone-aware scheduling, weekly written Friday updates with dated photographs, recorded portal approvals, and milestone-linked payments.",
  },
  {
    q: "Can I involve a local family member or adviser on my project?",
    a: "Yes. Through the portal's Project Circle, owners can invite a local representative to a single named project to read updates, request site visits, and submit recommendations while keeping final approvals and payments with the owner.",
  },
  {
    q: "How can I verify ATRO before committing?",
    a: "You can review our verification guide, check public Kenyan registers (NCA, BORAQS, EBK, BRS), visit our Nairobi office, or use our browser-only red-flag checker.",
  },
];

export const DEFAULT_REVIEWS: CmsReviewItem[] = [
  {
    quote:
      "Having the BOQ and weekly progress photos in one place kept our family build disciplined from foundation to finishes.",
    author: "Wanjiku M.",
    role: "Residential Build · Kiambu",
  },
  {
    quote:
      "Managing from London worked because every Friday update listed what was completed, what was planned, and what needed a decision.",
    author: "David K.",
    role: "Diaspora Client · United Kingdom",
  },
  {
    quote:
      "Bringing cost planning into the design stage early prevented us from committing to drawings we could not fund.",
    author: "Sarah N.",
    role: "Commercial Fit-Out · Nairobi",
  },
  {
    quote:
      "Clear milestone certificates and documented variations made it straightforward for our board to approve each stage.",
    author: "James O.",
    role: "Institutional Committee · Mombasa",
  },
  {
    quote:
      "From site assessment to snagging and handover records, every assumption and instruction stayed traceable.",
    author: "Grace W.",
    role: "Homeowner · Karen",
  },
  {
    quote:
      "Reconfiguring our workspace with phased scheduling kept operations moving while the interior fit-out was completed.",
    author: "Peter M.",
    role: "Office Renovation · Nairobi",
  },
];

export const DEFAULT_SEO_ENTRIES: CmsSeoEntry[] = [
  {
    path: "/",
    label: "Home",
    title: "ATRO Design & Construction — Design, cost planning and construction in Kenya",
    description: COMPANY.lede,
    keywords: "construction company Kenya, design and build Nairobi, quantity surveying Kenya",
    noindex: false,
  },
  {
    path: "/projects",
    label: "Work / Projects",
    title: "Work — ATRO Design & Construction",
    description:
      "Browse documented ATRO projects and clearly labelled illustrative concepts by project type, status and location.",
    keywords: "ATRO projects, Kenya residential architecture, commercial construction Nairobi",
    noindex: false,
  },
  {
    path: "/services",
    label: "Services",
    title: "Services — ATRO Design & Construction",
    description:
      "Architectural design, structural engineering, BOQs and cost planning, construction management and after-handover care.",
    keywords: "architectural design Kenya, BOQ cost planning, construction supervision Nairobi",
    noindex: false,
  },
  {
    path: "/process",
    label: "How We Work",
    title: "Our process — ATRO Design & Construction",
    description:
      "Eight steps from consultation to handover: assessment, design, cost planning, approvals, construction and communication.",
    keywords: "construction process Kenya, building stages Nairobi, handover checklist",
    noindex: false,
  },
  {
    path: "/diaspora",
    label: "Building from Abroad",
    title: "Building in Kenya from abroad — ATRO Design & Construction",
    description:
      "Manage your Kenya project with greater visibility, wherever you are. Documented progress, recorded approvals and a private project workspace.",
    keywords: "diaspora construction Kenya, build in Kenya from UK US, remote project management",
    noindex: false,
  },
  {
    path: "/about",
    label: "About",
    title: "About ATRO — Design & Construction",
    description:
      "Meet ATRO: a Nairobi-based design and construction studio connecting practical design, cost planning and project delivery across Kenya.",
    keywords: "about ATRO, Nairobi design and construction practice",
    noindex: false,
  },
  {
    path: "/zones",
    label: "Coverage Zones",
    title: "Where we build — Zone coverage | ATRO",
    description:
      "ATRO coverage across Nairobi, Kiambu, Machakos, Kajiado, the Coast, Nakuru and Kisumu.",
    keywords: "building contractors Nairobi, Kiambu contractors, Kenya construction zones",
    noindex: false,
  },
  {
    path: "/tools",
    label: "Decision Tools",
    title: "Tools | ATRO Design & Construction",
    description:
      "Construction planning tools: dated PPRA material-price references, 47-county coverage search, and a preliminary BOQ worksheet.",
    keywords: "Kenya building material prices, BOQ worksheet Kenya, construction coverage map",
    noindex: false,
  },
  {
    path: "/verify",
    label: "Verify Credentials",
    title: "Verify anyone, including us — ATRO",
    description:
      "The Kenyan registers that prove a builder or professional is real, how to search each one yourself, and what common claims do not prove.",
    keywords: "verify contractor Kenya, NCA register, BORAQS EBK lookup",
    noindex: false,
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact — ATRO Design & Construction",
    description:
      "Get in touch with ATRO. Call, email, or start a project brief from anywhere in Kenya or abroad.",
    keywords: "contact ATRO Nairobi, construction consultation Kenya",
    noindex: false,
  },
];

function projectToCms(p: Project): CmsProjectItem {
  return {
    slug: p.slug,
    name: p.name,
    location: p.location,
    zone: p.zone,
    type: p.type,
    status: p.status,
    year: p.year,
    area: p.area,
    duration: p.duration,
    scope: p.scope,
    role: p.role,
    challenge: p.challenge,
    solution: p.solution,
    excerpt: p.excerpt,
    image: p.image,
    featured: p.featured,
  };
}

function serviceToCms(s: Service): CmsServiceOverride {
  return {
    slug: s.slug,
    title: s.title,
    kicker: s.kicker,
    lede: s.lede,
    included: [...s.included],
    deliverables: s.deliverables ? [...s.deliverables] : [],
    deliveryModel: s.deliveryModel ?? "",
    inputs: [...s.inputs],
    note: s.note,
  };
}

const DEFAULT_LIVE_PROJECT = PROJECTS.find((p) => p.slug === "pcea-baraka-church");
const DEFAULT_LIVE_MOMENTS: CmsLiveMoment[] = [
  ...(DEFAULT_LIVE_PROJECT
    ? [
        {
          date: "Design intent",
          title: DEFAULT_LIVE_PROJECT.name,
          caption: DEFAULT_LIVE_PROJECT.excerpt,
          image: DEFAULT_LIVE_PROJECT.image,
        },
      ]
    : []),
  ...(DEFAULT_LIVE_PROJECT?.timeline?.map((m) => ({
    date: m.date,
    title: m.title,
    caption: m.caption,
    image: m.image,
  })) ?? []),
];

export const DEFAULT_HOME_SECTIONS: CmsSectionConfig<HomeSectionId>[] = [
  { id: "dossier", label: "Practice & Safeguards", enabled: true },
  { id: "work", label: "Selected Work", enabled: true },
  { id: "liveProject", label: "Live Project Stage-by-Stage", enabled: true },
  { id: "services", label: "Services Overview", enabled: true },
  { id: "ticker", label: "Scrolling Trust Signals", enabled: true },
  { id: "portal", label: "Client Portal Preview", enabled: true },
  { id: "reviews", label: "Client Reviews", enabled: true },
  { id: "tools", label: "Decision-Support Tools", enabled: true },
  { id: "myhardware", label: "MyHardware by ATRO", enabled: true },
  { id: "faq", label: "FAQs", enabled: true },
  { id: "cta", label: "Bottom Call-to-Action", enabled: true },
];

export const DEFAULT_DIASPORA_SECTIONS: CmsSectionConfig<DiasporaSectionId>[] = [
  { id: "evidence", label: "Design-to-Site Comparison", enabled: true },
  { id: "journey", label: "Decision Trail & 8-Step Process", enabled: true },
  { id: "portal", label: "Diaspora Portal Preview", enabled: true },
  { id: "projectCircle", label: "Project Circle (Local Rep)", enabled: true },
  { id: "serviceOverview", label: "One-Team Service Summary", enabled: true },
  { id: "tools", label: "Useful Tools Grid", enabled: true },
  { id: "myhardware", label: "MyHardware by ATRO", enabled: true },
  { id: "assurance", label: "Safeguards & Communication", enabled: true },
  { id: "faq", label: "Diaspora FAQs", enabled: true },
  { id: "cta", label: "Bottom Call-to-Action", enabled: true },
];

export const DEFAULT_CMS_CONTENT: SiteCmsContent = {
  hero: {
    eyebrow: "Nairobi, Kenya / Design · Cost planning · Construction",
    title: "Every project has a purpose. We take the time to understand it.",
    lede: "Behind every development is a vision, an investment and a set of expectations that deserve careful consideration. Whether residential, commercial or institutional, ATRO brings together professional expertise, thoughtful planning and coordinated construction solutions to help move project objectives forward.",
    primaryCtaLabel: "Start a project",
    secondaryCtaLabel: "Explore our work",
    image: "/catalog/images/hero.webp",
  },
  homeSections: DEFAULT_HOME_SECTIONS,
  homeCopy: {
    dossierKicker: "Practice & safeguards",
    dossierTitle: "Accountability built into the project record.",
    dossierBody:
      "Across 8 published coverage zones and an 8-stage delivery sequence, ATRO keeps scope, costs, site records and client approvals in one traceable place.",
    workKicker: "Selected work",
    workTitle: "Project records, clearly labelled.",
    workSubtitle:
      "Each project card distinguishes active sites, work in design, completed builds and illustrative concepts.",
    liveKicker: "One live project, stage by stage",
    liveTitle: "Watch the design take shape on site.",
    liveProjectSlug: "pcea-baraka-church",
    liveSubtitle: "PCEA Baraka Church · Embu · Dated design intent and site progress records",
    liveMoments: DEFAULT_LIVE_MOMENTS,
    servicesKicker: "What we do",
    servicesTitle: "Design the brief. Price the work. Deliver the build.",
    reviewsKicker: "Client perspectives · Illustrative examples",
    reviewsTitle: "How clarity and documentation show up on a project.",
    reviewsSubtitle:
      "Representative feedback themes illustrating how local, diaspora and institutional clients use ATRO’s reporting and milestone controls. Verified, attributed reviews are published only with explicit client permission.",
    toolsKicker: "Decision support",
    toolsTitle: "Reference tools with clear sources and limits.",
    toolsSubtitle:
      "Free planning tools to review dated material-price references, check county coverage and structure draft quantities before formal pricing.",
    myhardwareKicker: "Materials & sourcing",
    myhardwareTitle: "Looking for building materials?",
    myhardwareBody:
      "MyHardware by ATRO helps you compare products and explore sourcing options. ATRO remains your route for design, planning and project delivery.",
    faqKicker: "Common questions",
    faqTitle: "Clear answers before you commit.",
    faqSubtitle:
      "How ATRO scopes projects, handles pricing assumptions, coordinates diaspora builds and supports independent verification.",
    ctaTitle: "Have a project in mind?",
    ctaBody:
      "Whether you already have a site and drawings or are still testing feasibility, scope and budget, share your objectives. We will review what is needed and advise on the right next step.",
    ctaLabel: "Start a project",
  },
  diaspora: {
    hero: {
      eyebrow: "Nairobi, Kenya / For clients worldwide",
      title: "Manage your Kenya project with greater visibility,",
      highlight: "wherever you are.",
      lede: "Distance should not mean being disconnected from important project decisions. ATRO provides a structured approach to design coordination, cost planning, construction oversight and project communication, supported by documented progress, recorded approvals and a private project workspace.",
      primaryCtaLabel: "Start a project",
      secondaryCtaLabel: "How it works",
      image: "/catalog/images/sigona-villa-front-view.webp",
      highlights: [
        "Weekly written updates",
        "Payments tied to verified work",
        "One project record, wherever you are",
      ],
    },
    sections: DEFAULT_DIASPORA_SECTIONS,
    evidence: {
      badge: "Design to site",
      title: "See the plan beside the progress.",
      body: "Sigona Villa · Sigona, Kiambu. Compare the design intent with a dated foundation-stage site record from the same project.",
      projectSlug: "sigona-villa",
      designImage: "/catalog/images/sigona-villa-front-view.webp",
      designCaption: "Design intent",
      siteImage: "/catalog/images/sigona-villa-foundation-progress-01.webp",
      siteCaption: "Foundation-stage record · 23 Sep 2026",
    },
    projectCircle: {
      kicker: "Project circle · Scoped local representation",
      title: "Involve a trusted local representative without handing over control.",
      body: "Owners can invite a family member, advocate or local adviser to a single named project in the portal. Representatives can read shared milestone updates, request a site visit and submit recommendations on open decisions—while every final approval, financial record and contract change remains strictly with the owner.",
      bullets: [
        "Single-use invitation matched to the representative's verified email",
        "7-day invitation expiry and 90-day scoped access, revocable by the owner",
        "No access to payment ledgers, other projects, or final milestone sign-off",
      ],
    },
    faqs: ABROAD_FAQS.map((f) => ({ q: f.q, a: f.a })),
    cta: {
      title: "Planning a build in Kenya?",
      body: "Share the brief and we will tell you the next practical step.",
      ctaLabel: "Start a project",
    },
  },
  identity: {
    tagline: COMPANY.tagline,
    description: COMPANY.description,
    email: COMPANY.email,
    phoneDisplay: COMPANY.phoneDisplay,
    phoneTel: COMPANY.phoneTel,
    address: COMPANY.address,
    registeredName: COMPANY.registeredName,
    registeredAddress: COMPANY.registeredAddress,
    kraPin: COMPANY.kraPin,
    hours: COMPANY.hours,
  },
  faqs: DEFAULT_HOME_FAQS,
  reviews: DEFAULT_REVIEWS,
  projects: PROJECTS.map(projectToCms),
  services: SERVICES.map(serviceToCms),
  seo: DEFAULT_SEO_ENTRIES,
};

function mergeSectionList<T extends string>(
  defaults: CmsSectionConfig<T>[],
  incoming?: CmsSectionConfig<T>[],
): CmsSectionConfig<T>[] {
  if (!Array.isArray(incoming) || incoming.length === 0) return defaults;
  const byId = new Map(defaults.map((d) => [d.id, d]));
  const result: CmsSectionConfig<T>[] = [];
  const seen = new Set<T>();
  for (const item of incoming) {
    const def = byId.get(item.id);
    if (def && !seen.has(def.id)) {
      result.push({ id: def.id, label: def.label, enabled: item.enabled !== false });
      seen.add(def.id);
    }
  }
  for (const def of defaults) {
    if (!seen.has(def.id)) result.push(def);
  }
  return result;
}

export function mergeCmsContent(raw: unknown): SiteCmsContent {
  if (!raw || typeof raw !== "object") return DEFAULT_CMS_CONTENT;
  const obj = raw as Partial<SiteCmsContent>;

  return {
    hero: { ...DEFAULT_CMS_CONTENT.hero, ...(obj.hero ?? {}) },
    homeSections: mergeSectionList(DEFAULT_HOME_SECTIONS, obj.homeSections),
    homeCopy: {
      ...DEFAULT_CMS_CONTENT.homeCopy,
      ...(obj.homeCopy ?? {}),
      liveMoments:
        Array.isArray(obj.homeCopy?.liveMoments) && obj.homeCopy.liveMoments.length > 0
          ? obj.homeCopy.liveMoments
          : DEFAULT_CMS_CONTENT.homeCopy.liveMoments,
    },
    diaspora: {
      hero: {
        ...DEFAULT_CMS_CONTENT.diaspora.hero,
        ...(obj.diaspora?.hero ?? {}),
        highlights:
          Array.isArray(obj.diaspora?.hero?.highlights) &&
          obj.diaspora.hero.highlights.length > 0
            ? obj.diaspora.hero.highlights
            : DEFAULT_CMS_CONTENT.diaspora.hero.highlights,
      },
      sections: mergeSectionList(DEFAULT_DIASPORA_SECTIONS, obj.diaspora?.sections),
      evidence: {
        ...DEFAULT_CMS_CONTENT.diaspora.evidence,
        ...(obj.diaspora?.evidence ?? {}),
      },
      projectCircle: {
        ...DEFAULT_CMS_CONTENT.diaspora.projectCircle,
        ...(obj.diaspora?.projectCircle ?? {}),
        bullets:
          Array.isArray(obj.diaspora?.projectCircle?.bullets) &&
          obj.diaspora.projectCircle.bullets.length > 0
            ? obj.diaspora.projectCircle.bullets
            : DEFAULT_CMS_CONTENT.diaspora.projectCircle.bullets,
      },
      faqs:
        Array.isArray(obj.diaspora?.faqs) && obj.diaspora.faqs.length > 0
          ? obj.diaspora.faqs
          : DEFAULT_CMS_CONTENT.diaspora.faqs,
      cta: { ...DEFAULT_CMS_CONTENT.diaspora.cta, ...(obj.diaspora?.cta ?? {}) },
    },
    identity: { ...DEFAULT_CMS_CONTENT.identity, ...(obj.identity ?? {}) },
    faqs: Array.isArray(obj.faqs) && obj.faqs.length > 0 ? obj.faqs : DEFAULT_CMS_CONTENT.faqs,
    reviews:
      Array.isArray(obj.reviews) && obj.reviews.length > 0
        ? obj.reviews
        : DEFAULT_CMS_CONTENT.reviews,
    projects:
      Array.isArray(obj.projects) && obj.projects.length > 0
        ? obj.projects
        : DEFAULT_CMS_CONTENT.projects,
    services:
      Array.isArray(obj.services) && obj.services.length > 0
        ? obj.services
        : DEFAULT_CMS_CONTENT.services,
    seo:
      Array.isArray(obj.seo) && obj.seo.length > 0
        ? DEFAULT_CMS_CONTENT.seo.map((def) => {
            const override = obj.seo?.find((item) => item.path === def.path);
            return override ? { ...def, ...override } : def;
          })
        : DEFAULT_CMS_CONTENT.seo,
  };
}
