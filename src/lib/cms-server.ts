import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";
import { DEFAULT_CMS_CONTENT, mergeCmsContent, type SiteCmsContent } from "@/lib/cms";
import { getSql } from "@/lib/db";
import { requireStaff } from "@/lib/staff-session.server";

export type CmsWorkspaceState = {
  draft: SiteCmsContent;
  published: SiteCmsContent;
  updatedAt: string | null;
  publishedAt: string | null;
  updatedBy: string | null;
  hasUnpublishedChanges: boolean;
  dbReady: boolean;
};

type CmsRow = {
  id: string;
  draft: unknown;
  published: unknown;
  updated_by: string | null;
  updated_at: string | null;
  published_at: string | null;
};

/**
 * Public read for published CMS content. Never throws if the CMS table is
 * unmigrated or empty — safely falls back to code defaults.
 */
export const getPublishedCmsContent = createServerFn({ method: "GET" }).handler(
  async (): Promise<SiteCmsContent> => {
    try {
      const sql = await getSql();
      const rows = await sql<CmsRow>`
        select published from cms_site_content where id = 'singleton' limit 1
      `;
      if (!rows[0]) return DEFAULT_CMS_CONTENT;
      return mergeCmsContent(rows[0].published);
    } catch {
      return DEFAULT_CMS_CONTENT;
    }
  },
);

/**
 * Admin-only workspace read: returns both draft and published states plus metadata.
 */
export const getAdminCmsWorkspace = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async (): Promise<CmsWorkspaceState> => {
    const staff = await requireStaff();
    if (staff.role !== "admin") {
      throw new Error("Only an admin can manage public site content.");
    }

    try {
      const sql = await getSql();
      const rows = await sql<CmsRow>`
        select id, draft, published, updated_by, updated_at::text, published_at::text
        from cms_site_content
        where id = 'singleton'
        limit 1
      `;
      const row = rows[0];
      if (!row) {
        return {
          draft: DEFAULT_CMS_CONTENT,
          published: DEFAULT_CMS_CONTENT,
          updatedAt: null,
          publishedAt: null,
          updatedBy: null,
          hasUnpublishedChanges: false,
          dbReady: true,
        };
      }
      const draft = mergeCmsContent(row.draft);
      const published = mergeCmsContent(row.published);
      return {
        draft,
        published,
        updatedAt: row.updated_at,
        publishedAt: row.published_at,
        updatedBy: row.updated_by,
        hasUnpublishedChanges: JSON.stringify(draft) !== JSON.stringify(published),
        dbReady: true,
      };
    } catch {
      return {
        draft: DEFAULT_CMS_CONTENT,
        published: DEFAULT_CMS_CONTENT,
        updatedAt: null,
        publishedAt: null,
        updatedBy: null,
        hasUnpublishedChanges: false,
        dbReady: false,
      };
    }
  });

const SaveCmsSchema = z.object({
  content: z.record(z.string(), z.unknown()),
  publish: z.boolean().default(false),
});

export const saveAdminCmsWorkspace = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(SaveCmsSchema)
  .handler(async ({ data }): Promise<CmsWorkspaceState> => {
    const staff = await requireStaff();
    if (staff.role !== "admin") {
      throw new Error("Only an admin can update public site content.");
    }

    const nextDraft = mergeCmsContent(data.content);
    const sql = await getSql();

    const existing = await sql<CmsRow>`
      select published, published_at::text from cms_site_content where id = 'singleton' limit 1
    `;
    const nextPublished = data.publish
      ? nextDraft
      : existing[0]
        ? mergeCmsContent(existing[0].published)
        : DEFAULT_CMS_CONTENT;

    const draftJson = JSON.stringify(nextDraft);
    const publishedJson = JSON.stringify(nextPublished);
    const nextPublishedAt = data.publish
      ? new Date().toISOString()
      : (existing[0]?.published_at ?? null);

    const rows = await sql<CmsRow>`
      insert into cms_site_content (id, draft, published, updated_by, updated_at, published_at)
      values (
        'singleton',
        ${draftJson}::jsonb,
        ${publishedJson}::jsonb,
        ${staff.email},
        now(),
        ${nextPublishedAt}
      )
      on conflict (id) do update set
        draft = excluded.draft,
        published = case when ${data.publish} then excluded.published else cms_site_content.published end,
        updated_by = excluded.updated_by,
        updated_at = now(),
        published_at = case when ${data.publish} then now() else cms_site_content.published_at end
      returning id, draft, published, updated_by, updated_at::text, published_at::text
    `;

    const saved = rows[0];
    const draft = mergeCmsContent(saved?.draft);
    const published = mergeCmsContent(saved?.published);
    return {
      draft,
      published,
      updatedAt: saved?.updated_at ?? null,
      publishedAt: saved?.published_at ?? null,
      updatedBy: saved?.updated_by ?? staff.email,
      hasUnpublishedChanges: JSON.stringify(draft) !== JSON.stringify(published),
      dbReady: true,
    };
  });
