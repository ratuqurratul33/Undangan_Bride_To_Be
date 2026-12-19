# BRIDE TO BE NADIRA — Master Detail Per-Page, Alur & Prompt UI/UX

> **Tujuan Dokumen**: Panduan terperinci per halaman (*per-page*), *state*, alur interaksi, dan *prompt* siap pakai untuk merancang maupun membangun **Undangan Digital Bride to Be — Nadira Puspita Dewi** secara lokal menggunakan **HTML + CSS + JS murni** (dan kompatibel jika ingin di-generate dulu sebagai referensi di Figma).
>
> **Acuan Format**: Mengikuti struktur dokumentasi detail & sistematis seperti contoh *ASA KITA* (Master Prompt → Brand/Design System → Detail Step-by-Step per Page & State → Matriks Koneksi/Wiring).
>
> **3 Area / Halaman Kerja Utama**:
> 1. `01 - Visual System, Floral Assets & Components` — Konsep visual bunga romantis (*burgundy + soft peach*), palet warna, tipografi ringkas mobile-first, set elemen floral/kupu-kupu, & komponen UI reusable.
> 2. `02 - User Flow Mobile Invitation (390–430px)` — Seluruh layar/section undangan (`00` s.d. `06`), **lengkap dengan state buka amplop, foto fallback, conditional menu Hadir/Tidak Hadir, validasi error, loading, sukses kirim, dan gagal jaringan**.
> 3. `03 - Global Layers & Desktop Web Wrapper (1440×900)` — Bingkai web desktop yang menjaga tampilan tetap mobile-friendly (`max-width: 430px` di tengah), kontrol musik `.mp3` melayang, dan lapisan animasi kupu-kupu.

---

## BAGIAN 0 — MASTER PROMPT EKSEKUSI SEMUA PAGE

### 0.1 Master Prompt Utama (Siap Tempel untuk Coding / Figma Design)

```text
ROLE & MISI DESAIN:
Bertindaklah sebagai Senior UI/UX Designer & Frontend Engineer yang fokus pada estetika undangan digital editorial-romantis. Buatlah undangan digital lengkap untuk acara "Bride to Be — Nadira Puspita Dewi" dengan gaya floral lembut, elegan, ringkas, dan sangat nyaman dibuka di layar HP maupun web desktop.

ATURAN GAYA VISUAL (ADAPTASI 5 GAMBAR INSPIRASI — DOMINAN BUNGA CANTIK):
1. Layout Mobile-First (tetap mobile-friendly saat dibuka di web/desktop):
   - Lebar konten utama terkunci pada max-width: 430px (diuji nyaman pada 360px, 390px, dan 430px) dan diposisikan di tengah layar.
   - Pada layar desktop (> 480px), area luar menampilkan latar lembut bernuansa soft peach–deep burgundy dengan vignette halus agar tampak seperti kartu undangan digital eksklusif.
   - Ukuran teks dan elemen RINGKAS & PROPORSIONAL (tidak kebesaran, tidak memakan layar berlebihan).
2. Palet Warna Utama:
   - Dominan Burgundy (#4A0E1B, #6D1A2B, #8C2D40) dan Soft Peach (#F4CFC0, #FCEAE2).
   - Penyeimbang keterbacaan teks: Putih/Ivory (#FFFDFB) di atas latar gelap burgundy, dan Hitam/Charcoal (#23181A) di atas latar terang soft peach/ivory.
   - Catatan penting: Tidak memakai ornamen kayu ukir Jawa/merak dari inspirasi; ganti seluruhnya menjadi DOMINAN BUNGA CANTIK (mawar burgundy, peony soft peach, daun eucalyptus lembut, renda floral, dan aksen perkamen).
3. Karakteristik Tiap Section (Adaptasi 5 Inspirasi):
   a. Cover Amplop Tertutup (Inspirasi 1): Amplop burgundy bertekstur renda/floral dengan wax seal emas lembut dan rangkaian bunga di sisi amplop. Terkunci sebelum di-tap.
   b. Hero Terbuka (Inspirasi 2): Bismillah Arab kecil, "You are invited to", "Bride to Be", script "Nadira Puspita Dewi", diikuti foto berbingkai GLASSMORPHISM yang menyatu lembut dengan background (bukan full background), plus petunjuk scroll lanjut.
   c. Waktu, Tempat & Rundown (Inspirasi 3): Kartu tanggal berbentuk scalloped/ornate burgundy untuk "Rabu, 23 Desember 2026" di "La-Maja Coffee & Eatery" (+ tombol Maps) dan timeline rundown ringkas.
   d. Dresscode (Inspirasi 4): Latar burgundy gelap bermotif floral halus, judul script "Dresscode", line-art SVG putih minimalis, dan 4 arch swatch khusus variasi burgundy (Burgundy, Maroon, Deep Wine, Dusty Mauve).
   e. RSVP & Pre-Order Menu (Inspirasi 5): Kartu bergaya gulungan/perkamen floral, TANPA kolom ucapan/doa, Nama (wajib), Toggle Hadir / Tidak Hadir (wajib), blok kondisional menu (muncul hanya saat Hadir) berisi link Google Drive Menu + kolom opsional ber-placeholder "pesan sendiri saat sampai", tombol pill burgundy.
4. Interaksi, Audio & Animasi Wajib:
   - Tech stack: HTML + CSS + JS murni, clean code, tanpa build tool, langsung berjalan lokal dan mudah di-host gratis.
   - Musik latar dari direct link .mp3 (CONFIG.audioUrl) terpicu otomatis saat user membuka amplop, dilengkapi floating play/pause toggle.
   - Animasi kupu-kupu (butterfly) SVG halus yang melayang lembut dengan pointer-events: none agar tidak mengganggu interaksi.
   - Mendukung prefers-reduced-motion: reduce.
5. Sapaan & Konten:
   - Sapaan tamu bersifat umum (tanpa parameter ?to=).
   - Data RSVP dikirim ke Google Sheets via Google Apps Script Web App (CONFIG.rsvpEndpoint), dengan fallback penyimpanan localStorage saat endpoint belum diisi.
```

