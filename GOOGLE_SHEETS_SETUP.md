# Cara Menyambungkan RSVP ke Google Sheets & Menambahkan Lagu

Dokumen singkat ini membantu kamu menghubungkan form RSVP undangan langsung ke **Google Sheets** dalam ±2 menit, plus cara mengganti lagu `.mp3` dan foto utama.

---

## 1. Hubungkan RSVP ke Google Sheets (Gratis)

1. **Buat Google Sheet baru** (beri nama misalnya: `RSVP Bride to Be Nadira`).
2. Di **baris 1** (header kolom), isi 4 kolom ini:
   - `A1`: `Timestamp`
   - `B1`: `Nama`
   - `C1`: `Kehadiran`
   - `D1`: `Pesanan Menu`
3. Di menu atas Google Sheet, klik **Extensions (Ekstensi)** → **Apps Script**.
4. Hapus kode default, lalu tempel kode ini:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const nama = (e.parameter.nama || "").trim();
  const kehadiran = (e.parameter.kehadiran || "").trim();
  const menu = (e.parameter.menu || "-").trim();

  sheet.appendRow([new Date(), nama, kehadiran, menu]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "active" }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

5. Klik **Save** (ikon disket), lalu klik **Deploy** → **New deployment**:
   - Select type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Klik **Deploy** → setujui izin akses (*Authorize access*) → **salin URL Web App** yang berakhiran `/exec`.
7. Buka [script.js](file:///c:/Users/ratuq/Documents/.Project%20Web/undangan-bride-to-be-nadira/script.js), lalu tempel URL tersebut ke:

```javascript
rsvpEndpoint: "https://script.google.com/macros/s/XXXXXXXX/exec"
```

> **Catatan**: Selama `rsvpEndpoint` masih kosong, form tetap bisa dicoba secara lokal (tersimpan di `localStorage` browser).

---

## 2. Ganti Lagu Online (`.mp3`)

Buka [script.js](file:///c:/Users/ratuq/Documents/.Project%20Web/undangan-bride-to-be-nadira/script.js), lalu isi `audioUrl` dengan link langsung file `.mp3`:

```javascript
audioUrl: "https://contoh-domain.com/lagu-romantis.mp3"
```

- Jika dibiarkan kosong (`""`), undangan tetap langsung memutar **melodi instrumental lembut bawaan** begitu amplop dibuka.
- Atau kamu juga bisa simpan file lokal di folder `assets/lagu.mp3` lalu isi `audioUrl: "assets/lagu.mp3"`.

---

## 3. Foto Nadira (Sudah Terpasang & Dirapikan)

Foto utama dan polaroid sudah otomatis diambil & dirapikan (tanpa bagian atap studio) dari `nadira prewed.jpg` ke:

```text
undangan-bride-to-be-nadira/assets/nadira-hero.jpg
undangan-bride-to-be-nadira/assets/nadira-polaroid.jpg
```

Kalau suatu saat mau ganti foto lain, cukup timpa kedua file tersebut atau ubah `CONFIG.photoUrl` di `script.js`.
