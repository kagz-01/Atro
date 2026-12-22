import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Globe,
  Layers,
  Monitor,
  Plus,
  RotateCcw,
  Save,
  Search,
  Smartphone,
  Sparkles,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { CmsImageField } from "@/components/admin/cms-image-field";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/field";
import {
  DEFAULT_CMS_CONTENT,
  type CmsProjectItem,
  type CmsSectionConfig,
  type CmsServiceOverride,
  type SiteCmsContent,
} from "@/lib/cms";
import { getAdminCmsWorkspace, saveAdminCmsWorkspace } from "@/lib/cms-server";
import { CMS_DRAFT_PREVIEW_STORAGE_KEY } from "@/lib/use-published-cms";
import type { ProjectStatus, ProjectType } from "@/lib/site";
import { cn } from "@/lib/utils";

export type CmsSection = "site" | "diaspora" | "projects" | "services" | "seo";

const PROJECT_TYPES: ProjectType[] = [
  "Residential",
  "Commercial",
  "Institutional",
  "Church",
  "School",
  "Renovation",
];

const PROJECT_STATUSES: ProjectStatus[] = [
  "Completed",
  "Ongoing",
  "In design",
  "Proposed",
  "Illustrative",
];

const cardClass = "rounded-2xl border border-ink/10 bg-white p-5 shadow-xs sm:p-6";