### 0.2 Urutan Eksekusi 5 Batch (Agar Terstruktur & Clean Code)

1. **Batch 1**: `Visual System & Assets` — Variabel CSS, Google Fonts, pola SVG floral/lace, wax seal, dan komponen dasar (`format.md` + token).
2. **Batch 2**: `Page 00 & Page 01` — Cover amplop tertutup (`00`), transisi buka amplop, layar hero Bismillah + glassmorphism photo (`01`), dan fallback foto/audio.
3. **Batch 3**: `Page 02, Page 03 & Page 04` — Kartu waktu & tempat (`02`), timeline rundown (`03`), dan section dresscode variasi burgundy (`04`).
4. **Batch 4**: `Page 05 & Page 06` — Form RSVP perkamen floral (`05`) lengkap semua *state* (default, Hadir, Tidak Hadir, validasi error, loading, sukses, gagal jaringan) + footer penutup (`06`).
5. **Batch 5**: `Global Layers & QA` — Floating audio control (`G1`), butterfly layer (`G2`), desktop wrapper (`G3`), scroll reveal `IntersectionObserver`, dan pengujian responsif 360px–1440px.

---

## BAGIAN 1 — VISUAL SYSTEM, COLOR THEORY, TYPOGRAPHY & KOMPONEN

### 1.1 Konsep Estetika & Filosofi Visual

1. **Amplop Burgundy Lace & Wax Seal**: Menghadirkan nuansa hangat, sakral, dan personal seperti menerima surat undangan fisik eksklusif sebelum memasuki isi acara.
2. **Floral Soft Peach & Burgundy**: Menggambarkan kesan feminin, romantis, dan ceria namun tetap dewasa untuk perayaan *Bride to Be* Nadira.
3. **Glassmorphism Foto yang Menyatu**: Menempatkan foto utama secara elegan di tengah/bawah teks (tidak memenuhi seluruh layar) agar komposisi tetap ringan, bersih, dan teks utama mudah dibaca.
4. **Scroll Perkamen Floral (RSVP)**: Menjaga kesatuan estetika vintage-modern dari inspirasi gambar 5 sekaligus membuat form input terasa bersih dan tidak seperti form kaku biasa.

### 1.2 Set Aset Vektor Floral & Elemen Dekoratif

Disiapkan sebagai SVG inline/lokal di `assets/` agar tajam di layar Retina dan ringan saat dibuka lokal:
- **Corner Floral Cluster**: Rangkaian mawar burgundy (`#6D1A2B`), peony soft peach (`#F4CFC0`), daun eucalyptus redup (`#7F8C78`), dan kuncup ivory (`#FFFDFB`).
- **Lace Pattern & Flap Amplop**: Motif renda halus semi-transparan di atas gradien `#6D1A2B → #4A0E1B`.
- **Wax Seal Emas Lembut**: Lingkaran stempel timbul dengan inisial **`N`** kecil di tengah (`#C8A26A` → `#9E7742`).
- **Dress Line-Art SVG**: Ilustrasi garis tipis putih (`stroke: #FFFDFB`) siluet gaun/busana kasual-elegan untuk section Dresscode.
- **Kupu-kupu SVG (3 Varian Ukuran)**: Sayap simetris dengan warna soft peach, ivory-pearl, dan dusty mauve.
- **Foto Utama**: `assets/nadira.jpg` (fallback otomatis berupa frame arch floral dengan monogram **`N`** jika file belum ada).

### 1.3 Color Theory & Aturan Kontras

| Token CSS | Hex | Peran Visual & Kontras |
| :--- | :--- | :--- |
| `--burgundy-deep` | `#4A0E1B` | Latar gelap section Dresscode, bayangan amplop, teks aksen pekat |
| `--burgundy-main` | `#6D1A2B` | Dominan utama: amplop, scalloped badge tanggal, tombol CTA RSVP, active toggle |
| `--burgundy-soft` | `#8C2D40` | Hover state tombol, ikon timeline, kelopak mawar sekunder |
| `--peach-soft` | `#F4CFC0` | Latar gradien section hero & footer, border lembut |
| `--peach-blush` | `#FCEAE2` | Latar kartu terang, soft desktop background, tint glassmorphism |
| `--ivory` | `#FFFDFB` | Teks utama di atas latar burgundy & dasar kertas perkamen RSVP |
| `--ink-dark` | `#23181A` | Teks utama di atas latar soft peach / putih (kontras tinggi) |
| `--ink-muted` | `#5E464A` | Teks pendukung, label jam, placeholder `pesan sendiri saat sampai` |
| `--error` | `#B42318` | Pesan validasi form & border input wajib yang kosong |
| `--success` | `#1E6B45` | Umpan balik konfirmasi RSVP berhasil dikirim |

