
# Analisis Kasus: Tim dengan 15 Developer

## 1. Identifikasi Masalah

Berdasarkan kasus yang diberikan, terdapat beberapa permasalahan dalam proses pengembangan perangkat lunak:

1. **Tidak ada strategi branching.** Semua developer melakukan commit langsung ke branch `main`. Hal ini dapat menyebabkan konflik kode dan membuat kode utama mengalami kerusakan.
2. **Tidak ada code review.** Kode yang dibuat developer tidak diperiksa oleh anggota tim lain sehingga kesalahan lebih mudah masuk ke program utama.
3. **Tidak ada CI/CD.** Pengujian dan integrasi kode belum dilakukan secara otomatis sehingga bug tidak terdeteksi lebih awal.
4. **Test coverage hanya 25%.** Sebagian besar kode belum memiliki pengujian yang memadai sehingga risiko kesalahan masih tinggi.
5. **Tidak ada quality gate.** Belum ada standar minimum yang harus dipenuhi sebelum kode digabungkan ke branch utama.

Akar permasalahan dari kasus tersebut adalah belum adanya standar pengembangan, pengujian, dan integrasi kode yang diterapkan secara konsisten.

## 2. Standar yang Harus Diterapkan Pertama

Standar yang perlu diterapkan secara bertahap adalah:

1. **Branch Protection dan Code Review**
   - Melindungi branch `main`.
   - Mengharuskan developer menggunakan Pull Request.
   - Mewajibkan minimal satu persetujuan dari anggota tim sebelum kode digabungkan.

2. **Continuous Integration (CI)**
   - Menggunakan GitHub Actions.
   - Menjalankan pemeriksaan kode dan pengujian secara otomatis.
   - Memastikan kode tidak memiliki kesalahan sebelum digabungkan.

3. **Peningkatan Test Coverage**
   - Menambahkan pengujian pada fitur-fitur yang belum diuji.
   - Meningkatkan test coverage secara bertahap.
   - Memprioritaskan bagian program yang paling penting.

4. **Quality Gate**
   - Menentukan standar minimum kualitas kode.
   - Memastikan pengujian berhasil sebelum kode dapat digabungkan.
   - Menggunakan hasil CI sebagai dasar pemeriksaan kualitas.

Standar tersebut diterapkan secara bertahap agar seluruh anggota tim dapat menyesuaikan diri dengan proses kerja yang baru.

## 3. Roadmap Perbaikan 3 Bulan

### Bulan 1: Membangun Dasar Standarisasi

- Menerapkan branch protection pada branch `main`.
- Membiasakan penggunaan branch untuk setiap pekerjaan.
- Mewajibkan Pull Request dan minimal satu code review.
- Mengaktifkan CI sederhana menggunakan GitHub Actions.
- Menjalankan pemeriksaan lint dan unit test secara otomatis.
- Menyosialisasikan standar kerja kepada seluruh anggota tim.

### Bulan 2: Meningkatkan Kualitas Kode

- Meningkatkan test coverage dari 25% menjadi minimal 50%.
- Menambahkan unit test pada setiap fitur baru.
- Melakukan pemeriksaan kode secara rutin.
- Memperbaiki bagian program yang sering mengalami kesalahan.
- Membuat checklist code review agar proses pemeriksaan lebih terarah.

### Bulan 3: Menerapkan Otomatisasi dan Evaluasi

- Meningkatkan test coverage menjadi minimal 70%.
- Menerapkan quality gate pada proses integrasi kode.
- Mengembangkan Continuous Delivery (CD) untuk lingkungan staging.
- Melengkapi dokumentasi standar pengembangan.
- Melakukan evaluasi terhadap jumlah bug dan efektivitas proses kerja tim.

## 4. Metrik Keberhasilan

Keberhasilan penerapan standar dapat diukur melalui beberapa indikator berikut:

| Metrik | Kondisi Awal | Target |
|---|---|---|
| Test Coverage | 25% | Minimal 70% |
| Bug di Produksi | Sekitar 5 per minggu | Maksimal 1 per minggu |
| Waktu Penggabungan PR | Belum terukur | Kurang dari 1 hari |
| Kerusakan Branch Main | Belum terukur | 0 kejadian |
| Waktu Code Review | Belum terukur | Kurang dari 4 jam |

Metrik tersebut digunakan untuk mengetahui apakah penerapan standar pengembangan dan pengujian berhasil meningkatkan kualitas perangkat lunak.

## Kesimpulan

Penerapan standar pengembangan perangkat lunak sangat penting bagi tim yang terdiri dari banyak developer. Permasalahan seperti tidak adanya strategi branching, code review, CI/CD, dan rendahnya test coverage dapat meningkatkan risiko kesalahan pada aplikasi. Oleh karena itu, diperlukan penerapan standar secara bertahap melalui branch protection, code review, pengujian otomatis, peningkatan test coverage, dan quality gate. Dengan roadmap selama tiga bulan, diharapkan kualitas kode meningkat, jumlah bug berkurang, dan proses kerja tim menjadi lebih terstruktur.
