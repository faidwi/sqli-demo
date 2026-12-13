# Demo SQL Injection - Tugas 3

Aplikasi demo untuk praktik SQL Injection: form login dengan dua mode,
**Rentan** (query dibangun lewat penggabungan string, rentan SQLi) dan
**Aman** (query pakai prepared statement/parameter binding, kebal
terhadap payload yang sama).

Pakai mesin SQL asli (`sql.js`, SQLite via WebAssembly) yang dibuat
ulang di setiap request, jadi tidak perlu akun database eksternal apa
pun - cocok untuk deploy gratis ke Vercel.

## Menjalankan di komputer sendiri

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Fitur

- `/` - form login, toggle Mode Rentan / Mode Aman
- `/settings` - atur nama & NPM yang dipakai sebagai akun demo
  (disimpan di cookie, tidak perlu database eksternal)

## Contoh payload untuk didemokan (Mode Rentan)

- `admin' --` (password apa saja) - mengomentari pengecekan password
- `' OR '1'='1' -- ` (password apa saja) - kondisi selalu benar
- Coba payload yang sama di Mode Aman - akan ditolak karena query
  memakai parameter binding.

## Deploy ke Vercel

1. Push folder ini ke repo GitHub.
2. Buka vercel.com, Import Project, pilih repo tersebut.
3. Biarkan semua pengaturan default (Next.js terdeteksi otomatis), klik Deploy.
4. Setelah selesai, Vercel memberi URL seperti `nama-proyek.vercel.app`.

Tidak perlu mengatur environment variable atau database apa pun.