**Khusus Dresscode Arch Swatches (Hanya Variasi Burgundy)**:
- `Burgundy`: `#6D1A2B`
- `Maroon`: `#4D0F1B`
- `Deep Wine`: `#3B101C`
- `Dusty Mauve`: `#9C6A73`

### 1.4 Skala Tipografi Mobile-Friendly (Ringkas & Tidak Kebesaran)

| Elemen | Font Family | Ukuran (`clamp`/fixed) | Weight | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| Bismillah Arab | `Amiri` | `1.05rem` | 400 | Kecil, rapi, `letter-spacing: 0` |
| Nama Utama (`Nadira Puspita Dewi`) | `Great Vibes` | `clamp(1.8rem, 6.8vw, 2.2rem)` | 400 | Rata tengah, `line-height: 1.2` |
| Judul Section Script | `Great Vibes` | `clamp(1.45rem, 5.2vw, 1.8rem)` | 400 | `Dresscode`, `RSVP`, `Rundown` |
| Tanggal Utama (`23`) | `Cormorant Garamond` | `clamp(2.2rem, 8vw, 2.6rem)` | 600 | Angka menonjol di badge scalloped |
| Subjudul Serif | `Cormorant Garamond` | `0.95rem – 1.15rem` | 500–600 | `Bride to Be`, nama venue |
| Eyebrow Uppercase | `Plus Jakarta Sans` | `0.68rem – 0.72rem` | 600 | `letter-spacing: 0.14em` |
| Body Copy / Rundown | `Plus Jakarta Sans` | `0.84rem – 0.9rem` | 400–500 | `line-height: 1.58` |
| Label Form / Tombol / Placeholder | `Plus Jakarta Sans` | `0.8rem – 0.86rem` | 500–600 | Ringkas, `min-height: 44px` touch target |

### 1.5 Component Kit (Editable / Reusable di HTML+CSS)

1. **Envelope Card + Wax Seal**: Tombol interaktif dengan `flap` yang dapat membuka (`rotateX`) dan bayangan bertingkat.
2. **Glassmorphism Arch Frame**: `backdrop-filter: blur(12px)`, `background: rgba(252, 234, 226, 0.28)`, border tipis ivory, dan soft edge gradient overlay agar menyatu dengan latar.
3. **Scalloped Burgundy Date Badge**: Bentuk kubah/oval bergelombang halus berwarna `--burgundy-main` dengan garis bingkai tipis ganda ivory/gold lembut.
4. **Compact Timeline Item**: Dot/bunga kecil burgundy + garis vertikal tipis + blok jam (`tabular-nums`) & deskripsi 1–2 baris.
5. **Dresscode Arch Swatch**: Persegi panjang berkubah di atas (`border-radius: 999px 999px 6px 6px`), tinggi `48–56px`, disertai label warna ringkas di bawahnya.
6. **Segmented Presence Toggle**: 2 tombol dalam 1 wadah pill (`Hadir` | `Tidak Hadir`), status aktif solid `--burgundy-main` teks ivory.
7. **Collapsible Conditional Menu Card**: Wrapper animasi `grid-template-rows: 0fr → 1fr` untuk blok link Google Drive & input opsional menu.
8. **Pill Primary Button**: `border-radius: 999px`, `min-height: 44px`, transisi hover/active halus + state `disabled/loading`.
9. **Scroll Parchment Card**: Bingkai kertas ivory dengan garis sudut floral SVG & efek gulungan tipis atas-bawah.
10. **Floating Audio Disc**: Lingkaran `38px × 38px` fixed di kanan bawah frame dengan animasi rotasi pelan saat audio aktif.

---

## BAGIAN 2 — DETAIL STEP-BY-STEP PER PAGE & SEMUA STATE

---

### PAGE 00 — Cover Amplop Tertutup (`00-Cover`)
- **Acuan**: Gambar inspirasi 1 (adaptasi burgundy lace + soft peach floral).
- **Alur**: Layar pertama saat link dibuka → kunci scroll halaman → user mengetuk amplop / tombol **`Buka Undangan`** → jalankan `00-Open` (animasi buka amplop + putar audio `.mp3` + buka kunci scroll ke `01 - Hero`).

#### Layout & Elemen Detail
- **Container**: `min-height: 100svh`, `position: fixed; inset: 0` (di dalam frame `max-width: 430px`), `z-index: 50`.
- **Latar**: Gradien lembut `#FCEAE2 → #E9B9AD` dengan vignette burgundy tipis di tepi & ilustrasi siluet bunga kabur lembut di belakang.
- **Teks Atas (di atas amplop)**:
  - Eyebrow kecil: `YOU ARE INVITED` (`0.68rem`, uppercase, `#6D1A2B`)
  - Sub-teks serif miring: `Bride to Be` (`0.95rem`, `#4A0E1B`)
  - Nama script: `Nadira Puspita Dewi` (`1.85rem`, `#4A0E1B`)
