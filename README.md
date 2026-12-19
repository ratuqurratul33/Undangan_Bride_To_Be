# Undangan Bride to Be — Nadira Puspita Dewi

Undangan digital mobile-first dengan amplop pembuka, musik latar, rundown, dresscode, dan form RSVP yang tersimpan ke Google Sheets.

**Acara:** Rabu, 23 Desember 2026 · La-Maja Coffee & Eatery
**Live:** https://undangandepee.vercel.app

## Teknologi
- HTML + Tailwind CSS 3
- JavaScript (vanilla)
- Google Apps Script + Google Sheets (RSVP)
- Hosting: Vercel

## Struktur
```
assets/           gambar (latar, amplop, foto)
src/input.css     sumber Tailwind
index.html        halaman undangan
script.js         logika + CONFIG
styles.css        hasil build (jangan diedit manual)
tailwind.config.js
vercel.json
```

## Menjalankan di lokal
```bash
npm install
npm run dev      # watch: build ulang otomatis saat edit
npm run build    # build sekali (minify)
```
Lalu buka `index.html` di browser (atau pakai Live Server).

## Konfigurasi
Semua data utama ada di `CONFIG` di bagian atas `script.js`:

| Kunci | Fungsi |
|---|---|
| `eventDate`, `venueName` | Teks tanggal dan tempat |
| `mapsUrl` | Link Google Maps |
| `menuDriveUrl` | Link daftar menu |
| `audioUrl` | Link file `.mp3` (kosong = melodi bawaan) |
| `rsvpEndpoint` | URL Web App Google Apps Script (`.../exec`) |

## Setup RSVP ke Google Sheets
1. Buat Google Sheet baru → **Extensions → Apps Script**.
2. Tempel isi `google-apps-script/Code.gs`, lalu simpan.
3. **Deploy → New deployment → Web app** → Execute as **Me**, Who has access **Anyone**.
4. Salin URL berakhiran `/exec`, tempel ke `rsvpEndpoint` di `script.js`.
5. Tes dengan mengirim RSVP; baris baru muncul di tab `RSVP`.

Setelah mengubah `Code.gs`, buat versi baru di **Manage deployments** agar perubahan aktif.

## Deploy
Push ke branch `main`; Vercel otomatis membangun ulang. Pastikan `vercel.json` berisi:
```json
{ "buildCommand": "npm run build", "outputDirectory": "." }
```

## Catatan
- Ubah tampilan lewat class Tailwind di `index.html`, lalu jalankan `npm run build` sebelum commit.
- Jangan commit `node_modules/`.

&copy; 2026 Crafted by [@ratuqurratul33](https://github.com/ratuqurratul33)
