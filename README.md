# Standarisasi Coding — Pengujian dan Integrasi Kode

Proyek tugas Minggu 11 ini berisi unit test berstruktur Arrange-Act-Assert
(AAA), konfigurasi GitHub Actions, analisis proses integrasi tim, serta contoh
modul `User` dan `ShoppingCart`.

## Teknologi

- Node.js 20
- Jest untuk unit test dan coverage
- ESLint untuk lint
- Prettier untuk konsistensi format
- GitHub Actions untuk CI

## Menjalankan pemeriksaan

```bash
npm ci
npm test
npm run test:coverage
npm run lint
npm run format:check
```

Jest menetapkan ambang coverage minimum global 70% untuk branch dan function,
serta 80% untuk line dan statement. Target tugas adalah minimal 70%; target
proyek ini lebih tinggi.

## Struktur

```text
src/                  modul User dan ShoppingCart
tests/                unit test dengan pola AAA
.github/workflows/    konfigurasi CI
ANALISIS.md           analisis masalah, prioritas, roadmap, dan metrik
```

## Informasi pengumpulan

- Nama: Irzal Amru Alqahtani
- NIM: E41251558
- Repository: tambahkan tautan GitHub setelah repository dipublikasikan.
- Coverage lokal: lihat hasil `npm run test:coverage`.
- Status CI: lihat tab Actions setelah push ke GitHub.