- **Objek Utama Tengah**: Amplop horizontal proporsional (`width: 82%`, `max-width: 310px`, rasio `1.5:1`), warna `#6D1A2B` dengan motif renda floral lembut, lipatan segitiga atas, rangkaian bunga mini di sisi kiri amplop, dan **wax seal emas inisial `N`** di titik temu lipatan.
- **CTA Bawah Amplop**: Pill button compact **`Buka Undangan`** (`#4A0E1B` teks `#FFFDFB`, padding `0.65rem 1.4rem`) + catatan super kecil: *"Ketuk untuk membuka undangan & musik"*.

#### Variasi State Page 00
- **`00-Open` (Transisi Membuka)**: Wax seal memudar + sedikit membesar (`scale(1.12)`), lipatan atas amplop membuka ke atas (`rotateX(180deg)`), lalu seluruh layar cover meluncur naik & memudar (`opacity: 0; transform: translateY(-24px)`, `700ms cubic-bezier(.22,1,.36,1)`).
- **`00-Audio-Blocked` (Fallback Browser)**: Jika `audio.play()` ditolak browser atau `CONFIG.audioUrl` kosong, undangan **tetap terbuka mulus tanpa error popup**, dan ikon musik di sudut kanan bawah berada pada state *Paused/Muted* (atau disembunyikan lembut jika `audioUrl` kosong).

#### Prompt Visual/Coding Page 00
```text
Buat layar Cover Amplop Tertutup (max-width 430px, 100svh) untuk "Bride to Be — Nadira Puspita Dewi":
- Latar soft peach blush (#FCEAE2 -> #E9B9AD) dengan vignette halus & bayangan bunga lembut.
- Di atas: eyebrow kecil "YOU ARE INVITED", serif italic "Bride to Be", script "Nadira Puspita Dewi" berwarna deep burgundy (#4A0E1B).
- Di tengah: amplop burgundy (#6D1A2B) bertekstur renda floral halus, cluster bunga mawar & eucalyptus mini di tepi kiri, dan wax seal emas lembut berinisial "N".
- Di bawah: tombol pill ringkas "Buka Undangan" (deep burgundy, teks ivory). Saat diklik: flap amplop terbuka halus, cover fade-out, scroll aktif, dan musik .mp3 mulai diputar.
```

---

### PAGE 01 — Layar Utama / Hero (`01-Hero`)
- **Acuan**: Gambar inspirasi 2 (disederhanakan jadi dominan bunga romantis & foto glassmorphism).
- **Alur**: Muncul langsung setelah `00-Open` → user menikmati sambutan, foto, & animasi kupu-kupu → scroll ke bawah menuju `02 - Waktu & Tempat`.

#### Layout & Elemen Detail
- **Container**: `min-height: 100svh`, flex column center, padding `2.25rem 1.25rem 1.75rem`, latar gradien floral lembut `#FCEAE2 → #F4CFC0 → #FFF8F4`.
- **Ornamen Sudut**: Rangkaian bunga SVG di **kiri atas** dan **kanan bawah** (proporsional, tidak menutupi teks).
- **Urutan Teks Tengah (dari atas ke bawah)**:
  1. **Bismillah Arab kecil**: `بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ` (`Amiri`, `1.05rem`, `#4A0E1B`).
  2. **Intro**: `You are invited to` (`Cormorant Garamond`, `0.95rem`, `#5E464A`).
  3. **Acara**: `Bride to Be` (`Cormorant Garamond`, `1.1rem`, italic/semibold, uppercase ringan, `#6D1A2B`).
  4. **Nama**: `Nadira Puspita Dewi` (`Great Vibes`, `clamp(1.85rem, 6.8vw, 2.25rem)`, `#4A0E1B`).
- **Foto Glassmorphism (Tengah / Di Bawah Tulisan)**:
  - Bukan full background. Berbentuk kartu **arch/oval-rounded lembut** (`width: 66%`, `max-width: 235px`, rasio `3:4`, `border-radius: 120px 120px 22px 22px`).
  - Efek glass: padding tipis `8px`, `background: rgba(255, 253, 251, 0.34)`, `backdrop-filter: blur(12px)`, `border: 1px solid rgba(255, 253, 251, 0.65)`, `box-shadow: 0 12px 32px rgba(74, 14, 27, 0.12)`.
  - Foto di dalam memakai **mask/gradient halus di bagian tepi bawah** (`mask-image` / pseudo-overlay soft peach) agar terasa menyatu dengan background.
  - Animasi idle super lembut: mengambang tipis (`translateY(0 → -5px)`, `6s ease-in-out infinite`).
- **Scroll Cue (Paling Bawah Hero)**:
  - Teks kecil `Scroll untuk lanjut` (`0.72rem`, `#6D1A2B`, letter-spacing halus) + ikon chevron tipis animasi turun-naik pelan. Klik pada cue melakukan smooth scroll ke `02 - Waktu & Tempat`.

#### Variasi State Page 01
- **`01-Photo-Fallback`**: Jika `assets/nadira.jpg` gagal dimuat / belum diunggah user, sembunyikan tag `<img>` rusak dan tampilkan kartu glassmorphism berisi gradasi blush–burgundy transparan + ornamen kelopak kecil + monogram script **`N`**.

