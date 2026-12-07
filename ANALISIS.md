# Analisis Kasus: Tim dengan 15 Developer

## 1. Identifikasi Masalah

Skenario menggambarkan 15 developer yang melakukan commit langsung ke `main`,
belum memakai CI/CD, memiliki test coverage 25%, dan mengalami bug production
setiap minggu. Situasi ini meningkatkan risiko konflik perubahan, membuat
kerusakan sulit ditemukan sebelum rilis, serta menyulitkan penelusuran
penyebab bug.

| Masalah                   | Dampak                                                |
| ------------------------- | ----------------------------------------------------- |
| Tidak ada strategi branch | Perubahan saling bertabrakan dan `main` mudah rusak   |
| Tidak ada code review     | Bug atau kode yang belum siap dapat langsung digabung |
| Tidak ada CI/CD           | Test dan build tidak dijalankan secara konsisten      |
| Coverage hanya 25%        | Banyak regresi tidak terdeteksi otomatis              |
| Tidak ada quality gate    | Kode dapat masuk tanpa memenuhi standar minimum       |

Akar masalahnya adalah belum adanya proses integrasi yang konsisten dan
terotomasi.

## 2. Prioritas Perbaikan

1. **Lindungi branch `main` dan wajibkan Pull Request.** Terapkan minimal satu
   reviewer dan larang push langsung. Ini mengurangi risiko perubahan tanpa
   pemeriksaan masuk ke branch utama.
2. **Pasang CI dasar.** Jalankan lint, test, dan build pada setiap pull request
   agar kesalahan diketahui sebelum merge.
3. **Naikkan coverage secara bertahap.** Prioritaskan modul yang paling penting
   bagi pengguna dan tambahkan test untuk setiap fitur atau bug yang diperbaiki.
4. **Tambahkan quality gate dan CD.** Setelah pipeline stabil, tetapkan ambang
   coverage dan otomatisasi deployment ke staging sebelum production.

## 3. Roadmap Tiga Bulan

### Bulan Pertama: Fondasi

- Terapkan branch protection, Pull Request, dan review minimal satu orang.
- Sepakati konvensi branch dan commit.
- Jalankan CI untuk lint dan test.
- Sosialisasikan alur kerja kepada seluruh anggota tim.

### Bulan Kedua: Peningkatan Kualitas

- Tambahkan test pada modul kritis dan fitur baru.
- Tingkatkan coverage secara realistis, misalnya dari 25% menuju 50%.
- Gunakan checklist code review dan laporkan coverage pada pipeline.
- Catat penyebab bug production untuk menentukan prioritas perbaikan.

### Bulan Ketiga: Otomasi dan Evaluasi

- Tingkatkan coverage menuju minimal 70%.
- Gagalkan pipeline jika test gagal atau coverage turun di bawah batas.
- Otomatiskan deployment ke staging dan lakukan verifikasi sebelum rilis.
- Evaluasi metrik tim dan sesuaikan proses berdasarkan hasilnya.

## 4. Metrik Keberhasilan

| Metrik                                   | Baseline                      | Target setelah 3 bulan                 |
| ---------------------------------------- | ----------------------------- | -------------------------------------- |
| Test coverage                            | 25%                           | Minimal 70%                            |
| Bug production                           | Sekitar 1 kejadian per minggu | Menurun dan tren dievaluasi tiap bulan |
| Pull Request dengan review               | Belum diterapkan              | 100%                                   |
| Pull Request yang lulus CI sebelum merge | Belum diterapkan              | 100%                                   |
| Branch utama rusak setelah merge         | Belum diukur                  | Menurun; setiap kejadian ditinjau      |

Baseline jumlah bug berasal dari skenario. Metrik lain perlu dicatat pada bulan
pertama agar target selanjutnya berdasarkan data, bukan perkiraan. Evaluasi
secara berkala penting supaya peningkatan kualitas tidak menghambat pengiriman
fitur secara tidak perlu.
