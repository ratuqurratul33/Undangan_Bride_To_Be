# Spesifikasi Undangan Digital — Bride to Be Nadira Puspita Dewi

Dokumen ini menjadi acuan desain, struktur konten, interaksi, animasi, dan implementasi teknis untuk undangan digital lokal berbasis **HTML + CSS + JS murni** (tanpa build tool, ringan, mudah dibuka lokal dan di-host gratis).

---

## 1. Informasi Acara

| Field | Nilai |
| --- | --- |
| Judul Acara | Bride to Be — Nadira Puspita Dewi |
| Pembuka Arab | `بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ` |
| Sapaan Tamu | Umum (tanpa parameter URL `?to=`) |
| Hari & Tanggal | Rabu, 23 Desember 2026 |
| Lokasi | La-Maja Coffee & Eatery |
| Link Google Maps | `https://share.google/mGjWVrn0MgNS7DOzI` |
| Link Menu (Google Drive) | `https://drive.google.com/drive/folders/1jsOeoAqsPX238uTS6fmVijXCavh_sUOZ?usp=drive_link` |
| Dresscode | Burgundy tones (*Burgundy*, *Maroon*, *Deep Wine*, *Dusty Mauve*) |
| Musik Latar | Direct link `.mp3` *(placeholder, diisi nanti di `CONFIG.audioUrl`)* |
| Penyimpanan RSVP | Google Sheets via Google Apps Script Web App *(placeholder `CONFIG.rsvpEndpoint`)* |
| Foto Utama | `assets/nadira.jpg` *(placeholder sampai file foto ditambahkan)* |

---

## 2. Prinsip Layout & Responsivitas

- **Mobile-first, rapi di desktop**: Lebar konten utama dikunci pada `max-width: 430px` dan diposisikan di tengah layar (`margin: 0 auto`). Saat dibuka di desktop/web, area luar menampilkan latar lembut bernuansa burgundy–soft peach dengan vignette halus sehingga tetap terasa seperti undangan digital seluler.
- **Ukuran elemen & teks proporsional (tidak kebesaran)**: Gunakan skala tipografi ringkas dan nyaman dibaca di layar 360px–430px.
  - Heading script nama (`Nadira Puspita Dewi`): `clamp(1.75rem, 6.5vw, 2.2rem)`
  - Heading section script (`Dresscode`, `RSVP`, `Save The Date`, dll.): `clamp(1.45rem, 5.2vw, 1.8rem)`
  - Teks Arab Bismillah: `1rem – 1.15rem` (kecil & elegan)
  - Body text & deskripsi: `0.85rem – 0.92rem` (`line-height: 1.6`)
  - Label kecil / eyebrow uppercase: `0.68rem – 0.74rem` (`letter-spacing: 0.14em`)
  - Padding section: `2.5rem 1.25rem` (padat namun tetap lega, tanpa ruang kosong berlebihan)
- **Aman dari overflow**: `overflow-x: hidden` pada container aplikasi; hindari elemen absolut yang melebar keluar dari frame 430px.

---

## 3. Sistem Desain (Warna, Tipografi & Visual)

### 3.1 Palet Warna Aplikasi

Dominasi **burgundy** dan **soft peach**, dengan **putih/ivory** dan **hitam/charcoal** untuk keterbacaan teks.

| Token CSS | Hex | Penggunaan |
| --- | --- | --- |
| `--burgundy-deep` | `#4A0E1B` | Latar gelap section tertentu, header cover, aksen dalam |
| `--burgundy-main` | `#6D1A2B` | Warna dominan utama (amplop, badge tanggal, tombol RSVP) |
| `--burgundy-soft` | `#8C2D40` | Hover state, garis dekoratif, aksen bunga |
| `--peach-soft` | `#F4CFC0` | Latar lembut section, gradien penyeimbang, border halus |
| `--peach-blush` | `#FCEAE2` | Latar kartu terang, soft glass tint, area desktop frame |
| `--ivory` | `#FFFDFB` | Teks terang di atas latar burgundy & kertas perkamen RSVP |
| `--ink-dark` | `#23181A` | Teks gelap utama di atas latar soft peach / putih |
| `--ink-muted` | `#5E464A` | Teks sekunder, helper text, placeholder |
| `--glass-bg` | `rgba(252, 234, 226, 0.28)` | Latar frame foto glassmorphism |
| `--glass-border` | `rgba(255, 253, 251, 0.52)` | Garis tepi frame foto glassmorphism |

