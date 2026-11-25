# Data Team Via 15th Anniversary Presentation

## Presentation Areas

1. **Our Role** - What is Team main role?
2. **Our Contribution** - What value do Team provide?
3. **Our Opportunity** - What challenges have Team faced, and what opportunities have Team identified?
4. **Our Connection** - Who helps Team succeed, and how do Team collaborate?
5. **Our Future** - What do Team want to achieve together?


## Presentation Guidline
* *10 Minutes Maximum Duration*
* *Maximum 8 Slides*
* *Use Neo-Brutalisme design*


## Content
### 1st Slide
Judul besar `Data Team Via.com Indonesia`, dengan jargon `One Truth. Clear Causes. Real Growth` di bawahnya. Tambahkan elemen dekoratif neo-brutalism (stiker miring, bentuk geometris, label "2026"). Jangan ada paragraf.
### 2nd Slide
- Heading "Meet the Team" di sisi kiri.
- Di sisi kanan, **dua kartu ditumpuk atas–bawah**. Setiap kartu berisi foto, lalu **nama lengkap di bawah foto**. Nama panggilan di-highlight (gaya stabilo / `<mark>` dengan warna aksen dan border tebal).
- Tulis nama di data dengan nama panggilan diapit tanda bintang, misalnya `Muhammad *Rizky* Pratama`, lalu parse otomatis menjadi `<mark>`.
- Data:
  - Orang 1: `*Willy* Rizkiyan`, jabatan `Solution Architect`, foto `assets/team/person-1.png`
  - Orang 2: `*Alreza* M Amror`, jabatan `Development`, foto `assets/team/person-2.png`
- Jika foto belum ada, tampilkan kotak placeholder bergaya neo-brutalism dengan inisial, bukan broken image.
### 3rd Slide
- Pernyataan peran utama dalam 1 kalimat besar: `Build Visibility`
- 3–4 area tanggung jawab sebagai kartu grid: `Reporting Automations, Single Source of Truth, Root Cause Analytics, Revenue Optimizations`

### 4th Slide
- Tampilkan maksimal 5-6 kontribusi, masing-masing dalam frame dengan footage, judul singkat, dan label dampak.
- Footage berupa gambar. Gunakan `object-fit: cover`.
- Pada setiap frame kontribusi ada beberapa footage jadi gambarnya bisa dislide dengan transisi singkat (≤200ms, tegas, bukan fade lembut)

| No | Judul kontribusi (EN / ID) | Folder footage | Tipe | Dampak/metrik |
|----|----------------------------|--------------|------|---------------|
| 1 | SSOT | assets/contributions/SSOT | image | Kemudahan mengakses informasi |
| 2 | Automated Report | assets/contributions/Automated Report | image | Reduce Manual Worload |
| 3 | Dashboard Dev | assets/contributions/Dashboard Dev | image | Faster decision maker |

### 5th Slide
- Dua kolom: **Challenges** dan **Opportunities**
- Jika memungkinkan, pasangkan tiap tantangan dengan peluangnya (panah tebal →).
- Data: 
    1. Tantangan `High Operational Load (Data and Reporting)`, Peluang `Automated Report and Database Management Clarity`
    2. Tantangan `Limited Access to All Database`, Peluang `Data Integration Main DB / Scraping`
    3. Tantangan `Deeper Business acumen`, Peluang `Partnering with Other Department`
    4. Tantangan `End to End VIA Portal Process Flow`, Peluang `Process Understanding`
    5. Tantangan `Request based workflow`, Peluang `Data Proactive and Automated Alert`

### 6th Slide
- Diagram hub-and-spoke sederhana: Data Team di tengah, pihak terkait di sekelilingnya.
- Setiap node berisi nama pihak
- Pihak: `Product Team`, `Commercial`, `Distribution`, `Operation`, `Marketing`

### 7th Slide
- Merepresentasikan `Our Future`
- Kaitkan dengan tagline "One Truth. Clear Causes. Real Growth".
- Data:
  - Database management and optimization
  - Automation workflow
  - Predictive and Prespective Analytics

### 8th Slide
"Thank you / Terima kasih" besar, tagline diulang

# Design System: Neo-Brutalism
- **Border**: solid 3–4px warna `--ink` pada semua kartu, tombol, dan frame.
- **Shadow**: hard offset tanpa blur (mis. `6px 6px 0 var(--ink)`). Saat hover/aktif, elemen bergeser mengisi bayangan (`translate(4px, 4px)` + shadow mengecil).
- **Bentuk**: sudut tajam atau radius maksimal 4px. Tanpa gradien, tanpa glassmorphism, tanpa bayangan lembut.
- **Warna** (CSS variables):
  - Light: `--bg: #FFF8E7`, `--surface: #FFFFFF`, `--ink: #000000`
  - Dark: `--bg: #121212`, `--surface: #1E1E1E`, `--ink: #F5F5F5`
  - Aksen (sama di kedua tema): kuning `#FFD93D`, pink `#FF6B9D`, biru `#4D96FF`, hijau `#6BCB77`, oranye `#FF9F1C`
  - Teks di atas warna aksen **selalu hitam** (`--on-accent: #000`) agar kontras aman.
- **Tipografi**: heading `Space Grotesk` atau `Archivo Black` (bold/black, besar, rapat). Label dan angka `Space Mono`. Sediakan fallback system font, dan sediakan opsi self-host di `assets/fonts/` untuk presentasi offline. Ukuran minimal teks isi 28px pada stage 1920×1080.
- **Aksen visual**: stiker miring (rotate ±2–4°), label kotak, nomor slide besar, pola grid/dot sederhana, layout sedikit asimetris. Pastikan tetap rapi dan terbaca.
- **Animasi**: transisi antar slide singkat dan tegas (≤250ms, `steps()` atau slide cepat), bukan fade lembut. Hormati `prefers-reduced-motion`.

# Fitur & Interaksi
- **Navigasi**: tombol prev/next, keyboard (← → Space PageUp PageDown Home End), swipe di layar sentuh, dan hash URL (`#3`).
- **Indikator**: nomor slide `03 / 08` dan progress bar tebal.
- **Toggle tema** (light ↔ dark): tombol fixed di pojok. Default mengikuti `prefers-color-scheme`. Simpan pilihan di `localStorage` (bungkus `try/catch`).
- **Toggle bahasa** (EN ↔ ID): tombol fixed di pojok. Label tombol menampilkan bahasa tujuan. Simpan pilihan di `localStorage`, perbarui `<html lang>`, dan terjemahkan juga `alt` serta `aria-label`.
- **Fullscreen**: tombol `F` untuk masuk/keluar fullscreen.
- **Print/PDF**: `@media print` satu slide per halaman landscape, sebagai cadangan.
- **Aksesibilitas**: kontras cukup di kedua tema, `alt` pada semua gambar, elemen interaktif bisa diakses keyboard dengan fokus yang jelas.

# Struktur File
```
/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js      (navigasi, tema, scaling)
│   └── i18n.js      (objek translations { en: {...}, id: {...} })
└── assets/
    ├── team/
    └── contributions/ 
```