#### Prompt Visual/Coding Page 01
```text
Buat section Hero Undangan (max-width 430px, min-height 100svh) bernuansa floral romantis soft peach & burgundy:
- Rangkaian bunga mawar burgundy & peony soft peach di sudut kiri atas dan kanan bawah.
- Teks terpusat proporsional: (1) Arab kecil "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ", (2) "You are invited to", (3) "Bride to Be", (4) script elegan "Nadira Puspita Dewi".
- Tepat di bawah teks: foto potret (rasio 3:4, max-width 235px) dalam bingkai ARCH GLASSMORPHISM semi-transparan dengan border ivory tipis dan fade lembut di tepi sehingga menyatu dengan background (bukan full background).
- Di bawah foto: petunjuk "Scroll untuk lanjut" + chevron animasi lembut.
```

---

### PAGE 02 — Waktu & Tempat (`02-Event`)
- **Acuan**: Gambar inspirasi 3 (adaptasi kartu tanggal scalloped burgundy).
- **Alur**: Muncul saat user scroll dari Hero (`fade-up` via `IntersectionObserver`) → tombol **`Lihat Lokasi`** membuka Google Maps di tab baru.

#### Layout & Elemen Detail
- **Container**: Latar ivory hangat `#FFF8F4` dengan pola floral damask sangat tipis (`opacity: 0.05`) agar tetap terang dan bersih.
- **Heading Ringkas**:
  - Eyebrow: `SAVE THE DATE` (`0.68rem`, `#8C2D40`)
  - Judul script: `Waktu & Tempat` (`1.6rem`, `#4A0E1B`)
- **Scalloped Burgundy Badge Card** (tengah, `max-width: 280px`, radius artistik/siluet oval scalloped, warna `#6D1A2B`, double-line border tipis `#F4CFC0` di dalam):
  - `RABU` (`0.78rem`, tracking lebar, `#FCEAE2`)
  - **`23`** (`2.5rem`, `Cormorant Garamond` bold, `#FFFDFB`)
  - `Desember 2026` (`1rem`, `Cormorant Garamond` italic, `#FCEAE2`)
  - Divider tipis emas/peach dengan aksen titik bunga mini
  - **`17.30 WIB – Selesai`** (`0.84rem`, `#FFFDFB`)
  - **`La-Maja Coffee & Eatery`** (`0.95rem`, `Cormorant Garamond` semibold, `#FFFDFB`)
- **CTA Lokasi**: Tombol pill ivory ber-teks burgundy (atau soft peach border tipis) di bawah kartu: ikon pin lokasi + **`Lihat Lokasi`**, mengarah ke:
  `https://share.google/mGjWVrn0MgNS7DOzI` (`target="_blank" rel="noopener noreferrer"`).

#### Prompt Visual/Coding Page 02
```text
Buat section Waktu & Tempat (max-width 430px):
- Latar ivory hangat (#FFF8F4) bertekstur motif floral super halus.
- Eyebrow "SAVE THE DATE" + judul script "Waktu & Tempat".
- Di tengah: kartu badge scalloped/ornate berwarna burgundy (#6D1A2B) dengan garis bingkai dalam tipis soft peach (#F4CFC0), berisi: "RABU", angka besar "23", "Desember 2026", pemisah floral kecil, "17.30 WIB – Selesai", "La-Maja Coffee & Eatery", dan tombol pill "Lihat Lokasi" yang membuka https://share.google/mGjWVrn0MgNS7DOzI di tab baru.
```

---

### PAGE 03 — Rundown Acara (`03-Rundown`)
- **Acuan**: Kelanjutan visual section detail gambar 3, dirancang sangat ringkas & mudah dipindai.
- **Alur**: Muncul tepat setelah kartu Waktu & Tempat (reveal bertahap `stagger 100ms` per item).

#### Layout & Elemen Detail
- **Container**: Latar soft peach sangat lembut (`#FCEAE2`), dibatasi divider renda/garis bunga tipis dari `02` dan `04`.
- **Heading Ringkas**:
  - Eyebrow: `RANGKAIAN ACARA`
  - Judul script: `Rundown`
- **Timeline Vertikal 3 Sesi** (dalam kartu ivory tipis rounded `20px` dengan border `#F4CFC0`):
  1. **`17.30 – 18.00`**
     - Judul/Deskripsi: **Kedatangan tamu di La-Maja Coffee & Eatery**
  2. **`18.00 – 19.00`**
     - Judul/Deskripsi: **Ngobrol santai, *life update*, & *quality time* bersama**
  3. **`19.00 – Selesai`**
     - Judul/Deskripsi: **Sesi foto-foto & menikmati makan minum yang telah dipesan sendiri**
- **Detail Visual Timeline**: Garis vertikal `1px solid #D9B0A6` di kiri, tiap sesi ditandai dot bulat burgundy `#6D1A2B` ber-ring soft peach `#F4CFC0`.

#### Prompt Visual/Coding Page 03
```text
Buat section Rundown Acara (max-width 430px) berlatar soft peach blush (#FCEAE2):
- Eyebrow "RANGKAIAN ACARA" + judul script "Rundown".
- Satu kartu ivory bersih (radius 20px, padding compact) berisi timeline vertikal 3 item dengan garis tipis & dot burgundy:
  1. 17.30 – 18.00 | Kedatangan tamu di La-Maja Coffee & Eatery
  2. 18.00 – 19.00 | Ngobrol santai, life update, & quality time bersama
  3. 19.00 – Selesai | Sesi foto-foto & menikmati makan minum yang telah dipesan sendiri
```

---

