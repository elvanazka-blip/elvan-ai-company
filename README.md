# ELVAN AI COMPANY — Backend Node.js + Express

Aplikasi pusat kendali Multi-Agent AI dengan **AI Director** yang terhubung ke Google Gemini API melalui backend Express yang aman.

## Struktur Folder
- `public/index.html` — Antarmuka dashboard (HTML, CSS, JavaScript)
- `server.js` — Server Express dan endpoint `POST /api/director`
- `package.json` — Daftar paket (`express`, `@google/genai`, `dotenv`)
- `.env.example` — Contoh template environment variable
- `.gitignore` — Melindungi file `.env` dan `node_modules`
- `backup_v1/elvan_ai_company_v1.html` — Salinan cadangan versi awal (Tahap 1 UI)

## Cara Menjalankan di HP Android (Tanpa Komputer)

### Opsi 1: Hosting Online Gratis (Paling Mudah di Android)
1. Unggah folder proyek ini ke GitHub atau layanan seperti **Render.com** / **Railway.app** / **Replit**.
2. Di menu pengaturan proyek (**Environment Variables / Secrets**), tambahkan:
   - Key: `GEMINI_API_KEY`
   - Value: *(tempel Google Gemini API Key Anda)*
3. Jalankan perintah start: `npm install && npm start`.
4. Buka URL aplikasi yang diberikan melalui browser Chrome di HP Android.

### Opsi 2: Langsung di HP Android Menggunakan Aplikasi Termux
1. Instal aplikasi **Termux** di HP Android.
2. Jalankan perintah berikut satu per satu:
   ```bash
   pkg update && pkg upgrade -y
   pkg install nodejs -y
   ```
3. Ekstrak file ZIP proyek, lalu masuk ke foldernya di Termux (`cd ...`).
4. Pasang paket yang dibutuhkan:
   ```bash
   npm install
   ```
5. Buat file `.env` untuk menyimpan API Key secara aman:
   ```bash
   cp .env.example .env
   nano .env
   ```
   Isi baris `GEMINI_API_KEY=` dengan kunci Anda, lalu simpan.
6. Jalankan server:
   ```bash
   npm start
   ```
7. Buka browser Chrome di HP Android dan akses `http://localhost:3000`.
