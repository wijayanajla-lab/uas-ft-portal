# DESIGN.md — Portal Fakultas Teknik

Acuan sistem desain untuk **Portal Fakultas Teknik** (proyek Stitch: *Fakultas Teknik University Portal*, ID: `6218401604780179431`).

## 1. Ikhtisar Estetika

Antarmuka mengusung gaya akademik modern yang bersih dan presisi: menggabungkan biru navy gelap (`#0B2A4A`) sebagai warna struktur utama dengan aksen oranye teknik (`#F28C28`) di atas kanvas putih kebiruan yang lapang (`#F7F9FC`). Seluruh elemen antarmuka menggunakan Bahasa Indonesia baku namun komunikatif, sudut membulat 12 px yang konsisten, elevasi bayangan lembut, dan kontras tinggi agar nyaman dibaca pada lebar `360 px` (seluler) maupun `1366 px` (desktop).

- **Nada suara**: formal, ramah, kredibel, dan jelas.
- **Kapitalisasi**: *Sentence case* untuk isi teks dan deskripsi; *Title Case* untuk navigasi, judul bagian, dan nama program studi.
- **Format tanggal & angka**: format Indonesia (`21 Desember 2026`, atau `21 Des 2026` pada lencana ringkas) dengan `tabular-nums` untuk kapasitas, jam, dan tanggal.
- **Set ikon**: Google `Material Symbols Outlined` (`font-weight: 400`, ukuran mengikuti skala tipografi).

---

## 2. Palet Warna

Seluruh 27 layar menggunakan token warna semantik berikut (tanpa warna utilitas Tailwind tambahan di luar token).

| Token | Hex | Penggunaan Utama | Pasangan Teks |
| :--- | :--- | :--- | :--- |
| `primary` | `#0B2A4A` | Navigasi, judul bagian, tombol utama, sidebar admin, footer | `#FFFFFF` (`on-primary`) |
| `on-primary` | `#FFFFFF` | Teks & ikon di atas latar `primary` | — |
| `primary-container` | `#EAF1FF` | Latar lencana akreditasi/status `Terjadwal`, hover tombol sekunder, kotak ikon | `#0B2A4A` (`on-primary-container`) |
| `on-primary-container` | `#0B2A4A` | Teks & ikon di atas `primary-container` | — |
| `primary-20` | `#153152` | Status *hover* tombol utama dan item sidebar admin | `#FFFFFF` |
| `primary-30` | `#2D486A` | Status *active* tombol utama, garis batas (`border`) di dalam area gelap | `#FFFFFF` |
| `primary-80` | `#AEC8F0` | Teks sekunder/aksen lembut di atas latar navy | `#0B2A4A` |
| `primary-90` | `#D3E4FF` | Teks/elemen terang halus di atas latar navy | `#0B2A4A` |
| `accent` | `#F28C28` | CTA prioritas tinggi, lencana angka, indikator titik (*dot*), sorotan aktif | `#0B2A4A` (`on-accent`) |
| `on-accent` | `#0B2A4A` | Teks & ikon di atas `accent` (menjamin kontras WCAG AA) | — |
| `accent-container` | `#FFEDE3` | Latar lencana tanggal & status `Berlangsung` | `#4D2600` (`on-accent-container`) |
| `on-accent-container` | `#4D2600` | Teks di atas `accent-container` | — |
| `accent-text` | `#914D00` | Teks aksen tanggal/tautan hover di atas latar putih/terang | — |
| `surface` | `#F7F9FC` | Latar belakang utama halaman & input form | `#1F2937` (`on-surface`) |
| `on-surface` | `#1F2937` | Teks isi utama (*body*) | — |
| `on-surface-variant` | `#43474E` | Teks sekunder, deskripsi, keterangan metadata | — |
| `surface-container-lowest` | `#FFFFFF` | Latar kartu, header publik, tabel, modal/panel | `#1F2937` |
| `surface-container-low` | `#EEF0F9` | Pita bagian selang-seling, placeholder gambar kartu | `#1F2937` |
| `surface-container` | `#E0E2EB` | Latar lencana status `Selesai`, pembatas lembut | `#1F2937` |
| `outline` | `#74777F` | Garis tepi penekanan sedang | — |
| `outline-variant` | `#C4C6CF` | Garis tepi standar kartu, input, header, dan pemisah tabel | — |
| `error` | `#BA1A1A` | Validasi input gagal, konflik jadwal bentrok, status `Dibatalkan` | `#FFFFFF` (`on-error`) |
| `on-error` | `#FFFFFF` | Teks & ikon di atas latar `error` | — |

---

## 3. Tipografi

