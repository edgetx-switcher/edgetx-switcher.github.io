# EdgeTX Switcher — Bahasa Indonesia

> Panduan singkat ini diterjemahkan dengan bantuan AI dan belum diperiksa oleh penutur asli. Panduan lengkap juga tersedia dalam bahasa Indonesia ([pengguna](MANUAL.md), [editor](EDITOR.md)); bila ragu, versi Inggris dan Prancis adalah rujukannya.

Beberapa halaman fungsi untuk enam tombol berlampu SW1 sampai SW6 pada transmitter warna EdgeTX Anda, dan editor visual (EdgeTX Switcher Config) untuk mengaturnya dari komputer, ponsel, atau tablet. Bebas dan sumber terbuka (GPL-3.0). Sudah diuji sungguhan pada RadioMaster TX15 MAX (EdgeTX 2.12.5).

🔒 **File dan pengaturan Anda tidak pernah meninggalkan perangkat Anda.** Tidak ada yang dikirim lewat Internet. Alamat editor hanya dipakai sekali untuk mengambilnya; setelah itu editor berjalan tanpa koneksi: https://edgetx-switcher.github.io/

## 1. Memasang editor (sekali saja)

Buka **https://edgetx-switcher.github.io/** dan ikuti langkah untuk perangkat Anda:

- **Komputer (Chrome atau Edge)**: ikon pasang di sisi kanan bilah alamat, atau menu peramban → «Instal halaman sebagai aplikasi».
- **Android (Chrome)**: menu ⋮ → «Instal aplikasi».
- **iPhone dan iPad (Safari)**: Bagikan → «Tambah ke Layar Utama». Batasan Apple: Safari tidak dapat menulis ke kartu SD. Editor lalu mengunduh file; salin ke kartu dengan aplikasi File atau komputer.
- **Mac (Safari 17 atau lebih baru)**: menu File → «Tambahkan ke Dock».
- Firefox tidak memasang halaman web: pakai versi offline (`EdgeTX-Switcher-Config-App_v<versi>.zip`) dari [halaman unduhan](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

> ⚠️ **Anda membuka halaman ini dari Facebook, Messenger, atau aplikasi lain?** Editor tidak bisa dipasang dari sana. Sentuh **⋮**, lalu **Buka di browser eksternal**, atau salin alamatnya ke Chrome (Safari di iPhone).

## 2. Memasang di transmitter

Editor mengerjakan sendiri seluruh pemasangan: tidak ada yang perlu diatur di transmitter. ([Pemasangan di transmitter](MANUAL.md#pemasangan-di-transmitter))

1. Sambungkan transmitter lewat USB (mode **USB Storage (SD)**), sentuh **Proyek baru**, lalu pilih transmitter: editor menyalin berkasnya ke perangkat Anda.
2. Buka proyek Anda di EdgeTX Switcher Config, siapkan tombolnya, lalu pilih **Simpan · Ekspor > Simpan**.
3. Pertama kali, pilih tempat EdgeTX Switcher **di transmitter** (lihat gambar), lalu konfirmasi.
4. Sambungkan transmitter lewat USB (mode **USB Storage (SD)**), lalu **Simpan · Ekspor > Ekspor salinan ke…** dan pilih transmitter. Editor lebih dulu membaca pengaturannya: bila ada yang menghalangi pemasangan, editor menyebutkan yang harus diubah dan tidak menulis apa pun.
5. Di akhir penyalinan, editor menyebutkan di layar mana di transmitter tombol Anda berada. Keluarkan transmitter, cabut, geser ke layar itu, lalu lanjut ke [Periksa](MANUAL.md#-memeriksa).

Tidak ingin memakai editor? Lihat [Lampiran: pemasangan manual](MANUAL.md#lampiran-pemasangan-manual).

## Sebelum terbang

⚠️ Selalu uji di darat, tanpa baling-baling. Biarkan arming pada saklar fisik transmitter. Mode selektor 6 posisi bersifat eksperimental.

## Bantuan

- Panduan lengkap: [Panduan pengguna](MANUAL.md) · [Panduan editor](EDITOR.md)
- Rujukan: [English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- Masalah, ide, dan laporan untuk transmitter lain: halaman [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) (tulis dalam bahasa Inggris atau Prancis).
