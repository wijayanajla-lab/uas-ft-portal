# Prompt Frontend

## Prompt 1: Bangun halaman publik

```
Baca AGENTS.md, docs/PRD.md, design/DESIGN.md, lalu seluruh berkas HTML publik di folder design/ sebagai acuan tampilan. Bangun frontend halaman publik Portal Fakultas Teknik sebagai proyek HTML statis di folder frontend/. Jangan membuat kode Laravel dan jangan mengubah isi folder design/, docs/, atau AGENTS.md.

Teknologi:
- HTML, Tailwind CSS lewat CDN dengan konfigurasi warna dan font yang diambil dari design/DESIGN.md, dan Alpine.js lewat CDN dengan versi yang dikunci
- JavaScript hanya untuk Alpine.js dan data contoh di frontend/assets/js/data.js
- Font Plus Jakarta Sans dari Google Fonts

Halaman yang dibuat, satu berkas HTML per halaman, mengikuti berkas di design/:
1. frontend/index.html dari design/beranda-fakultas-teknik.html
2. frontend/visi-misi.html dari design/visi-misi.html
3. frontend/program-studi.html dari design/daftar-program-studi.html
4. frontend/detail-program-studi.html dari design/detail-program-studi.html
5. frontend/berita.html dari design/daftar-berita.html
6. frontend/detail-berita.html dari design/detail-berita.html
7. frontend/pengumuman.html dari design/daftar-pengumuman.html
8. frontend/detail-pengumuman.html dari design/detail-pengumuman.html
9. frontend/fasilitas.html dari design/fasilitas.html
10. frontend/laboratorium.html dari design/direktori-laboratorium.html
11. frontend/detail-laboratorium.html dari design/detail-laboratorium.html
12. frontend/jadwal-lab.html dari design/jadwal-pinjam-laboratorium.html

Aturan tampilan:
- Navbar dan footer identik di semua halaman, dengan menu aktif sesuai halaman. Setiap tautan menu dan tombol harus mengarah ke berkas yang benar.
- Seluruh teks, angka, tanggal, dan nama harus sama dengan design/, termasuk alamat "Jl. Pendidikan No. 1, Kota Contoh" dan telepon "(000) 123-4567".
- Gambar memakai alamat gambar yang ada di berkas HTML di design/. Beri atribut alt yang bermakna dan warna latar cadangan agar tata letak tidak rusak bila gambar gagal dimuat.
- Rapi pada lebar 360 px dan 1366 px tanpa gulir horizontal pada halaman. Di bawah 768 px navbar menjadi menu hamburger Alpine.js, semua grid menjadi satu kolom, dan tabel jadwal berubah menjadi kartu bertumpuk.
- Tombol dan kolom isian minimal setinggi 44 px, fokus keyboard terlihat jelas.

Perilaku dengan Alpine.js dan data contoh di frontend/assets/js/data.js:
- laboratorium.html: pencarian nama laboratorium dan filter program studi yang bekerja langsung, tombol Reset, pesan kosong bila hasil tidak ada. Data 9 laboratorium sama dengan Direktori Laboratorium di design/.
- jadwal-lab.html: filter laboratorium dan tanggal yang bekerja, jadwal diurutkan menurut tanggal dan waktu, badge status Terjadwal, Berlangsung, Selesai, Dibatalkan. Tanpa form peminjaman.
- detail-laboratorium.html: menampilkan jadwal khusus laboratorium tersebut dan tombol kembali ke direktori.
- pengumuman.html: filter kategori Semua, Akademik, Laboratorium, Beasiswa, Kemahasiswaan yang bekerja.
- program-studi.html dan fasilitas.html: kartu sesuai desain.

Rencana kerja: kerjakan dalam urutan berikut dan berhenti sebentar setelah langkah 3 untuk melapor.
1. Buat frontend/assets/js/data.js dan struktur folder.
2. Buat index.html beserta navbar dan footer yang akan dipakai ulang.
3. Buat halaman modul khusus: laboratorium.html, detail-laboratorium.html, jadwal-lab.html.
4. Buat sembilan halaman sisanya.
5. Periksa seluruh tautan antarhalaman.

Setelah selesai, tulis ringkasan berkas yang dibuat dan hal yang berbeda dari desain, bila ada.
```