- **Font utama (`display`, `headline`, `title`, `body`, `label`)**: `Plus Jakarta Sans` (bobot `400`, `600`, `700`, `800`).
- **Font monospace (`mono`)**: `Red Hat Mono` (bobot `500`), digunakan untuk kode teknis, nomor surat, kapasitas laboratorium, dan metadata tabular.

| Token | Font Family | Ukuran | Bobot | Line Height | Letter Spacing | Penggunaan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Plus Jakarta Sans | `48px` | `800` | `56px` | `-0.75px` | Judul hero desktop |
| `display-lg-mobile` | Plus Jakarta Sans | `32px` | `800` | `40px` | `-0.5px` | Judul hero seluler (`360px`) |
| `headline-lg` | Plus Jakarta Sans | `32px` | `700` | `40px` | `-0.5px` | Judul utama halaman & bagian |
| `headline-md` | Plus Jakarta Sans | `24px` | `700` | `32px` | `-0.25px` | Subjudul bagian & heading kartu besar |
| `title-lg` | Plus Jakarta Sans | `20px` | `600` | `28px` | `0px` | Judul kartu berita, prodi, lab |
| `title-md` | Plus Jakarta Sans | `16px` | `600` | `24px` | `0px` | Subjudul kecil, judul grup navigasi/form |
| `body-lg` | Plus Jakarta Sans | `18px` | `400` | `28px` | `0px` | Paragraf pembuka / sambutan |
| `body-md` | Plus Jakarta Sans | `16px` | `400` | `24px` | `0px` | Teks isi standar & input form |
| `body-sm` | Plus Jakarta Sans | `14px` | `400` | `20px` | `0px` | Ringkasan kartu, keterangan pendukung |
| `label-lg` | Plus Jakarta Sans | `14px` | `600` | `20px` | `0.1px` | Label tombol, tautan aksi, navigasi |
| `label-md` | Plus Jakarta Sans | `12px` | `600` | `16px` | `0.25px` | Lencana (*badge*), tag kategori, tanggal ringkas |
| `mono-sm` | Red Hat Mono | `13px` | `500` | `18px` | `0px` | Nomor surat, kode lab, angka tabular presisi |

---

## 4. Tata Letak, Jarak & Elevasi

- **Grid & kontainer**: grid responsif **12 kolom** di dalam kontainer terpusat `max-w-7xl` (`1280px`) pada desktop, menyusut menjadi 1 kolom pada layar `360px`.
- **Padding vertikal bagian**: `64px`–`80px` pada desktop, `48px` pada seluler.
- **Skala jarak (basis `8px`)**:

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `gutter-xs` | `4px` | Jarak mikro ikon/teks |
| `gutter-sm` | `8px` | Jarak antar label & elemen rapat |
| `gutter-md` | `16px` | Jarak antar elemen dalam kartu/form |
| `gutter-lg` | `24px` | Gap grid kartu & padding dalam kartu (`p-6`) |
| `gutter-xl` | `32px` | Gap antar kelompok konten besar |
| `section` | `64px` | Jarak vertikal antar bagian halaman |
| `page-margin` | `24px` | Margin horizontal halaman |

- **Tata letak panel admin**: sidebar kiri tetap `w-64` (`256px`, `sticky top-0 h-screen`, `bg-primary text-on-primary border-r border-primary-30`) pada `lg:` ke atas; area konten di kanan berada di atas kanvas `bg-surface`.
- **Elevasi & kedalaman**: hierarki dibangun dari kontras permukaan tonal (`#FFFFFF` di atas `#F7F9FC` atau pita `#EEF0F9`), dipadukan bayangan lembut (`shadow-sm` / `shadow-md`) dan garis batas tipis `1px` `border-outline-variant/60`. Hindari bayangan berat atau border hitam pekat.

---

## 5. Bentuk Komponen (Radius, Motion & Pola UI)

### Sudut Membulat (`borderRadius`)

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `sm` | `8px` | Lencana tanggal, kotak ikon dalam kartu |
| `DEFAULT` / `md` | `12px` | Kartu, tombol, input form, bingkai gambar, kontainer pengumuman |
| `lg` | `16px` | Kontainer besar/hero card bila diperlukan |
| `full` | `9999px` | Pil status, lencana numerik, indikator titik |

### Transisi & Gerak (`motion`)

- **`state-change`**: `150ms`, delay `0ms`, `ease-out` (hover tombol, kartu, tautan).
- **`surface-enter`**: `250ms`, delay `0ms`, `cubic-bezier(0.2, 0, 0, 1)` (panel/drawer muncul).
- Wajib menghormati preferensi `prefers-reduced-motion`.

