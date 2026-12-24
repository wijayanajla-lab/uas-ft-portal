# Prompt Desain Google Stitch

## Prompt 1: Beranda

```
Design a desktop web page (responsive website, not a mobile app): a homepage for "Fakultas Teknik", an Indonesian university engineering faculty portal. All interface text must be in Indonesian.

Style: modern, clean, academic, engineering feel. Primary color deep navy #0B2A4A, accent orange #F28C28, background #F7F9FC, text #1F2937. Font Plus Jakarta Sans. Rounded corners 12px, soft shadows, generous white space, high contrast.

Sections in order:
1. Sticky navbar: logo, Beranda, Profil, Program Studi, Berita, Pengumuman, Fasilitas, Laboratorium, Jadwal Lab
2. Hero with a large engineering laboratory photo, headline, short description, buttons "Lihat Laboratorium" and "Program Studi"
3. Dean's welcome with photo and short speech
4. Latest news, 3 cards with image, date, title, excerpt
5. Announcements list with date badges
6. Vision and mission
7. Study programs cards: Teknik Informatika, Teknik Sipil, Teknik Mesin, Teknik Elektro
8. Facilities image grid
9. Featured laboratories, 3 cards with photo, name, location, capacity
10. Footer with address, contact, quick links

On mobile (360px) the navbar becomes a hamburger menu and all grids become one column.
```

## Prompt 2: Direktori Laboratorium

```
Using the same design system, navbar and footer, create a new desktop web page called "Direktori Laboratorium" in Indonesian. Include a page header, a search field for laboratory name, a study program filter, and a grid of laboratory cards showing photo, name, study program, head of laboratory, location, capacity and a "Lihat Detail" button. Include pagination and an empty state. Responsive for 1366px desktop and 360px mobile.
```

## Prompt 3: Detail Laboratorium

```
Using the same design system, navbar and footer, create a new desktop web page called "Detail Laboratorium" in Indonesian. Include breadcrumb, large photo, laboratory name, study program, description, information panel (head of laboratory, location, capacity), equipment list, and this laboratory's borrowing schedule table with columns Tanggal, Waktu, Peminjam, Kegiatan, Status. The schedule is read-only with no booking form. Responsive for 1366px desktop and 360px mobile, where the table rows become stacked cards.
```

## Prompt 4: Jadwal Pinjam Laboratorium

```
Using the same design system, navbar and footer, create a new desktop web page called "Jadwal Pinjam Laboratorium" in Indonesian. Include filters for laboratory and date, and a read-only schedule table with columns Tanggal, Waktu, Laboratorium, Peminjam, Kegiatan, Status. Status badges: Terjadwal, Berlangsung, Selesai, Dibatalkan, each with text and color. No booking form. Responsive for 1366px desktop and 360px mobile, where the table rows become stacked cards.
```

## Prompt 5: Halaman Profil dan Konten

```
Using the same design system, navbar and footer, create these new desktop web pages in Indonesian, each as a separate screen: Visi Misi, Daftar Program Studi, Detail Program Studi, Daftar Berita, Detail Berita, Daftar Pengumuman, Detail Pengumuman, and Fasilitas. Make every page responsive for 1366px desktop and 360px mobile.
```

## Prompt 6: Halaman Admin

```
Using the same design system, create an Indonesian admin area for desktop, each as a separate screen: Login Admin, Dashboard with data counts and sidebar navigation, Kelola Laboratorium table with search, add, edit and delete actions, Form Laboratorium for add and edit, Kelola Jadwal Lab table, and Form Jadwal Lab with a schedule conflict error message. Make them responsive for 360px mobile.
```

## Revisi 1

```
Revise all existing screens for data consistency. Schedule status must only be Terjadwal, Berlangsung, Selesai, or Dibatalkan, so replace every "Disetujui". Admin screens must use exactly the same laboratory names, heads, study programs, locations and capacities as the public Direktori Laboratorium page. Sort schedule tables by date and time. Replace the footer address and phone on every screen with "Jl. Pendidikan No. 1, Kota Contoh" and "(000) 123-4567". Replace the homepage hero photo with one that has no text, signs or university names. Do not change the layout or colors.
```

## Revisi 2

```
Apply these changes. 1) On Form Jadwal Lab, set the form date to 23/12/2026 so it matches the conflict message. 2) On Kelola Jadwal Lab, leave the date filter empty. 3) On the homepage, show the same first four announcements, with the same titles and dates, as the Daftar Pengumuman page. 4) Add these admin screens in Indonesian using the same admin design: Kelola Berita, Form Berita, Kelola Pengumuman, Form Pengumuman, Kelola Program Studi, Form Program Studi, Kelola Fasilitas, Form Fasilitas, and Form Profil Fakultas (sambutan dekan, visi, misi). Update the sidebar on every admin screen to include all these menus.
```

## Revisi 3

```
Fix data consistency and complete the missing screens. 1) Total laboratories must be 9 everywhere: Dashboard Admin shows 9, Kelola Laboratorium shows "Menampilkan 5 dari 9 laboratorium", and Lab per Program Studi is Teknik Informatika 2, Teknik Elektro 3, Teknik Mesin 2, Teknik Sipil 2. 2) On Kelola Berita use exactly the same titles, categories (Prestasi, Kampus, Riset), dates and status as the public Daftar Berita page, with all status Diterbitkan. 3) On Form Berita for "Tim Robotika Raih Juara Umum Kontes Nasional 2026", use "64 perguruan tinggi" in the summary. 4) If any of these admin screens does not exist yet, create it in Indonesian with the same admin design: Kelola Pengumuman, Form Pengumuman, Kelola Program Studi, Form Program Studi, Kelola Fasilitas, Form Fasilitas, and Form Profil Fakultas (sambutan dekan, visi, misi). Use the same data as the public pages. Do not change the layout or colors.
```

## Revisi 4

```
Fix data consistency on these admin screens only. 1) Kelola Fasilitas and Form Data Fasilitas must use exactly the same six facilities as the public Fasilitas Kampus page: Perpustakaan Teknik & Ruang Baca (Literasi & Referensi, 08.00-20.00, Gedung Utama Lantai 2, 180 Kursi), Auditorium Utama Teknik (Konferensi, 07.30-17.00, Gedung Dekanat Sayap Timur Lantai 1, 450 Kursi), Makerspace & Studio Purwarupa (Fabrikasi, 08.00-18.00, Gedung Inovasi Lantai 1, 45 Orang), Ruang Kolaborasi Mahasiswa (Kolaborasi, 07.00-21.00, Student Center Teknik, 120 Orang), Pusat Komputasi Terpadu (Komputasi, 08.00-17.00, Gedung A Lantai 3, 60 Workstation), Bengkel Konstruksi & Uji Bahan (Pengujian, 08.00-16.00, Gedung D Lantai Dasar, 40 Orang). All status Tersedia. 2) Form Profil Fakultas must use exactly the same dean welcome text, vision and four mission points as the public Beranda and Visi dan Misi pages. 3) Kelola Pengumuman: set the status of every announcement to Aktif. Do not change the layout or colors.
```