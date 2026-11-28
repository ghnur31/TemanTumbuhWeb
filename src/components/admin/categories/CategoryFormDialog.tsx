"use client";

import React, { useState } from "react";
import type { FeedCategory } from "@/types/admin.types";
import Dialog from "@/components/ui/Dialog";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";

type CategoryInput = Omit<FeedCategory, "id">;

interface CategoryFormDialogProps {
  /** Lempar Error untuk menampilkan pesan di form (mis. slug duplikat). */
  onSubmit: (data: CategoryInput) => Promise<void>;
  onClose: () => void;
}

const FORM_ID = "category-form";
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DEFAULT_COLOR = "#3a5a40";

/** "Self Care & Wellness" → "self-care-wellness" */
function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Form buat kategori. Menggantikan tombol "Create Category" lama yang
 * langsung menyimpan entri dummy "New Category" tanpa bertanya — setiap klik
 * menambah duplikat dengan slug yang sama.
 *
 * Komponen ini HANYA dirender saat terbuka (lihat pemanggilnya), sehingga isi
 * form selalu segar tanpa perlu reset state di useEffect.
 */
export default function CategoryFormDialog({
  onSubmit,
  onClose,
}: CategoryFormDialogProps) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  // Slug mengikuti nama sampai admin mengeditnya sendiri.
  const [slugTouched, setSlugTouched] = useState(false);
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [status, setStatus] = useState<FeedCategory["status"]>("draft");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const slugInvalid = slug.length > 0 && !SLUG_PATTERN.test(slug);

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slugTouched) setSlug(slugify(value));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !slug || slugInvalid) return;

    setSubmitting(true);
    setError(null);

    try {
      await onSubmit({
        name: name.trim(),
        slug,
        description: description.trim(),
        color,
        status,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan kategori.");
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      size="lg"
      dismissible={!submitting}
      title="Buat Kategori"
      description="Kategori dipakai untuk mengelompokkan postingan di feed."
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={submitting}>
            Batal
          </Button>
          <Button
            type="submit"
            form={FORM_ID}
            loading={submitting}
            disabled={!name.trim() || !slug || slugInvalid}
          >
            {submitting ? "Menyimpan…" : "Simpan"}
          </Button>
        </>
      }
    >
      <form id={FORM_ID} onSubmit={handleSubmit} className="grid gap-4" noValidate>
        <Input
          label="Nama"
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          maxLength={40}
          required
          placeholder="mis. Self Care"
        />

        <Input
          label="Slug"
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(e.target.value.toLowerCase());
          }}
          maxLength={40}
          required
          placeholder="self-care"
          className="font-mono"
          error={
            slugInvalid
              ? "Hanya huruf kecil, angka, dan tanda hubung (tidak di awal/akhir)."
              : undefined
          }
          hint="Dipakai di URL & filter feed. Terisi otomatis dari nama."
        />

        <Textarea
          label="Deskripsi"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          maxLength={160}
          showCount
          placeholder="Jelaskan singkat isi kategori ini"
        />

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-1.5">
            <label htmlFor="category-color" className="text-sage-800 text-sm font-medium">
              Warna
            </label>
            <div className="rounded-control ring-sage-200 flex h-11 items-center gap-3 bg-white px-3 ring-1 ring-inset">
              <input
                id="category-color"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent p-0"
              />
              <span className="text-sage-500 font-mono text-sm uppercase">{color}</span>
            </div>
          </div>

          <Select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value as FeedCategory["status"])}
            options={[
              { value: "draft", label: "Draft" },
              { value: "active", label: "Active" },
            ]}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-control bg-danger-bg text-danger px-4 py-2.5 text-sm"
          >
            {error}
          </p>
        )}
      </form>
    </Dialog>
  );
}
