import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DEFAULT_CMS_CONTENT, mergeCmsContent, type SiteCmsContent } from "@/lib/cms";
import { getPublishedCmsContent } from "@/lib/cms-server";

export const CMS_DRAFT_PREVIEW_STORAGE_KEY = "atro_cms_draft_preview";

function isPreviewMode(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("cmsPreview") === "1";
}

function readDraftPreview(): SiteCmsContent | null {
  if (!isPreviewMode()) return null;
  try {
    const raw = window.localStorage.getItem(CMS_DRAFT_PREVIEW_STORAGE_KEY);
    if (!raw) return null;
    return mergeCmsContent(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function usePublishedCms(): SiteCmsContent {
  const { data } = useQuery({
    queryKey: ["published-cms-content"],
    queryFn: () => getPublishedCmsContent({ data: undefined }),
    initialData: DEFAULT_CMS_CONTENT,
    staleTime: 60_000,
  });

  const [previewDraft, setPreviewDraft] = useState<SiteCmsContent | null>(() => readDraftPreview());

  useEffect(() => {
    if (!isPreviewMode()) return;
    setPreviewDraft(readDraftPreview());

    const onStorage = (event: StorageEvent) => {
      if (event.key === CMS_DRAFT_PREVIEW_STORAGE_KEY) {
        setPreviewDraft(readDraftPreview());
      }
    };
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === "atro-cms-preview-sync" && event.data.payload) {
        setPreviewDraft(mergeCmsContent(event.data.payload));
      }
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return previewDraft ?? data;
}
