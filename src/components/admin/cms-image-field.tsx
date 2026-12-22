import { useRef, useState } from "react";
import { ImageIcon, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { cn } from "@/lib/utils";

const CATALOG_IMAGE_CHOICES = [
  { label: "Hero architectural dusk", src: "/catalog/images/hero.webp" },
  { label: "Sigona Villa front", src: "/catalog/images/sigona-villa-front-view.webp" },
  { label: "Sigona Villa night aerial", src: "/catalog/images/sigona-villa-night-aerial.webp" },
  { label: "Sigona foundation 01", src: "/catalog/images/sigona-villa-foundation-progress-01.webp" },
  { label: "PCEA Baraka Church front", src: "/catalog/images/pcea-baraka-church-front.webp" },
  {
    label: "PCEA Baraka slab & walling",
    src: "/catalog/images/pcea-baraka-church-slab-and-walling-2026-10.webp",
  },
  {
    label: "PCEA Baraka foundations",
    src: "/catalog/images/pcea-baraka-church-foundations-2026-09.webp",
  },
  {
    label: "PCEA Baraka excavation",
    src: "/catalog/images/pcea-baraka-church-excavation-2026-08.webp",
  },
  { label: "Ruiru Mugutha townhouse", src: "/catalog/images/ruiru-mugutha-town-house-front.webp" },
  { label: "Kabete apartment front", src: "/catalog/images/kabete-apartment-front.webp" },
  { label: "Gikomba commercial front", src: "/catalog/images/gikomba-five-storey-commercial-front.webp" },
  { label: "Karen courtyard", src: "/catalog/images/karen.webp" },
  { label: "Kiambu residence", src: "/catalog/images/kiambu.webp" },
  { label: "Site construction", src: "/catalog/images/site.webp" },
  { label: "Interior finish", src: "/catalog/images/interior.webp" },
  { label: "Architectural detail", src: "/catalog/images/detail.webp" },
] as const;

async function fileToWebpDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select a JPG, PNG or WebP image file.");
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not read that image."));
      el.src = url;
    });
    const maxW = 1600;
    const scale = img.width > maxW ? maxW / img.width : 1;
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Image canvas unavailable.");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/webp", 0.82);
    if (dataUrl.length > 900_000) {
      return canvas.toDataURL("image/jpeg", 0.72);
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function CmsImageField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await fileToWebpDataUrl(file);
      onChange(dataUrl);
      toast.success("Image loaded into draft.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not load image.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <Input
          id={id}
          value={value.startsWith("data:") ? "(Uploaded custom image)" : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/catalog/images/hero.webp or https://…"
          className="rounded-xl"
        />
        <div className="flex shrink-0 items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => void handleFile(e.target.files?.[0])}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            className="min-h-10"
          >
            <Upload className="size-3.5" />
            {busy ? "Loading…" : "Upload"}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowGallery((v) => !v)}
            className="min-h-10"
          >
            <ImageIcon className="size-3.5" />
            Catalog
          </Button>
          {value ? (
            <img
              src={value}
              alt=""
              className="h-10 w-16 shrink-0 rounded-lg border border-ink/15 bg-stone object-cover"
            />
          ) : null}
        </div>
      </div>

      {showGallery ? (
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-ink/12 bg-cream/60 p-3 sm:grid-cols-4 md:grid-cols-6">
          {CATALOG_IMAGE_CHOICES.map((img) => (
            <button
              key={img.src}
              type="button"
              onClick={() => {
                onChange(img.src);
                setShowGallery(false);
              }}
              className={cn(
                "group overflow-hidden rounded-lg border bg-white text-left transition-all",
                value === img.src
                  ? "border-maroon ring-2 ring-maroon/30"
                  : "border-ink/10 hover:border-maroon/40",
              )}
            >
              <img src={img.src} alt={img.label} className="aspect-[4/3] w-full object-cover" />
              <span className="block truncate px-1.5 py-1 text-[10px] text-ink/75">
                {img.label}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