export function AdminCmsStudio({ section }: { section: CmsSection }) {
  const queryClient = useQueryClient();
  const {
    data: workspace,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["admin-cms-workspace"],
    queryFn: () => getAdminCmsWorkspace({ data: undefined }),
  });

  const [draft, setDraft] = useState<SiteCmsContent>(DEFAULT_CMS_CONTENT);
  const [saving, setSaving] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [previewRoute, setPreviewRoute] = useState<"/" | "/diaspora" | "/projects" | "/services">(
    section === "diaspora" ? "/diaspora" : "/",
  );
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    if (section === "diaspora") setPreviewRoute("/diaspora");
    else if (section === "projects") setPreviewRoute("/projects");
    else if (section === "services") setPreviewRoute("/services");
    else if (section === "site") setPreviewRoute("/");
  }, [section]);

  useEffect(() => {
    if (!previewOpen || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(CMS_DRAFT_PREVIEW_STORAGE_KEY, JSON.stringify(draft));
      iframeRef.current?.contentWindow?.postMessage(
        { type: "atro-cms-preview-sync", payload: draft },
        window.location.origin,
      );
    } catch {
      // Ignore storage quota errors during preview
    }
  }, [draft, previewOpen]);

  useEffect(() => {
    if (workspace?.draft) {
      setDraft(workspace.draft);
    }
  }, [workspace]);

  const isDirty = useMemo(() => {
    if (!workspace) return false;
    return JSON.stringify(draft) !== JSON.stringify(workspace.draft);
  }, [draft, workspace]);

  const hasUnpublished = Boolean(workspace?.hasUnpublishedChanges) || isDirty;

  async function handleSave(publish: boolean) {
    setSaving(true);
    try {
      const next = await saveAdminCmsWorkspace({
        data: {
          content: draft as unknown as Record<string, unknown>,
          publish,
        },
      });
      setDraft(next.draft);
      queryClient.setQueryData(["admin-cms-workspace"], next);
      await queryClient.invalidateQueries({ queryKey: ["published-cms-content"] });
      toast.success(publish ? "Saved and published to live site." : "Draft saved.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save site content.");
    } finally {
      setSaving(false);
    }
  }

  function discardLocalDraft() {
    if (workspace?.published) {
      setDraft(workspace.published);
      toast.info("Reverted editor to currently published version (save to persist).");
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-white p-8 text-sm text-ink/60">
        Loading CMS workspace…
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
        {error instanceof Error ? error.message : "Could not load CMS workspace."}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sticky HCI Publish Bar */}
      <div className="sticky top-[3.75rem] z-10 flex flex-col gap-3 rounded-2xl border border-ink/12 bg-white/95 p-3.5 shadow-sm backdrop-blur-md sm:top-[4.25rem] sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]",
              hasUnpublished
                ? "bg-amber-100 text-amber-900"
                : "bg-emerald-100 text-emerald-900",
            )}
          >
            {hasUnpublished ? (
              <>
                <AlertTriangle className="size-3.5" />
                Unpublished changes
              </>
            ) : (
              <>
                <CheckCircle2 className="size-3.5" />
                Live &amp; synced
              </>
            )}
          </span>
          {workspace?.publishedAt ? (
            <span className="text-xs text-ink/55">
              Last published {new Date(workspace.publishedAt).toLocaleDateString("en-KE")}
              {workspace.updatedBy ? ` · ${workspace.updatedBy}` : ""}
            </span>
          ) : (
            <span className="text-xs text-ink/55">Using baseline defaults</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-11"
            onClick={() => setPreviewOpen(true)}
          >
            <Eye className="size-3.5" />
            Preview draft
          </Button>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-ink/15 px-3 text-xs font-medium text-maroon hover:bg-cream"
          >
            Live site
            <ArrowUpRight className="size-3" />
          </a>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-11"
            disabled={saving}
            onClick={discardLocalDraft}
          >
            <RotateCcw className="size-3.5" />
            Reset to live
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-11"
            disabled={saving || !workspace?.dbReady}
            onClick={() => void handleSave(false)}
          >
            <Save className="size-3.5" />
            Save draft
          </Button>
          <Button
            type="button"
            size="sm"
            className="min-h-11"
            disabled={saving || !workspace?.dbReady}
            onClick={() => void handleSave(true)}
          >
            <Sparkles className="size-3.5" />
            {saving ? "Publishing…" : "Save & Publish"}
          </Button>
        </div>
      </div>

      {workspace && !workspace.dbReady ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
          <strong>Database migration pending:</strong> Run <code className="rounded bg-amber-100 px-1.5 py-0.5">npm run db:migrate</code> once your database is connected to persist CMS drafts and publish changes live. You can inspect and test all editor fields below right now.
        </div>
      ) : null}

      {section === "site" ? <SiteAndHeroEditor draft={draft} setDraft={setDraft} /> : null}
      {section === "diaspora" ? <DiasporaCmsEditor draft={draft} setDraft={setDraft} /> : null}
      {section === "projects" ? <ProjectsCmsEditor draft={draft} setDraft={setDraft} /> : null}
      {section === "services" ? <ServicesCmsEditor draft={draft} setDraft={setDraft} /> : null}
      {section === "seo" ? <SeoCmsEditor draft={draft} setDraft={setDraft} /> : null}

      {previewOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Draft Preview"
          className="fixed inset-0 z-50 flex flex-col bg-ink/85 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1a090c] px-4 py-3 text-paper sm:px-6">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="rounded-full bg-gold/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                Draft preview
              </span>
              <div className="inline-flex rounded-xl border border-white/15 bg-white/5 p-1">
                {(
                  [
                    ["/", "Home"],
                    ["/diaspora", "Diaspora"],
                    ["/projects", "Work"],
                    ["/services", "Services"],
                  ] as const
                ).map(([routePath, label]) => (
                  <button
                    key={routePath}
                    type="button"
                    onClick={() => setPreviewRoute(routePath)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors",
                      previewRoute === routePath
                        ? "bg-gold text-maroon"
                        : "text-paper/75 hover:text-white",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="Preview viewport"
                className="inline-flex rounded-xl border border-white/15 bg-white/5 p-1"
              >
                <button
                  type="button"
                  aria-pressed={previewDevice === "desktop"}
                  onClick={() => setPreviewDevice("desktop")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors",
                    previewDevice === "desktop"
                      ? "bg-white text-maroon"
                      : "text-paper/75 hover:text-white",
                  )}
                >
                  <Monitor className="size-3.5" />
                  Desktop
                </button>
                <button
                  type="button"
                  aria-pressed={previewDevice === "mobile"}
                  onClick={() => setPreviewDevice("mobile")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors",
                    previewDevice === "mobile"
                      ? "bg-white text-maroon"
                      : "text-paper/75 hover:text-white",
                  )}
                >
                  <Smartphone className="size-3.5" />
                  Mobile (390px)
                </button>
              </div>

              <Button
                type="button"
                size="sm"
                variant="gold"
                disabled={saving || !workspace?.dbReady}
                onClick={() => void handleSave(true)}
              >
                <Sparkles className="size-3.5" />
                {saving ? "Publishing…" : "Publish"}
              </Button>

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="grid size-9 place-items-center rounded-xl border border-white/15 text-paper/80 hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-auto p-3 sm:p-6">
            <div
              className={cn(
                "overflow-hidden bg-white shadow-2xl transition-all duration-200",
                previewDevice === "mobile"
                  ? "h-[min(844px,calc(100vh-7rem))] w-[390px] max-w-full rounded-[2rem] border-[6px] border-[#2c1518]"
                  : "h-full w-full max-w-[1440px] rounded-xl border border-white/15",
              )}
            >
              <iframe
                ref={iframeRef}
                title={`ATRO ${previewDevice} draft preview`}
                src={`${previewRoute}?cmsPreview=1`}
                onLoad={() => {
                  try {
                    iframeRef.current?.contentWindow?.postMessage(
                      { type: "atro-cms-preview-sync", payload: draft },
                      window.location.origin,
                    );
                  } catch {
                    // Ignore cross-origin errors
                  }
                }}
                className="size-full border-0 bg-paper"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ── 1. Site, Hero, Identity, FAQs & Reviews ── */

function SiteAndHeroEditor({
  draft,
  setDraft,
}: {
  draft: SiteCmsContent;
  setDraft: React.Dispatch<React.SetStateAction<SiteCmsContent>>;
}) {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className={cardClass}>
        <div className="mb-4 flex items-center gap-2">
          <FileText className="size-4 text-gold" />
          <h2 className="font-display text-xl text-maroon">Homepage Hero</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="cms-hero-eyebrow">Eyebrow line</Label>
            <Input
              id="cms-hero-eyebrow"
              value={draft.hero.eyebrow}
              onChange={(e) =>
                setDraft((c) => ({ ...c, hero: { ...c.hero, eyebrow: e.target.value } }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="cms-hero-title">Main H1 Headline</Label>
            <Input
              id="cms-hero-title"
              value={draft.hero.title}
              onChange={(e) =>
                setDraft((c) => ({ ...c, hero: { ...c.hero, title: e.target.value } }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="cms-hero-lede">Hero supporting copy</Label>
            <Textarea
              id="cms-hero-lede"
              rows={3}
              value={draft.hero.lede}
              onChange={(e) =>
                setDraft((c) => ({ ...c, hero: { ...c.hero, lede: e.target.value } }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="cms-hero-cta1">Primary CTA label</Label>
            <Input
              id="cms-hero-cta1"
              value={draft.hero.primaryCtaLabel}
              onChange={(e) =>
                setDraft((c) => ({ ...c, hero: { ...c.hero, primaryCtaLabel: e.target.value } }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="cms-hero-cta2">Secondary CTA label</Label>
            <Input
              id="cms-hero-cta2"
              value={draft.hero.secondaryCtaLabel}
              onChange={(e) =>
                setDraft((c) => ({ ...c, hero: { ...c.hero, secondaryCtaLabel: e.target.value } }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div className="md:col-span-2">
            <CmsImageField
              id="cms-hero-image"
              label="Hero background image"
              value={draft.hero.image}
              onChange={(image) => setDraft((c) => ({ ...c, hero: { ...c.hero, image } }))}
            />
          </div>
        </div>
      </section>

      {/* Landing Page Section Order & Visibility */}
      <SectionOrderEditor
        title="Landing Page Layout & Section Order"
        subtitle="Push sections up or down, or hide a section without losing its copy."
        sections={draft.homeSections}
        onChange={(homeSections) => setDraft((c) => ({ ...c, homeSections }))}
      />

      {/* Live Project Stage-by-Stage Showcase */}
      <section className={cardClass}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-maroon">
              Live Project Showcase (Stage by Stage)
            </h2>
            <p className="text-xs text-ink/60">
              Update the featured active project, stage photos, dates and captions shown on the
              landing page.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setDraft((c) => ({
                ...c,
                homeCopy: {
                  ...c.homeCopy,
                  liveMoments: [
                    ...c.homeCopy.liveMoments,
                    {
                      date: "New stage",
                      title: "Stage update",
                      caption: "Dated progress description.",
                      image: "/catalog/images/site.webp",
                    },
                  ],
                },
              }))
            }
          >
            <Plus className="size-3.5" />
            Add stage
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="live-kicker">Kicker</Label>
            <Input
              id="live-kicker"
              value={draft.homeCopy.liveKicker}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, liveKicker: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="live-slug">Linked project story</Label>
            <Select
              id="live-slug"
              value={draft.homeCopy.liveProjectSlug}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, liveProjectSlug: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            >
              {draft.projects.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.location})
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="live-title">Section heading</Label>
            <Input
              id="live-title"
              value={draft.homeCopy.liveTitle}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, liveTitle: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="live-sub">Subtitle</Label>
            <Input
              id="live-sub"
              value={draft.homeCopy.liveSubtitle}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, liveSubtitle: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {draft.homeCopy.liveMoments.map((moment, idx) => (
            <div key={idx} className="rounded-xl border border-ink/10 bg-cream/40 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-burgundy">
                  Stage #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      setDraft((c) => {
                        const list = [...c.homeCopy.liveMoments];
                        [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
                        return { ...c, homeCopy: { ...c.homeCopy, liveMoments: list } };
                      })
                    }
                    aria-label="Move stage up"
                    className="grid size-8 place-items-center rounded-lg border border-ink/10 bg-white text-maroon disabled:opacity-30"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === draft.homeCopy.liveMoments.length - 1}
                    onClick={() =>
                      setDraft((c) => {
                        const list = [...c.homeCopy.liveMoments];
                        [list[idx + 1], list[idx]] = [list[idx], list[idx + 1]];
                        return { ...c, homeCopy: { ...c.homeCopy, liveMoments: list } };
                      })
                    }
                    aria-label="Move stage down"
                    className="grid size-8 place-items-center rounded-lg border border-ink/10 bg-white text-maroon disabled:opacity-30"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={draft.homeCopy.liveMoments.length <= 1}
                    onClick={() =>
                      setDraft((c) => ({
                        ...c,
                        homeCopy: {
                          ...c.homeCopy,
                          liveMoments: c.homeCopy.liveMoments.filter((_, i) => i !== idx),
                        },
                      }))
                    }
                    aria-label="Remove stage"
                    className="grid size-8 place-items-center rounded-lg text-ink/45 hover:bg-red-50 hover:text-red-700 disabled:opacity-30"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  placeholder="Date / Label (e.g. Oct 2026)"
                  value={moment.date}
                  onChange={(e) =>
                    setDraft((c) => ({
                      ...c,
                      homeCopy: {
                        ...c.homeCopy,
                        liveMoments: c.homeCopy.liveMoments.map((m, i) =>
                          i === idx ? { ...m, date: e.target.value } : m,
                        ),
                      },
                    }))
                  }
                  className="rounded-xl bg-white"
                />
                <Input
                  placeholder="Stage title"
                  value={moment.title}
                  onChange={(e) =>
                    setDraft((c) => ({
                      ...c,
                      homeCopy: {
                        ...c.homeCopy,
                        liveMoments: c.homeCopy.liveMoments.map((m, i) =>
                          i === idx ? { ...m, title: e.target.value } : m,
                        ),
                      },
                    }))
                  }
                  className="rounded-xl bg-white"
                />
              </div>
              <Textarea
                rows={2}
                placeholder="Stage caption"
                value={moment.caption}
                onChange={(e) =>
                  setDraft((c) => ({
                    ...c,
                    homeCopy: {
                      ...c.homeCopy,
                      liveMoments: c.homeCopy.liveMoments.map((m, i) =>
                        i === idx ? { ...m, caption: e.target.value } : m,
                      ),
                    },
                  }))
                }
                className="rounded-xl bg-white text-sm"
              />
              <CmsImageField
                id={`live-img-${idx}`}
                label="Stage photograph"
                value={moment.image}
                onChange={(image) =>
                  setDraft((c) => ({
                    ...c,
                    homeCopy: {
                      ...c.homeCopy,
                      liveMoments: c.homeCopy.liveMoments.map((m, i) =>
                        i === idx ? { ...m, image } : m,
                      ),
                    },
                  }))
                }
              />
            </div>
          ))}
        </div>
      </section>

      {/* Section Headings & Copy */}
      <section className={cardClass}>
        <h2 className="font-display text-xl text-maroon">Landing Page Section Headings &amp; CTAs</h2>
        <p className="mt-1 text-xs text-ink/60">
          Customize the headings and supporting copy for every section on the homepage.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="hc-dossier-title">Safeguards Dossier title</Label>
            <Input
              id="hc-dossier-title"
              value={draft.homeCopy.dossierTitle}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, dossierTitle: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="hc-work-title">Selected Work title</Label>
            <Input
              id="hc-work-title"
              value={draft.homeCopy.workTitle}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, workTitle: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="hc-svc-title">Services section title</Label>
            <Input
              id="hc-svc-title"
              value={draft.homeCopy.servicesTitle}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, servicesTitle: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="hc-rev-title">Reviews section title</Label>
            <Input
              id="hc-rev-title"
              value={draft.homeCopy.reviewsTitle}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, reviewsTitle: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="hc-tools-title">Tools section title</Label>
            <Input
              id="hc-tools-title"
              value={draft.homeCopy.toolsTitle}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, toolsTitle: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="hc-cta-title">Bottom CTA title</Label>
            <Input
              id="hc-cta-title"
              value={draft.homeCopy.ctaTitle}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, ctaTitle: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="hc-cta-body">Bottom CTA body</Label>
            <Textarea
              id="hc-cta-body"
              rows={2}
              value={draft.homeCopy.ctaBody}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  homeCopy: { ...c.homeCopy, ctaBody: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Corporate Identity & Trust Details */}
      <section className={cardClass}>
        <h2 className="font-display text-xl text-maroon">Corporate Identity &amp; Contact</h2>
        <p className="mt-1 text-xs text-ink/60">
          Used across the footer, contact page, verification page and issued invoices.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="cms-id-regname">Registered company name</Label>
            <Input
              id="cms-id-regname"
              value={draft.identity.registeredName}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  identity: { ...c.identity, registeredName: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="cms-id-krapin">KRA PIN</Label>
            <Input
              id="cms-id-krapin"
              value={draft.identity.kraPin}
              onChange={(e) =>
                setDraft((c) => ({ ...c, identity: { ...c.identity, kraPin: e.target.value } }))
              }
              className={cn(
                "mt-1.5 rounded-xl",
                draft.identity.kraPin.includes("PLACEHOLDER") && "border-amber-400 bg-amber-50/40",
              )}
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="cms-id-regaddr">Registered physical office address</Label>
            <Input
              id="cms-id-regaddr"
              value={draft.identity.registeredAddress}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  identity: { ...c.identity, registeredAddress: e.target.value },
                }))
              }
              className={cn(
                "mt-1.5 rounded-xl",
                draft.identity.registeredAddress.includes("PLACEHOLDER") &&
                  "border-amber-400 bg-amber-50/40",
              )}
            />
          </div>
          <div>
            <Label htmlFor="cms-id-email">Public contact email</Label>
            <Input
              id="cms-id-email"
              value={draft.identity.email}
              onChange={(e) =>
                setDraft((c) => ({ ...c, identity: { ...c.identity, email: e.target.value } }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="cms-id-phone">Phone display</Label>
            <Input
              id="cms-id-phone"
              value={draft.identity.phoneDisplay}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  identity: { ...c.identity, phoneDisplay: e.target.value },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="cms-id-hours">Studio working hours</Label>
            <Input
              id="cms-id-hours"
              value={draft.identity.hours}
              onChange={(e) =>
                setDraft((c) => ({ ...c, identity: { ...c.identity, hours: e.target.value } }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Homepage FAQs */}
      <section className={cardClass}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-maroon">Homepage FAQs</h2>
            <p className="text-xs text-ink/60">
              Also populates the structured FAQPage JSON-LD schema for search engines.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setDraft((c) => ({
                ...c,
                faqs: [...c.faqs, { q: "New question", a: "Clear, factual answer." }],
              }))
            }
          >
            <Plus className="size-3.5" />
            Add FAQ
          </Button>
        </div>
        <div className="space-y-3">
          {draft.faqs.map((faq, idx) => (
            <div key={idx} className="rounded-xl border border-ink/10 bg-cream/50 p-4">
              <div className="flex items-start justify-between gap-3">
                <Input
                  aria-label={`FAQ ${idx + 1} question`}
                  value={faq.q}
                  onChange={(e) =>
                    setDraft((c) => ({
                      ...c,
                      faqs: c.faqs.map((item, i) =>
                        i === idx ? { ...item, q: e.target.value } : item,
                      ),
                    }))
                  }
                  className="rounded-xl bg-white font-medium"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft((c) => ({
                      ...c,
                      faqs: c.faqs.filter((_, i) => i !== idx),
                    }))
                  }
                  aria-label="Remove FAQ"
                  className="grid size-10 shrink-0 place-items-center rounded-xl text-ink/45 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <Textarea
                aria-label={`FAQ ${idx + 1} answer`}
                rows={2}
                value={faq.a}
                onChange={(e) =>
                  setDraft((c) => ({
                    ...c,
                    faqs: c.faqs.map((item, i) =>
                      i === idx ? { ...item, a: e.target.value } : item,
                    ),
                  }))
                }
                className="mt-2 rounded-xl bg-white text-sm"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Client Reviews */}
      <section className={cardClass}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-maroon">Client Perspectives / Reviews</h2>
            <p className="text-xs text-ink/60">
              Auto-flowing review cards on the homepage. Publish attributed quotes only with client
              consent.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setDraft((c) => ({
                ...c,
                reviews: [
                  ...c.reviews,
                  { quote: "Client feedback quote.", author: "Client Name", role: "Project · Location" },
                ],
              }))
            }
          >
            <Plus className="size-3.5" />
            Add review
          </Button>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {draft.reviews.map((rev, idx) => (
            <div key={idx} className="rounded-xl border border-ink/10 bg-cream/50 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-burgundy">
                  Review #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((c) => ({
                      ...c,
                      reviews: c.reviews.filter((_, i) => i !== idx),
                    }))
                  }
                  aria-label="Remove review"
                  className="grid size-8 place-items-center rounded-lg text-ink/45 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
              <Textarea
                rows={2}
                value={rev.quote}
                onChange={(e) =>
                  setDraft((c) => ({
                    ...c,
                    reviews: c.reviews.map((item, i) =>
                      i === idx ? { ...item, quote: e.target.value } : item,
                    ),
                  }))
                }
                className="rounded-xl bg-white text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  placeholder="Author"
                  value={rev.author}
                  onChange={(e) =>
                    setDraft((c) => ({
                      ...c,
                      reviews: c.reviews.map((item, i) =>
                        i === idx ? { ...item, author: e.target.value } : item,
                      ),
                    }))
                  }
                  className="rounded-xl bg-white text-xs"
                />
                <Input
                  placeholder="Role / Location"
                  value={rev.role}
                  onChange={(e) =>
                    setDraft((c) => ({
                      ...c,
                      reviews: c.reviews.map((item, i) =>
                        i === idx ? { ...item, role: e.target.value } : item,
                      ),
                    }))
                  }
                  className="rounded-xl bg-white text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── 1b. Diaspora (/diaspora) Editor ── */

function DiasporaCmsEditor({
  draft,
  setDraft,
}: {
  draft: SiteCmsContent;
  setDraft: React.Dispatch<React.SetStateAction<SiteCmsContent>>;
}) {
  return (
    <div className="space-y-6">
      <section className={cardClass}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Globe className="size-4 text-gold" />
            <h2 className="font-display text-xl text-maroon">Diaspora Hero (/diaspora)</h2>
          </div>
          <a
            href="/diaspora"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-burgundy hover:text-maroon"
          >
            Preview /diaspora <ArrowUpRight className="size-3.5" />
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="dia-eyebrow">Eyebrow line</Label>
            <Input
              id="dia-eyebrow"
              value={draft.diaspora.hero.eyebrow}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: { ...c.diaspora, hero: { ...c.diaspora.hero, eyebrow: e.target.value } },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="dia-title">Hero headline</Label>
            <Input
              id="dia-title"
              value={draft.diaspora.hero.title}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: { ...c.diaspora, hero: { ...c.diaspora.hero, title: e.target.value } },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="dia-highlight">Gold highlight phrase</Label>
            <Input
              id="dia-highlight"
              value={draft.diaspora.hero.highlight}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    hero: { ...c.diaspora.hero, highlight: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="dia-lede">Hero supporting copy</Label>
            <Textarea
              id="dia-lede"
              rows={3}
              value={draft.diaspora.hero.lede}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: { ...c.diaspora, hero: { ...c.diaspora.hero, lede: e.target.value } },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="dia-cta1">Primary CTA label</Label>
            <Input
              id="dia-cta1"
              value={draft.diaspora.hero.primaryCtaLabel}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    hero: { ...c.diaspora.hero, primaryCtaLabel: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="dia-cta2">Secondary CTA label</Label>
            <Input
              id="dia-cta2"
              value={draft.diaspora.hero.secondaryCtaLabel}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    hero: { ...c.diaspora.hero, secondaryCtaLabel: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div className="md:col-span-2">
            <CmsImageField
              id="dia-image"
              label="Diaspora Hero background image"
              value={draft.diaspora.hero.image}
              onChange={(image) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: { ...c.diaspora, hero: { ...c.diaspora.hero, image } },
                }))
              }
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="dia-highlights">Hero safeguard strip (one per line)</Label>
            <Textarea
              id="dia-highlights"
              rows={3}
              value={draft.diaspora.hero.highlights.join("\n")}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    hero: {
                      ...c.diaspora.hero,
                      highlights: e.target.value
                        .split("\n")
                        .map((l) => l.trim())
                        .filter(Boolean),
                    },
                  },
                }))
              }
              className="mt-1.5 rounded-xl text-sm"
            />
          </div>
        </div>
      </section>

      <SectionOrderEditor
        title="Diaspora Page Layout & Section Order"
        subtitle="Reorder or toggle sections on /diaspora."
        sections={draft.diaspora.sections}
        onChange={(sections) =>
          setDraft((c) => ({ ...c, diaspora: { ...c.diaspora, sections } }))
        }
      />

      <section className={cardClass}>
        <h2 className="font-display text-xl text-maroon">Design-to-Site Evidence Comparison</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="ev-title">Heading</Label>
            <Input
              id="ev-title"
              value={draft.diaspora.evidence.title}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    evidence: { ...c.diaspora.evidence, title: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="ev-slug">Linked project</Label>
            <Select
              id="ev-slug"
              value={draft.diaspora.evidence.projectSlug}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    evidence: { ...c.diaspora.evidence, projectSlug: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            >
              {draft.projects.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </Select>
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="ev-body">Supporting text</Label>
            <Textarea
              id="ev-body"
              rows={2}
              value={draft.diaspora.evidence.body}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    evidence: { ...c.diaspora.evidence, body: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <CmsImageField
            id="ev-design-img"
            label="Left image (Design intent)"
            value={draft.diaspora.evidence.designImage}
            onChange={(designImage) =>
              setDraft((c) => ({
                ...c,
                diaspora: {
                  ...c.diaspora,
                  evidence: { ...c.diaspora.evidence, designImage },
                },
              }))
            }
          />
          <CmsImageField
            id="ev-site-img"
            label="Right image (Dated site record)"
            value={draft.diaspora.evidence.siteImage}
            onChange={(siteImage) =>
              setDraft((c) => ({
                ...c,
                diaspora: {
                  ...c.diaspora,
                  evidence: { ...c.diaspora.evidence, siteImage },
                },
              }))
            }
          />
          <div>
            <Label htmlFor="ev-design-cap">Left caption</Label>
            <Input
              id="ev-design-cap"
              value={draft.diaspora.evidence.designCaption}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    evidence: { ...c.diaspora.evidence, designCaption: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="ev-site-cap">Right caption</Label>
            <Input
              id="ev-site-cap"
              value={draft.diaspora.evidence.siteCaption}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    evidence: { ...c.diaspora.evidence, siteCaption: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
        </div>
      </section>

      <section className={cardClass}>
        <h2 className="font-display text-xl text-maroon">Project Circle / Local Representation</h2>
        <div className="mt-4 space-y-4">
          <div>
            <Label htmlFor="pc-kicker">Kicker</Label>
            <Input
              id="pc-kicker"
              value={draft.diaspora.projectCircle.kicker}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    projectCircle: { ...c.diaspora.projectCircle, kicker: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="pc-title">Heading</Label>
            <Input
              id="pc-title"
              value={draft.diaspora.projectCircle.title}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    projectCircle: { ...c.diaspora.projectCircle, title: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="pc-body">Explanation</Label>
            <Textarea
              id="pc-body"
              rows={3}
              value={draft.diaspora.projectCircle.body}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    projectCircle: { ...c.diaspora.projectCircle, body: e.target.value },
                  },
                }))
              }
              className="mt-1.5 rounded-xl"
            />
          </div>
          <div>
            <Label htmlFor="pc-bullets">Guardrails (one bullet per line)</Label>
            <Textarea
              id="pc-bullets"
              rows={3}
              value={draft.diaspora.projectCircle.bullets.join("\n")}
              onChange={(e) =>
                setDraft((c) => ({
                  ...c,
                  diaspora: {
                    ...c.diaspora,
                    projectCircle: {
                      ...c.diaspora.projectCircle,
                      bullets: e.target.value
                        .split("\n")
                        .map((l) => l.trim())
                        .filter(Boolean),
                    },
                  },
                }))
              }
              className="mt-1.5 rounded-xl text-sm"
            />
          </div>
        </div>
      </section>

      <section className={cardClass}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-maroon">Diaspora FAQs</h2>
            <p className="text-xs text-ink/60">Questions &amp; answers shown on /diaspora.</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setDraft((c) => ({
                ...c,
                diaspora: {
                  ...c.diaspora,
                  faqs: [...c.diaspora.faqs, { q: "New diaspora question", a: "Clear answer." }],
                },
              }))
            }
          >
            <Plus className="size-3.5" />
            Add FAQ
          </Button>
        </div>
        <div className="space-y-3">
          {draft.diaspora.faqs.map((faq, idx) => (
            <div key={idx} className="rounded-xl border border-ink/10 bg-cream/50 p-4">
              <div className="flex items-start justify-between gap-3">
                <Input
                  value={faq.q}
                  onChange={(e) =>
                    setDraft((c) => ({
                      ...c,
                      diaspora: {
                        ...c.diaspora,
                        faqs: c.diaspora.faqs.map((item, i) =>
                          i === idx ? { ...item, q: e.target.value } : item,
                        ),
                      },
                    }))
                  }
                  className="rounded-xl bg-white font-medium"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft((c) => ({
                      ...c,
                      diaspora: {
                        ...c.diaspora,
                        faqs: c.diaspora.faqs.filter((_, i) => i !== idx),
                      },
                    }))
                  }
                  aria-label="Remove diaspora FAQ"
                  className="grid size-10 shrink-0 place-items-center rounded-xl text-ink/45 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <Textarea
                rows={2}
                value={faq.a}
                onChange={(e) =>
                  setDraft((c) => ({
                    ...c,
                    diaspora: {
                      ...c.diaspora,
                      faqs: c.diaspora.faqs.map((item, i) =>
                        i === idx ? { ...item, a: e.target.value } : item,
                      ),
                    },
                  }))
                }
                className="mt-2 rounded-xl bg-white text-sm"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── 2. Work / Portfolio Projects Manager ── */

function ProjectsCmsEditor({
  draft,
  setDraft,
}: {
  draft: SiteCmsContent;
  setDraft: React.Dispatch<React.SetStateAction<SiteCmsContent>>;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "All">("All");
  const [selectedSlug, setSelectedSlug] = useState<string>(draft.projects[0]?.slug ?? "");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return draft.projects.filter((p) => {
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      );
    });
  }, [draft.projects, query, statusFilter]);

  const active =
    draft.projects.find((p) => p.slug === selectedSlug) ?? filtered[0] ?? draft.projects[0];

  function updateProject(slug: string, patch: Partial<CmsProjectItem>) {
    setDraft((c) => ({
      ...c,
      projects: c.projects.map((p) => (p.slug === slug ? { ...p, ...patch } : p)),
    }));
  }

  function addProject() {
    const slug = `project-${Date.now().toString(36)}`;
    const next: CmsProjectItem = {
      slug,
      name: "New Project",
      location: "Nairobi",
      zone: "nairobi",
      type: "Residential",
      status: "In design",
      year: String(new Date().getFullYear()),
      scope: "Architectural design & cost planning",
      role: "Design & cost planning",
      excerpt: "Concise summary of the project brief, site context and ATRO scope.",
      image: "/catalog/images/hero.webp",
      featured: false,
    };
    setDraft((c) => ({ ...c, projects: [next, ...c.projects] }));
    setSelectedSlug(slug);
  }

  function removeProject(slug: string) {
    if (draft.projects.length <= 1) return;
    setDraft((c) => ({
      ...c,
      projects: c.projects.filter((p) => p.slug !== slug),
    }));
    if (selectedSlug === slug) {
      const remaining = draft.projects.find((p) => p.slug !== slug);
      if (remaining) setSelectedSlug(remaining.slug);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.4fr_0.6fr] lg:items-start">
      {/* Left list */}
      <div className={cardClass}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderKanban className="size-4 text-gold" />
            <h2 className="font-display text-lg text-maroon">
              Public Portfolio ({draft.projects.length})
            </h2>
          </div>
          <Button type="button" size="sm" onClick={addProject}>
            <Plus className="size-3.5" />
            Add work
          </Button>
        </div>

        <div className="mt-4 space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
            <Input
              placeholder="Search projects…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-xl pl-9"
            />
          </div>
          <Select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | "All")}
            className="rounded-xl"
          >
            <option value="All">All statuses</option>
            {PROJECT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>

        <ul className="mt-4 max-h-[540px] space-y-2 overflow-y-auto pr-1">
          {filtered.map((p) => {
            const isSelected = active?.slug === p.slug;
            return (
              <li key={p.slug}>
                <button
                  type="button"
                  onClick={() => setSelectedSlug(p.slug)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-colors",
                    isSelected
                      ? "border-maroon bg-maroon/5"
                      : "border-ink/10 bg-cream/40 hover:border-ink/25",
                  )}
                >
                  <img
                    src={p.image}
                    alt=""
                    className="size-12 shrink-0 rounded-lg bg-stone object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-maroon">{p.name}</p>
                    <p className="truncate text-[11px] text-ink/60">
                      {p.status} · {p.type} · {p.location}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right detail editor */}
      {active ? (
        <div className={cardClass}>
          <div className="flex items-start justify-between gap-3 border-b border-ink/10 pb-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy">
                Editing project
              </p>
              <h3 className="mt-1 font-display text-2xl text-maroon">{active.name}</h3>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={draft.projects.length <= 1}
              onClick={() => removeProject(active.slug)}
            >
              <Trash2 className="size-3.5" />
              Delete
            </Button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="proj-name">Project name</Label>
              <Input
                id="proj-name"
                value={active.name}
                onChange={(e) => updateProject(active.slug, { name: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div>
              <Label htmlFor="proj-status">Status label</Label>
              <Select
                id="proj-status"
                value={active.status}
                onChange={(e) =>
                  updateProject(active.slug, { status: e.target.value as ProjectStatus })
                }
                className="mt-1.5 rounded-xl"
              >
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="proj-type">Category</Label>
              <Select
                id="proj-type"
                value={active.type}
                onChange={(e) =>
                  updateProject(active.slug, { type: e.target.value as ProjectType })
                }
                className="mt-1.5 rounded-xl"
              >
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="proj-loc">Location</Label>
              <Input
                id="proj-loc"
                value={active.location}
                onChange={(e) => updateProject(active.slug, { location: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div>
              <Label htmlFor="proj-year">Year</Label>
              <Input
                id="proj-year"
                value={active.year}
                onChange={(e) => updateProject(active.slug, { year: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="proj-scope">ATRO scope</Label>
              <Input
                id="proj-scope"
                value={active.scope}
                onChange={(e) => updateProject(active.slug, { scope: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="proj-excerpt">Card excerpt</Label>
              <Textarea
                id="proj-excerpt"
                rows={2}
                value={active.excerpt}
                onChange={(e) => updateProject(active.slug, { excerpt: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="proj-challenge">Brief &amp; constraints</Label>
              <Textarea
                id="proj-challenge"
                rows={3}
                value={active.challenge ?? ""}
                onChange={(e) => updateProject(active.slug, { challenge: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div className="sm:col-span-2">
              <CmsImageField
                id="proj-image"
                label="Cover image"
                value={active.image}
                onChange={(image) => updateProject(active.slug, { image })}
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-maroon sm:col-span-2">
              <input
                type="checkbox"
                checked={Boolean(active.featured)}
                onChange={(e) => updateProject(active.slug, { featured: e.target.checked })}
                className="size-4 rounded border-ink/25 accent-maroon"
              />
              Feature on homepage Selected Work
            </label>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ── 3. Services Editor ── */

function ServicesCmsEditor({
  draft,
  setDraft,
}: {
  draft: SiteCmsContent;
  setDraft: React.Dispatch<React.SetStateAction<SiteCmsContent>>;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>(draft.services[0]?.slug ?? "");
  const active = draft.services.find((s) => s.slug === selectedSlug) ?? draft.services[0];

  function updateService(slug: string, patch: Partial<CmsServiceOverride>) {
    setDraft((c) => ({
      ...c,
      services: c.services.map((s) => (s.slug === slug ? { ...s, ...patch } : s)),
    }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
      <div className={cardClass}>
        <div className="mb-3 flex items-center gap-2">
          <Wrench className="size-4 text-gold" />
          <h2 className="font-display text-lg text-maroon">
            Services ({draft.services.length})
          </h2>
        </div>
        <ul className="max-h-[560px] space-y-1.5 overflow-y-auto pr-1">
          {draft.services.map((s) => (
            <li key={s.slug}>
              <button
                type="button"
                onClick={() => setSelectedSlug(s.slug)}
                className={cn(
                  "w-full rounded-xl border px-3 py-2.5 text-left text-sm transition-colors",
                  active?.slug === s.slug
                    ? "border-maroon bg-maroon/5 font-medium text-maroon"
                    : "border-ink/10 bg-cream/40 text-ink/75 hover:border-ink/25",
                )}
              >
                {s.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active ? (
        <div className={cardClass}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy">
            Editing service
          </p>
          <h3 className="mt-1 font-display text-2xl text-maroon">{active.title}</h3>

          <div className="mt-5 space-y-4">
            <div>
              <Label htmlFor="svc-title">Service title</Label>
              <Input
                id="svc-title"
                value={active.title}
                onChange={(e) => updateService(active.slug, { title: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div>
              <Label htmlFor="svc-kicker">Kicker</Label>
              <Input
                id="svc-kicker"
                value={active.kicker}
                onChange={(e) => updateService(active.slug, { kicker: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div>
              <Label htmlFor="svc-lede">Description</Label>
              <Textarea
                id="svc-lede"
                rows={3}
                value={active.lede}
                onChange={(e) => updateService(active.slug, { lede: e.target.value })}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div>
              <Label htmlFor="svc-deliverables">
                What the client receives (one deliverable per line)
              </Label>
              <Textarea
                id="svc-deliverables"
                rows={4}
                value={active.deliverables.join("\n")}
                onChange={(e) =>
                  updateService(active.slug, {
                    deliverables: e.target.value
                      .split("\n")
                      .map((line) => line.trim())
                      .filter(Boolean),
                  })
                }
                className="mt-1.5 rounded-xl text-sm"
              />
            </div>
            <div>
              <Label htmlFor="svc-model">Delivery &amp; responsibility boundary</Label>
              <Textarea
                id="svc-model"
                rows={2}
                value={active.deliveryModel}
                onChange={(e) => updateService(active.slug, { deliveryModel: e.target.value })}
                className="mt-1.5 rounded-xl text-sm"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ── 4. SEO & Trust Health Monitor ── */

function SeoCmsEditor({
  draft,
  setDraft,
}: {
  draft: SiteCmsContent;
  setDraft: React.Dispatch<React.SetStateAction<SiteCmsContent>>;
}) {
  const [selectedPath, setSelectedPath] = useState(draft.seo[0]?.path ?? "/");
  const active = draft.seo.find((s) => s.path === selectedPath) ?? draft.seo[0];

  const healthChecks = useMemo(() => {
    const checks = [
      {
        label: "Corporate KRA PIN verified",
        ok: !draft.identity.kraPin.includes("PLACEHOLDER") && draft.identity.kraPin.trim().length > 3,
      },
      {
        label: "Registered physical office address set",
        ok:
          !draft.identity.registeredAddress.includes("PLACEHOLDER") &&
          draft.identity.registeredAddress.trim().length > 5,
      },
      {
        label: "All public routes have meta titles & descriptions",
        ok: draft.seo.every((s) => s.title.trim().length >= 15 && s.description.trim().length >= 50),
      },
      {
        label: "FAQPage structured data populated",
        ok: draft.faqs.length >= 3,
      },
    ];
    return checks;
  }, [draft]);

  function updateSeo(path: string, patch: Partial<(typeof draft.seo)[number]>) {
    setDraft((c) => ({
      ...c,
      seo: c.seo.map((entry) => (entry.path === path ? { ...entry, ...patch } : entry)),
    }));
  }

  return (
    <div className="space-y-6">
      <section className={cardClass}>
        <div className="mb-3 flex items-center gap-2">
          <Globe className="size-4 text-gold" />
          <h2 className="font-display text-xl text-maroon">SEO &amp; Trust Readiness</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {healthChecks.map((check) => (
            <div
              key={check.label}
              className={cn(
                "rounded-xl border p-3.5 text-xs",
                check.ok
                  ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                  : "border-amber-200 bg-amber-50/70 text-amber-950",
              )}
            >
              <p className="font-semibold">{check.ok ? "Ready" : "Action needed"}</p>
              <p className="mt-1 opacity-85">{check.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[0.36fr_0.64fr] lg:items-start">
        <div className={cardClass}>
          <h3 className="font-display text-lg text-maroon">Public Routes</h3>
          <ul className="mt-3 space-y-1.5">
            {draft.seo.map((entry) => (
              <li key={entry.path}>
                <button
                  type="button"
                  onClick={() => setSelectedPath(entry.path)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm transition-colors",
                    active?.path === entry.path
                      ? "border-maroon bg-maroon/5 font-medium text-maroon"
                      : "border-ink/10 bg-cream/40 text-ink/75 hover:border-ink/25",
                  )}
                >
                  <span>{entry.label}</span>
                  <span className="font-mono text-[11px] text-ink/45">{entry.path}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {active ? (
          <div className={cardClass}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy">
              Search snippet preview · {active.path}
            </p>
            <div className="mt-3 rounded-xl border border-ink/10 bg-cream/50 p-4">
              <p className="text-xs text-emerald-800">
                https://atroconstruction.co.ke{active.path === "/" ? "" : active.path}
              </p>
              <p className="mt-1 text-base font-medium text-[#1a0dab]">{active.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink/70">{active.description}</p>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="seo-title">Meta Title</Label>
                  <span
                    className={cn(
                      "text-[11px]",
                      active.title.length > 65 ? "text-amber-700" : "text-ink/50",
                    )}
                  >
                    {active.title.length} / 65 chars
                  </span>
                </div>
                <Input
                  id="seo-title"
                  value={active.title}
                  onChange={(e) => updateSeo(active.path, { title: e.target.value })}
                  className="mt-1.5 rounded-xl"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="seo-desc">Meta Description</Label>
                  <span
                    className={cn(
                      "text-[11px]",
                      active.description.length > 160 ? "text-amber-700" : "text-ink/50",
                    )}
                  >
                    {active.description.length} / 160 chars
                  </span>
                </div>
                <Textarea
                  id="seo-desc"
                  rows={3}
                  value={active.description}
                  onChange={(e) => updateSeo(active.path, { description: e.target.value })}
                  className="mt-1.5 rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="seo-keywords">Target keywords</Label>
                <Input
                  id="seo-keywords"
                  value={active.keywords}
                  onChange={(e) => updateSeo(active.path, { keywords: e.target.value })}
                  className="mt-1.5 rounded-xl"
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ── Reusable Section Order & Visibility Editor ── */

function SectionOrderEditor<T extends string>({
  title,
  subtitle,
  sections,
  onChange,
}: {
  title: string;
  subtitle: string;
  sections: CmsSectionConfig<T>[];
  onChange: (next: CmsSectionConfig<T>[]) => void;
}) {
  function move(index: number, delta: -1 | 1) {
    const target = index + delta;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  }

  function toggle(index: number) {
    onChange(
      sections.map((s, i) => (i === index ? { ...s, enabled: !s.enabled } : s)),
    );
  }

  return (
    <section className={cardClass}>
      <div className="mb-4 flex items-center gap-2">
        <Layers className="size-4 text-gold" />
        <div>
          <h2 className="font-display text-xl text-maroon">{title}</h2>
          <p className="text-xs text-ink/60">{subtitle}</p>
        </div>
      </div>

      <ul className="space-y-2">
        {sections.map((sec, idx) => (
          <li
            key={sec.id}
            className={cn(
              "flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5 transition-colors",
              sec.enabled
                ? "border-ink/12 bg-cream/40"
                : "border-dashed border-ink/15 bg-stone/30 opacity-65",
            )}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-ink/45">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium text-maroon">{sec.label}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => move(idx, -1)}
                aria-label={`Move ${sec.label} up`}
                className="grid size-8 place-items-center rounded-lg border border-ink/12 bg-white text-maroon hover:bg-cream disabled:opacity-30"
              >
                <ArrowUp className="size-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === sections.length - 1}
                onClick={() => move(idx, 1)}
                aria-label={`Move ${sec.label} down`}
                className="grid size-8 place-items-center rounded-lg border border-ink/12 bg-white text-maroon hover:bg-cream disabled:opacity-30"
              >
                <ArrowDown className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-pressed={sec.enabled}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium transition-colors",
                  sec.enabled
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-ink/15 bg-white text-ink/60",
                )}
              >
                {sec.enabled ? (
                  <>
                    <Eye className="size-3.5" />
                    Visible
                  </>
                ) : (
                  <>
                    <EyeOff className="size-3.5" />
                    Hidden
                  </>
                )}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
