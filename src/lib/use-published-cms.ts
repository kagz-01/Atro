import { useQuery } from "@tanstack/react-query";
import { DEFAULT_CMS_CONTENT, type SiteCmsContent } from "@/lib/cms";
import { getPublishedCmsContent } from "@/lib/cms-server";

export function usePublishedCms(): SiteCmsContent {
  const { data } = useQuery({
    queryKey: ["published-cms-content"],
    queryFn: () => getPublishedCmsContent({ data: undefined }),
    initialData: DEFAULT_CMS_CONTENT,
    staleTime: 60_000,
  });
  return data;
}
