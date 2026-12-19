
# Tugas Mandiri - Pengujian dan Integrasi Kode

## Deskripsi Proyek

Proyek ini merupakan tugas mandiri untuk menerapkan pengujian perangkat lunak dan integrasi kode menggunakan JavaScript.

Proyek ini memiliki dua modul utama:

1. **User**: Mengelola data pengguna.
2. **ShoppingCart**: Mengelola keranjang belanja, menambahkan barang, menghapus barang, menghitung subtotal, diskon, dan pajak.

## Teknologi yang Digunakan

- JavaScript
- Node.js
- Jest
- ESLint
- Prettier
- GitHub Actions

## Cara Menjalankan Proyek

Instal seluruh dependensi:

```bash
npm install
```

Menjalankan pengujian:

```bash
npm test
```

Menjalankan pengujian dengan laporan coverage:

```bash
npm test -- --coverage
```

Menjalankan pemeriksaan kode:

```bash
npm run lint
```

Memeriksa format kode:

```bash
npm run format:check
```

## Struktur Folder

```text
.
├── src/
│   ├── User.js
│   └── ShoppingCart.js
├── tests/
│   ├── User.test.js
│   └── ShoppingCart.test.js
├── .github/
│   └── workflows/
│       └── ci.yml
├── package.json
└── README.md
```

## Pengujian

Pengujian dilakukan menggunakan metode AAA:

- **Arrange**: Menyiapkan data pengujian.
- **Act**: Menjalankan fungsi yang diuji.
- **Assert**: Memeriksa hasil pengujian.

Pengujian mencakup fungsi penambahan barang, penghapusan barang, perhitungan subtotal, diskon, pajak, dan pengosongan keranjang.

## Kesimpulan

Proyek ini menerapkan unit testing, pemeriksaan kualitas kode, code coverage, dan Continuous Integration (CI) untuk membantu memastikan kode berjalan dengan baik.
