# Expense Tracker

Sebuah aplikasi pencatat pemasukan dan pengeluaran sederhana dengan stack:

- **Backend**: Go (Gin, GORM, SQLite)
- **Frontend**: Next.js + Tailwind CSS

## Fitur

- Dashboard ringkas menampilkan total pemasukan, pengeluaran, dan saldo
- Daftar transaksi terbaru dengan form modal untuk tambah/edit
- Filter transaksi berdasarkan rentang tanggal, kategori, dan tipe (income/expense)
- Notifikasi toast untuk feedback aksi pengguna
- Tata letak responsif untuk mobile, tablet, dan desktop

## Prasyarat

- Go 1.21+ (atau versi yang kompatibel dengan modul ini)
- Node.js 18+ dan npm (atau pnpm/yarn jika disesuaikan)

## Menjalankan Backend

```bash
cd backend
go mod tidy              # pertama kali saja
go run .
```

Server Gin akan berjalan di `http://localhost:9876` dan otomatis membuat file SQLite di `backend/data/expense-tracker.db`.

## Menjalankan Frontend

```bash
cd frontend
npm install              # pertama kali saja
npm run dev
```

Antarmuka dapat diakses di `http://localhost:3000`. Frontend memakai `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:9876`) untuk terhubung ke backend.

## Struktur Proyek

```
expense tracker/
├── backend/
│   ├── config/          # koneksi database & migrasi
│   ├── controllers/     # handler Gin untuk transaksi
│   ├── models/          # definisi model GORM
│   ├── routes/          # registrasi routing Gin
│   └── main.go          # entry point server
└── frontend/
    ├── app/             # rute Next.js (App Router)
    ├── components/      # komponen UI reusable
    ├── lib/             # utilitas API client
    ├── styles/          # Tailwind globals
    └── types/           # definisi TypeScript
```

## Environment Variable

| Nama                        | Default                 | Keterangan                                   |
|-----------------------------|-------------------------|----------------------------------------------|
| `NEXT_PUBLIC_API_BASE_URL`  | `http://localhost:9876` | Basis URL API yang dipakai frontend          |

## Pengujian

- **Backend**: jalankan `go test ./...` (pastikan modul Go terinstal lengkap).
- **Frontend**: jalankan `npm run lint` untuk memeriksa konsistensi kode.

## Lisensi

Proyek ini belum memiliki lisensi spesifik. Sesuaikan sebelum distribusi publik.