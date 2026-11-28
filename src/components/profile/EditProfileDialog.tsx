"use client";

import React, { useState } from "react";
import type { User } from "@/types/feed.types";
import UserAvatar from "@/components/UserAvatar";
import Dialog from "@/components/ui/Dialog";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

interface EditProfileDialogProps {
  user: User;
  onSave: (patch: Partial<User>) => void;
  onClose: () => void;
}

const FORM_ID = "edit-profile-form";

/**
 * Form edit profil di atas komponen `Dialog` (focus trap, Esc, klik latar,
 * pengembalian fokus).
 *
 * Komponen ini HANYA dirender saat dialog terbuka (lihat pemanggilnya). Jadi
 * isi form otomatis segar dari `user` lewat initializer useState setiap kali
 * dibuka — tidak perlu menyinkronkan state di dalam useEffect, yang justru
 * memicu cascading render (react-hooks/set-state-in-effect).
 */
export default function EditProfileDialog({
  user,
  onSave,
  onClose,
}: EditProfileDialogProps) {
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username ?? "");
  const [bio, setBio] = useState(user.bio ?? "");
  const [avatar, setAvatar] = useState(user.avatar);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave({
      name: name.trim() || user.name,
      username: username.trim() || undefined,
      bio: bio.trim() || undefined,
      avatar: avatar.trim(),
    });
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title="Edit Profil"
      description="Perubahan belum tersimpan ke server dan hilang saat halaman dimuat ulang. Penyimpanan profil menyusul di integrasi profil."
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" form={FORM_ID}>
            Simpan
          </Button>
        </>
      }
    >
      <form id={FORM_ID} onSubmit={handleSubmit} className="grid gap-4">
        <div className="flex items-end gap-4">
          <UserAvatar src={avatar} name={name} size={56} />
          <div className="min-w-0 flex-1">
            <Input
              label="URL Avatar"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="https://..."
            />
          </div>
        </div>

        <Input
          label="Nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={50}
          required
        />

        <Input
          label="Nama Pengguna"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="temantumbuh_123"
          maxLength={50}
        />

        <Textarea
          label="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={3}
          maxLength={200}
          showCount
          placeholder="Ceritakan sedikit tentang dirimu"
        />
      </form>
    </Dialog>
  );
}