### Navigasi Publik & Footer

- **Header**: `sticky top-0 z-50 bg-surface-container-lowest border-b border-outline-variant/60 shadow-sm`. Navigasi desktop `hidden lg:flex items-center gap-5 xl:gap-6`; menu seluler menggunakan tombol ikon hamburger (`w-10 h-10 rounded-md`) dan drawer `#mobile-menu-drawer` (`lg:hidden border-t border-outline-variant/50`).
- **Footer**: latar `bg-primary` dengan teks `on-primary` / `primary-80`.

### Tombol (`button`)

Semua tombol memakai `rounded-md` (`12px`), `font-label text-label-lg`, transisi `duration-state-change ease-state-change`, dan ring fokus `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`.

- **Primary**: `bg-primary text-on-primary px-6 py-3 shadow-sm hover:bg-primary-20 active:bg-primary-30`
- **Accent**: `bg-accent text-on-accent px-6 py-3 shadow-sm hover:opacity-95` (CTA prioritas tinggi, mis. di hero)
- **Secondary**: `bg-surface-container-lowest text-primary border border-outline-variant px-6 py-3 shadow-sm hover:bg-primary-container`
- **Disabled**: `bg-primary text-on-primary opacity-50 cursor-not-allowed`
- **Icon**: `w-10 h-10 rounded-md bg-surface-container-lowest text-primary border border-outline-variant hover:bg-primary-container`
- **With Icon**: `inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-primary text-on-primary shadow-sm`

### Kartu (`card`)

- **Elevated** (berita, laboratorium): `bg-surface-container-lowest rounded-md border border-outline-variant/60 shadow-sm overflow-hidden flex flex-col h-full`, area gambar `aspect-video bg-surface-container-low`, isi `p-6 flex flex-col gap-3 flex-1`.
- **Action** (program studi): `bg-surface-container-lowest rounded-md border border-outline-variant/60 shadow-sm p-6 flex flex-col justify-between gap-4 h-full`, ikon dalam kotak `w-11 h-11 rounded-sm bg-primary-container text-primary`, tautan aksi di footer dengan `border-t border-outline-variant/40`.
- **Interactive** (kartu seluruhnya dapat diklik): menambahkan `hover:shadow-md hover:border-primary/40 transition-all duration-state-change`.

### Lencana (`badge`)

- **Tanggal (`badge-date`)**: `inline-flex items-center px-3 py-1.5 rounded-sm bg-accent-container text-on-accent-container font-label text-label-md tabular-nums`
- **Status/Akreditasi (`badge-status`)**: `inline-flex items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md`
- **Numerik (`badge-numeric`)**: `inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-accent text-on-accent font-label text-label-md tabular-nums`
- **Titik (`badge-dot`)**: `inline-block w-2.5 h-2.5 rounded-full bg-accent`

Pemetaan status **Jadwal Pinjam Laboratorium** (`rounded-full px-2.5 py-0.5` / `px-3 py-1`, `font-label text-label-md`):

| Status | Latar | Teks |
| :--- | :--- | :--- |
| `Terjadwal` | `bg-primary-container` (`#EAF1FF`) | `text-on-primary-container` (`#0B2A4A`) |
| `Berlangsung` | `bg-accent-container` (`#FFEDE3`) | `text-on-accent-container` (`#4D2600`) |
| `Selesai` | `bg-surface-container` (`#E0E2EB`) | `text-on-surface` (`#1F2937`) |
| `Dibatalkan` | `bg-error` (`#BA1A1A`) | `text-on-error` (`#FFFFFF`) |

### Input & Form

- **Normal**: `w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20`
- **Error / Konflik jadwal**: `w-full px-4 py-2.5 rounded-md border-2 border-error bg-surface text-on-surface font-body text-body-md focus:border-error focus:ring-2 focus:ring-error/20` (tambahkan `tabular-nums` pada input tanggal/waktu).

---

## 6. Daftar Halaman & Nama Berkas

Seluruh 27 layar dari proyek Stitch diekspor ke folder `design/` dengan nama berkas huruf kecil dan tanda hubung. Seluruh screenshot dirender pada lebar `1366 px` (*full-page*).

### Halaman Publik (12)