### PAGE 04 — Dresscode (`04-Dresscode`)
- **Acuan**: Gambar inspirasi 4 (latar damask gelap + line-art putih + arch swatches di bawah).
- **Alur**: Muncul saat user scroll dari Rundown → transisi kontras elegan (dari soft peach terang ke deep burgundy).

#### Layout & Elemen Detail
- **Container**: Latar `--burgundy-deep` (`#4A0E1B`) dengan motif damask/floral SVG super halus (`opacity: 0.08`) agar elegan dan tidak ramai.
- **Heading**: Judul script ivory **`Dresscode`** (`1.7rem`).
- **Teks Pendukung**: *"Dengan penuh kehangatan, kami mengundangmu mengenakan busana bernuansa burgundy."* (`0.84rem`, `#FCEAE2`, `max-width: 290px`, rata tengah).
- **Ilustrasi Tengah**: Line-art SVG putih tipis (`stroke: #FFFDFB`, `width: ~120px`) menggambarkan siluet gaun/busana feminin minimalis.
- **4 Swatch Warna Berbentuk Arch (Hanya Variasi Burgundy)**:
  - Baris horizontal rapi (`display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.65rem; max-width: 320px`).
  - Tiap arch (`border-radius: 999px 999px 6px 6px; height: 52px; border: 1px solid rgba(255,253,251,0.28)`):
    1. `#6D1A2B` — `Burgundy`
    2. `#4D0F1B` — `Maroon`
    3. `#3B101C` — `Deep Wine`
    4. `#9C6A73` — `Dusty Mauve`
  - Label warna kecil (`0.65rem`, `#FCEAE2`) rata tengah di bawah tiap swatch.

#### Prompt Visual/Coding Page 04
```text
Buat section Dresscode (max-width 430px) meniru nuansa gambar inspirasi 4:
- Latar deep burgundy (#4A0E1B) dengan tekstur motif floral/damask lembut.
- Judul script putih "Dresscode", deskripsi singkat bernuansa hangat dalam warna soft peach (#FCEAE2).
- Ilustrasi line-art SVG putih minimalis (siluet busana/gaun elegan).
- 4 swatch warna berbentuk arch di bawah (HANYA variasi burgundy): Burgundy (#6D1A2B), Maroon (#4D0F1B), Deep Wine (#3B101C), Dusty Mauve (#9C6A73) lengkap dengan label nama warna kecil di bawahnya.
```

---

### PAGE 05 — RSVP & Pemesanan Menu (`05-RSVP`)
- **Acuan**: Gambar inspirasi 5 (bingkai gulungan/perkamen floral + form rapi + tombol pill burgundy).
- **Aturan Wajib**:
  - **Tidak ada kolom ucapan/doa**.
  - **Tidak ada kolom jumlah tamu**.
  - **Wajib**: `Nama` & toggle `Hadir / Tidak Hadir`.
  - **Kondisional**: Blok **Menu Google Drive + input opsional** hanya muncul ketika tamu memilih **`Hadir`**.
  - **Placeholder menu**: tepat bertuliskan `pesan sendiri saat sampai`.

#### Layout Dasar (Scroll / Perkamen Floral)
- **Container Luar**: Latar lembut `#F4CFC0 → #FCEAE2`, padding `2.5rem 1.1rem`.
- **Kartu Perkamen**:
  - Batang gulungan tipis krem-emas di atas & bawah kartu (adaptasi subtle gulungan inspirasi 5).
  - Permukaan kartu ivory hangat (`#FFFDFB`), border halus `#E5C7BA`, ornamen floral SVG di **4 sudut dalam**.
- **Header Form**:
  - Eyebrow kecil: `KONFIRMASI KEHADIRAN`
  - Judul script: `RSVP`
  - Helper text: *"Mohon konfirmasi kehadiranmu agar kami bisa menyiapkan tempat terbaik."*
- **Urutan Field**:
  1. **Nama** *(wajib)*: Label `Nama *`, input text rounded `12px`, `placeholder="Masukkan nama lengkapmu"`, `required`.
  2. **Kesediaan Hadir** *(wajib)*: Label `Apakah kamu dapat hadir? *`, segmented pill toggle 2 pilihan:
     - `Hadir`
     - `Tidak Hadir`
  3. **Blok Kondisional Menu** *(tersembunyi secara default)*:
     - Teks pengantar: *"Jika ingin memesan lebih dulu, kamu bisa melihat daftar menu melalui tautan berikut:"*
     - Tombol tautan outline/soft-peach: ikon menu + **`Lihat Menu (Google Drive)`** → `https://drive.google.com/drive/folders/1jsOeoAqsPX238uTS6fmVijXCavh_sUOZ?usp=drive_link` (`target="_blank" rel="noopener noreferrer"`).
     - Label: `Pesanan Menu (Opsional)`
     - Input text / textarea ringkas (tidak wajib): **`placeholder="pesan sendiri saat sampai"`**.
  4. **Tombol Submit**: Full-width rounded pill (`border-radius: 999px`), warna `--burgundy-main` (`#6D1A2B`), teks putih **`Kirim Konfirmasi`**.

