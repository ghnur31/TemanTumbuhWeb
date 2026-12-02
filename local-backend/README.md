# Backend lokal (khusus branch `dev`)

Menjalankan BE (`../server`) di localhost dengan database Supabase lokal (Docker),
untuk coba-coba tanpa menyentuh server dev tim. **Branch `main` tetap memakai server
dev** (`https://dev.api.temantumbuh.czn.my.id`) — folder ini hanya ada di `dev`.

> ⚠️ Skema di `supabase/migrations/` adalah **rekonstruksi dari kode BE**, bukan skema resmi.
> Ganti dengan skema asli dari tim BE begitu tersedia.

## Arsitektur

```
Next.js :3000  →  /bff proxy  →  BE Express :4000  →  Supabase API :54321  →  Postgres :54322
                                                     Studio (dashboard) :54323
```

## Setup sekali

Salin `server.env.example` ke `../server/.env.development.local`, isi `DATABASE_KEY`
dengan `SERVICE_ROLE_KEY` dari `npm run db:start` / `npx supabase@3.4.0 status`.

## Menjalankan (urut)

Docker Desktop harus menyala dulu. Perintah `npm` dijalankan dari folder `client`.

1. **Supabase lokal:** `npm run db:start` — Studio: http://127.0.0.1:54323
2. **BE** — dari folder `server`:
   ```
   node --env-file=.env.development.local --watch server.js
   ```
   (bukan `npm run dev`, yang membaca `.env` → server tim)
3. **FE:** `npm run dev:local` — sama dengan `npm run dev` tapi proxy `/bff` diarahkan
   ke `http://localhost:4000`. `npm run dev` biasa tetap ke server dev tim.

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm run db:start` | Nyalakan Supabase lokal |
| `npm run db:stop` | Matikan (data tetap tersimpan) |
| `npm run db:reset` | Hapus semua data, jalankan ulang migrasi + `seed.sql` |

## Data awal (seed)

- 20 permission (sama dengan `server/src/constants/permissions.js`)
- Role: `superadmin` (id 1), `admin` (id 2, semua izin), `user` (id 3, default)
- 5 kategori contoh

**Akun admin:** register lewat web, lalu di Studio → tabel `users` ganti `role_id` jadi `2`,
logout & login lagi.

## Keterbatasan

- **Upload gambar (R2)** dan **login Google** memakai kredensial di `server/.env`.
  Kalau valid, keduanya jalan — upload masuk ke bucket R2 asli.
- Data lokal terpisah total dari DB tim.
