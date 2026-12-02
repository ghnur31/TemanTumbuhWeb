-- Data awal untuk Supabase lokal. Dijalankan otomatis oleh `supabase start`
-- (pertama kali) dan `supabase db reset`.

-- Katalog permission — HARUS sama dengan server/src/constants/permissions.js
insert into public.permissions (key, resource, description) values
  ('posts:create',          'posts',      'Membuat postingan'),
  ('posts:update:own',      'posts',      'Mengubah postingan sendiri'),
  ('posts:delete:own',      'posts',      'Menghapus postingan sendiri'),
  ('posts:delete:any',      'posts',      'Menghapus postingan siapa pun'),
  ('comments:create',       'comments',   'Menulis komentar'),
  ('comments:delete:own',   'comments',   'Menghapus komentar sendiri'),
  ('comments:delete:any',   'comments',   'Menghapus komentar siapa pun'),
  ('likes:toggle',          'likes',      'Menyukai / batal menyukai postingan'),
  ('categories:create',     'categories', 'Membuat kategori'),
  ('categories:update',     'categories', 'Mengubah kategori'),
  ('categories:delete',     'categories', 'Menghapus kategori'),
  ('users:read:inactive',   'users',      'Melihat user nonaktif'),
  ('users:update:own',      'users',      'Mengubah profil sendiri'),
  ('users:update:any',      'users',      'Mengubah profil siapa pun'),
  ('users:delete:own',      'users',      'Menghapus akun sendiri'),
  ('users:delete:any',      'users',      'Menghapus akun siapa pun'),
  ('users:manage_status',   'users',      'Mengaktifkan / menonaktifkan user'),
  ('users:assign_role',     'users',      'Mengganti role user'),
  ('roles:read',            'roles',      'Melihat daftar role'),
  ('roles:manage',          'roles',      'Mengelola role & izinnya');

-- Role bawaan. FE mengecek slug "admin" untuk akses /admin.
insert into public.roles (name, slug, description, is_system, is_default, is_superadmin) values
  ('Super Admin', 'superadmin', 'Akses penuh otomatis',            true, false, true),
  ('Admin',       'admin',      'Pengelola konten & pengguna',     true, false, false),
  ('Pengguna',    'user',       'Anggota komunitas (role default)', true, true,  false);

-- Admin: semua permission.
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id from public.roles r cross join public.permissions p
where r.slug = 'admin';

-- Pengguna: izin dasar.
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id from public.roles r join public.permissions p on p.key in (
  'posts:create', 'posts:update:own', 'posts:delete:own',
  'comments:create', 'comments:delete:own',
  'likes:toggle',
  'users:update:own', 'users:delete:own'
)
where r.slug = 'user';

-- Contoh kategori.
insert into public.categories (name, slug) values
  ('Cerita Harian',   'cerita-harian'),
  ('Self-Care',       'self-care'),
  ('Belajar',         'belajar'),
  ('Karier',          'karier'),
  ('Relasi',          'relasi');