#### Seluruh State Halaman 05 (Wajib Diterapkan)
| Kode State | Kondisi Pemicu | Tampilan & Perilaku |
| :--- | :--- | :--- |
| **`05A - Default`** | Baru masuk section | `Nama` kosong, kedua toggle belum aktif, blok Menu **tertutup (`0fr`)**. |
| **`05B - Hadir`** | User klik toggle `Hadir` | Toggle `Hadir` solid burgundy. Blok Menu **membuka halus (`1fr`, fade-in 320ms)** menampilkan tombol Google Drive & input opsional placeholder `pesan sendiri saat sampai`. |
| **`05C - Tidak Hadir`** | User klik toggle `Tidak Hadir` | Toggle `Tidak Hadir` solid burgundy. Blok Menu **menutup halus (`0fr`)** dan nilainya diabaikan saat submit. |
| **`05-Err` (Validasi)** | Klik kirim saat `Nama` kosong / toggle belum dipilih | Border input merah lembut (`#B42318`) + pesan inline kecil di bawah field (`"Nama wajib diisi."` / `"Pilih status kehadiran terlebih dahulu."`). Fokus otomatis ke field error pertama. |
| **`05-Loading`** | Payload sedang dikirim | Tombol menjadi disabled, label berubah **`Mengirim...`** dengan spinner tipis kecil. |
| **`05-Done-Hadir`** | Sukses kirim dengan pilihan `Hadir` | Form terganti lembut oleh kartu konfirmasi hijau/burgundy lembut: ikon centang floral, *"Terima kasih, [Nama]! Kehadiranmu kami tunggu di La-Maja Coffee & Eatery."*, ringkasan menu (atau *"Pesan sendiri saat sampai"*), + tombol kecil `"Isi ulang jika berubah"`. |
| **`05-Done-TidakHadir`** | Sukses kirim dengan pilihan `Tidak Hadir` | Kartu konfirmasi hangat: *"Terima kasih sudah memberi kabar, [Nama]. Doakan kelancaran acara Nadira, ya!"*, + tombol kecil `"Ubah jawaban"`. |
| **`05-Err-Network`** | Gagal koneksi ke Google Sheets | Banner error lembut di atas tombol (`"Koneksi sedang terganggu. Coba kirim ulang sebentar lagi."`) + data form tetap utuh (tidak terhapus). Jika `CONFIG.rsvpEndpoint` memang masih kosong saat uji lokal, simpan sementara ke `localStorage` dan tampilkan konfirmasi mode uji lokal di console. |

#### Prompt Visual/Coding Page 05
```text
Buat section RSVP bergaya gulungan/perkamen floral (max-width 430px) adaptasi gambar inspirasi 5:
- Kartu ivory (#FFFDFB) dengan detail gulungan tipis di atas & bawah serta ornamen bunga burgundy-peach di sudut dalam.
- Judul script "RSVP", TANPA kolom ucapan/doa dan TANPA jumlah tamu.
- Field: (1) Input wajib "Nama", (2) Segmented toggle wajib "Hadir" / "Tidak Hadir", (3) Blok kondisional HANYA muncul saat pilih "Hadir": teks singkat + tombol "Lihat Menu (Google Drive)" ke https://drive.google.com/drive/folders/1jsOeoAqsPX238uTS6fmVijXCavh_sUOZ?usp=drive_link + input opsional dengan placeholder tepat "pesan sendiri saat sampai".
- Tombol pill penuh burgundy "Kirim Konfirmasi". Sertakan state validasi error, loading, sukses Hadir, sukses Tidak Hadir, dan error jaringan.
```

---

### PAGE 06 — Penutup / Footer (`06-Footer`)
- **Alur**: Bagian paling bawah halaman setelah kartu RSVP.
- **Tampilan**:
  - Latar transisi halus dari `#FCEAE2` ke `#4A0E1B` (atau soft peach bersih dengan divider bunga atas).
  - Ornamen kelopak bunga kecil di tengah.
  - Kalimat hangat singkat: *"Sampai jumpa di hari spesial Nadira"* (`Cormorant Garamond` italic, `1rem`).
  - Baris penutup kecil: `Nadira Puspita Dewi · 23 Desember 2026`.

---

### GLOBAL LAYERS (`G1`, `G2`, `G3`)

#### `G1` — Floating Audio Control
- **Posisi**: `position: fixed` menempel di pojok kanan bawah **di dalam area frame `430px`** (bukan terlalu jauh di ujung layar monitor desktop).
- **Ukuran**: Lingkaran ringkas `38px × 38px`, latar `rgba(74, 14, 27, 0.85)`, border tipis `#F4CFC0`, ikon musik / pause ivory.
- **State**:
  - `Playing`: berputar lambat (`rotate 8s linear infinite`).
  - `Paused`: diam, ikon *play* / musik dicoret tipis.
  - `No URL`: disembunyikan atau menampilkan tooltip kecil non-mengganggu jika `CONFIG.audioUrl === ""`.

#### `G2` — Butterfly Animation Layer
- **Posisi**: `position: fixed` terbatas di dalam frame `430px`, `pointer-events: none`, `z-index: 20` (tidak pernah menghalangi klik tombol/input dan tidak mengaburkan keterbacaan teks).
- **Detail**: 4 kupu-kupu SVG kecil (`14px – 22px`) berwarna soft peach, ivory-pearl, dan dusty mauve melintasi jalur kurva pelan (durasi `14s – 24s` dengan delay berbeda) + kepakan sayap (`scaleX` bolak-balik).
- **Aksesibilitas**: Otomatis nonaktif / statis bila perangkat mengaktifkan `@media (prefers-reduced-motion: reduce)`.