### 3.2 Swatch Warna Dresscode (Khusus Variasi Burgundy)

Ditampilkan pada section **Dresscode** dalam bentuk swatch arch (kubah kecil) seperti referensi:

| Nama Swatch | Hex |
| --- | --- |
| Burgundy | `#6D1A2B` |
| Maroon | `#4D0F1B` |
| Deep Wine | `#3B101C` |
| Dusty Mauve | `#9C6A73` |

### 3.3 Tipografi (Google Fonts)

- **Arab (Bismillah)**: `Amiri` (400) — halus, tradisional, ukuran kecil.
- **Script / Kaligrafi Floral**: `Great Vibes` atau `Alex Brush` — untuk nama *Nadira Puspita Dewi* dan judul section artistik.
- **Serif Elegan**: `Cormorant Garamond` (400, 500, 600, italic) — untuk eyebrow, tanggal, rundown, dan subjudul romantis.
- **Sans-Serif Ringkas (UI & Form)**: `Plus Jakarta Sans` (400, 500, 600) — untuk label tombol, input form, jam rundown, dan helper text agar sangat mudah dibaca.

### 3.4 Nuansa Visual (Adaptasi dari 5 Gambar Inspirasi)

- **Dominan bunga cantik**: Menggantikan ornamen kayu ukir dan merak pada referensi dengan rangkaian bunga romantis (mawar burgundy, peony soft peach, daun eucalyptus lembut, sentuhan renda floral).
- Aset visual bunga dapat disiapkan sebagai SVG vektor rapi / ilustrasi floral transparan di `assets/` sehingga tetap tajam, ringan, dan tidak pecah.

---

## 4. Alur Halaman & Spesifikasi Tiap Section

### Section 0 — Cover Amplop Tertutup *(adaptasi gambar inspirasi 1)*
- **Tampilan penuh 1 viewport** (`min-height: 100svh`), mengunci scroll sampai dibuka.
- Latar taman/floral bernuansa soft peach & burgundy lembut dengan bayangan vignette.
- Di atas amplop: eyebrow kecil `YOU ARE INVITED` dan script `Nadira Puspita Dewi`.
- Elemen utama di tengah: **amplop burgundy bertekstur renda/floral** dengan **wax seal** bernuansa emas lembut di tengah dan aksen bunga kering/segar di sisi amplop.
- Tombol/interaksi: tap amplop atau tombol ringkas **`Buka Undangan`**.
- **Efek saat dibuka**:
  1. Tutup amplop terbuka / meluncur halus ke atas + amplop memudar.
  2. Scroll halaman diaktifkan.
  3. Musik latar `.mp3` mulai diputar otomatis (ditangani dalam handler klik agar sesuai kebijakan autoplay browser).

### Section 1 — Layar Utama / Hero *(adaptasi gambar inspirasi 2)*
- Latar floral soft peach–burgundy berbingkai bunga di sudut atas & bawah (tanpa penuh ornamen berat).
- Urutan teks terpusat (rata tengah):
  1. Arab kecil: `بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ`
  2. Eyebrow kecil: `You are invited to`
  3. Subjudul elegan: `Bride to Be`
  4. Nama utama (script floral): **`Nadira Puspita Dewi`**
- **Foto Glassmorphism** tepat di tengah / di bawah tulisan:
  - Bukan full background; berbentuk kartu potret/arch lembut dengan ukuran proporsional (`width: ~68%`, `max-width: 245px`, rasio `3:4`).
  - Efek `backdrop-filter: blur(12px)`, background semi-transparan lembut, border tipis ivory, shadow halus, serta masking/gradient tepi tipis agar **menyatu lembut dengan background**.
  - Fallback rapi jika `assets/nadira.jpg` belum diisi (placeholder monokrom floral elegan dengan inisial `N`).
- **Indikator scroll lanjut** di bagian bawah hero: teks kecil `Scroll untuk lanjut` + ikon panah/chevron animasi naik-turun lembut.

### Section 2 — Waktu, Tempat & Rundown *(adaptasi gambar inspirasi 3)*
- Latar bernuansa burgundy–peach dengan aksen damask/floral halus di belakang.
- **Kartu Waktu & Tempat** dengan siluet scalloped/bingkai burgundy (terinspirasi badge tanggal di gambar 3):
  - `RABU`
  - **`23`** (angka serif besar proporsional)
  - `Desember 2026`
  - `17.30 WIB – Selesai`
  - **`La-Maja Coffee & Eatery`**
  - Tombol compact: **`Lihat Lokasi`** → membuka `https://share.google/mGjWVrn0MgNS7DOzI` di tab baru (`target="_blank" rel="noopener noreferrer"`).
