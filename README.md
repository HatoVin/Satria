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

Akun yang dibuat di halaman **Daftar Merchant** juga bisa dipakai login (pakai email sebagai ID pengguna). Dashboard tidak bisa dibuka tanpa login, dan tombol **Keluar** ada di bagian bawah menu.

Login ini hanya simulasi di browser (tanpa server): akun dan kata sandi tersimpan apa adanya di `localStorage`. Jangan dipakai untuk data sungguhan.

## Alur demo

1. Buka `KONSUMEN.html`. Di bagian bawah ada **Panel Demo**.
2. **Bayar di Kasir**: menirukan pembayaran di toko, lalu tombol klaim hak milik terbuka.
3. Isi data pemilik, lalu riwayat kepemilikan muncul. Setelah itu bisa transfer ke pemilik baru (OTP demo: `889922`).
4. **Scan Tag Palsu**: menampilkan hasil untuk tag yang tidak terdaftar (`?uid=04:FF:13:37:00:BD`).
5. Di dashboard merchant, daftarkan produk baru lewat menu Inventaris. Ikon panah di tabel membuka halaman verifikasi konsumen untuk tag itu.
6. **Reset Demo** mengembalikan semua data ke kondisi awal.

Fitur dashboard merchant lainnya:

- **Pengaturan**: ganti logo (klik kotak logo), nama toko, deskripsi, dan nomor WhatsApp. Semuanya tampil di halaman konsumen pada kartu "Dibuat oleh" dan tombol chat.
- **Inventaris**: unggah foto kain, tempel link video YouTube, dan lihat berapa kali setiap tag dipindai.
- **Laporan Dugaan Batik Palsu**: masuk saat konsumen menekan "Laporkan" pada tag tidak terdaftar. Ikon lonceng menunjukkan jumlah laporan baru.

Halaman konsumen membaca UID tag dari link: `KONSUMEN.html?uid=<UID>`. UID yang tidak ada di daftar produk akan tampil sebagai **Tidak Terverifikasi**.

Data (produk, status klaim, pembukuan) disimpan di `localStorage` browser lewat `satria-store.js`, jadi tetap ada setelah refresh, tapi hanya di browser yang sama.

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
├── BATIKID.css          # gaya khusus dashboard merchant
├── satria-store.js      # penyimpanan data demo (localStorage)
├── satriaLogo.jpeg
└── kainBatikMegaMendung.jpg
```

## Rencana pengembangan

- Backend dan database untuk akun merchant dan data produk
- Integrasi pemindaian NFC langsung dari ponsel
- Model AI untuk mengenali motif dan mendeteksi batik tiruan
