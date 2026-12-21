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

export const DEFAULT_CMS_CONTENT: SiteCmsContent = {
  hero: {
    eyebrow: "Nairobi, Kenya / Design · Cost planning · Construction",
    title: "Every project has a purpose. We take the time to understand it.",
    lede: "Behind every development is a vision, an investment and a set of expectations that deserve careful consideration. Whether residential, commercial or institutional, ATRO brings together professional expertise, thoughtful planning and coordinated construction solutions to help move project objectives forward.",
    primaryCtaLabel: "Start a project",
    secondaryCtaLabel: "Explore our work",
    image: "/catalog/images/hero.webp",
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

export function mergeCmsContent(raw: unknown): SiteCmsContent {
  if (!raw || typeof raw !== "object") return DEFAULT_CMS_CONTENT;
  const obj = raw as Partial<SiteCmsContent>;

  return {
    hero: { ...DEFAULT_CMS_CONTENT.hero, ...(obj.hero ?? {}) },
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