- **Rundown Acara** (timeline vertikal ringkas & bersih):
  - **`17.30 – 18.00`** — Kedatangan tamu di La-Maja Coffee & Eatery
  - **`18.00 – 19.00`** — Ngobrol santai, *life update*, & *quality time* bersama
  - **`19.00 – Selesai`** — Sesi foto-foto & menikmati makan minum yang telah dipesan sendiri

### Section 3 — Dresscode *(adaptasi gambar inspirasi 4)*
- Latar burgundy gelap bermotif floral/damask lembut agar kontras dengan teks putih/ivory.
- Judul script: **`Dresscode`**
- Teks singkat: *"Dengan penuh kehangatan, kami mengundangmu mengenakan busana bernuansa burgundy."*
- Ilustrasi garis minimalis (line-art SVG putih tipis) berupa gaun/outfit elegan.
- **4 Swatch warna berbentuk arch** (horizontal, rapi di tengah):
  - `Burgundy` (`#6D1A2B`)
  - `Maroon` (`#4D0F1B`)
  - `Deep Wine` (`#3B101C`)
  - `Dusty Mauve` (`#9C6A73`)

### Section 4 — RSVP & Pemesanan Menu *(adaptasi gambar inspirasi 5)*
- Dibingkai dengan kartu bergaya **gulungan/perkamen floral** bernuansa ivory–soft peach dengan sudut aksen bunga.
- **Tidak ada kolom ucapan/doa** dan tidak ada kolom jumlah tamu agar ringkas.
- Elemen form:
  1. **Nama** *(wajib diisi)* — input text (`required`).
  2. **Kesediaan Hadir** *(wajib dipilih)* — toggle / segmented pill dua pilihan:
     - `Hadir`
     - `Tidak Hadir`
  3. **Blok Kondisional Menu** *(muncul dengan animasi slide/fade halus ketika tamu memilih **`Hadir`**, tersembunyi saat `Tidak Hadir` atau belum dipilih)*:
     - Teks ajakan singkat: *"Jika ingin memesan lebih dulu, silakan lihat menu di bawah ini:"*
     - Tombol tautan compact: **`Lihat Menu (Google Drive)`** → membuka `https://drive.google.com/drive/folders/1jsOeoAqsPX238uTS6fmVijXCavh_sUOZ?usp=drive_link` di tab baru.
     - Input **Pesanan Menu (Opsional)** — **tidak wajib diisi**, dengan placeholder (*tulisan bayangan*): **`pesan sendiri saat sampai`**.
  4. **Tombol Submit**: rounded pill penuh berwarna burgundy (`--burgundy-main`), label **`Kirim Konfirmasi`**.
- **Validasi & umpan balik**:
  - Jika nama kosong atau toggle belum dipilih, tampilkan pesan error ringkas & ramah di bawah field.
  - Saat mengirim, tombol masuk state `loading` (`Mengirim...`, disabled sementara).
  - Setelah berhasil, tampilkan pesan konfirmasi elegan sesuai pilihan (`Hadir` / `Tidak Hadir`).
  - Jika `CONFIG.rsvpEndpoint` masih kosong/belum dihubungkan saat uji lokal, simpan sementara ke `localStorage` dan beri log/note developer agar alur tetap bisa dites mulus.

### Section 5 — Penutup Singkat
- Footer kecil dan manis dengan aksen bunga:
  - *"Sampai jumpa di hari spesial Nadira"*
  - Monogram/nama kecil `Nadira Puspita Dewi · 23 Desember 2026`

### Komponen Melayang (Global)
- **Tombol Musik (Floating Audio Control)**: Lingkaran kecil (`38px`) di sudut kanan bawah frame dengan ikon putar/jeda + animasi berputar halus saat lagu sedang diputar.
- **Animasi Kupu-kupu (Butterfly Layer)**: `pointer-events: none`, berada di atas latar dengan z-index sedang agar tidak mengganggu klik/baca teks.

---

## 5. Spesifikasi Animasi & Interaksi

Semua animasi dibangun ringan menggunakan **CSS Keyframes + Vanilla JS** (GPU-friendly: `transform` & `opacity`, plus `IntersectionObserver`):

