# AGENTS.md

## Proyek
Portal Fakultas Teknik dengan modul direktori laboratorium dan jadwal pinjam. Acuan utama: docs/PRD.md.

## Stack
Laravel 13, Blade, Tailwind CSS, Alpine.js, MySQL lokal, PostgreSQL Supabase dan Vercel untuk online.

## Aturan kerja
- Baca docs/PRD.md sebelum mengubah kode.
- Gunakan folder design/ sebagai acuan tampilan.
- Kerjakan satu tugas kecil per langkah dan jelaskan perubahan yang dibuat.
- Jangan menambah fitur di luar PRD tanpa persetujuan.
- Jangan menulis atau mengunggah .env, API key, atau password.

## Konvensi
- Teks antarmuka berbahasa Indonesia.
- Nama tabel, kolom, model, dan controller berbahasa Inggris.
- Gunakan layout dan komponen Blade yang dapat dipakai ulang.
- Validasi setiap input admin.
- Query harus berjalan di MySQL dan PostgreSQL.
- Tampilan mobile-first, diuji pada 360 px dan 1366 px.