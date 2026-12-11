"use client";
import Image from "next/image";
import { ImagePlus, LoaderCircle, X } from "lucide-react";
import { useRef, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { validateImageFile } from "@/lib/security/upload";
import { cn } from "@/lib/utils";

/** Uploads an image to the Supabase "media" bucket (admins only, enforced by RLS). */
export async function uploadImage(file: File, folder: string): Promise<string> {
  const problem = validateImageFile(file);
  if (problem) throw new Error(problem);
  const supabase = createBrowserSupabase();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5);
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (error) throw new Error(error.message.includes("row-level security") ? "You don't have permission to upload." : "Upload failed. Please try again.");
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

export function ImageUpload({
  value,
  onChange,
  folder,
  label,
  aspect = "aspect-[16/10]",
  name,
}: {
  value: string | null;
  onChange: (url: string | null) => void;
  folder: string;
  label: string;
  aspect?: string;
  name?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pick = async (file?: File) => {
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      onChange(await uploadImage(file, folder));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <div>
      {name && <input type="hidden" name={name} value={value ?? ""} />}
      <div className={cn("relative overflow-hidden rounded-xl border border-dashed border-line-strong bg-ink/40", aspect)}>
        {value ? (
          <>
            <Image src={value} alt={label} fill sizes="400px" className="object-cover" />
            <button type="button" onClick={() => onChange(null)} className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-ink/80 text-fg ring-1 ring-white/20 hover:bg-danger/80" aria-label={`Remove ${label}`}>
              <X className="size-4" />
            </button>
          </>
        ) : (
          <button type="button" onClick={() => input.current?.click()} className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-muted hover:text-fg" disabled={busy}>
            {busy ? <LoaderCircle className="size-6 animate-spin" aria-hidden="true" /> : <ImagePlus className="size-6" aria-hidden="true" />}
            {busy ? "Uploading…" : `Upload ${label.toLowerCase()}`}
            <span className="text-xs text-subtle">JPG, PNG, WebP · max 5 MB</span>
          </button>
        )}
      </div>
      {value && (
        <button type="button" onClick={() => input.current?.click()} className="mt-2 text-xs text-accent-3 hover:underline" disabled={busy}>
          {busy ? "Uploading…" : "Replace image"}
        </button>
      )}
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} aria-label={`Choose ${label}`} />
      {error && <p className="mt-2 text-xs text-danger" role="alert">{error}</p>}
    </div>
  );
}
