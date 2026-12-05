# SATRIA — Autentikasi Batik Berbasis NFC & AI

SATRIA adalah prototipe platform untuk melindungi keaslian batik Indonesia. Setiap kain batik diberi tag **NFC**. Konsumen cukup memindai tag tersebut untuk memastikan kain itu asli dan melihat cerita di balik motifnya, sementara pengrajin dan galeri mengelola produk lewat dashboard merchant.

> Prototipe ini dibuat untuk keperluan kompetisi dan pembelajaran. Data yang tampil adalah data contoh.

## Halaman

| File | Untuk | Isi |
|---|---|---|
| `index.html` | Semua | Halaman utama: pilihan masuk sebagai konsumen atau merchant |
| `KONSUMEN.html` | Konsumen | Hasil verifikasi keaslian kain (contoh: Mega Mendung), cerita motif, video, dan pendaftaran sertifikat digital |
| `LOGIN.html` | Merchant | Masuk ke portal merchant |
| `REGISTER.html` | Merchant | Pendaftaran merchant baru |
| `BATIKID.html` | Merchant | Dashboard: kelola produk dan tag NFC, analitik |

## Akun demo

| ID Pengguna | Kata Sandi |
|---|---|
| `admin` | `satria123` |

Login ini hanya simulasi di browser (tanpa server), jadi jangan dipakai untuk data sungguhan.

## Teknologi

- HTML, [Tailwind CSS](https://tailwindcss.com) (CDN), JavaScript
- [Chart.js](https://www.chartjs.org) untuk grafik dashboard
- [Phosphor Icons](https://phosphoricons.com)
- Font: Plus Jakarta Sans & Cinzel (Google Fonts)

## Cara menjalankan

Tidak perlu instalasi. Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
# Python
python -m http.server 8000
# lalu buka http://localhost:8000
```

## Struktur folder

```
.
├── index.html
├── KONSUMEN.html
├── LOGIN.html
├── REGISTER.html
├── BATIKID.html
├── BATIKID.css
├── satriaLogo.jpeg
└── kainBatikMegaMendung.jpg
```

## Rencana pengembangan

- Backend dan database untuk akun merchant dan data produk
- Integrasi pemindaian NFC langsung dari ponsel
- Model AI untuk mengenali motif dan mendeteksi batik tiruan