1. **Transisi Amplop Pembuka**: Animasi lipatan flap amplop (`rotateX` / `translateY` + fade-out) saat tombol/amplop diklik.
2. **Animasi Kupu-kupu (Butterfly)**: 3–5 kupu-kupu SVG kecil berwarna soft peach, ivory, & dusty burgundy melayang lembut melintasi jalur kurva halus dengan kepakan sayap (`scaleX` bergantian), tidak menutupi teks utama secara agresif.
3. **Scroll Reveal**: Section waktu/tempat, rundown item, swatch dresscode, dan kartu RSVP muncul halus (`fade-up`) saat masuk viewport via `IntersectionObserver`.
4. **Shimmer & Float Ringan**: Gerakan mengambang sangat pelan pada foto glassmorphism dan ikon scroll chevron.
5. **Conditional Reveal Form Menu**: Transisi `max-height` / `grid-template-rows` + `opacity` saat toggle beralih ke `Hadir` vs `Tidak Hadir`.
6. **Aksesibilitas Gerak**: Mendukung `@media (prefers-reduced-motion: reduce)` dengan mematikan animasi berat otomatis.

---

## 6. Struktur Folder Proyek

```text
undangan-bride-to-be-nadira/
├── format.md          # Dokumen spesifikasi ini
├── index.html         # Struktur semantik seluruh halaman undangan
├── styles.css         # Token warna, layout mobile-frame, ornament & animasi
├── script.js          # CONFIG terpusat, buka amplop, musik, kupu-kupu, scroll reveal & RSVP
└── assets/
    ├── nadira.jpg     # Foto utama (ditambahkan user nanti)
    └── (opsional)     # Aset floral SVG/PNG lokal tambahan jika diperlukan
```

---

## 7. Konfigurasi Terpusat (`CONFIG` di `script.js`)

Seluruh link dinamis diletakkan di satu objek paling atas `script.js` agar mudah diedit tanpa mengutak-atik logic:

```js
const CONFIG = {
  eventDate: "Rabu, 23 Desember 2026",
  venueName: "La-Maja Coffee & Eatery",
  mapsUrl: "https://share.google/mGjWVrn0MgNS7DOzI",
  menuDriveUrl: "https://drive.google.com/drive/folders/1jsOeoAqsPX238uTS6fmVijXCavh_sUOZ?usp=drive_link",
  photoUrl: "assets/nadira.jpg",
  audioUrl: "", // Tempel link langsung file .mp3 di sini
  rsvpEndpoint: "" // Tempel URL Web App Google Apps Script di sini
};
```

---

## 8. Skema Integrasi Google Sheets (RSVP)

### Kolom Sheet (`RSVP`)
| Kolom A | Kolom B | Kolom C | Kolom D |
| --- | --- | --- | --- |
| `Timestamp` | `Nama` | `Kehadiran` | `Pesanan Menu` |

- Nilai `Kehadiran`: `"Hadir"` atau `"Tidak Hadir"`.
- Nilai `Pesanan Menu`: teks isian tamu, atau `"-"` / `"pesan sendiri saat sampai"` (jika kosong dan tamu memilih `Hadir`).

### Alur Pengiriman dari Frontend
- Kirim request `POST` dengan payload JSON/FormData ke `CONFIG.rsvpEndpoint` (Apps Script Web App dengan akses *Anyone*).
- Contoh script Apps Script sederhana: menerima parameter `nama`, `kehadiran`, `menu`, lalu memanggil `sheet.appendRow([new Date(), nama, kehadiran, menu])` dan mengembalikan `{ status: "ok" }`.

---

## 9. Checklist Verifikasi Implementasi

- [ ] Terbuka mulus di desktop (frame 430px terpusat) maupun mobile (360px–430px) tanpa scroll horizontal.
- [ ] Proporsi teks & elemen ringkas, kontras warna jelas (burgundy, soft peach, putih/ivory, hitam/charcoal).
- [ ] Cover amplop terkunci hingga diklik; klik membuka undangan & memicu musik `.mp3` (jika `audioUrl` terisi).
- [ ] Animasi kupu-kupu, buka amplop, scroll reveal, dan toggle menu berjalan halus tanpa lag.
- [ ] Tombol **Lihat Lokasi** dan **Lihat Menu (Google Drive)** membuka URL yang benar di tab baru.
- [ ] Tidak ada kolom ucapan/doa; kolom Nama wajib, toggle Hadir/Tidak Hadir wajib, kolom menu opsional dengan placeholder `pesan sendiri saat sampai`.
- [ ] Blok menu hanya tampil saat memilih **Hadir**.
- [ ] Kode bersih, terstruktur, dan dapat langsung diuji lokal (`index.html`).