## Prompt 2: Periksa responsif dan perbaiki

```
Periksa seluruh halaman di frontend/ terhadap berkas yang sesuai di design/. Untuk setiap halaman, periksa tata letak pada lebar 360 px dan 1366 px, gulir horizontal, teks terpotong, tautan yang rusak, dan perbedaan teks atau data dengan desain. Daftarkan temuan per halaman, lalu perbaiki semuanya. Jangan menambah fitur baru dan jangan mengubah desain.
```

## Prompt 3: Perbaiki gambar yang tidak tampil

```
Seluruh gambar di frontend/ tampil kosong. Periksa alamat gambar yang dipakai di berkas HTML pada design/ dan frontend/. Unduh setiap gambar yang masih dapat diakses ke frontend/assets/images/ dengan nama berkas yang jelas, lalu ubah semua atribut src dan latar belakang gambar di frontend/ agar memakai berkas lokal tersebut. Untuk gambar yang tidak dapat diunduh, potong bagian foto yang bersangkutan dari berkas PNG di design/ yang sesuai dan simpan ke frontend/assets/images/. Pastikan gambar hero, foto dekan, berita, fasilitas, laboratorium, program studi, dan detail tampil di semua halaman. Daftarkan setiap gambar beserta sumbernya dan halaman yang memakainya. Jangan mengubah teks, tata letak, atau warna.
```

## Prompt 4: Perbaiki tampilan 360 px

```
Di lebar 360 px, isi halaman terpotong di tepi kiri dan kanan pada seluruh halaman di frontend/, misalnya judul bagian dan footer. Cari elemen penyebab halaman lebih lebar dari layar, lalu perbaiki akar masalahnya dengan padding kontainer yang konsisten, lebar maksimal 100 persen, dan penyesuaian grid atau elemen berukuran tetap. Jangan menyembunyikan masalah dengan overflow-x: hidden pada body. Pastikan tidak ada gulir horizontal dan semua teks terbaca penuh pada lebar 360 px untuk setiap halaman. Jangan mengubah desain pada lebar 1366 px.
```

## Prompt 5: Sesuaikan data laboratorium

```
Perbaiki data laboratorium di frontend/assets/js/data.js dan semua berkas HTML di frontend/ yang merujuknya. 1) Ganti nama "Lab. Internet of Things & Sistem Tertanam" menjadi "Lab. IoT & Sistem Tertanam" di data laboratorium dan di jadwal, tanpa mengubah id yang dipakai tautan. 2) Ubah laboratorium "Lab. Fabrikasi & Purwarupa CNC" menjadi "Lab. Elektronika Daya & Instrumentasi" dengan prodi Teknik Elektro, id baru lab-elektronika-daya-instrumentasi, deskripsi, daftar peralatan, lokasi "Gedung Teknik Elektro Lt. 1", dan kapasitas yang sesuai, serta perbarui semua tautan detail-laboratorium.html?lab= yang memakai id lama. Hasil akhir jumlah laboratorium per prodi harus Teknik Informatika 2, Teknik Elektro 3, Teknik Mesin 2, Teknik Sipil 2, dengan total 9. Jangan mengubah desain, teks lain, atau jadwal. Setelah selesai, tampilkan hitungan laboratorium per prodi dan pastikan filter prodi di laboratorium.html tetap bekerja.
```

## Prompt 6: Ganti foto hero dan dekan

```
Ganti foto hero di frontend/assets/images/hero-beranda-lab-rekayasa.jpg dengan foto laboratorium rekayasa yang tidak memuat logo, tulisan, atau nama institusi apa pun. Unduh dari Unsplash, simpan dengan nama berkas yang sama, dan pastikan tidak ada tulisan yang terbaca pada foto. Ganti juga foto dekan di frontend/assets/images/dekan-hendrawan-wijaya.jpg dengan potret formal seorang pria Asia berjas yang tidak memuat tulisan. Jangan mengubah teks, tata letak, atau warna. Setelah selesai, sebutkan sumber kedua foto yang baru.
```

Catatan: foto dekan kemudian diganti manual dari Unsplash karena hasil unduhan otomatis bukan potret formal berjas.

