# PRD Portal Fakultas Teknik

## 1. Identitas
- Project: nomor 19 (Fakultas Teknik)
- Modul khusus: Direktori laboratorium dan jadwal pinjam (tampil)
- Data utama: laboratories, lab_schedules
- Stack: Laravel 13, Blade, Tailwind CSS, Alpine.js, MySQL (lokal), PostgreSQL Supabase dan Vercel (online)
- Acuan tampilan: folder design/ (hasil ekspor Google Stitch)

## 2. Tujuan
Menyediakan informasi Fakultas Teknik bagi calon mahasiswa, mahasiswa, dosen, dan masyarakat, termasuk daftar laboratorium beserta jadwal peminjamannya.

## 3. Pengguna dan hak akses
| Peran | Hak akses |
|---|---|
| Pengunjung | Melihat semua halaman publik tanpa login |
| Admin | Login, lalu tambah, lihat, ubah, dan hapus seluruh konten |

## 4. Fitur publik
1. Beranda: hero, sambutan dekan, berita terbaru, pengumuman akademik, visi dan misi, program studi, fasilitas, laboratorium unggulan, footer.
2. Visi dan Misi: visi, misi, tujuan strategis, nilai inti.
3. Program Studi: daftar dan detail (gambaran umum, bidang peminatan, profil lulusan, informasi prodi, tautan ke laboratorium terkait).
4. Berita: daftar berkategori dengan pagination, detail dengan berita terkait.
5. Pengumuman: daftar dengan filter kategori (Akademik, Laboratorium, Beasiswa, Kemahasiswaan) dan pagination, detail dengan nomor surat.
6. Fasilitas: kartu fasilitas dengan kategori, jam operasional, lokasi, kapasitas.
7. Direktori Laboratorium: pencarian nama, filter program studi, kartu lab, pagination.
8. Detail Laboratorium: foto, deskripsi, kepala lab, program studi, lokasi, kapasitas, jam operasional, daftar peralatan, jadwal pinjam lab tersebut.
9. Jadwal Pinjam Laboratorium: tabel dengan filter laboratorium dan tanggal, badge status. Hanya tampil, tanpa form peminjaman.

## 5. Fitur admin
1. Login dan logout.
2. Dashboard: total laboratorium, jadwal aktif, peminjaman hari ini, konflik jadwal, jadwal terbaru, jumlah lab per program studi.
3. CRUD laboratorium dengan pencarian dan filter program studi.
4. CRUD jadwal pinjam laboratorium dengan filter laboratorium, tanggal, status. Jadwal bentrok pada laboratorium yang sama ditolak dengan pesan kesalahan.
5. CRUD berita.
6. CRUD pengumuman.
7. CRUD program studi.
8. CRUD fasilitas.
9. Ubah profil fakultas (sambutan dekan, visi, misi).

## 6. Data
- users: id, name, email, password
- profiles: id, dean_name, dean_position, dean_photo, greeting, vision, mission
- study_programs: id, name, slug, degree, accreditation, head_name, active_students, description, interests
- posts: id, title, slug, category, author, excerpt, body, image, status, published_at
- announcements: id, title, slug, letter_number, category, body, attachment, status, published_at
- facilities: id, name, category, location, capacity, operating_hours, description, image, status
- laboratories: id, study_program_id, name, slug, head_name, location, capacity, operating_hours, description, equipment, image
- lab_schedules: id, laboratory_id, borrower_name, activity, date, start_time, end_time, status, notes

Relasi: satu program studi memiliki banyak laboratorium, satu laboratorium memiliki banyak jadwal.

Status jadwal: Terjadwal, Berlangsung, Selesai, Dibatalkan.
Status berita: Diterbitkan, Draf.
Status pengumuman: Aktif, Arsip.
Status fasilitas: Tersedia, Pemeliharaan.
Kategori berita: Prestasi, Kampus, Riset.
Kategori pengumuman: Akademik, Laboratorium, Beasiswa, Kemahasiswaan.

## 7. Aturan bisnis
- Dua jadwal pada laboratorium dan tanggal yang sama tidak boleh beririsan waktunya.
- Waktu selesai harus setelah waktu mulai.
- Hanya data berstatus Diterbitkan atau Aktif yang tampil di halaman publik.
- Halaman admin hanya dapat diakses setelah login.
- Data pada halaman publik dan admin berasal dari tabel yang sama.

## 8. Kebutuhan nonfungsional
- Rapi pada lebar 360 px dan 1366 px.
- Kontras warna mudah dibaca, label form jelas, gambar memiliki teks alternatif.
- Seluruh teks antarmuka berbahasa Indonesia.
- File .env, API key, dan password tidak diunggah ke GitHub.

## 9. Kriteria selesai
- Semua halaman publik dapat dibuka tanpa login.
- Admin dapat melakukan CRUD seluruh modul, dan hasilnya tampil di halaman publik.
- Pencarian dan filter laboratorium serta jadwal berfungsi.
- Jadwal bentrok pada laboratorium yang sama ditolak.
- Halaman admin tidak dapat diakses tanpa login.
- Tampilan sesuai desain di folder design/.
- Aplikasi berjalan lokal dan online.