#### `G3` — Desktop Web Wrapper Frame (`> 480px`)
- Saat dibuka di laptop/desktop, viewport luar menampilkan gradien lembut `#F3DFD7 → #E7C2B6` dengan radial vignette burgundy super tipis agar mata tetap fokus ke kolom undangan `430px` di tengah yang dilengkapi `box-shadow` halus.
- Tidak ada teks sidebar besar atau elemen berlebihan di luar frame agar pengalaman tetap terasa *mobile-friendly* dan elegan.

---

## BAGIAN 3 — MATRIKS KONEKSI, ALUR & STATE MACHINE (WIRING CHECKLIST)

| Sumber Layar / Elemen | Aksi / Kondisi User | Layar / State Tujuan | Keterangan Logika Alur |
| :--- | :--- | :--- | :--- |
| `00 - Cover` | Tap amplop / `Buka Undangan` | `00-Open` → `01 - Hero` | Flap membuka, scroll diaktifkan, audio `.mp3` dicoba diputar. |
| `00 - Cover` | Browser blokir autoplay / URL kosong | `00-Audio-Blocked` → `01 - Hero` | Undangan tetap terbuka normal tanpa error popup. |
| `01 - Hero` | `assets/nadira.jpg` belum tersedia | `01-Photo-Fallback` | Menampilkan frame arch glassmorphism dengan monogram `N`. |
| `01 - Hero` | Klik `Scroll untuk lanjut` / swipe | `02 - Waktu & Tempat` | Smooth scroll ke kartu tanggal & lokasi. |
| `02 - Waktu & Tempat` | Klik `Lihat Lokasi` | Eksternal (Tab Baru) | Membuka `https://share.google/mGjWVrn0MgNS7DOzI`. |
| `03 - Rundown` | Masuk viewport | Animasi `fade-up` stagger | 3 item rundown tampil berurutan secara halus. |
| `04 - Dresscode` | Masuk viewport | Animasi `fade-up` swatch | Menampilkan 4 arch swatch khusus variasi burgundy. |
| `05 - RSVP` (`05A`) | Klik toggle `Hadir` | `05B - Hadir` | Membuka blok menu Google Drive + input opsional `pesan sendiri saat sampai`. |
| `05 - RSVP` (`05B`) | Klik `Lihat Menu (Google Drive)` | Eksternal (Tab Baru) | Membuka folder Drive menu tanpa menghapus isian form. |
| `05 - RSVP` (`05B`) | Klik toggle `Tidak Hadir` | `05C - Tidak Hadir` | Menutup blok menu dengan transisi halus; nilai menu diabaikan saat kirim. |
| `05 - RSVP` | Klik `Kirim Konfirmasi` (kosong) | `05-Err` | Menampilkan pesan error inline di field wajib & fokus otomatis. |
| `05 - RSVP` | Klik `Kirim Konfirmasi` (valid) | `05-Loading` → Google Sheets | Mengirim `POST` (`Timestamp`, `Nama`, `Kehadiran`, `Pesanan Menu`). |
| `05-Loading` | Response sukses (`Hadir` / `Tidak Hadir`) | `05-Done-Hadir` / `05-Done-TidakHadir` | Menampilkan pesan terima kasih sesuai pilihan + opsi ubah jawaban. |
| `05-Loading` | Response gagal jaringan | `05-Err-Network` | Banner error ramah; isian form tetap dipertahankan. |
| `G1 - Audio Button` | Tap Play / Pause | `Playing` ↔ `Paused` | Menyalakan / menjeda musik `.mp3` kapan saja. |
| `G2 - Butterfly` | `prefers-reduced-motion: reduce` | Animasi dimatikan | Menghormati preferensi aksesibilitas perangkat user. |

---

## BAGIAN 4 — KONTRAK DATA GOOGLE SHEETS & QA CHECKLIST

### 4.1 Payload ke Google Sheets (`CONFIG.rsvpEndpoint`)
| Kolom Sheet | Key Payload | Contoh Nilai |
| :--- | :--- | :--- |
| `Timestamp` | *(otomatis server)* | `2026-12-19 08:45:00` |
| `Nama` | `nama` | `"Rani Kartika"` |
| `Kehadiran` | `kehadiran` | `"Hadir"` / `"Tidak Hadir"` |
| `Pesanan Menu` | `menu` | `"Ice Kopi Susu"` atau `"pesan sendiri saat sampai"` (jika kosong & Hadir) / `"-"` (jika Tidak Hadir) |

### 4.2 Checklist QA Sebelum Dipublish
- [ ] Uji tampilan di lebar `360px`, `390px`, `430px`, dan desktop `1440px` — tidak ada horizontal scroll & elemen tidak kebesaran.
- [ ] Semua link eksternal (`Maps` & `Google Drive Menu`) memakai `target="_blank" rel="noopener noreferrer"` dan menuju URL yang tepat.
- [ ] Teks Bismillah Arab rapi, tidak terpotong, dan tidak terlalu besar.
- [ ] Tidak ada kolom doa/ucapan maupun jumlah tamu pada RSVP.
- [ ] Placeholder menu tepat bertuliskan `pesan sendiri saat sampai` dan bersifat tidak wajib.
- [ ] Animasi amplop, kupu-kupu, scroll reveal, dan toggle menu berjalan mulus di mobile & desktop.