## Prompt 7: Sesuaikan foto laboratorium

```
Ganti foto laboratorium berikut di frontend/assets/images/ agar sesuai dengan namanya, dengan nama berkas yang sama dan sumber dari Unsplash, tanpa logo, tulisan, atau nama institusi. 1) Lab. Elektronika Daya & Instrumentasi: foto osiloskop, trafo, atau panel listrik di laboratorium. Jika berkas gambarnya sama dengan gambar lab lain atau fasilitas, buat berkas baru lab-elektronika-daya-instrumentasi.jpg dan perbarui data.js. 2) Lab. Mekatronika & Otomasi: foto lengan robot industri atau jalur otomasi pabrik. 3) Lab. Termodinamika & Fluida: foto peralatan uji aliran fluida, pipa, atau mesin termal. 4) Lab. Geoteknik & Transportasi: foto pengujian tanah atau jalan, berbeda dari foto berita. 5) fasilitas-makerspace.jpg: foto bengkel dengan mesin bubut atau printer 3D. 6) fasilitas-auditorium.jpg: ruang kuliah besar dengan deretan kursi. Jangan mengubah teks, tata letak, atau warna. Sebutkan sumber dan halaman pemakai tiap foto.
```

## Prompt 8: Perbaiki pemenggalan kata dan data pengumuman

```
Perbaiki dua hal di frontend/. 1) Hapus aturan word-break: break-word global di seluruh halaman karena membelah kata di tengah pada lebar 360 px, misalnya breadcrumb "Beranda" dan "Laboratorium" di jadwal-lab.html. Ganti dengan overflow-wrap: anywhere hanya pada elemen berisi teks panjang tanpa spasi seperti alamat email dan nomor surat. Buat breadcrumb flex-wrap dengan setiap itemnya whitespace-nowrap agar hanya berpindah baris antaritem. Periksa semua 12 halaman pada lebar 360 px agar tidak ada kata yang terbelah dan tidak ada gulir horizontal. 2) Samakan lima pengumuman di pengumuman.html dan detail-pengumuman.html dengan design/daftar-pengumuman.html dan design/detail-pengumuman.html serta bagian Pengumuman Akademik di index.html: judul, tanggal, nomor surat, kategori, dan ringkasan harus identik, termasuk "Batas Akhir Unggah Laporan Akhir Skripsi dan Yudisium Periode I" tanggal 05 Des 2026 dan "Rekrutmen Asisten Praktikum Laboratorium Semester Genap 2026/2027" tanggal 29 Nov 2026 nomor 121/FT/KMS/XI/2026. Jangan mengubah desain pada lebar 1366 px dan jangan menambahkan overflow-x: hidden pada html atau body.
```

## Prompt 9: Buat tangkapan layar bukti

```
Buat tangkapan layar halaman penuh dari frontend/ memakai Chrome headless yang sudah terpasang (C:\Program Files\Google\Chrome\Application\chrome.exe) lewat skrip Node.js atau Python di docs/screenshots/buat-screenshot.js. Jalankan server statis sementara pada folder frontend/, tunggu seluruh gambar termuat dengan menggulir halaman dari atas ke bawah sebelum mengambil tangkapan, lalu simpan berkas PNG ke docs/screenshots/ dengan nama berikut. Lebar 360 px (tinggi viewport 800): mobile-360-beranda.png dari index.html, mobile-360-laboratorium-elektro.png dari laboratorium.html setelah memilih program studi Teknik Elektro, mobile-360-detail-lab.png dari detail-laboratorium.html?lab=lab-komputasi-cerdas-ai, mobile-360-jadwal-lab.png dari jadwal-lab.html, mobile-360-pengumuman.png dari pengumuman.html. Lebar 1366 px (tinggi viewport 768): desktop-1366-beranda.png, desktop-1366-laboratorium.png, desktop-1366-detail-lab.png, desktop-1366-jadwal-lab.png dari halaman yang sama. Jangan mengubah berkas di frontend/. Setelah selesai, tampilkan daftar berkas beserta ukuran gambarnya dan pastikan tidak ada bagian halaman yang terulang atau terpotong.
```