| No | Nama Halaman | Berkas HTML | Berkas Screenshot | Ukuran Screenshot |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Beranda — Fakultas Teknik | `beranda-fakultas-teknik.html` | `beranda-fakultas-teknik.png` | `1366 × 5367` |
| 2 | Visi dan Misi — Fakultas Teknik | `visi-misi.html` | `visi-misi.png` | `1366 × 1850` |
| 3 | Daftar Program Studi — Fakultas Teknik | `daftar-program-studi.html` | `daftar-program-studi.png` | `1366 × 1674` |
| 4 | Detail Program Studi — Fakultas Teknik | `detail-program-studi.html` | `detail-program-studi.png` | `1366 × 1622` |
| 5 | Daftar Berita — Fakultas Teknik | `daftar-berita.html` | `daftar-berita.png` | `1366 × 1978` |
| 6 | Detail Berita — Fakultas Teknik | `detail-berita.html` | `detail-berita.png` | `1366 × 2359` |
| 7 | Daftar Pengumuman — Fakultas Teknik | `daftar-pengumuman.html` | `daftar-pengumuman.png` | `1366 × 1838` |
| 8 | Detail Pengumuman — Fakultas Teknik | `detail-pengumuman.html` | `detail-pengumuman.png` | `1366 × 1789` |
| 9 | Fasilitas — Fakultas Teknik | `fasilitas.html` | `fasilitas.png` | `1366 × 2014` |
| 10 | Direktori Laboratorium — Fakultas Teknik | `direktori-laboratorium.html` | `direktori-laboratorium.png` | `1366 × 2185` |
| 11 | Detail Laboratorium — Fakultas Teknik | `detail-laboratorium.html` | `detail-laboratorium.png` | `1366 × 2468` |
| 12 | Jadwal Pinjam Laboratorium — Fakultas Teknik | `jadwal-pinjam-laboratorium.html` | `jadwal-pinjam-laboratorium.png` | `1366 × 1668` |

### Halaman Admin (15)

| No | Nama Halaman | Berkas HTML | Berkas Screenshot | Ukuran Screenshot |
| :---: | :--- | :--- | :--- | :--- |
| 13 | Login Admin — Fakultas Teknik | `admin-login.html` | `admin-login.png` | `1366 × 1024` |
| 14 | Dashboard Admin — Fakultas Teknik | `admin-dashboard.html` | `admin-dashboard.png` | `1366 × 1024` |
| 15 | Kelola Laboratorium — Admin Fakultas Teknik | `admin-kelola-laboratorium.html` | `admin-kelola-laboratorium.png` | `1366 × 1024` |
| 16 | Form Laboratorium — Admin Fakultas Teknik | `admin-form-laboratorium.html` | `admin-form-laboratorium.png` | `1366 × 1036` |
| 17 | Kelola Jadwal Lab — Admin Fakultas Teknik | `admin-kelola-jadwal.html` | `admin-kelola-jadwal.png` | `1366 × 1024` |
| 18 | Form Jadwal Lab — Admin Fakultas Teknik | `admin-form-jadwal.html` | `admin-form-jadwal.png` | `1366 × 1024` |
| 19 | Kelola Berita — Admin Fakultas Teknik | `admin-kelola-berita.html` | `admin-kelola-berita.png` | `1366 × 1024` |
| 20 | Form Berita — Admin Fakultas Teknik | `admin-form-berita.html` | `admin-form-berita.png` | `1366 × 1080` |
| 21 | Kelola Pengumuman — Admin Fakultas Teknik | `admin-kelola-pengumuman.html` | `admin-kelola-pengumuman.png` | `1366 × 1024` |
| 22 | Form Pengumuman — Admin Fakultas Teknik | `admin-form-pengumuman.html` | `admin-form-pengumuman.png` | `1366 × 1024` |
| 23 | Kelola Program Studi — Admin Fakultas Teknik | `admin-kelola-program-studi.html` | `admin-kelola-program-studi.png` | `1366 × 1024` |
| 24 | Form Program Studi — Admin Fakultas Teknik | `admin-form-program-studi.html` | `admin-form-program-studi.png` | `1366 × 1024` |
| 25 | Kelola Fasilitas — Admin Fakultas Teknik | `admin-kelola-fasilitas.html` | `admin-kelola-fasilitas.png` | `1366 × 1024` |
| 26 | Form Fasilitas — Admin Fakultas Teknik | `admin-form-fasilitas.html` | `admin-form-fasilitas.png` | `1366 × 1024` |
| 27 | Form Profil Fakultas — Admin Fakultas Teknik | `admin-form-profil.html` | `admin-form-profil.png` | `1366 × 1272` |

> **Catatan ekspor**: Berkas HTML diekspor apa adanya dari Stitch dan mempertahankan referensi relatif asli proyek Stitch (`../../tailwind.config.js` dan `../../images/*.jpg`). Seluruh screenshot `.png` dirender langsung dari Stitch dengan konfigurasi tema, font, ikon, dan foto lengkap sebagai acuan visual utama.
