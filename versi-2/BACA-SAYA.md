# Monetin Showcase, Versi 2

Tampilan hitam dan hijau dengan kartu kaca dan foto realistis. Isi dan cara kerjanya sama dengan Versi 1. Sumber dan lisensi foto ada di `data/foto.json`.

Semua isi situs berasal dari satu berkas: `data/showcase.json`. Setelah mengubahnya, jalankan `node bangun.mjs`. Hasilnya ada di folder `dist`; buka `dist/index.html` untuk melihatnya.

## Memasang link Google Form

Buka `data/showcase.json`, cari `formulirKarya` di bagian `situs`, lalu isi dengan link formulirnya:

```json
"formulirKarya": "https://forms.gle/xxxxxxxx"
```

Semua tombol "Pajang karyamu" dan "Ajukan karya" langsung mengarah ke sana. Selama kosong, tombol membuka halaman persiapan.

## Menambah karya

1. Simpan gambar di `aset/gambar` (webp atau jpg). Gambar utama tegak 4:5, minimal 800 x 1000. Gambar galeri mendatar 3:2, minimal 1080 x 720.
2. Salin satu blok di dalam `karya`, tempel, lalu ganti isinya. Setiap karya harus punya `id` yang berbeda (huruf kecil, angka, tanda hubung).
3. Jalankan `node bangun.mjs`. Bila ada yang kurang, pesan kesalahannya menyebut karya dan kolom yang perlu diperbaiki.

| Kolom | Isi |
| --- | --- |
| `kategori` | `id` salah satu kategori |
| `kreator` | `id` salah satu kreator |
| `harga` | Angka tanpa titik, `0` untuk gratis |
| `rilis` | Tanggal, misalnya `2026-12-24`. Lencana BARU muncul untuk karya yang rilis dalam 30 hari sebelum karya terakhir |
| `unggulan` | `true` bila dipilih. Beranda memuat enam yang pertama |
| `aksi` | Teks tombol (Beli, Coba Demo, atau Hubungi Kreator) dan link milik kreator |
| `video` | Boleh dihapus bila tidak ada. Berkas mp4 di `aset/video`, sampul 16:9 di `aset/gambar` |

Kreator dan kategori baru ditambahkan dengan cara yang sama. Halamannya dibuat otomatis.

Lemari di bagian atas beranda adalah gambar jadi, jadi isinya tidak ikut berubah saat karya baru ditambahkan. Daftar karya yang bisa ditekan di lemari ada di `RAK` dan `RAK_PONSEL` dalam `bangun.mjs`.

## Memasang di Vercel

`vercel.json` sudah berisi pengaturannya. Impor folder ini sebagai proyek baru di Vercel, tanpa mengubah pengaturan build.

## Sebelum dibuka untuk umum

- Ganti semua karya, kreator, kontak, harga, dan link contoh (`example.com`).
- Periksa teks di halaman Kebijakan privasi, Syarat penggunaan, dan Pedoman karya. Teksnya masih rancangan.
- Hapus kalimat "Semua karya, kreator, dan harga di situs ini masih contoh" (`contoh` di `bangun.mjs`).
