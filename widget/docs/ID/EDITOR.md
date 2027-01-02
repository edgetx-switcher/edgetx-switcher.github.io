# EdgeTX Switcher Config — Panduan editor

Versi 0.26.2

> Panduan ini diterjemahkan dengan bantuan AI dan belum diperiksa oleh penutur asli. Bila ragu, panduan dalam bahasa [Inggris](../EN/EDITOR.md) dan [Prancis](../FR/EDITOR.md) menjadi rujukan. Nama menu EdgeTX tetap dalam bahasa Inggris. Gambar-gambar menampilkan editor dalam bahasa Inggris.

**Atur EdgeTX Switcher sambil melihat layar transmitter Anda.** EdgeTX Switcher Config bekerja pada sebuah proyek: salinan berkas transmitter Anda yang disimpan di perangkat Anda. Anda mengubah konfigurasi, model EdgeTX, dan pengaturan transmitter dengan satu klik; editor menyimpan semuanya bersama-sama, lalu menulisnya ke transmitter. Editor juga dapat memasang skrip dan melengkapi model EdgeTX. Editor berjalan di komputer dan ponsel, tanpa sambungan Internet.

**Berkas dan pengaturan Anda tidak pernah meninggalkan perangkat Anda. Tidak ada yang dikirim lewat Internet.** Editor bekerja sepenuhnya tanpa sambungan, bahkan dalam mode pesawat. Sebelum menulis, ia hanya membaca nomor versi terbarunya untuk memperbarui diri bila perlu.

**Daftar isi**

1. [Sekilas](#sekilas)
2. [Memasang editor](#memasang-editor)
3. [Langkah pertama](#langkah-pertama)
4. [Mode TEST](#mode-test)
5. [Mode EDIT](#mode-edit)
6. [Pengumuman suara](#pengumuman-suara)
7. [Mode sentuh dan bilah atas](#mode-sentuh-dan-bilah-atas)
8. [Transmitter dengan pemilih 6 posisi](#transmitter-dengan-pemilih-6-posisi)
9. [Pemeriksaan](#pemeriksaan)
10. [Proyek](#proyek)
11. [Menu Proyek](#menu-proyek)
12. [Menyimpan atau mengekspor](#menyimpan-atau-mengekspor)
13. [Model EdgeTX](#model-edgetx)
14. [Menghubungkan kendali ke kebutuhan](#menghubungkan-kendali-ke-kebutuhan)
15. [Menghubungkan tombol ke kanal](#menghubungkan-tombol-ke-kanal)
16. [Pemeriksaan di darat](#pemeriksaan-di-darat)
17. [Membaca model EdgeTX secara utuh](#membaca-model-edgetx-secara-utuh)
18. [Profil siap pakai](#profil-siap-pakai)
19. [Riwayat](#riwayat)
20. [Log](#log)
21. [Keluar](#keluar)
22. [Pengaturan alat](#pengaturan-alat)
23. [Pintasan papan ketik](#pintasan-papan-ketik)
24. [Memperbarui, menghapus pemasangan](#memperbarui-menghapus-pemasangan)
25. [Pertanyaan yang sering diajukan](#pertanyaan-yang-sering-diajukan)
26. [Melaporkan masalah](#melaporkan-masalah)
27. [Riwayat versi](#riwayat-versi)

## Sekilas

| | |
| --- | --- |
| 👀 **Hasilnya terlihat** | Pratinjau meniru layar transmitter piksel demi piksel, dengan huruf dan tata letak yang sama. |
| 🎮 **Dicoba sebelum terbang** | Dalam mode TEST, tombol, halaman, menu Footer, kunci, dan mode sentuh bereaksi seperti di transmitter, termasuk pengumuman suara. |
| ✅ **Disimpan tanpa kesalahan** | Berkas diperiksa persis seperti di transmitter, dengan pesan yang sama. Model EdgeTX juga diperiksa. |
| 💾 **Semuanya berjalan bersama** | Editor bekerja pada sebuah proyek, salinan berkas transmitter: EdgeTX Switcher, konfigurasinya, model EdgeTX, pengaturan transmitter, dan berkas yang dipakai dibaca, disimpan, dan disalin bersama-sama, tidak pernah setengah-setengah. |
| 🧩 **Pemasangan dikerjakan untuk Anda** | Tombol SW1 sampai SW6, logical switch, special function, layar tombol, dan bilah atas diatur oleh editor, tanpa menyentuh yang Anda atur sendiri. |
| 🔌 **Satu kendali, satu kebutuhan** | Anda menghubungkan switch ke “Arm”, “Mode terbang” atau “Flap” dengan kabel; editor menulis logical switch dan kanalnya. |
| 🔗 **Tombol dihubungkan ke kanal** | Editor menyebutkan apa yang dikirim tiap tombol, menulis mix untuk Anda, dan memberi rentang yang harus dimasukkan di flight controller. |
| 🛬 **Diperiksa di darat dengan lembar** | Semua yang dilakukan model, baris demi baris, dengan nilai yang diharapkan dan kotak centang. |
| 🕒 **Tidak ada yang hilang** | Setiap pembukaan dan setiap penyimpanan menyisakan versi bertanggal; sebuah log menyimpan setiap pesan. |
| 📝 **Berkas tetap milik Anda** | Hanya baris yang diubah yang berubah; komentar Anda dipertahankan. |

Editor bersifat opsional: berkas pengaturan tetap berupa teks biasa yang dapat diubah penyunting teks mana pun. Semuanya berjalan secara lokal di perangkat Anda.

## Memasang editor

> 🔒 **Berkas dan pengaturan Anda tidak pernah meninggalkan perangkat Anda. Tidak ada yang dikirim lewat Internet.**
> Editor dipasang sekali, lalu berjalan tanpa sambungan, bahkan dalam mode pesawat.

Jika peramban menawarkannya, halaman awal juga menampilkan tombol **Pasang aplikasi**.

Ada dua cara memasangnya, sesuai pilihan Anda:

| | |
| --- | --- |
| 🌐 **Dari halaman editor** (paling mudah) | Alamat Internet dipakai **hanya sekali** untuk mengambil editor, seperti unduhan. Setelah itu ia dibuka dari ikonnya, tanpa Internet. Berkas Anda tidak pernah lewat Internet. |
| 📦 **Dari berkas zip** (100% luring) | Agar tidak pernah memakai alamat Internet: Anda mengunduh `EdgeTX-Switcher-Config-App.zip` sekali, lalu semuanya terjadi di komputer Anda. |

**Alamat editor:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Coba langsung, tanpa memasang apa pun:** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) membuka contoh dalam TEST.  
Sepenuhnya luring: `EdgeTX-Switcher-Config-App.zip` di [halaman unduhan](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Perangkat apa yang Anda pakai?** Ikuti bagiannya di bawah ini.

| Perangkat | Bagian yang diikuti |
| --- | --- |
| 🤖 Ponsel atau tablet **Android** | “Ponsel atau tablet Android” |
| 📱 **iPhone** atau **iPad** | “iPhone atau iPad” |
| 🪟 Komputer **Windows**, 🍎 **Mac** atau 🐧 **Linux** | “Komputer: dari halaman editor” atau “Komputer: 100% luring” |

Peramban yang disarankan: **Google Chrome** atau **Microsoft Edge**. Hanya keduanya yang menulis langsung ke kartu SD transmitter. Peramban lain juga berfungsi, tetapi tidak memberi akses ke folder (lihat [Tanpa akses ke folder](#tanpa-akses-ke-folder)).

Nama menu dapat sedikit berbeda menurut versi peramban.

> ⚠️ **Anda membuka halaman ini dari Facebook, Messenger, atau aplikasi lain?** Editor tidak bisa dipasang dari sana. Sentuh **⋮**, lalu **Buka di browser eksternal**, atau salin alamatnya ke Chrome (Safari di iPhone).

### Ponsel atau tablet Android

1. Buka **Chrome** dan ketik alamat editor.
   ➜ Editor muncul.
2. Ketuk menu **⋮** (tiga titik, kanan atas).
3. Ketuk **Install app** (atau **Add to Home screen**), lalu **Install**.
   ➜ Ikon **Switcher Config** muncul di layar utama.

![Memasang editor di Android](../EN/img/install_android.jpg)

Selesai. Mulai sekarang, buka editor dengan mengetuk ikonnya: ia terbuka layar penuh dan berjalan tanpa Internet.

Di ponsel, cadangan lengkap dan lembar pemeriksaan masuk ke folder **Unduhan**.

**Tanpa alamat Internet:** salin `index.html` ke ponsel, misalnya ke Downloads, lalu buka dengan Chrome dari pengelola berkas.

**Lebih banyak ruang untuk layar transmitter:**
- tombol **⛶ Full screen** di bilah atas menyembunyikan bilah alamat peramban dan bilah ponsel; tombol yang sama (atau gerakan Kembali) mengakhirinya;
- tab **Global · Footer · Status** hanya tampil saat halaman berada di paling atas: tab menghilang begitu Anda menggulir turun beberapa piksel, dan kembali saat Anda menggulir ke paling atas; bilah atas selalu terlihat;
- bilah hanya menyisakan tombol tindakan yang berbagi lebarnya, bahkan dengan teks besar: model, foldernya, dan keadaannya (tersimpan atau belum) ada di satu baris tepat di bawah bilah, sedangkan bahasa, dokumentasi, log, dan pengaturan alat ada di balik roda gigi ⚙️; titik oranye pada **Simpan · Ekspor** menandakan perubahan yang belum disimpan;
- teks bantuan yang panjang diringkas menjadi beberapa kata diikuti **?**: sentuh untuk membaca seluruh bantuan.

**Akses ke proyek di Android.** Chrome di Android meminta lagi akses ke folder proyek setiap kali editor dibuka: ini aturan keamanan peramban yang tidak dapat dihilangkan oleh editor. Karena itu, di halaman awal, satu sentuhan pada **Lanjutkan** mengizinkan folder lalu membuka kembali pekerjaan Anda: model, gambar latarnya, dan perubahan yang belum disimpan.

Jari pada tombol SW1 sampai SW6 menggulir halaman, seperti di tempat lain. Tekanan lama pada sebuah tombol tetap menyalinnya.

![Editor di ponsel](../EN/img/editor_phone.jpg)

### iPhone atau iPad

1. Buka **Safari** dan ketik alamat editor.
   ➜ Editor muncul.
2. Ketuk tombol **Share** (kotak dengan panah ke atas).
3. Ketuk **Add to Home Screen**, lalu **Tambah**.
   ➜ Ikon **Switcher Config** muncul di layar utama.

![Memasang editor di iPhone atau iPad](../EN/img/install_iphone.jpg)

Selesai. Mulai sekarang, buka editor dengan mengetuk ikonnya.

Di iPhone dan iPad, peramban tidak memberi akses ke folder: editor menyimpan proyek Anda di dalam aplikasi. Untuk menulis proyek ke transmitter, buat **Cadangan lengkap (.tar.gz)**, lalu salin isinya ke kartu SD dengan komputer (lihat [Tanpa akses ke folder](#tanpa-akses-ke-folder)).

Di iPhone dan iPad hanya halaman editor yang berfungsi: perangkat ini tidak membuka editor dari berkas. Hal ini belum dicoba di iPhone atau iPad sungguhan; jika ada yang tidak berfungsi, harap laporkan.

### Komputer: dari halaman editor

1. Buka **Chrome** atau **Edge** dan ketik alamat editor.
   ➜ Editor muncul.
2. Klik **Pasang aplikasi** di bagian atas editor, atau ikon pemasangan kecil di kanan bilah alamat.
3. Konfirmasikan dengan **Install**.
   ➜ Editor terbuka di jendelanya sendiri, dan ikonnya muncul di menu Start, Dock, atau desktop.

![Memasang editor di komputer](../EN/img/install_desktop.jpg)

Selesai. Mulai sekarang, buka editor dari ikonnya, dengan atau tanpa Internet. Ia mengingat pengaturan, folder kartu SD, dan tujuan Anda.

Di Mac, Safari juga dapat memasangnya (menu **File** > **Add to Dock**), tetapi hanya Chrome dan Edge yang menulis langsung ke kartu SD.

### Komputer: 100% luring

1. **Ekstrak** `EdgeTX-Switcher-Config-App.zip`:
   - **Windows**: klik kanan berkas zip > **Extract All…**, lalu buka folder baru;
   - **Mac**: klik ganda berkas zip: sebuah folder muncul di sampingnya.
2. **Jalankan editor:**
   - **Windows**: klik ganda **Start EdgeTX Switcher Config (Windows).bat**.
     Jika Windows menampilkan “Windows protected your PC” (Windows melindungi PC Anda), klik **More info**, lalu **Run anyway**. Pesan ini muncul karena berkasnya gratis dan tidak ditandatangani perusahaan; ia hanya menjalankan editor di komputer ini.
   - **Mac**: klik kanan **Start EdgeTX Switcher Config (Mac).command**, lalu **Buka** (hanya pertama kali). Jika Mac masih menolak, buka **System Settings** > **Privacy & Security**, lalu klik **Open Anyway**. Diperlukan Python 3: jika tidak ada, jendelanya memberi tahu; gunakan halaman editor.
   - **Linux**: jalankan `start-linux.sh` (perlu Python 3).
   ➜ Jendela hitam kecil terbuka: biarkan terbuka. Editor lalu terbuka di Chrome atau Edge.
3. Klik **Pasang aplikasi** di bagian atas editor, lalu **Install**.
   ➜ Editor terbuka di jendelanya sendiri, dan ikonnya muncul di menu Start, Dock, atau desktop.

![Peringatan Windows saat pertama kali dijalankan](../EN/img/install_smartscreen.jpg)

Selesai. Mulai sekarang, buka editor dari ikonnya: jendela hitam tidak diperlukan lagi. Server kecil peluncur hanya dapat dijangkau dari komputer ini.

### Memastikan tidak ada yang lewat Internet

Setelah pemasangan, matikan Wi-Fi (atau aktifkan mode pesawat), lalu buka editor dari ikonnya: ia bekerja normal. Editor tidak memakai layanan daring: tanpa statistik, tanpa iklan, tanpa akun. Satu-satunya yang dibacanya di Internet adalah nomor versi terbarunya, sebelum setiap penulisan, agar tetap mutakhir. Situs yang memuat halaman editor hanya melihat bahwa halaman dibuka, seperti halaman mana pun; ia tidak pernah melihat berkas Anda. Halaman Pengumuman juga mengunduh mesin suaranya, satu kali dan atas permintaan Anda; pengumuman Anda tidak dikirim.

### Tanpa memasang apa pun

Di komputer, klik ganda `index.html` membuka editor di peramban. Ini praktis untuk mencoba. Dalam hal ini, peramban meminta lagi akses ke folder proyek setiap kali dibuka.

### Jika pemasangan tidak berhasil

- **Saya tidak melihat “Pasang aplikasi”.** Gunakan Chrome atau Edge (Safari di iPhone dan iPad). Di Android, lihat di menu **⋮**. Mungkin editor sudah terpasang: cari ikonnya.
- **Berkas .bat meminta zip diekstrak.** Zip belum diekstrak: klik kanan berkas zip > **Extract All…**, lalu jalankan berkas .bat dari folder baru.
- **Saya menutup jendela hitam.** Aplikasi yang terpasang berjalan tanpanya. Sebelum pemasangan, cukup jalankan lagi peluncurnya.
- **Peluncur mengatakan port sudah dipakai.** Program lain memakai port 8765. Tutup program itu, lalu jalankan lagi peluncurnya.

## Langkah pertama

**Proyek adalah salinan kerja dari berkas transmitter Anda, disimpan di perangkat Anda.** Proyek menyatukan tiga hal yang selalu berjalan bersama: struktur kartu SD, model EdgeTX, dan konfigurasi EdgeTX Switcher. Anda bekerja pada proyek, lalu menulisnya ke transmitter. Editor tidak pernah bekerja langsung di transmitter.

Pertama kali, sentuh **Proyek baru**:

| Langkah | |
| --- | --- |
| **1. Struktur awal** | Transmitter yang terhubung lewat USB, folder di perangkat (struktur Companion, salinan kartu SD), atau cadangan lengkap. Editor memeriksa bahwa itu benar-benar struktur transmitter. Tidak ada yang diubah di dalamnya. |
| **2. Model dan konfigurasi** | Model EdgeTX: yang dipilih di transmitter diusulkan; **Model baru…** membuat model baru. Konfigurasinya: pertahankan milik struktur, atau ganti dengan profil (quad, tinywhoop, pesawat, glider, helikopter, mobil…) atau dengan pengaturan kosong. |
| **3. Folder proyek** | Folder kosong di perangkat ini: Anda dapat membuatnya di jendela yang terbuka. Folder yang sudah berisi berkas, atau akar disk atau kartu, ditolak. |

Langkah-langkahnya dikerjakan satu per satu; **Ubah** kembali ke langkah yang sudah selesai. **Buat proyek** lalu menyalin berkas, membacanya lagi, dan membandingkannya. Log, tangkapan layar, firmware, dan suara bahasa lain tidak ikut.

Sudah punya struktur transmitter di sebuah folder perangkat ini, misalnya milik Companion? **Buka proyek** membukanya apa adanya.

![Layar awal editor](../EN/img/editor_home.jpg)

![Proyek baru](../EN/img/editor_steps.jpg)

**Kali berikutnya.** Tombol besar **Lanjutkan** menampilkan model dan tanggal: tombol ini membuka kembali semuanya, termasuk perubahan yang belum disimpan. Di bawahnya, **Folder proyek** menunjukkan letak proyek, dan **Ganti** membuka yang lain.

**Jalur folder.** Peramban hanya memberi editor nama folder, tidak pernah jalurnya. Di komputer, sentuh pensil di samping folder dan tempelkan sekali jalur lengkapnya: editor memeriksa bahwa jalur itu menuju folder tersebut, menyimpannya di perangkat ini, dan menampilkannya di mana-mana. Sebuah simbol membedakan akar kartu atau disk dari folder biasa.

![Lanjutkan](../EN/img/editor_resume.jpg)

**Apa yang sedang Anda kerjakan.** Model, proyek, dan tulisan “tersimpan” atau “belum disimpan” selalu terlihat, di halaman Tombol maupun halaman Model: di samping nama pada bilah atas, atau pada baris tepat di bawahnya di ponsel dan di jendela sempit. Sentuh baris ini untuk membuka menu **Proyek**.

Selanjutnya, semuanya ada di dua menu pada bilah atas, **Proyek** dan **Simpan · Ekspor**, sama di halaman Tombol dan halaman Model. Cadangan lengkap yang dijatuhkan ke halaman menjadi titik awal proyek baru; satu berkas saja tidak dibuka, karena berkas itu menyertai model dan strukturnya. Saat pertama kali dijalankan, tur singkat memperkenalkan layar; tur dapat dilihat lagi dari pengaturan alat.

Untuk mengakses kartu SD, sambungkan transmitter lewat USB dan pilih mode **USB Storage** di transmitter: kartu muncul seperti flashdisk USB.

**Proyek tidak pernah berada di akar kartu atau disk.** Proyek adalah folder di perangkat Anda. Bila Anda memilih transmitter itu sendiri, editor menawarkan untuk membuat proyek baru darinya. Editor juga memeriksa bahwa folder yang dipilih memang struktur sebuah transmitter (berkas `edgetx.sdcard.version`, folder `MODELS`, `SCRIPTS`…); bila tidak, folder ditolak dan itu diberitahukan. Lihat [Proyek](#proyek).

**Layar kerja** dibaca dari kiri ke kanan:

- di kiri, **halaman** sebagai gambar mini;
- di tengah, **tombol** transmitter dan **layar** transmitter;
- di kanan, tab **Global**, **Footer**, **Status** (dan **Bilah** dalam mode sentuh), lalu **pengaturan** elemen yang dipilih.

Di ponsel atau jendela sempit, tab ini (**Global**, **Footer**, **Status**, **Bilah**) berada di atas halaman.

**Transmitter** dikenali sendiri saat Anda membuka proyek. Untuk memilih yang lain, klik namanya di bawah nama berkas (atau ⚙️ > 🔧 > **Transmitter and screen sizes**): setiap transmitter punya barisnya sendiri, walaupun dua transmitter berlayar sama. Pratinjau memakai ukuran layarnya, dan tombol memakai bentuk tombolnya bila diketahui ([detail](#pengaturan-alat)).

Setiap pengaturan punya bantuan satu kalimat di balik **?** kecil, dengan tautan ke bagian panduan. **Teks besar** (teks besar) dan bantuan yang selalu tampil diatur di pengaturan alat.

## Mode TEST

Berkas dibuka dalam mode **TEST** (hijau). Di pratinjau, lencana hijau **T** di kiri atas bilah atas, di tempat logo EdgeTX transmitter, mengingatkan modenya; dalam EDIT, huruf **E** merah berkedip. Sisa bilah tetap terlihat. Layar bereaksi seperti layar transmitter: cobalah pengaturan Anda sebelum menyalinnya.

![Mode TEST](../EN/img/editor_simulation.jpg)

| Untuk… | Lakukan… |
| --- | --- |
| Menekan tombol | Klik tombolnya atau selnya, atau ketik 1 sampai 6 di papan ketik. |
| Mengganti halaman | Klik panah di bawah layar, atau pakai ← dan → di papan ketik. |
| Menampilkan menu Footer | Nyalakan switch **Footer** (nama tiap switch tertulis tepat di atasnya). |
| Mendengar pengumuman | Nyalakan switch **Audio**. Itu pengumuman tombol dan halaman; nama di tabel status adalah teks, di transmitter maupun di sini, dan tidak diucapkan. Pengumuman fungsi Play track dan [skrip Lua model](#skrip-lua-pada-model) selalu terdengar: di transmitter pun switch `MUTE` tidak memutusnya. |
| Mendengar dan melihat bip | Lihat pengeras suara **Bunyi bip** di kanan **Armed**: ia menyala pada setiap bip transmitter (lihat [di bawah](#bunyi-bip)). |
| Menjalankan uji dengan transmitter sungguhan | Sambungkan lewat USB dalam mode Joystick (lihat [di bawah](#transmitter-sungguhan)). |
| Mencoba kunci saat terbang | Nyalakan switch **Armed**. Jika gembok tertutup, LOCKED tampil dan tombol terkunci; jika hanya trim yang mengganti halaman, panah tidak lagi menggantinya. |
| Mengubah tabel status | Geser rentang kanal di bawah layar (atau ← dan → saat sebuah rentang dipilih). |
| Menggerakkan stik | Geser gambarnya di bawah layar bila transmitter punya LED di sekeliling stiknya (lihat [di bawah](#stik-dan-led-nya)), atau pakai bagian **TEST** pada halaman **Model**. |
| Menyimulasikan jawaban drone | Di bawah **Telemetri simulasi** (saat [konfirmasi lewat telemetri](#konfirmasi-lewat-telemetri) aktif), sentuh sebuah kanal agar drone tidak lagi mengonfirmasinya. |
| Kembali ke keadaan awal | Klik **Atur ulang**. |

Di bawah setiap tombol tampil teks selnya, seperti di transmitter.

**Satu transmitter yang diuji.** Bila set punya model EdgeTX, mode ini dan bagian **TEST** pada halaman **Model** menampilkan transmitter yang sama: arming, kanal, menu Footer, suara, halaman saat ini, tombol yang ditekan, dan trim sama di kedua sisi. Kanal dihitung dari model seperti yang akan ada setelah disimpan.

- **Armed** dan rentang kanal menggerakkan kendali model: untuk arming model yang meminta SE ke bawah, SF ditekan, dan throttle nol, editor melakukan gerakan ini, dan halaman Model menampilkan SE di bawah.
- Bila sebuah kanal dikendalikan tombol EdgeTX Switcher, rentangnya menekan tombol itu.
- Bila tidak ada kendali yang dapat memberi nilai yang diminta, kanal **dipaksa**: hal ini tertulis di bawah rentang dan di halaman Model, sampai model mengubahnya atau sampai **Atur ulang**.

Tanpa model EdgeTX, switch **Armed** dan rentang hanya memengaruhi layar.

Klik **EDIT** untuk mengubah pengaturan.

### Stik dan LED-nya

Beberapa transmitter punya cincin LED di sekeliling tiap stik. EdgeTX menyalakannya dengan skrip Lua di `/SCRIPTS/RGBLED/`, yang dijalankan special function **RGB leds** pada model atau transmitter: warna tetap, pelangi, titik bergerak, cahaya yang mengikuti stik…

![TEST: stik dan LED-nya, di kedua sisi Reset](../EN/img/editor_leds.jpg)

- **Halaman Tombol**: bila transmitter punya LED ini dan model memakainya, sebuah stik digambar di tiap sisi **Atur ulang**.
- **Halaman Model**, bagian **TEST**: kedua stik selalu digambar, dengan trimnya; cincin menyala bila transmitter punya.
- **Skrip yang sebenarnya dijalankan**, yaitu yang ada di proyek, 20 kali per detik seperti di transmitter. Saat sebuah tombol memicu special function lain, cahayanya langsung berubah. Bila proyek tidak punya folder ini, editor memakai skrip bawaan EdgeTX.
- **Menggerakkan stik**: geser gambarnya; di tepi cincin ia berada di ujung geraknya. Klik ganda atau ketuk ganda: kembali ke tengah. Penggeser halaman Model dan kanal mengikutinya.
- Skrip yang tidak ada di kartu SD, atau yang berhenti karena kesalahan, disebutkan di bawah stik.

Transmitter yang letak LED-nya diberikan EdgeTX: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. Pada Jumper T15 Pro, T18-H7 dan T22, EdgeTX mengendalikan satu warna untuk semuanya: cincinnya polos. Cincin kadang opsional: editor menampilkan apa yang diminta model, bukan apa yang terpasang di transmitter Anda. Warnanya dibandingkan dengan warna firmware EdgeTX 2.12.5 yang dikompilasi dari sumbernya, pada lebih dari 6000 siklus, dengan 21 skrip EdgeTX.

### Bunyi bip

Pengeras suara **Bunyi bip** di kanan switch **Armed** pada halaman Tombol dan Model berwarna abu-abu saat diam. Ia menyala sekali per bip: dua kilatan cepat untuk bip ganda, tiga untuk bip tiga kali. Bunyinya terdengar pada saat yang sama, dengan nada dan lama seperti di transmitter.

| Yang berbunyi bip | Detail |
| --- | --- |
| **Mix warning** (Warning 1, 2 atau 3 pada baris mix) | 1, 2 atau 3 bip setiap 4 detik selama baris bekerja |
| Fungsi **Play sound** | 16 suara EdgeTX, dengan pengulangannya |
| **Trim** | Pada setiap langkah, di tengah, dan di ujung; trim yang dimatikan tidak berbunyi |
| **Stik dan potensiometer di tengah** | Bila dipilih di **Center beep**, dalam pengaturan model di transmitter |
| **Timer** | Hitung mundur dan akhir; timer berjalan di TEST, dan zona **Timer** pada bilah atas menampilkan nilainya |

- **Mengapa berbunyi?** Arahkan penunjuk ke pengeras suara, atau sentuh: bip terakhir dijelaskan, misalnya “mix warning, CH8 BUZZER (1 beep)”.
- Bila proyek punya berkas suara untuk suatu kejadian (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), transmitter memutarnya sebagai ganti bip: editor juga.
- **Pengeras suara dicoret**: pengaturan **Bunyi bip** transmitter berada pada “tidak ada” atau “hanya peringatan” (bagian **Transmitter settings**).
- Suara dimatikan di pengaturan alat; pengeras suara tetap menyala.
- Tidak disimulasikan: peringatan transmitter (baterai, telemetri hilang, pemeriksaan saat dinyalakan), bip tombol dan layar, serta getaran.

Bip dan timer dibandingkan dengan firmware EdgeTX 2.12.5 yang dikompilasi dari sumbernya: lebih dari 340.000 bip identik, pada saat yang sama.

### Transmitter sungguhan

> ⚠️ **Eksperimental**: mode ini masih baru. Sudah dicoba dengan RadioMaster TX15 MAX.

Tersambung lewat USB, transmitter Anda dapat menjalankan uji: Anda menggerakkan stik dan switch-nya, dan halaman Tombol serta Model mengikutinya. Tidak ada yang perlu dipasang.

1. Buka model Anda di editor dan pilih **TEST**.
2. Sambungkan transmitter yang menyala lewat USB. Di transmitter, pilih **USB Joystick (HID)**. Transmitter hanya punya satu mode per sambungan: setelah mode Storage, cabut lalu sambungkan lagi.
3. Di transmitter, pilih model yang sama, lalu gerakkan sebuah stik. Switch **Transmitter** di kanan **Bunyi bip** menyala sendiri dan baris hijau menyebutkan radionya.

> ⚠️ **Transmitter tetap memancar.** Biarkan drone atau pesawat mati, atau lepas baling-balingnya.

![TEST: transmitter sungguhan yang mengendalikan; tombol yang tidak dilaporkan transmitter bernomor titik-titik](../EN/img/editor_usb.jpg)

Dalam mode ini, transmitter EdgeTX hanya mengirim kanalnya. Dari model, editor menemukan kendali yang menghasilkannya:

| Transmitter mengirim | Editor menemukan |
| --- | --- |
| **CH1 sampai CH8**: nilainya, dari −100 sampai +100 % | Posisi stik dan potensiometer, switch, dan tombol yang memberi nilai ini |
| **CH9 sampai CH32**: hanya “di atas nol” atau tidak | Switch atau tombol yang memindahkan kanal dari satu sisi ke sisi lain |
| Tidak ada lagi: bukan halaman yang tampil, bukan tekanan pada SW1 sampai SW6, bukan trim | Tombol atau switch ditemukan dari kanal yang diubahnya; bila tidak mengubah kanal apa pun, klik di editor |

- **Nomor titik-titik** di bawah tombol: transmitter tidak melaporkan tombol ini, karena tidak ada nilai yang diterima yang berubah saat ditekan. Klik di editor.
- **Yang dikatakan transmitter tentang tiap kendali**: tertulis di bawah potensiometer dan switch pada halaman **Model**, dan diringkas di balik **Rincian**. Contoh: “reported only when it passes −90 % (CH12)” untuk potensiometer yang hanya dipakai sebagai ambang dan posisinya tidak dikirim transmitter; “reported only with SF” untuk kombinasi; “not reported by the transmitter” untuk kendali yang tidak dipakai kanal mana pun.
- **Menu Footer**: ia juga terbuka di editor bila switch-nya sendiri mengubah sebuah kanal. Jika tidak, pakai switch **Footer** di editor. Tombol ◀ ▶ tidak mengubah kanal: transmitter tidak melaporkannya.
- **Gerakan terakhir yang diterima**: baris hijau menyebutkan yang baru saja ditemukan editor, misalnya “SE↓ + SF (CH5)”. Bila beberapa kendali memberi nilai yang sama, ia memilih gerakan yang paling sederhana.
- **Belum diterima**: pada beberapa perangkat, kanal baru tiba setelah bergerak. Gerakkan setiap stik dan setiap switch satu kali.
- **Nilai paksa**: tidak ada kendali model yang memberi nilai yang diterima. Periksa apakah transmitter memakai model yang sama dengan pengaturan yang sama.
- **Suara**: transmitter memutar pengumuman dan bipnya, editor memutar miliknya. Saat transmitter disambungkan, tidak ada yang diputar untuk kendali yang sudah digerakkan di transmitter. Untuk membisukan editor, matikan **Putar juga pengumuman dan bunyi bip di editor** di **Rincian**; pengeras suara **Bunyi bip** tetap menyala.
- **Halaman**: trim atau tombol yang mengganti halaman di transmitter tidak menggantinya di editor, karena transmitter tidak mengirimnya. Gantilah di editor dengan panah atau trim pada halaman Model. Bila editor mengenali tombol yang ditekan di transmitter, ia menampilkan halaman tombol itu.
- **Mengambil alih lagi**: matikan switch **Transmitter**. Selama menyala, kendali yang dipegang transmitter tidak dapat digerakkan di editor.

Diperlukan Chrome atau Edge di komputer, atau Chrome 156 (atau lebih baru) di Android. Di iPhone dan iPad, peramban tidak menerima transmitter. Joystick USB pada model harus dalam mode **Classic**, pengaturan awal EdgeTX.

Diperiksa dengan laporan USB yang dihitung firmware EdgeTX 2.12.5 yang dikompilasi dari sumbernya, dibaca seperti Chrome di Windows dan Chrome di Android: 216 gerakan pada quad, tiny whoop, sayap terbang, glider, dan helikopter, semuanya ditemukan.

## Mode EDIT

Dalam mode **EDIT** (merah), klik yang ingin Anda ubah: pengaturannya terbuka di kanan. Pratinjau mengikuti setiap perubahan. Di atas layar dan tombol, penunjuk tetikus berupa pensil di EDIT dan tangan di TEST. Sakelar ini ada di bilah atas, di tempat yang sama dengan Tulis / Baca pada halaman Model; pada ponsel berupa **E** / **T**.

![Mode EDIT: pengaturan tombol SW2](../EN/img/editor_edit.jpg)

### Halaman

Klik halaman di kolom kiri. Di kanan, atur nama, judul, jumlah tombol per baris, penunjuk grup, dan suaranya. Tombol **Lebih awal**, **Lebih akhir**, **Duplikat** dan **Hapus** memindahkan, menyalin, atau menghapus halaman.

Saat Anda menambah halaman kedua dan belum ada yang mengganti halaman, editor menambahkan dua panah ke menu Footer (tahan SF, lalu SW1 atau SW6) dan memberitahukannya. Tidak ada trim yang dipakai tanpa Anda pilih.

**Dengan tetikus atau jari**, geser gambar mini (dengan jari: tekan lama, lalu geser):

- ke halaman lain: kedua halaman diberi bingkai merah dan dihubungkan panah ⇄; saat dilepas, editor menawarkan untuk **menukar** keduanya, **hanya memindahkan** halaman, atau **menggandakannya** setelah halaman tujuan;
- ke **Tambah halaman**: muncul **+** dengan “Duplikat di akhir”; saat dilepas, halaman disalin di akhir tanpa pertanyaan;
- dengan **Ctrl** (Option di Mac), muncul **+**: saat dilepas, editor langsung menawarkan untuk **menggandakan** halaman setelah halaman tujuan.

Saat jari atau tetikus mendekati ujung daftar halaman, daftar bergulir sendiri, lebih cepat di dekat tepi; ia berhenti begitu Anda menjauh. Daftar tetap di tempatnya saat Anda mengubah sesuatu atau halaman lain terbuka.

Salinan halaman tidak membawa keluaran tombol (logical switch, global variable), yang akan bekerja dua kali: aturlah pada salinannya.

**Ambil halaman dari…**, di bawah daftar, menyalin halaman dari konfigurasi lain (berkas di proyek atau berkas lain). Centang halamannya: mereka ditempatkan setelah halaman Anda. Sebuah opsi juga membawa pengaturan umum, menu Footer, dan tabel statusnya. Keluaran memakai nomor yang bebas di sini dan di model EdgeTX; nomor yang berubah ditampilkan.

### Tombol

Klik tombol atau sel pada layar. Anda mengatur:

- **teks yang tampil**, atau **piktogram**;
- **pengumuman**, yang dapat didengar dengan ▶ (lihat [Pengumuman suara](#pengumuman-suara));
- **yang dikendalikan tombol**: logical switch atau global variable. Nomor yang ditawarkan bebas di pengaturan dan di model EdgeTX. Tepat di bawahnya, baris **Kanal** menyebutkan kanal model yang dikendalikannya dan nilai yang dikirim, dengan tombol untuk memilih atau mengubahnya (lihat [Menghubungkan tombol ke kanal](#menghubungkan-tombol-ke-kanal));
- **warna** saat menyala dan saat padam;
- **kedipan**, teks saat padam, dan keadaan saat dinyalakan;
- **jendela informasi**: teks yang tampil di atas segalanya pada setiap tekanan, sementara tombol bekerja, dengan nomor versi EdgeTX Switcher dalam huruf kecil. Lamanya diatur di pengaturan umum (bawaan 3 detik). Di TEST, tampil seperti di transmitter. Dalam berkas bawaan, roda gigi menu Footer memilikinya: itulah cara mudah melihat versi yang terpasang di transmitter.

Untuk mengendalikan fungsi yang sama dari dua tempat (dua halaman, atau halaman dan menu Footer), beri dua tombol di luar grup keluaran yang persis sama: mereka menjadi **tombol tertaut** dan berbagi satu keadaan, di TEST seperti di transmitter.

### Grup

Di atas layar, tombol dalam satu grup dikumpulkan dalam **gelembung**. Ada dua cara membuat grup:

- **gagang**: saat penunjuk berada di atas baris, atau saat gelembung dipilih (sentuh salah satu tombolnya), gagang tipis muncul di tiap ujung, termasuk tepi baris. Tarik ke luar untuk menambah tombol di sebelahnya, ke dalam untuk mengeluarkan satu (misalnya, gagang kanan grup SW4–SW6 yang ditarik ke SW5 membuat SW6 sendirian). Di ponsel, gagang berada di bawah baris, terhubung ke tepi gelembung dengan garis titik-titik halus;
- **tekanan lama** pada tombol: cincin terisi di sekelilingnya. Setelah tertutup, sentuh tombol di sebelahnya untuk menambahkannya ke grup atau mengeluarkannya. **Centang hijau** menandai tombol awal: sentuh, atau tekan Enter, untuk mengonfirmasi. Esc membatalkan seluruh pengelompokan yang sedang berjalan.

Jenis grup, RADIO atau EXCLUSIVE, dipilih di pengaturannya.

**Pengaturan milik grup, nilai milik tombol.** Saat model terbuka, fungsi yang dikendalikan grup tertulis di gelembungnya, dan nilai setiap tombol tertulis di bawahnya (60 %, 80 %, PIDMIN…). Sentuh sebuah nilai untuk mengubahnya dengan penggeser; penggeser yang sama ada di bagian penghubungan model. Jika grup berupa pilihan (misalnya profil penyetelan), tidak ada penggeser: jendela menawarkan nama-nama, dan tombol yang memiliki nama terpilih menerima nama yang lain; nama diubah di tempat yang sama, dan nilai tepatnya ada di pengaturan lanjutan. Gerakan pada gelembung sudah cukup:

- tombol yang **ditambahkan** ke grup mengambil pengaturannya, dengan nilai usulan di antara nilai yang sudah ada;
- tombol yang **dikeluarkan** dari grup tidak lagi mengendalikan apa pun: gelembungnya bertitik-titik dan siap dihubungkan. Jika dikembalikan, tombol mendapatkan nilainya lagi, bahkan setelah editor ditutup: nilai disimpan di perangkat ini, bukan di berkas;
- tombol yang **berpindah** dari satu grup ke grup lain meninggalkan pengaturan lama dan mengambil yang baru;
- tombol tunggal yang **disatukan** tetap mengendalikan fungsinya masing-masing; hanya satu yang aktif pada satu waktu.

Sebuah pesan menyebutkan apa yang berubah; **Urungkan** membatalkan gerakan sekaligus, tombol dan model bersama. Pengaturan buatan tangan yang terlalu khusus tidak diubah: tombol yang ditambahkan tetap bebas, dan hal itu diberitahukan.

### Menu Footer, tabel status, dan pengaturan umum

Tab di bagian atas kolom kanan membuka:

- **Footer** (menu Footer): tombolnya, kendali yang menampilkannya, dan lama pulsa;
- **Status** (tabel status): selnya, kanal yang diawasi, teks tiap nilai, dan konfirmasi lewat telemetri;
- **Global** (pengaturan umum): bahasa, kendali yang mengganti halaman, pengumuman, warna, kunci saat terbang, mode sentuh, dan pemilih 6 posisi.

Di pengaturan umum dan tabel status, tombol halaman saat ini tetap tampil dengan gelembungnya, seperti pada menu Footer. Sentuh salah satu untuk menyuntingnya: halamannya terbuka dengan tombol itu terpilih. Hanya sakelar **Footer**, di atas tombol (atau kendali yang menampilkannya), yang menampilkan atau menyembunyikan menu ini di pratinjau: berganti tab atau halaman tidak mengubahnya.

Tautan **Nilai bawaan** mengembalikan pengaturan ke nilai asalnya.

### Konfirmasi lewat telemetri

Drone dapat mengonfirmasi bahwa keadaan yang diminta memang keadaannya: centang hijau kecil muncul di sel tabel status, atau silang merah kecil dengan pengumuman bila tidak dikonfirmasi. Prinsipnya, apa yang dapat dikonfirmasi drone, dan apa yang diperlukan di sisi drone dan ELRS dijelaskan dalam panduan skrip, bagian [Konfirmasi lewat telemetri](MANUAL.md#konfirmasi-lewat-telemetri).

![Tab Status: konfirmasi lewat telemetri](../EN/img/editor_telemetry.jpg)

Di tab **Status**, nyalakan **Periksa keadaan drone yang sebenarnya**. Editor mengenali arming dan mode terbang dari sel Anda dan dari kunci, lalu menyiapkan pemeriksaannya. Kemudian atur bila perlu:

- **pengumuman kegagalan bersama**: “Telemetry failure” dalam bahasa Inggris yang disertakan, atau milik Anda;
- **batas waktu bersama**: waktu yang diberikan kepada drone untuk menjawab, dari 0.5 sampai 20 detik (5 detik pada awalnya);
- untuk **setiap kanal yang diperiksa**: jawaban yang diharapkan untuk tiap nilai (Armed, Disarmed, mode Angle…), pengumuman dan batas waktunya sendiri, serta sensor yang dibaca. `FM` memberi mode terbang; sensor drone lain memberi angka. Sensor **sambungan transmitter** (`RQly`, `TPWR`, `1RSS`…) terpisah dalam daftar: mereka tidak mengatakan apa pun tentang drone;
- **Tambah kanal…**: kanal tanpa sel juga dapat diperiksa; pengumuman menjadi satu-satunya tanda.

Pengaturan yang sama juga ada di setiap sel, di bawah nilainya. Bila nilai atau kanal sel berubah, pemeriksaan mengikutinya. Bila tidak ada yang dapat diperiksa (mode kura-kura, buzzer, daya video, atau mode PIT dengan Betaflight), editor memberitahukannya.

Agar mode terbang datang lebih sering dengan Betaflight, matikan pengukuran yang tidak Anda pakai. Di CLI-nya: `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON`, lalu `save`.

Bila sensor `FM` tidak ada di model EdgeTX, ia ditambahkan saat menyimpan, seperti pengaturan lain yang diperlukan EdgeTX Switcher.

**Di TEST**, sebuah drone disimulasikan di bawah layar dan di bagian TEST pada halaman Model: menyala atau mati, dan untuk tiap kanal yang diperiksa, mengonfirmasi atau tidak. Batas waktu, tanda silang, dan pengumumannya sama dengan di transmitter.

### Menyalin tombol atau sel

Tombol dapat disalin ke tombol lain, di halaman yang sama, di halaman lain, atau di menu Footer. Sel tabel status dapat disalin ke sel lain.

1. **Tekan lama** tombolnya, atau tombol atau sel di layar: cincin merah terisi.
2. **Geser** tanpa mengangkat jari: sumbernya diberi bingkai merah dan panah merah mengikuti gerakan. Tujuannya diberi bingkai garis putus-putus merah beserta namanya.
3. Untuk halaman lain, berhentilah sejenak di gambar mininya: halaman itu terbuka (di dekat ujung, daftar halaman bergulir sendiri). Untuk menu Footer, berhentilah sejenak di tombolnya di bagian atas kolom.
4. **Lepaskan** di tujuan: salinan ditampilkan dengan nilainya (teks, pengumuman, warna) yang dapat Anda ubah. Tujuan boleh kosong atau sudah terisi: nilai baru yang berlaku.
5. **Enter** atau **Salin** mengonfirmasi; **Esc** atau **Batal** membatalkan.

Di jendela salinan, tidak ada yang diketik sebagai kode:
- **teks** diketik, atau diganti piktogram dengan **Piktogram…**;
- **warna** dipilih dari palet;
- **yang dikendalikan tombol** awalnya kosong. Tambahkan keluaran dengan **+ Sakelar logis** atau **+ Variabel global** (nomor bebas ditawarkan), atau klik **Ambil milik tombol yang disalin**. Tanpa keluaran, tombol tidak mengendalikan apa pun.

Salinan mempertahankan jenis tombol asal sejauh mungkin:
- di menu Footer, tombol tujuan **mengikuti jenis tombol yang disalin**: sesaat (MOMENTARY) atau tidak;
- halaman tidak punya tombol sesaat: tombol sesaat yang disalin ke halaman menjadi tombol biasa di sana;
- opsi yang tidak dapat berlaku di sana ditinggalkan, dan jendela memberitahukannya (misalnya TEXT_OFF pada tombol dalam grup);
- **gembok** (opsi LOCK) pindah ke tombol tujuan bila tombol itu dapat memilikinya (tombol tunggal): ia dihapus dari tombol asal, karena gembok hanya ada satu. Jika tidak, ia tetap di tombol asal.

**Salin** hanya berwarna abu-abu untuk salinan yang benar-benar tidak dapat bekerja, misalnya dua tombol dalam grup yang sama dengan keluaran yang sama. Masalahnya ditampilkan dengan warna merah.

Pada tombol sebuah halaman, melepaskan tanpa menggeser setelah cincin penuh memulai pengelompokan (lihat “Grup”).

### Membatalkan perubahan

Tombol **Urungkan** dan **Ulangi** di bagian atas mundur atau maju, perubahan demi perubahan. Keduanya sama di halaman Tombol dan di halaman Model, menurut urutan kerja Anda: setiap langkah membuka halaman dan bagian tempat perubahan dilakukan, dan menyebutkannya. Keduanya juga berfungsi setelah menyimpan: set lalu harus disimpan lagi. Membuka proyek lain atau model lain mengosongkan daftar ini; versi sebelumnya tetap ada di **Riwayat**.

## Pengumuman suara

Di bawah kolom **Pengumuman** sebuah tombol, editor menampilkan keadaan berkas suara di proyek:

- ✓ dan formatnya, bila transmitter dapat membacanya;
- ⚠ bila tidak ada di proyek;
- ⚠ bila transmitter tidak dapat membaca formatnya, dengan tautan **Ubah format…**.

Transmitter membaca berkas WAV mono, PCM 16 bit pada 8, 16 atau 32 kHz, atau A-law atau µ-law pada 8 kHz.

**Pilih suara…** membuka berkas dari komputer: WAV, MP3, M4A atau format apa pun yang dapat dibaca peramban.

1. Bila transmitter tidak membaca format ini, suara diubah menjadi WAV mono 16 bit pada 32 kHz. Dengarkan hasilnya sebelum menyalinnya.
2. Nama yang ditawarkan dirapikan: huruf tanpa aksen, angka, `_` dan `-`. Jalur lengkapnya paling banyak 42 karakter.
3. **Salin ke /SOUNDS/…** menulis berkas ke folder pengumuman pada struktur, lalu membacanya kembali. Berkas yang sudah ada tidak pernah diganti tanpa persetujuan Anda.

Bila peramban tidak dapat menulis di proyek, suara diunduh: salinlah sendiri.

### Membuat pengumuman

Halaman **Pengumuman** (halaman Model, grup Pengaturan) membuat pengumuman dari teks, dengan suara dari folder pengumuman.

1. **Pilih folder…**: folder di perangkat Anda yang berisi pengumuman dari satu suara saja, sekitar sepuluh jika bisa. Folder harus di luar proyek dan transmitter. Tanpa suara sendiri, gunakan **Suara bebas yang disediakan**.
2. **Analisis suara**: pertama kali, mesin suara untuk bahasa itu diunduh (86 sampai 200 MB) lalu tetap di perangkat Anda. Tekan lagi bila isi folder berubah.
3. Tulis **Nama pengumuman** (paling banyak 8 karakter), lalu di **Diucapkan** tulis apa yang harus diucapkan. Tekan **Buat 3 rekaman**. Dengarkan; **Buat 3 rekaman baru** memberi yang lain. Atur jeda, nada, kecepatan, dan volume bila perlu.
4. **Simpan rekaman** menyimpan berkas di folder. Rekaman yang tidak disimpan tidak ditulis di mana pun.

- “/” atau koma menandai jeda; kata dengan HURUF BESAR diucapkan dengan tekanan;
- yang Anda tulis di **Diucapkan** diucapkan apa adanya: tulis angka dan singkatan sesuai bunyinya. **Otomatis** mengusulkan teks dari nama;
- **Salin sebagian pengumuman** menyimpan sebagian pengumuman yang sudah ada, agar “OSD 2” dan “OSD 3” dimulai persis seperti “OSD 1”. Pilih pengumuman di folder: pertama kali, editor menanyakan isinya. Tulis semua kata yang Anda dengar, dengan begitu potongannya tepat. Teksnya muncul di **Diucapkan**, semuanya dipilih: perkecil pilihan dengan kedua pegangan dan ubah sisanya. Bagian yang dipilih diambil apa adanya. Jika sambungannya terdengar, atur **Awal bagian yang disimpan** dan **Akhir bagian yang disimpan** dengan langkah pilihan Anda.

Untuk sebuah tombol: **Pengumuman saya…**. Hanya pengumuman yang dipilih disalin ke proyek.

> ⚠️ Gunakan hanya suara Anda sendiri, suara bebas, atau suara orang yang sudah setuju, dan jangan sebarkan pengumuman tanpa hak ini.

Tersedia dalam bahasa Inggris, Italia, Jerman, Portugis, Prancis, dan Spanyol. Perlu aplikasi terpasang atau halaman resmi. Di iPhone, iPad, dan Firefox, pengumuman tetap di aplikasi: **Tambah pengumuman…** dan **Ekspor (zip)** menggantikan folder.

## Mode sentuh dan bilah atas

Di **Pengaturan umum > Mode sentuh**, nyalakan sentuhan sel (`TOUCH = ON`) dan, bila Anda mau, trim yang digambar widget (`TRIMS = ON`). Mode sentuh ditawarkan untuk transmitter dengan layar sentuh.

Tab **Bilah** (bilah atas) selalu ada. Switch **Mode sentuh (TOUCH)** di bagian atasnya menyalakan atau mematikan mode sentuh; bila mati, tab menjelaskan bahwa bilah virtual tidak dipakai. Bila menyala, Anda dapat mengatur:

- sebuah pengukur menunjukkan ruang yang terpakai pada lebar bilah;
- tiap zona punya lebar (− dan +), tempat (← dan →), dan pengaturannya;
- **Tambah zona** menempatkan zona baru: halaman, jam, keadaan transmitter, nilai, timer, teks, keadaan switch;
- **Impor dari model (.yml)** mengambil alih bilah atas asli dari model EdgeTX (`.yml`). Widget yang tidak dapat ditiru bilah menjadi zona teks yang diberi tanda.

Di TEST, pratinjau menampilkan tampilan mode sentuh; klik pada zona “state of a switch” mengubah keadaannya, klik pada zona halaman mengganti halaman.

## Transmitter dengan pemilih 6 posisi

> ⚠️ **Eksperimental**: mode ini belum dicoba di transmitter sungguhan.

Untuk TX16S MK II dan MK I, T16 dan T18, pilih transmitter Anda dalam daftar. Di **Pengaturan umum > Pemilih 6 posisi**, nyalakan **Ke-6 posisi adalah tombolnya**:

- sumber pemilih biasanya `6POS`;
- switch “terapkan posisi” bersifat opsional, misalnya `SH_`;
- setiap halaman hanya punya satu grup RADIO, tanpa menu Footer atau gembok; editor menandai setiap perbedaan.

Di TEST, tombol mewakili keenam posisi. Memilih posisi yang sudah terpasang tidak melakukan apa pun, seperti di transmitter. LED posisi menyala putih, tanda kuning menunjukkan posisi bila bukan tombol aktif, dan tombol **Terapkan posisi** menyimulasikan switch `SIXPOS_APPLY`.

Profil memperhitungkan pemilih ini: satu grup pilihan per halaman, tanpa tombol tunggal.

## Pemeriksaan

Di bagian atas, penunjuk ✅ memastikan bahwa transmitter akan menerima berkas. Jika tidak, ia menampilkan jumlah kesalahan: klik untuk melihatnya. Pesannya sama dengan pesan transmitter, dalam bahasa berkas. Butir “to check” tidak menghalangi penyimpanan.

Jumlah itu berlaku untuk seluruh set, sama di halaman Tombol dan di halaman Model. Panel merinci halaman yang tampil; sebuah baris (“Halaman Model: …” atau “Halaman Tombol: …”) menuju butir halaman lainnya.

Bila set berisi model EdgeTX, panel juga menampilkan keadaannya:

- siap, atau jumlah pengaturan yang akan dilengkapi saat menyimpan;
- pengaturan buatan tangan yang menghalangi, pada tombol terkait, misalnya logical switch yang diatur ke AND;
- sumber daya model: logical switch yang terpakai dari 64, global variable yang terpakai, dengan peringatan di dekat batas.

## Proyek

Editor selalu bekerja pada **satu proyek**, dengan semua yang berjalan bersama untuk sebuah model:

| Bagian | Berkas di kartu |
| --- | --- |
| EdgeTX Switcher (skrip dan widget) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| Konfigurasi EdgeTX Switcher | `/SCRIPTS/SWPAGE/<model>.txt` |
| Model EdgeTX | `/MODELS/<file>.yml`, yang memakai nama model |
| Pengaturan transmitter | `/RADIO/radio.yml` |
| Berkas yang dipakai | gambar model (`/IMAGES/`), pengumuman tombol dan special function (`/SOUNDS/`), skrip special function, LED, dan mix beserta suara yang disebutnya dan berkas yang dibukanya, widget Lua pada layar |

Proyek disebutkan di bagian atas kedua menu, dengan keadaan “semuanya tersimpan” atau “perubahan belum disimpan”.

Tiga aturan sederhana:

- **Simpan** menulis semuanya ke proyek;
- **Ekspor salinan ke…** menulis semuanya ke tempat lain, misalnya ke transmitter: proyek tidak berubah;
- **Perbarui dari radio** mengambil set dari transmitter dan langsung menulisnya ke proyek: sesudahnya tidak ada lagi yang perlu disimpan.

Dengan begitu, tidak ada yang disalin setengah-setengah: setelah penyalinan, transmitter berisi persis yang ditampilkan editor.

**Bila ada bagian yang kurang.** Proyek tidak pernah dibuka setengah-setengah. Bila model belum punya konfigurasi, atau struktur tidak punya model EdgeTX, editor menawarkan untuk membuat yang kurang (lihat [Model baru](#model-baru)), atau keluar.

**Beberapa model.** Model yang dipilih di transmitter dibuka. Di menu **Proyek**, **Ganti model** membuka model lain dari proyek yang sama, dan **Model baru** menambahkan satu model.

**Saat membaca atau menulis**, sebuah jendela tetap di depan:
- saat membaca, ia memberitahukan bahwa tidak ada yang ditulis;
- saat menulis, pita merah mengingatkan **“Do not unplug the transmitter and do not close this page.”** (jangan cabut transmitter dan jangan tutup halaman ini); berkas yang sedang ditulis dan nomornya ditampilkan dengan bilah kemajuan; bagian alat lainnya dikunci;
- di akhir, hasilnya tetap tampil sampai **OK** (atau Enter): jumlah berkas yang ditulis dan dibaca kembali, folder cadangan, dan pengingat untuk mengeluarkan transmitter sebelum mencabutnya. Bila gagal, jendela yang sama menyebutkan dengan tepat keadaan berkasnya: tidak ada yang ditulis, semuanya dikembalikan seperti semula, atau, bila transmitter tercabut, mana yang masih harus dikembalikan (lihat [Bila penulisan terputus](#bila-penulisan-terputus)).

![Jendela penulisan di transmitter](../EN/img/editor_busy.jpg)

### Tanpa akses ke folder

Safari dan Firefox tidak memberi akses ke folder perangkat. Editor lalu membaca berkas yang Anda tunjukkan, sebuah folder atau cadangan lengkap, dan menyimpan proyek di dalam aplikasi. **Simpan** menulis ke proyek ini. Untuk mengeluarkan berkasnya, buat **Cadangan lengkap (.tar.gz)**.

> ⚠️ Menghapus data peramban juga menghapus proyek ini: buatlah cadangan lengkap. Cara kerja ini belum pernah dicoba di iPhone atau iPad sungguhan; bila ada yang tidak berfungsi, laporkan.

## Menu Proyek

Tombol **Proyek** di bilah atas:

![Menu Proyek](../EN/img/editor_open.jpg)

| Pilihan | Hasil |
| --- | --- |
| **Ganti model** | Membuka model lain dari proyek. Pilihan ini hanya muncul bila proyek punya beberapa model EdgeTX. |
| **Model baru** | Menambahkan model ke proyek, beserta konfigurasinya (lihat [di bawah](#model-baru)). |
| **Ganti proyek** | Membuka proyek yang sudah dikenal editor, atau folder lain. |
| **Proyek baru** | Membuat proyek dari transmitter, folder, atau cadangan (lihat [Langkah pertama](#langkah-pertama)). |
| **Perbarui dari radio** | Mengambil lagi set seperti yang ada di transmitter yang tersambung lewat USB. |
| **Riwayat** | Kembali ke versi sebelumnya dari konfigurasi, model, atau berkas proyek (lihat [Riwayat](#riwayat)). |

Bila ada perubahan yang belum disimpan, editor lebih dulu menanyakan apa yang harus dilakukan.

**Sebelum memperbarui dari transmitter**, editor menampilkan apa yang berubah, baris demi baris: konfigurasi, model (dengan bagian yang berubah), pengaturan transmitter (setiap pengaturan yang berubah, dengan kata-kata: nilai sekarang → nilai baru), berkas yang dipakai. Bagian yang tidak ada di transmitter dipertahankan. Set lalu langsung ditulis ke proyek, seperti dengan **Simpan**: salinan dari yang diganti, dibaca ulang, dan versi sebelumnya tetap ada di riwayat. Bila transmitter tidak punya model dengan nama ini, tidak ada yang dicampur: editor menawarkan untuk membuat proyek baru.

### Model baru

Beri nama model, lalu pilih titik awalnya:

| Titik awal | Hasil |
| --- | --- |
| **Salin model** | Model EdgeTX dan konfigurasi yang sama dengan nama lain: misalnya drone kedua dengan pengaturan yang sama. Aslinya tidak berubah. |
| Sebuah profil | Halaman tombol yang siap dihubungkan ke kanal. Mix untuk sayap, pesawat, atau VTOL masih harus dibuat. |
| **Kosong** | Empat stik di empat kanal, tombol belum ditentukan. |

Modul RF dari sebuah model di proyek dipakai kembali. Nomor penerima diatur di transmitter: dengan “Model Match” ELRS, beri setiap wahana nomor sendiri.

**Mengganti nama model.** Sentuh pensil di samping namanya. Model EdgeTX dan konfigurasinya berganti nama bersama-sama; perubahan Anda disimpan dulu.

## Menyimpan atau mengekspor

Tombol **Simpan · Ekspor** menawarkan tiga pilihan. Titik oranye pada tombol ini berarti ada perubahan yang belum disimpan, di tombol maupun di model.

![Menu Simpan · Ekspor](../EN/img/editor_export.jpg)

| Pilihan | Akibat |
| --- | --- |
| **Simpan** (Ctrl+S) | Menulis seluruh set ke proyek. |
| **Ekspor salinan ke…** (Ctrl+Shift+S) | Menulis seluruh set ke transmitter yang tersambung lewat USB, atau ke folder lain. Tempat terakhir ditawarkan; pensil mengganti namanya, tanda silang melupakannya. Proyek tidak berubah. |
| **Cadangan lengkap (.tar.gz)** | Membuat satu berkas berisi seluruh struktur proyek: semua model, suara, gambar, dan skrip. Untuk memulihkannya: **Proyek > Proyek baru > Cadangan lengkap…**. Cadangan dari versi lama, atau cadangan `.etx` dari Companion, tidak berisi seluruh struktur: editor lalu meminta transmitter atau folder yang melengkapinya. |

**Sebelum menulis**, editor:

1. **memeriksa di Internet apakah ia versi terbaru.** Bila ada versi yang lebih baru, ia menawarkan pembaruan lebih dulu: halaman dimuat ulang dan pekerjaan Anda kembali seperti semula, termasuk perubahannya. Tanpa sambungan, ia tetap menulis dan memberitahukannya (“version not checked”);
2. **membandingkan setiap bagian** dengan tujuan dan menampilkan satu baris per bagian: EdgeTX Switcher (sudah terbaru, dipasang, atau diperbarui dari satu versi ke versi lain), konfigurasi, model (dengan bagian yang berubah dan yang dilengkapi EdgeTX Switcher di sana), pengaturan transmitter, berkas yang dipakai (baru, diganti, sama). Bila semuanya sudah sama, tidak ada yang ditulis, dan itu diberitahukan.
3. **membaca pengaturan transmitter** yang dipilih dan memeriksa bahwa EdgeTX Switcher akan berjalan di sana (lihat [Memasang EdgeTX Switcher di transmitter](#memasang-edgetx-switcher-di-transmitter)).

**Aturan penulisan:**

- model di tujuan adalah yang bernama sama. Bila belum ada di sana, editor bertanya apakah model itu **ditambahkan** (model yang sudah ada tidak berubah) atau **menggantikan** model yang Anda pilih: model sebelumnya dan konfigurasinya disimpan di salinan otomatis;
- pengaturan transmitter tidak pernah disalin ke transmitter jenis lain (misalnya dari TX15 ke TX16S): itu diberitahukan, dan pengaturan tujuan tetap;
- **yang menjadi milik satu transmitter selalu tetap di sana**: kalibrasi stik, tegangan baterai, modul internal, dan model terpilih tidak pernah diganti dengan milik transmitter lain. Bila tujuan belum punya `radio.yml`, kalibrasi yang ditulis adalah kalibrasi editor: itu diberitahukan, dan harus diperiksa di transmitter;
- **pengaturan yang menentukan penerbangan ditunjukkan** bila berubah: arming (dan semua yang mengendalikannya), throttle, stik, trim, modul transmitter, special function yang bekerja pada kanal, peringatan saat dinyalakan. Periksa di darat, tanpa baling-baling;
- EdgeTX Switcher memerlukan EdgeTX 2.12 atau lebih baru: di transmitter yang lebih lama tidak ada yang ditulis, dan itu diberitahukan;
- berkas yang dipakai tetapi tidak ditemukan (suara, gambar, skrip, tema) disebutkan sebelum menulis;
- pengaturan transmitter dibandingkan satu per satu. Bila sama dan hanya cara menulis berkasnya yang berbeda (misalnya oleh Companion), tidak ada yang ditulis. Bila tujuan punya pengaturan yang tidak dikenal editor (latar belakang, pengumuman awal yang diubah di transmitter), masing-masing ditampilkan dengan kata-kata, dan Anda memilih: **Ganti dengan pengaturan editor** atau **Pertahankan pengaturan “…”**. Tidak ada yang dipilih lebih dulu: penulisan menunggu pilihan Anda. Perubahan yang dibuat di editor sendiri (bagian Transmitter settings) ditulis tanpa pertanyaan;
- sebelum menulis, berkas yang diganti dimasukkan ke arsip `.zip` di `/SCRIPTS/SWPAGE/BACKUP/` pada tujuan (5 terakhir disimpan);
- berkas yang berubah sejak daftar ditampilkan (oleh transmitter atau Companion) tidak pernah ditimpa: tidak ada yang ditulis, dan penyimpanan harus dimulai lagi;
- setiap berkas dibaca kembali setelah ditulis; bila gagal, semua berkas dikembalikan seperti semula;
- folder yang tidak dikenali sebagai kartu EdgeTX tetap dapat dipakai: ia dianggap sebagai folder akar.

![Konfirmasi penyalinan ke transmitter](../EN/img/editor_copy.jpg)

Lalu keluarkan kartu dan **nyalakan ulang transmitter** atau pilih lagi modelnya.

### Memasang EdgeTX Switcher di transmitter

Editor mengerjakan seluruh pemasangan: tidak ada yang perlu diatur di transmitter. Pertama kali, jendela konfirmasi punya bagian **Di radio**:

![Bagian “Di radio”: layar tombol dan bilah atas](img/install_editor.png)

- **Layar tombol**: satu layar ditambahkan untuk tombol, sesudah layar Anda. Sentuh nomor lain untuk menaruhnya di tempat lain: isi layar Anda tetap, dan layar sesudahnya maju satu nomor.
- **Bilah atas**: penunjuk halaman dan penunjuk AUDIO ON / OFF, yang sudah dicentang, masing-masing memakai satu tempat. Bila tempatnya kurang, jendela menyebutkan berapa yang dibutuhkan dan berapa yang kosong: sentuh satu unsur di bilah untuk menghapusnya, atau hapus centang satu penunjuk. Unsur yang dihapus dicatat di bawah bilah; sentuh untuk mengembalikannya.

**Yang diperbaiki sendiri oleh editor**, dan disebutkan: layar tombol yang salah diatur, special function yang nonaktif, special function yang dimatikan di transmitter, peringatan awal untuk SW1 sampai SW6.

**Yang menghalangi pemasangan** tampil di bawah **Yang harus diperbaiki sebelum pemasangan**, dan tidak ada yang ditulis ke transmitter:

- transmitter lebih lama dari EdgeTX 2.12, atau tidak dikenal EdgeTX Switcher;
- model sudah punya 10 layar, atau tidak punya lagi special function kosong;
- logical switch yang dibutuhkan sebuah tombol sudah diatur lain secara manual.

Dalam hal ini, Anda tetap dapat menyimpan di proyek.

**Di akhir penyalinan**, editor menyebutkan model mana yang harus dipilih di transmitter dan di layar mana tombol Anda berada.

### Bila penulisan terputus

Kabel terlepas, baterai habis, aplikasi ditutup: bila penulisan berhenti di tengah jalan, editor melihatnya saat proyek ini dibuka lagi, atau saat transmitter ini dipilih lagi. Ia menyebutkan berkas yang terkait dan menawarkan **Kembalikan seperti semula**, dari salinan otomatis. Jangan terbang dengan transmitter ini sebelum hal itu selesai.

**Tanpa akses ke folder** (iPhone, iPad, Firefox): editor tidak dapat menulis ke transmitter. Pakai **Cadangan lengkap (.tar.gz)**, lalu salin isinya ke kartu SD.

> ⚠️ Setelah setiap perubahan, coba setiap tombol di transmitter, tanpa baling-baling.

## Model EdgeTX

Berkas model (`/MODELS/*.yml`) berisi pengaturan yang diperlukan EdgeTX Switcher. Editor melengkapinya, pada model yang memakai nama berkas tersebut:

| Pengaturan | Yang ditulis |
| --- | --- |
| Tombol SW1 sampai SW6 | 2POS, tanpa grup, warna dikendalikan skrip (Allow Lua override). |
| Logical switch keluaran | Dibuat bila tidak ada: Sticky, Persistent. |
| Logical switch kunci (`LOCK_TOUCH`) | Dibuat bila tidak ada: Sticky, tidak persisten. |
| Special function | “Run the script swpage” dan “No Touch” selama kunci aktif, bila tidak ada; diaktifkan lagi bila nonaktif. |
| Sensor `FM` (mode terbang) | Ditambahkan bila tidak ada, bila konfirmasi lewat telemetri membacanya dan modulnya ELRS atau Crossfire. |
| Trim yang disebut dalam berkas (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` menu Footer) | Dimatikan dalam mode terbang, agar tidak lagi menggeser stik pada setiap tekanan. Konfirmasi menandainya dengan oranye beserta nama trim. Pada pesawat, glider, atau helikopter, pilihlah panah menu Footer sebagai gantinya. **Trim yang tidak disebut baris mana pun tidak pernah disentuh**: ia tetap untuk terbang. |
| Layar tombol | Ditambahkan bila tidak ada, lalu diatur: Full screen hanya dengan bilah atas, atau App mode dalam mode sentuh. |
| Bilah atas | Penunjuk yang Anda centang saat pemasangan. |
| Peringatan awal | SW1 sampai SW6 tidak lagi diharapkan pada posisi tertentu: EdgeTX Switcher yang memulihkan keadaan tombol. |

**Aturan:**

- hanya pengaturan ini yang berubah; sisa berkas tetap persis seperti adanya;
- pengaturan buatan tangan tidak pernah diubah: logical switch yang dipakai untuk hal lain, misalnya, ditandai dan dibiarkan;
- berkas dibaca kembali setelah perubahan; bila ada keraguan sedikit pun, ia tidak ditulis;
- hanya model dari EdgeTX versi 2.10 sampai 2.12 yang ditulis; yang lain dibiarkan, dengan sebuah pesan.

Pengaturan ini dilakukan pada setiap penyimpanan dan setiap penyalinan, di model dalam set.

Berkas yang ditulis Companion (teks tanpa tanda kutip, pengaturan transmitter lain) dibaca, diubah, dan ditulis secara normal: transmitter membacanya tanpa masalah.

> ⚠️ **Dengan EdgeTX Companion**: menulis salinan lama model ke transmitter menghapus pengaturan ini. Baca dulu radionya di Companion, atau impor ke editor.

## Menghubungkan kendali ke kebutuhan

Bagian **Hubungkan** di halaman Model menampilkan transmitter, apa yang dilakukan tiap kendali, dan kabel di antara keduanya. Anda tidak perlu membuat logical switch sendiri: Anda memilih kendali, lalu apa yang harus dilakukannya; editor menulis logical switch, mix, input, special function, atau timer yang diperlukan. Semuanya pengaturan EdgeTX biasa, terbaca di transmitter dan di Companion.

![Hubungkan: transmitter, pengaturan model, dan kabel di antaranya](../EN/img/editor_wire.jpg)

### Yang ditampilkan

**Halaman.** Halaman **0** berisi kendali transmitter: switch, tombol sesaat, potensiometer, slider, pemilih 6 posisi, trim, dan LED stik. Halaman berikutnya adalah halaman tombol Anda: gambar mendekat ke tombol dan layar, dan hanya pengaturan halaman itu yang tampil. Transmitter yang digambar adalah yang dipilih di editor; kendalinya berada di tempatnya dan bergerak bersama uji. Bila transmitter punya kendali di belakang (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), **tampak belakang** yang lebih kecil menampilkannya di bawah transmitter: kiri dan kanan tertukar di sana, seperti saat transmitter dibalik.

**Kabel.** Setiap pengaturan model punya warna. Kabel kendali utamanya tebal; kabel kendali lain yang diperlukannya, kabel bip, dan kabel LED lebih tipis, masing-masing dengan garis putusnya. Sentuh sebuah pengaturan atau kendali: hanya kabel terkait yang tersisa. **Semua hubungan** menampilkan semuanya.

**Posisi.** Di bawah tiap nama, tanda menyebutkan di posisi mana kendali harus berada: `SB↓ + SF↓` untuk mode kura-kura, `S1 < −90 %` untuk potensiometer. **OFF:** di depan posisi menandai kendali yang mematikan, bukan menyalakan: `OFF: SB− + SF↓` mematikan airmode yang di waktu lain menyala. Bila sebuah pengaturan dipilih, posisi ini juga tampil di transmitter, di samping nama tiap kendali.

**Nilai.** Bila sebuah pengaturan dipilih, **Yang diberikan setiap posisi** menampilkan nilai yang dikirim dalam µs, teks sel tabel status, dan pengumumannya, dengan tombol untuk mendengarkannya. Bila sebuah kendali dipilih, **Peran setiap posisi** menyebutkan apa yang dilakukan tiap posisinya, untuk semua pengaturan yang memakainya. Nilai dihitung oleh mixer model, dengan batas dan arah keluaran: tidak ada yang ditebak dari nama.

**Membisukan pengumuman.** Switch `MUTE` dari konfigurasi punya kartunya sendiri. Kata “kecuali SC−” setelah pengumuman atau bip menyebutkan di posisi mana ia tidak terdengar. Kabel tipis menghubungkannya ke setiap pengaturan yang dibisukannya, dan **Coba** menawarkannya bersama kontrol lain: hasilnya menyebutkan apakah pengumuman diizinkan atau dibisukan.

**Kanal ini untuk.** Nama kanal dapat cocok dengan beberapa fungsi: kanal bernama `OSD` dapat memilih profil OSD atau menyembunyikan OSD. Bila mengirim tiga nilai, ia memilih profil. Bila hanya mengirim dua, editor menampilkan nilainya dan menanyakan apa yang dilakukannya; **Kanal ini untuk** mengubah jawabannya. Jawaban ini disimpan di perangkat ini, untuk model ini.

**Baca** menampilkan semuanya dan tidak mengubah apa pun. **Tulis** memungkinkan Anda menghubungkan dan mengatur.

### Menghubungkan

**Sebelum mulai**, sebutkan jenis wahananya (drone, pesawat, glider, helikopter, mobil, kapal) dan flight controller-nya (Betaflight, INAV, ArduPilot, Rotorflight, atau tidak ada): tombol di kanan **Lembar untuk dicetak…** mengubahnya. Daftar kebutuhan dan teksnya mengikuti. Pilihan ini disimpan di perangkat ini, untuk tiap model. Berkas `RADIO/radio.yml` diperlukan: ia memberi jenis tiap switch.

Tiga cara menghubungkan:

- sentuh sebuah kendali, lalu **Hubungkan … ke…**, dan pilih apa yang harus dilakukannya;
- atau **Kebutuhan lain…**, lalu sentuh salah satu kendali yang diberi garis tepi, yaitu yang cocok; **Pilih dari daftar…** memberi yang sama, halaman demi halaman;
- atau tarik kabel dari kendali ke pengaturan.

Kebutuhan yang ditambahkan dengan **Kebutuhan lain…** tetap terlihat dalam mode Tulis sampai editor ditutup. Ia baru ditulis ke model bila sudah terhubung; jika tidak, ia kembali ke daftar. Yang terakhir dalam daftar, di bawah **Milik Anda**, memakai nama yang Anda berikan.

Kendali yang dilepas pada pengaturan yang sudah punya kendali tidak pernah diterima tanpa pertanyaan: **Keduanya bersama** (keduanya diperlukan), atau yang satu **menggantikan** yang lain.

**Tombol halaman.** Di halamannya, grup tombol dihubungkan seperti switch. Tombol kosong juga dapat dipilih: editor membuat tombolnya, atau grup tombol untuk pilihan dengan beberapa posisi, lalu menghubungkannya. Tombol yang belum mengendalikan apa pun bergaris tepi putus-putus. **Urungkan** mengambil kembali tombol dan hubungannya sekaligus.

**Trim.** Tiap sisi trim adalah tombol sesaat. Trim yang masih mengatur titik netral stiknya memberitahukannya: **Matikan pengaturan titik netralnya** membuatnya dapat dipakai.

### Mengatur

Di bawah transmitter, sebuah kalimat menyebutkan apa yang dilakukan hubungan itu. **Kendali ini memberi:** menyebutkan apakah ia menyalakan atau mematikan, dan membaliknya. Editor mengenalinya dari teks dan pengumuman tabel status, dari nama tombol atau barisnya (“OFF”, “CUT”…), lalu dari nilai yang dikirim. Tergantung kendalinya, Anda memilih posisi yang bekerja, opsi tiap posisi, atau cara menekan (tahan, satu tekanan, tahan satu detik, tekanan lama). Untuk potensiometer, pilih sisi yang bekerja, **Saat diputar ke atas** atau **Saat diputar ke bawah**, lalu batasnya; zona aktif digambar.

**Pengaman.** Hubungan dapat bekerja hanya dengan syarat: throttle rendah atau netral, selama tombol sesaat ditahan, wahana armed atau disarmed, sambungan aktif, switch lain di suatu posisi, atau nilai telemetri di atas atau di bawah suatu angka. Syarat yang paling berguna untuk tiap kebutuhan ditawarkan lebih dulu.

**Suara, getaran, dan LED.** Untuk tiap keadaan pengaturan: 1, 2 atau 3 bip berulang, pengumuman dari kartu SD, suara transmitter, getaran, atau warna LED. Semuanya mengikuti pengaturan: bila kendalinya berubah, mereka ikut berubah; bila hubungannya dihapus, mereka dihapus.

**Coba.** Bingkai **Coba** berisi kendali yang diperlukan pengaturan. Ia menampilkan hasilnya dan, bila tidak terjadi apa-apa, alasannya (“Ditolak: throttle tidak rendah”). Untuk batas throttle atau pemutus motor, ia menampilkan throttle yang benar-benar dikirim di samping posisi stik: stik di 100 %, terkirim 80 %. Ujinya sama dengan di TEST dan di halaman Tombol.

**Di flight controller.** Sebuah baris menyebutkan yang masih harus diatur: mode dan rentang di Betaflight, INAV, atau Rotorflight (“ARM on AUX 1, from 1500 to 2100”), atau parameter ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Ganti kendali** mempertahankan kanal, opsi, syarat, dan suaranya. **Putuskan** menghapus yang ditulis hubungan itu. **Urungkan** mundur satu perubahan demi satu. Tidak ada yang ditulis ke transmitter sebelum **Simpan**.

### Arming

Hubungan **Arming** (atau **Aktifkan motor** untuk wahana tanpa flight controller) mengikuti empat aturan:

- arming terjadi saat switch digerakkan, bila semua syarat terpenuhi pada saat itu;
- arming tidak pernah terjadi sendiri saat throttle turun;
- arming tidak terjadi bila transmitter dinyalakan dengan switch sudah di posisi arming;
- mengembalikan switch selalu melakukan disarm, seketika, tanpa syarat apa pun.

Aturan ini diperiksa dengan firmware EdgeTX 2.12.5. Flight controller tetap memakai pengamannya sendiri.

### Pengaturan yang sudah ada di model

Kanal yang diatur dengan tangan, di transmitter atau di Companion, diatur di sini seperti yang lain: kendali, posisi, batas, syarat, nilai yang dikirim, nama, bip, suara, dan LED. **Hanya yang Anda ubah yang dimodifikasi**, di tempat ia tertulis; sisa model seluruhnya tetap seperti adanya. Logical switch yang juga dipakai di tempat lain tidak disentuh: editor membuat salinannya.

Untuk arming buatan tangan, editor mencobanya dan menunjukkan keadaan ketika arming akan terjadi tanpa gerakan yang diharapkan. **Perbaiki hal-hal ini…** menulisnya menurut keempat aturan di atas, dengan nilai yang sama, nama yang sama, bip yang sama, dan jeda yang sama, setelah menampilkan keadaan sebelum dan sesudah. **Beri nama setiap posisi…** melakukan hal yang sama untuk switch yang dikirim langsung ke kanal, seperti mode terbang.

Tombol yang mengatur global variable, misalnya batas throttle, menampilkan nilai yang diberikan masing-masing, dan dapat diubah di tempat. Mix sayap, kurva, dan mode terbang tetap di bagian lain halaman Model. **Lihat yang ditulis editor**, atau **Lihat baris pengaturan ini**, menuju ke tiap pengaturan.

### Skrip Lua pada model

Model dapat menjalankan skrip Lua lain selain skrip EdgeTX Switcher, buatan Anda atau orang lain: dari special function **Lua script** (`/SCRIPTS/FUNCTIONS/`), atau sebagai skrip mix (`/SCRIPTS/MIXES/`). Editor membaca berkasnya di set atau di proyek, dan mencobanya di latar belakang: setiap kendali transmitter digerakkan, sendirian lalu bersama kendali lain, dan editor mencatat apa yang diucapkan atau dilakukan skrip.

- **Di kartu sebuah pengaturan**, satu baris memberi pengumuman tiap posisi: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. Tabel **Yang diberikan setiap posisi** memungkinkan Anda mendengarnya.
- **Pada sebuah kendali**, **Peran setiap posisi** menyebutkan skrip yang memakainya, apa yang diucapkannya, dan apa yang dicegah kendali ini untuk diucapkan.
- **Skrip Lua pada model**, lebih bawah, mendaftar skrip beserta special function-nya, dan apa yang salah: berkas tidak ada, kesalahan dan nomor baris, skrip yang tidak pernah selesai, atau kelebihan satu skrip (transmitter menjalankan paling banyak sembilan, termasuk skrip mix dan LED).
- Yang dilakukan skrip dengan pengukuran telemetri, waktu, atau nilai hasil hitungan tidak dirinci: nama dari yang dibacanya diberikan.

Skrip ini bagian dari set: mereka disimpan dan disalin bersama model, seperti suara yang disebutnya dan berkas yang dibukanya. Di bagian **TEST**, mereka berjalan dan pengumumannya terdengar.

Widget dan alat (menu **SYS**) tidak mengendalikan apa pun di model: mereka tidak ditampilkan di sini. Skrip yang hanya diberikan dalam bentuk terkompilasi (`.luac`) tidak dapat dibaca.

### Lembar untuk dicetak

**Lembar untuk dicetak…** menempatkan semua hubungan pada satu atau beberapa lembar A4 mendatar, tanpa transmitter: sederet kendali, apa yang dilakukannya, nilai yang dikirim, bip, dan suaranya; lalu tiap halaman tombol dengan teks tombolnya. Setiap hubungan punya nomor di kedua ujungnya.

![Lembar berwarna: kendali di tengah, yang dilakukannya di atas dan di bawah](../EN/img/editor_wire_print.jpg)

Pilih halamannya, lalu **Warna** atau **Skala abu-abu**. Dalam abu-abu, hubungan dibedakan oleh gelap terangnya, tebalnya, garis putusnya, dan garis berongga. **Cetak** membuka pencetakan perangkat; **Simpan sebagai PDF** menempatkan semua lembar dalam satu berkas PDF vektor: tajam pada ukuran apa pun, dengan teks yang dapat dicari dan disalin.

### Mengatur flight controller

Bagian **Flight controller** di halaman Model memberi pengaturan yang harus dimasukkan di Betaflight, INAV, ArduPilot, atau Rotorflight: penerima dan urutan kanal, setiap mode dengan kanalnya (CH dan AUX) dan rentangnya, profil, lalu yang hanya diatur di transmitter. Semuanya dibaca dari model.

![Flight controller: mode Betaflight, kanalnya, dan rentangnya](../EN/img/editor_fc.jpg)

Pada setiap batang, zona berwarna adalah rentang yang harus dimasukkan dan garis hitam adalah nilai yang dikirim transmitter. **Untuk diperiksa** menunjukkan yang bisa bermasalah: dua nilai terlalu dekat, satu mode dikendalikan dua kanal, posisi yang tidak cocok dengan mode mana pun.

Halaman ini hanya untuk dibaca: tidak mengubah apa pun. **Ubah** memilih wahana dan flight controller; **Lembar untuk dicetak…** menempatkan pengaturan ini di lembar A4.

## Menghubungkan tombol ke kanal

Tombol mengendalikan logical switch atau global variable; agar bekerja pada drone, keluaran ini harus keluar lewat sebuah **kanal**. Editor menampilkan hubungan ini dan menulisnya, tanpa lewat Companion.

**Di tombol.** Di EDIT, di bawah “Yang dikendalikan tombol”, baris **Kanal** memberi kanal yang dikendalikan dan nilai yang dikirim (misalnya “CH9: 1500 µs”), atau “Tidak bekerja pada apa pun di model” berwarna oranye. **Hubungkan…** memilih kanal dan nilai tiap keadaan; **Ubah…** mengubah atau menghapusnya (**Lepas hubungan**).

**Semua sekaligus.** **Hubungkan otomatis…** menawarkan kanal kosong untuk tiap kendali yang belum bekerja pada apa pun. Anda mengubah kanal atau memilih “jangan hubungkan”, lalu mengonfirmasi. Tombol ini ditawarkan setelah profil dibuat, di panel pemeriksaan halaman Tombol, dan di bagian **Tombol dan kanal** pada model (dalam Tulis).

- Kanal yang ditawarkan kosong dan dikirim modul, mulai dari CH6. **CH5 (AUX1) tidak pernah ditawarkan**: itu kanal arming pada ELRS dan sebagian besar flight controller.
- Sebuah grup pilihan memakai satu kanal, dengan satu nilai per tombol: −100, 0 dan 100 % untuk tiga tombol.
- Trim stik tidak bekerja pada kanal ini.
- Kanal yang diatur dengan tangan secara lain (pembatas throttle, misalnya) dijelaskan, tidak pernah diubah: **Lihat kanal** menuju ke sana.
- Hubungan menunggu di editor; **Simpan** menulisnya bersama seluruh set.

Bagian **Tombol dan kanal** pada model mendaftar tiap kendali, halaman demi halaman, dengan kanalnya, nilainya dalam µs, dan pengaruh lainnya (special function, mode terbang). Nilai dihitung dengan mixer transmitter, saat stik di bawah, di tengah, dan di atas.

**Rentang untuk flight controller.** Di bagian bawah, sebuah tabel memberi, untuk tiap kanal mulai AUX1, rentang yang harus dimasukkan untuk tiap keadaan di tab Modes Betaflight atau INAV. Tabel itu menunjukkan dua keadaan yang terlalu berdekatan, serta batas ELRS: CH5 mengirim 2 posisi; CH6 sampai CH11 mengirim 6 dalam mode Hybrid dan 64 atau lebih dalam mode Wide.

![Tombol dan kanal: tiap kendali, kanalnya, dan rentangnya](../EN/img/editor_links.jpg)

## Pemeriksaan di darat

Bagian **Pemeriksaan di darat** pada model adalah lembar untuk dicentang, dibuat dari model itu sendiri: stik dan trim, arming (cara melakukannya, apa yang melakukan disarm, apakah arming mungkin dengan throttle naik), switch dan potensiometer, tiap tombol EdgeTX Switcher, kanal lain, hilangnya sinyal. Setiap baris memberi nilai yang diharapkan dalam µs.

1. Lepas baling-baling dan buka monitor kanal di transmitter, atau tab **Receiver** di Betaflight.
2. Lakukan yang disebutkan baris itu dan bandingkan; centang bila cocok.
3. **Cetak** memberi lembar itu di kertas.

Centangnya disimpan untuk model ini, di perangkat ini. **Bila sebuah pengaturan berubah, hanya baris terkait yang harus diulang**: centangnya hilang dan berubah oranye. Panel pemeriksaan mengingatkan sejauh mana Anda sampai. Bila ada perubahan yang belum disimpan, lembar itu memberitahukannya: transmitter belum memiliki pengaturan tersebut.

> ⚠️ Lembar ini membantu agar tidak ada yang terlupa; ia tidak menggantikan uji sungguhan di transmitter dan drone.

![Lembar pemeriksaan di darat](../EN/img/editor_ground.jpg)

## Membaca model EdgeTX secara utuh

Tombol **Model** pada bilah atas membuka halaman **Model**: semua pengaturan model EdgeTX dengan kata-kata sederhana, dan pengaturan transmitter. Di halaman ini, tombol yang sama bernama **Tombol**: ia mengembalikan konfigurasi tombol seperti semula (Esc juga); model yang terbuka dan perubahannya yang menunggu tetap di sana.

![Halaman Model: kanal CH5 dan yang mengendalikannya](../EN/img/editor_model.jpg)

**Model yang ditampilkan** adalah model dalam set: model EdgeTX yang memakai nama konfigurasi, di proyek. Nama dan berkasnya tampil di bilah atas (di komputer) dan di panel pemeriksaan. Ia ditampilkan **seperti yang akan ditulis penyimpanan**: yang ditambahkan EdgeTX Switcher untuk tombol Anda (logical switch, skrip, layar widget…) sudah ada di sana, dengan tanda “EdgeTX Switcher”. Berkas `RADIO/radio.yml` dalam set memberi jenis tiap switch (2 atau 3 posisi, sesaat) dan nama potensiometer. Untuk membuka model lain, atau mengimpor model dari transmitter, pakai **Proyek** pada bilah atas: menunya sama dengan di halaman Tombol.

**Tombol pada bilah atas**, terlihat bahkan di bagian bawah halaman:

- **Tulis / Baca**, tepat setelah nama model, sebuah tombol dengan dua sisi; tombol lainnya berurutan sama seperti di halaman Tombol. Mode yang berlaku dipendekkan menjadi huruf awalnya: **R** di atas hijau pada Baca, **W** berkedip merah pada Tulis. Sisi lainnya memuat nama lengkap mode yang dipilih dengan klik. Di ponsel, hanya kedua huruf awal yang tampil. Dalam **Baca**, tidak ada yang dapat diubah; **Tulis** memungkinkan Anda mengubah logical switch, mix, input, output, kurva, mode terbang, global variable, special function, layar, timer, pengaturan model, modul, sensor, dan pengaturan transmitter (lihat di bawah);
- **Urungkan** dan **Ulangi**: sama dengan di halaman Tombol (lihat [Membatalkan perubahan](#membatalkan-perubahan));
- **pemeriksaan**: centang hijau bila semuanya beres, jika tidak jumlah butir yang harus diperiksa. Tipnya merangkum; klik membuka rinciannya: butir yang harus diperiksa (masing-masing menuju bagiannya), berkas dan proyek, perubahan yang menunggu, **pengaturan yang menentukan penerbangan** (mode stik, throttle, arming, modul, failsafe, peringatan throttle), ruang terpakai, dan hasil pemeriksaan format.

**Bagian-bagian** di kiri diurutkan menurut tema, masing-masing dengan piktogramnya; bagian yang tampil berlatar oranye. Di ponsel atau di jendela sempit, mereka membentuk pita piktogram yang dapat digulir, dan hanya bagian yang tampil yang memuat namanya.

| Tema | Bagian | Isi |
| --- | --- | --- |
| Mencoba | TEST | Model yang dihitung seperti di transmitter, secara langsung (lihat di bawah). |
| | Ground check | Lembar untuk dicentang sebelum terbang (lihat [di atas](#pemeriksaan-di-darat)). |
| Kendali | Hubungkan | Kendali transmitter yang dihubungkan ke kebutuhan, tanpa mengurus logical switch (lihat [di atas](#menghubungkan-kendali-ke-kebutuhan)). |
| | Tombol dan kanal | Yang dikirim tiap tombol EdgeTX Switcher, dan rentang untuk flight controller (lihat [di atas](#menghubungkan-tombol-ke-kanal)). |
| | Physical switches | Jenis dan posisi awal tiap switch; tiap potensiometer dengan nama di transmitter (S1 dan S2 pada TX15), jenisnya dan yang memakainya; tiap trim dan pengaturannya di tiap mode terbang. |
| | Sakelar logis | Masing-masing dalam satu kalimat, dengan syaratnya (AND, durasi, jeda, persisten) dan daftar yang memakainya. |
| Pencampuran | Inputs | Dari mana tiap input berasal. |
| | Channels | Tiap kanal dengan baris mixnya menurut urutan transmitter. Di bawah tiap baris, yang mengendalikannya: logical switch, input, global variable, sampai switch fisik. Contoh: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Batas, titik tengah, dan pembalikan tiap kanal. |
| Saat terbang | Flight modes | Switch tiap mode dan pengaturan tiap trim (mati, sendiri, atau dari mode lain, nilainya). |
| | Variables (GV) | Nilai tiap global variable di tiap mode terbang. |
| | Functions (SF) | Yang dilakukan tiap special function dan yang memicunya. |
| Pengaturan | Screens | Tampilan utama model: tata letak, widget, dan yang ditampilkan EdgeTX di sekelilingnya (bilah atas, mode terbang, slider S1 / S2, trim). |
| | Pengaturan model | Timer, kurva, modul, sensor, dan pengaturan model. |
| | Transmitter settings | Pengaturan bersama untuk semua model, dengan tema layarnya. |
| Berkas | Whole file | Isi lengkap berkas, seperti tertulis, dengan penyaring. |
| | File check | Hasil pemeriksaan. |

Nomornya sama dengan di transmitter dan di Companion: L1 adalah logical switch pertama, CH1 kanal pertama, GV1 global variable pertama, SF1 special function pertama, I1 input pertama, FM0 mode terbang bawaan. Rujukan berwarna biru (misalnya **L9**) menuju ke butirnya.

**Satu perubahan setiap kali.** Formulir yang terbuka (mix, tema, timer…) diakhiri dengan **Konfirmasi** atau **Batal**. Sampai saat itu, bagian lain diredupkan dan tidak ada hal lain yang dapat dilakukan: bila Anda klik di tempat lain, pesan di bagian atas halaman menyebutkan yang sedang diubah dan menawarkan **Konfirmasi** dan **Batal**. Bila ada nilai yang harus diperbaiki, pesan itu memberitahukannya.

![Formulir terbuka: pesan yang meminta konfirmasi atau pembatalan](../EN/img/editor_model_wait.jpg)

### TEST

Bagian **TEST** menghitung model seperti transmitter, setiap 10 ms: gerakkan stik (dengan slidernya atau dengan menggeser gambarnya: yang satu mengikuti yang lain) dan potensiometer S1 dan S2 (klik ganda untuk menengahkan), switch (SA sampai SF menurut jenisnya, SF sesaat), dan trim. Anda melihat secara langsung tiap kanal (dalam % dan µs), layar EdgeTX Switcher, mode terbang, logical switch yang menyala, dan global variable.

**Transmitter yang sama dengan di halaman Tombol.** Switch **Footer**, **Audio**, **Armed** dan **[Transmitter](#transmitter-sungguhan)** serta pengeras suara **[Bunyi bip](#bunyi-bip)** sama dengan di halaman Tombol, dan apa pun yang Anda lakukan di satu halaman tampil di halaman lainnya, termasuk pengumuman. Pengaturan yang diubah di satu sisi langsung berlaku di sisi lain, tanpa menghentikan uji. **Semua ke tengah** mengembalikan stik ke tengah; **Atur ulang** memulai lagi seperti saat model dinyalakan (logical switch persisten dalam keadaan tersimpan, tombol dalam keadaan awal), di kedua halaman.

**Switch sesaat dan trim.** SF dan dua tombol tiap trim (− dan +) bekerja selama Anda menekannya. **Gembok** di sampingnya menahannya tetap tertekan, untuk mencoba beberapa kendali bersama; **Lepaskan semua** melepaskan semuanya. Menampilkan menu Footer menutup gembok switch yang memanggilnya. Trim dinamai menurut tempatnya di transmitter (T1 kanan mendatar, T2 kanan tegak, T3 kiri tegak, T4 kiri mendatar) dan menurut stiknya. Mereka digambar di tempatnya: T3 dan T2 di antara kedua stik, T4 dan T1 di bawah. Nilainya, atau “off”, tampil di antara kedua tombol; tombol yang ditahan berulang seperti di transmitter, dan trim yang dipilih di `PAGE_PREV` / `PAGE_NEXT` mengganti halaman.

**Tombol SW1 sampai SW6** bekerja lewat halaman EdgeTX Switcher, seperti di transmitter. Kotak **EdgeTX Switcher** menampilkan halaman saat ini (◀ ▶ untuk mengganti halaman) dan keenam tombolnya; satu tekanan melakukan yang dilakukan skrip: grup RADIO atau EXCLUSIVE, tombol sesaat, logical switch Sticky yang dibalik, global variable yang ditulis (nilai aktif atau tidak aktif), halaman yang diganti oleh variabel penghitung, tombol yang diblokir selama transmitter armed (kunci). Perilaku ini diperiksa terhadap firmware yang dikompilasi dari sumbernya (3360 keadaan dengan panggilan skrip). Tanpa konfigurasi model ini, SW1 sampai SW6 digerakkan langsung, dan alat memberitahukannya.

**Skrip Lua** milik model dan transmitter berjalan 20 kali per detik, seperti di transmitter: skrip [LED stik](#stik-dan-led-nya), special function, dan mix. Pengumumannya terdengar, dan yang diubahnya (logical switch, global variable, keluaran mix) berpengaruh pada uji. Skrip yang tidak ada atau rusak disebutkan di bawah kendali.

![TEST: model armed, kanal, layar, dan logical switch secara langsung](../EN/img/editor_model_test.jpg)

Perhitungan ini adalah perhitungan firmware EdgeTX 2.12: ia dibandingkan, keadaan demi keadaan, dengan firmware yang dikompilasi dari sumbernya, pada model uji yang memakai setiap fungsi (logical switch, mode terbang dengan peralihan halus, global variable, input, kurva, baris mix, jeda dan perlambatan, output, fungsi Override dan Adjust GV, timer, bip, grup tombol, swashplate helikopter). Yang diperoleh skrip Lua dari transmitter dibandingkan dengan cara yang sama: setiap sumber, setiap posisi, deskripsi lengkap dua model, 209 panggilan dan 69 pengumuman. Telemetri dan trainer tidak disimulasikan (nilai 0, switch mati), kecuali yang Anda minta di **Telemetri simulasi**; alat memberitahukannya bila model memakainya. Sebelum terbang, selalu periksa di darat, tanpa baling-baling, di radionya sendiri.

### Menyunting logical switch

Dalam mode **Tulis** (tombol pada bilah atas), Anda dapat mengubah, menambah, atau menghapus logical switch model. Tidak ada yang ditulis sampai Anda mengonfirmasi penyimpanan.

![Mode Tulis: L16 diubah dan menunggu, L9 sedang disunting](../EN/img/editor_model_edit.jpg)

- **Ubah** membuka logical switch dengan kata-kata sederhana: jenisnya (nilai dibandingkan dengan ambang, dua nilai dibandingkan, dua syarat digabung, pengunci Sticky, pulsa Edge, pengedip Timer, perubahan nilai), lalu bagiannya dengan istilah transmitter (sumber, perbandingan, nilai, switch, waktu), “dan hanya jika”, jeda, durasi, dan, untuk pengunci, Persistent. Kalimat hasilnya tampil saat Anda mengetik. **Konfirmasi** hanya mungkin bila semuanya lengkap dan dalam rentang transmitter (ambang dari −100 sampai 100 %, dari −150 sampai 150 % untuk kanal; waktu yang ditawarkan adalah yang dapat disimpan transmitter: per 0.1 s sampai 2 s, lalu per 0.5 s sampai 60 s, lalu per 1 s sampai 175 s).
- **Hapus** menghapus logical switch; bila dipakai di tempat lain (kanal, logical switch lain, special function), pemakaiannya disebutkan sebelum Anda mengonfirmasi.
- **+ Tambah sakelar logis** membuat satu pada nomor kosong.
- Perubahan yang dikonfirmasi **menunggu**: logical switch ditandai “diubah”, “new” atau “dihapus”, dan setiap bagian (Channels, TEST…) sudah memakainya, begitu juga halaman Tombol. **Kembali ke asli** mengembalikan logical switch seperti di berkas; **Buang semuanya** menghapus semua perubahan yang menunggu pada model dan transmitter (**Urungkan**, di atas, mengembalikannya).
- Logical switch yang dikendalikan EdgeTX Switcher (pengunci tanpa pemicu) ditandai **Lua**: mengubahnya mengubah cara kerja tombol Anda. Logical switch yang memakai telemetri untuk saat ini diubah di Companion atau di transmitter.

Perubahan menunggu di editor, dengan pengingat “belum disimpan”. **Lihat** menampilkan masing-masing sebelum dan sesudah, dalam kalimat, dengan yang memakainya. **Simpan** (atau Ctrl+S, atau menu **Simpan · Ekspor**) menulisnya bersama seluruh set, seperti untuk tombol; **Ekspor salinan ke…** menulisnya bersama set ke transmitter atau salinan lain. Versi model sebelum dan sesudah setiap penulisan disimpan di perangkat ini: menu **Proyek**, **Riwayat**.

Sebelum apa pun disimpan, berkas yang berubah diperiksa: format EdgeTX transmitter dipatuhi, berkas yang dibaca kembali identik, tiap logical switch yang diubah terbaca seperti yang diminta, tidak ada pengaturan lain yang berubah. Penulisan ini diperiksa dengan firmware EdgeTX 2.12.5 yang dikompilasi dari sumbernya: 2850 perubahan (logical switch, mix, input, output, kurva, mode terbang, global variable, special function) yang mencakup setiap pilihan yang ditawarkan, masing-masing dibaca dan ditulis kembali oleh firmware dengan identik sampai ke bita. Sebelum terbang, periksa di darat pada transmitter, tanpa baling-baling.

### Menyunting mix, input, output, dan kurva

Dalam mode **Tulis** (model EdgeTX 2.12):

![Menyunting baris mix CH1](../EN/img/editor_model_mix.jpg)

- **Kanal**: tiap baris mix punya **Ubah**, **Hapus**, **↑** dan **↓** (urutan dalam kanal); tiap kanal punya **+ Tambah mix**, dan **+ Tambah mix** di atas menambah baris pada kanal pilihan Anda. Formulirnya mengikuti pengaturan transmitter: kanal, operasi (tambah, kali, ganti), sumber (dengan pembalikan), bobot dan offset (nilai atau global variable), kurva (diferensial, expo, fungsi atau kurva), switch, mode aktif, trim, jeda, perlambatan, peringatan, dan nama;
- **Masukan**: tombol yang sama untuk baris tiap input, **+ Masukan baru**; formulirnya menambahkan nama input, sisi (keduanya, positif atau negatif) dan trim (tidak ada, milik stik, atau yang lain);
- **Keluaran**: **Ubah** pada tiap kanal, atau **Atur kanal lain…**: nama, minimum, maksimum, subtrim, titik tengah PPM (µs), subtrim simetris, dibalik. Batasnya mengikuti pengaturan “Batas diperluas” model (100 % atau 150 %);
- **Pengaturan model**: **Ubah** pada tiap kurva, atau **+ Kurva baru** (awalnya garis lurus dengan 5 titik): nama, titik berjarak sama atau bebas, jumlah titik (2 sampai 17), halus, nilai tiap titik dan, untuk titik bebas, posisinya. Kurva digambar saat Anda mengetik. Semua kurva berbagi paling banyak 512 titik, seperti di transmitter.

Hanya nilai lengkap dalam rentang transmitter yang diterima (jika tidak, “Perlu dilengkapi: …”). Kanal, input, output, atau kurva yang diubah ditandai “diubah”; **Kembali ke asli** mengembalikannya seperti di berkas. Perubahan menunggu di samping, seperti untuk logical switch: TEST langsung memakainya, dan **Lihat** menampilkannya sebelum dan sesudah.

Mix, input, output, dan kurva pada model EdgeTX 2.10 atau 2.11 tetap hanya dapat dibaca (hal ini diberitahukan).

### Menyunting mode terbang dan global variable

Dalam mode **Tulis** (model EdgeTX 2.12):

- **Mode terbang**: **Ubah** pada tiap mode, **Hapus** (kecuali FM0), atau **+ Tambah mode terbang**. Formulirnya mengikuti pengaturan transmitter: nama, switch (FM0, mode bawaan, tidak punya; tanpa switch, mode lain tidak pernah aktif), fade masuk dan fade keluar (0 sampai 25 s), dan untuk tiap trim: mati, dipakai sebagai switch 3 posisi, trim milik mode itu sendiri (dengan nilainya), atau trim mode lain, dengan atau tanpa offset sendiri. Menghapus mode juga menghapus nilai global variable miliknya;
- **Variabel global**: **Ubah** pada tiap variabel, atau **Atur variabel lain…**: nama (3 karakter), satuan (tidak ada atau %), ketelitian (1 atau 0.1), minimum, maksimum, nilai ditampilkan di transmitter saat berubah, dan nilai di tiap mode terbang: nilai sendiri antara minimum dan maksimum, atau “= FMn”, nilai mode lain.

Seperti bagian lain, perubahan menunggu di samping, TEST langsung memakainya, dan **Lihat** menampilkannya sebelum dan sesudah.

### Menyunting special function

Dalam mode **Tulis** (model EdgeTX 2.12), bagian **Fungsi (SF)** menawarkan **Ubah** dan **Hapus** pada tiap fungsi, dan **+ Tambah fungsi khusus** (pada nomor kosong pertama). Formulirnya mengikuti pengaturan transmitter:

- **pemicu** (switch, logical switch, mode terbang, ON, One; dengan pembalikan). Transmitter tidak menyimpan fungsi tanpa pemicu, jadi pemicu wajib ada;
- **fungsi**: semua yang ditawarkan transmitter dalam sebuah model (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), dengan kalimat yang menyebutkan kerjanya;
- **parameternya**, dengan rentang transmitter: kanal dan nilai, timer dan durasi, global variable dengan caranya (nilai tetap, nilai sumber, nilai mentah, variabel lain, tambah / kurang), sumber, suara, berkas atau skrip (1 sampai 8 karakter), modul, function switch dan durasi, layar, selang waktu;
- **pengulangan** untuk fungsi yang memilikinya (sekali, sekali kecuali saat dinyalakan, setiap 1 sampai 60 s; terus-menerus atau sekali untuk skrip);
- **Enabled**: tanpa centang, fungsi tetap ada di model tetapi tidak bekerja.

Fungsi yang dijaga EdgeTX Switcher sendiri (skrip halamannya dan kunci sentuh) tidak diubah di sini: pengaturannya ada di halaman Tombol. Fungsi Adjust GV atau Override yang diubah langsung berlaku di TEST. Penulisan special function diperiksa terhadap firmware EdgeTX 2.12.5 yang dikompilasi dari sumbernya: 400 perubahan, setiap jenis dan setiap parameter pada batasnya, dibaca dan ditulis kembali secara identik oleh firmware.

### Switch dan potensiometer: posisi awal dan nama

Dalam **Tulis**, bagian **Sakelar fisik** memungkinkan Anda memilih, untuk tiap switch yang bukan sesaat, **posisi yang diharapkan saat dinyalakan**: transmitter memperingatkan bila switch tidak berada di sana saat dinyalakan. Anda juga dapat memberi **nama** 3 karakter untuk tiap switch dan potensiometer; transmitter menampilkannya di mana-mana, untuk semua model. Jenis switch (2 atau 3 posisi, sesaat) diatur di transmitter, karena tergantung pada komponen yang terpasang.

### Layar: ruang untuk widget EdgeTX Switcher

Widget EdgeTX Switcher memerlukan seluruh layar: tata letak **Full screen** (`1 x 1`) hanya dengan bilah atas, atau **App mode** (mode sentuh). Bila mode terbang, slider S1 / S2, atau trim ditampilkan di layarnya, zonanya mengecil dan transmitter menampilkan “Layar ini perlu diatur”.

- Pada tiap penyimpanan dan tiap penyalinan, editor membetulkan layar ini: App mode bila mode sentuh diatur (`TOUCH = ON`), jika tidak Full screen hanya dengan bilah atas; layar yang sudah dalam App mode dipertahankan. Bila model tidak punya layar untuk tombol, layar itu ditambahkan (lihat [Memasang EdgeTX Switcher di transmitter](#memasang-edgetx-switcher-di-transmitter)). Firmware menulis kembali hasil ini secara identik.
- Di bagian **Layar**, tiap layar menampilkan pengaturannya. Layar widget tampil di sana seperti yang akan ditulis penyimpanan; dalam mode **Tulis**, **Aktifkan mode sentuh (App mode)** dan **Keluar dari mode sentuh (1 x 1)** mengubah layar model sekaligus pengaturan `TOUCH` pada tombol. Untuk layar lain, centang atau hapus centang bilah atas, mode terbang, slider S1 / S2, trim, dan cermin: diatur layar demi layar, seperti di Companion.

### Menyunting timer, pengaturan model, modul, dan sensor

Bagian **Pengaturan model** menampilkan, dalam mode **Tulis**, tombol **Ubah** pada tiap kartu:

| Kartu | Yang diatur |
| --- | --- |
| **Gambar model** | gambar dari `/IMAGES`, atau foto dari perangkat, dipotong menjadi 192 × 114 titik dan disimpan bersama set. Transmitter menampilkannya di daftar model. |
| **Timer 1–3** | mode (berjalan, throttle di atas idle, sebanding dengan throttle, mulai pada aktivasi pertama…), switch, durasi (`m:ss`; `0:00` = stopwatch), arah yang ditampilkan, bip tiap menit, hitung mundur (senyap, bip, suara, dengan getaran) dan awalnya (5 sampai 30 s), simpan nilai, nama. **Hapus** menghentikan timer. |
| **Pengaturan model** | batas dan trim diperluas, tampilan dan langkah trim, trim throttle hanya saat idle, throttle dibalik, peringatan throttle (dan posisinya), peringatan telemetri, peringatan potensiometer, penyaring getaran sinyal. |
| **Trainer (model)** | mode (guru, murid, colokan trainer, Bluetooth, modul eksternal…), kanal pertama, jumlah kanal. |
| **Peringatan sinyal lemah** | tingkat peringatan rendah dan kritis (yang kritis harus lebih rendah). |
| **Modul internal / Modul eksternal** | kanal pertama, jumlah kanal (tidak pernah melewati CH32), arming lewat kanal 5 (CH5) atau lewat switch untuk modul CRSF / ELRS. **Failsafe**: ditawarkan hanya untuk modul yang failsafe-nya dikirim transmitter (FrSky, FlySky, modul multiprotokol), dengan satu baris per kanal untuk posisi yang dipilih. **Dengan ELRS atau Crossfire, failsafe tidak diatur di transmitter**: diatur di receiver dan di flight controller (Betaflight). Jenis modul dipilih di transmitter. |
| **Sensor telemetri** | nama (4 karakter), desimal, dicatat di log, nilai disimpan saat dimatikan, penyaring, offset otomatis, hanya nilai positif. **Hapus** menghapus sensor yang sudah tidak ada; transmitter menemukannya lagi pada pencarian berikutnya bila masih ada. |

Hanya nilai yang dapat disimpan transmitter yang diterima; nilai yang mustahil disebutkan dan **Konfirmasi** tetap abu-abu. Seperti perubahan lain, mereka menunggu di editor, TEST memakainya, **Lihat** menampilkannya sebelum dan sesudah (hanya nilai yang berubah), dan **Simpan** menulisnya bersama set. Di berkas, hanya baris nilai yang diubah yang berubah.

> ⚠️ Setelah mengubah arming atau failsafe, lakukan pemeriksaan di darat, tanpa baling-baling.

### Pengaturan transmitter

Bagian **Transmitter settings** menampilkan pengaturan transmitter itu sendiri (`RADIO/radio.yml`), yang berlaku untuk semua model, dan radionya (jenis, versi EdgeTX, mode stik, tema, model terpilih). Dalam mode **Tulis**:

- **Tema layar**: warna dan gambar latar transmitter. Pilih tema dari proyek (folder `THEMES`), atau **Buat tema dari foto…**: berkas dari perangkat atau gambar dari proyek, untuk ditempatkan dan diperbesar sesuai ukuran layar, dengan nama dan warna dari tema yang ada. Tema baru ditulis bersama set;
- **General transmitter settings**: suara (bip, volume utama, volume bip, pengumuman, vario, dan musik, panjang bip), getaran (mode, kekuatan, panjang), saat dinyalakan dan bahasa (tanpa pengumuman saat dinyalakan, tanpa getaran saat dinyalakan dan dimatikan, bahasa pengumuman), layar (lampu latar, layar mati setelah beberapa detik), peringatan dan baterai (tingkat baterai, peringatan tidak aktif, “suara mati”, peringatan sinyal dan trainer saat dimatikan, baterai jam), lainnya (zona waktu, satuan imperial, ID pemilik);
- **Trainer (transmitter)**: untuk tiap stik guru, kanal murid yang mengendalikannya, kerjanya (mati, menambah, mengganti), dan bobotnya.

![Memilih atau membuat tema layar](../EN/img/editor_theme.jpg)

Mode stik dan kalibrasi diatur di transmitter. Kalibrasi sebuah transmitter tidak pernah diganti. Pengaturan yang diubah ditulis bersama set ke `RADIO/radio.yml`, dengan checksum yang dihitung ulang: transmitter menerima berkas itu saat dinyalakan.

**Diperiksa dengan firmware.** 2300 perubahan pengaturan ini, termasuk posisi awal, nama, dan gambar (timer, pengaturan model, trainer, peringatan, modul, failsafe, sensor, pengaturan transmitter dan trainer transmitter, setiap nilai pada batasnya), dibaca dan ditulis kembali oleh EdgeTX 2.12.5 yang dikompilasi dari sumbernya: berkasnya identik sampai ke bita.

**Pemeriksaan:**

- berkas dibandingkan, pengaturan demi pengaturan, dengan format EdgeTX transmitter (versi 2.10, 2.11 dan 2.12, semua transmitter); hasilnya tampil di panel tombol pemeriksaan;
- berkas dibaca lalu ditulis kembali dengan aturan transmitter: hasilnya harus identik sampai ke bita;
- checksum `RADIO/radio.yml` dihitung ulang;
- catatan berguna ditampilkan: logical switch yang dipakai tetapi tidak ada, logical switch yang memakai logical switch lain yang dihitung setelahnya (pengaruhnya datang satu siklus kemudian, beberapa milidetik).

Untuk versi EdgeTX lain, isinya ditampilkan tanpa pemeriksaan format, dan hal ini diberitahukan.

## Profil siap pakai

Profil ditawarkan di **Proyek baru**, di **Model baru**, dan bila sebuah model belum punya konfigurasi. Ada 15: quad Betaflight, tinywhoop, cinewhoop, jarak jauh GPS, pesawat dan sayap terbang INAV, drone ArduPilot (6 mode terbang), pesawat RC klasik, glider, helikopter, mobil, perahu, crawler, drone kamera, dan satu profil kosong.

![Profil](../EN/img/editor_profiles.jpg)

Ada satu pertanyaan: kanal arming untuk penguncian, dan arahnya. Halaman dan tombol kemudian dibuat:

- setiap **grup pilihan** (misalnya ANGLE, HORIZON, ACRO) mengendalikan **global variable**, dengan satu nilai per tombol;
- setiap **tombol tunggal** (misalnya BEEPER) mengendalikan **logical switch**;
- nomornya menghindari yang sudah dipakai model di kartu.

Ringkasan mendaftar keluaran yang harus dihubungkan. Bila model EdgeTX ada di proyek, **Hubungkan otomatis…** mengirimnya ke kanal kosong (lihat [Menghubungkan tombol ke kanal](#menghubungkan-tombol-ke-kanal)). Jika tidak, di EdgeTX: mix dengan sumber MAX dan bobot GVn untuk global variable, mix MAX yang dinyalakan Ln untuk logical switch. Lalu atur rentangnya di Betaflight, INAV, atau ArduPilot.

> Sampai versi 0.12.0, halaman ini menyarankan mix dengan *sumber* GVn pada 100 %. Pengaturan itu hanya mengirim sekitar 10 % dari nilainya: bila Anda memakainya, gantilah dengan mix bersumber MAX dan berbobot GVn.

Tidak ada profil yang menempatkan arming atau pemutus motor pada tombol layar: keduanya tetap pada switch fisik.

## Riwayat

Menu **Proyek** punya pilihan **Riwayat**, dengan tiga cara untuk kembali:

| | |
| --- | --- |
| **Konfigurasi EdgeTX Switcher** | Versi konfigurasi bertanggal pada setiap pembukaan, setiap penyimpanan, dan setiap pembaruan dari transmitter. |
| **Model EdgeTX** | Model sebelum dan sesudah tiap penulisan. **Ambil kembali** menempatkannya lagi di editor (tidak ada yang ditulis sebelum **Simpan**); **Unduh** mengunduhnya sebagai berkas. |
| **Salinan otomatis** | Berkas yang diganti oleh 5 penulisan terakhir ke proyek, termasuk model dan pengaturan transmitter. Pilih tanggal: daftar berkas ditampilkan, lalu **Kembalikan file ini** menulisnya. Kalibrasi transmitter saat ini dipertahankan. |

Untuk konfigurasi:

![Riwayat sebuah berkas](../EN/img/editor_history.jpg)

- Hingga **100 versi** per berkas disimpan, dan tidak ada yang dihapus sebelum satu tahun.
- **Muat** membuka lagi sebuah versi; **Unduh** mengunduhnya sebagai berkas.
- Pekerjaan yang belum disimpan dipertahankan sebagai draf, termasuk model dan pengaturan transmitter, meskipun ponsel menutup aplikasi: ia ditawarkan pada pembukaan berikutnya.

Riwayat disimpan di perangkat, di peramban atau aplikasi yang dipakai.

### Berganti perangkat

Setiap perangkat, dan setiap cara membuka editor, punya pengaturan dan riwayatnya sendiri. Untuk memindahkannya:

1. di perangkat lama: **Proyek > Riwayat > Konfigurasi EdgeTX Switcher > Ekspor riwayat**, dan **Pengaturan alat > Ekspor**;
2. di perangkat baru: impor kedua berkas ini.

Proyek Anda dibawa dengan **Cadangan lengkap (.tar.gz)**: di perangkat baru, cadangan itu menjadi titik awal proyek baru.

## Log

Roda gigi ⚙️ di ujung kanan bilah atas membuka panel di seluruh halaman; roda gigi lalu menjadi tanda silang yang menutupnya. Di atas: **bahasa** editor, buku 📖 (panduan daring dalam bahasa ini), dan kunci 🔧 (pengaturan alat). Di kiri bawah: versi editor.

Di tengah, **log**: setiap pesan editor, setiap pertanyaan dengan jawaban yang dipilih, dan berkas yang dibuka, bertanggal dan hanya dapat dibaca, yang terbaru di bawah. Kegagalan ditampilkan berwarna. 1.000 baris terakhir disimpan di perangkat; **Salin** menempatkannya di papan klip, **Kosongkan jurnal** menghapusnya setelah konfirmasi.

![Log](../EN/img/editor_journal.jpg)

## Keluar

Tanda **✕** di bilah atas, pada halaman Tombol dan halaman Model, menutup set yang terbuka dan kembali ke layar awal.

Di komputer, piktogram keluar kecil di ujung kanan bilah atas menutup editor. Di ponsel atau tablet ia tidak ada: Android dan iOS menyimpan aplikasi di memori, dan gerakan menutup miliknya sendiri lebih baik.

Editor selalu bertanya sebelum menutup sebuah set atau keluar, walaupun semuanya sudah disimpan. Tombol Kembali di ponsel dan tanda silang jendela juga bertanya. Bila ada yang belum disimpan, pertanyaannya **Buang perubahan?**: **Tetap di sini** (pilihan yang ditawarkan) membuat Anda tetap di halaman untuk menyimpan; **Keluar tanpa menyimpan** menutup editor, dan perubahan ini hilang. Bila peramban tidak mengizinkan halaman menutup dirinya sendiri (tab biasa), sebuah pesan memberitahukannya: tutup tabnya. Saat Anda menutup jendela dengan tanda silangnya sendiri, pertanyaannya berasal dari peramban dan teksnya tidak dapat diubah.

## Pengaturan alat

Roda gigi ⚙️ di ujung kanan bilah atas, lalu kunci 🔧 membuka pengaturan editor. Mereka tidak mengubah apa pun di berkas transmitter. Bantuan tiap bagian ada di balik **?** di samping judulnya. Di bagian bawah tampil versi editor dan versi EdgeTX Switcher yang dipasangnya; teks yang sama tampil saat penunjuk berada di atas nama alat di kiri atas, dan di log. Di bawahnya: alamat halaman resmi dan **Laporkan masalah** (lihat [Melaporkan masalah](#melaporkan-masalah)).

Pengaturan dilipat menurut tema. Sentuh sebuah baris untuk membukanya; yang dipilih tertulis di ujungnya. Tanda silang di kanan atas menutup jendela pengaturan, seperti semua jendela lainnya.

- **Tampilan**: bahasa, pengaturan yang ditampilkan, teks besar, bantuan, latar pratinjau;
- **Radio dan ukuran layar**: radio pratinjau, bentuk tombolnya, pratinjau pada semua ukuran layar;
- **Pengumuman suara**;
- **Proyek dan file**: folder proyek, teks berkas, cadangan pengaturan ini;
- **Bantuan dan dokumentasi**: panduan, tur, pintasan papan ketik, log, laporan masalah;
- **Versi alat**.

| Pengaturan | Peran |
| --- | --- |
| 🌐 **Bahasa alat** | Bahasa editor: 14 bahasa, sama dengan bahasa skrip radio dan panduan (juga dari daftar di kanan atas). Saat pertama dibuka, bahasanya mengikuti perangkat. Bahasa Arab ditulis dari kanan ke kiri. Bahasa pesan transmitter diatur di pengaturan umum berkas. |
| 🧩 **Pengaturan yang ditampilkan** | **Lengkap**: semua pengaturan. **Sederhana**: lihat [di bawah](#tampilan-sederhana). |
| 👓 **Teks besar**, **Bantuan selalu terlihat** | Dua sakelar, untuk seluruh editor. Tur dan daftar pintasan papan ketik ada di **Bantuan dan dokumentasi**. |
| 🔘 **Bentuk tombol di bawah layar** | Tiap bentuk ditampilkan dengan gambarnya: bulat, persegi, persegi panjang, persegi panjang tegak, panah, atau garpu. Opsi **Jarak di tengah** memberi jarak kecil di antara kedua paruh baris (3 dan 3 tombol, atau 2 dan 2 pada transmitter dengan 4 tombol), untuk semua bentuk. Contohnya menampilkan hasilnya. Memilih transmitter mengatur bentuk dan jarak seperti pada tombolnya, bila diketahui; Anda dapat mengubahnya setelah itu. |
| 💾 **Folder proyek** | Letak proyek yang terbuka, dan **Ganti** untuk membuka yang lain. Folder ini juga dipakai untuk pengumuman dan gambar latar. |
| 🔊 **Pengumuman suara** | Menyalakan pengumuman di TEST dan mengatur volumenya. |
| 🖼️ **Latar pratinjau** | Awalnya, latar tema yang dipilih di transmitter (`RADIO/radio.yml`), dibaca di folder `THEMES` proyek; bila tema itu tidak ada, gambar EdgeTX, seperti di transmitter. Satu baris menyebutkan yang mana yang ditampilkan. Anda dapat memilih gambar lain, atau tanpa gambar, untuk menilai keterbacaan teks. Gambar kartu SD dibaca setelah pengaturan terbuka, lalu disimpan: di ponsel, pengisian daftar yang pertama kali dapat memakan beberapa detik. |
| 📐 **Transmitter and screen sizes** | Transmitter pada pratinjau: 20 transmitter, satu per baris, diurutkan menurut merek. Saat proyek dibuka, transmitter dikenali dari pengaturannya (`radio.yml`); TX15 dan TX15 MAX sama di sana, dan pilihan Anda dipertahankan. Anda dapat memilih transmitter lain dari transmitter berkas yang terbuka, untuk melihat tampilan halaman di sana: langsung digambar, juga di halaman Model, tetap terpilih lain kali, dan sebuah baris memberi jalan kembali. Switch yang tidak ada di berkas yang terbuka digambar dan diberi nama dengan warna abu-abu. **Lihat pratinjau di semua ukuran layar** menampilkan halaman pada empat ukuran layar EdgeTX (digambar hanya saat Anda membukanya). |
| 📤 **Cadangan pengaturan ini** | Mengekspor atau mengimpor pengaturan alat, untuk perangkat lain. |
| 🔄 **Versi alat** | **Periksa pembaruan**: hanya saat Anda menekan tombol ini, editor menanyakan nomor versi terbaru ke halaman resminya; tidak ada hal lain yang dikirim. Bila ada versi yang lebih baru, **Perbarui sekarang** memasangnya dan memulai ulang editor (pekerjaan yang sedang berjalan dipertahankan). Salinan offline (zip) mengarahkan ke halaman unduhan. |

### Tampilan sederhana

Tampilan **Sederhana** menampilkan pengaturan yang umum dan melipat yang lain. Ia dipilih di pengaturan alat, dan tetap terpilih di perangkat ini.

- **Halaman Tombol**: di tiap bingkai, pengaturan yang lebih jarang berada di bawah satu baris, **Opsi lanjutan**. Baris itu menyebutkan yang dipakai berkas Anda; klik membukanya.
- **Halaman Model**: sepuluh bagian ditampilkan. **Bagian lainnya** membuka yang lain (logical switch, input, mix, output, mode terbang, variabel, special function, seluruh berkas). Bagian dengan perubahan yang menunggu tetap tampil.

Tidak ada yang dihapus atau diubah di berkas Anda, dan butir yang harus diperiksa dalam pengaturan yang terlipat akan membukanya.

## Pintasan papan ketik

| Tombol | Tindakan |
| --- | --- |
| Ctrl+S | Simpan |
| Ctrl+Shift+S | Ekspor salinan ke… |
| Ctrl+O | Menu Proyek |
| Ctrl+Z / Ctrl+Y | Batalkan / ulangi (halaman Tombol dan Model) |
| Ctrl+, | Pengaturan alat |
| E / T | Mode EDIT / TEST |
| PageUp / PageDown | Halaman sebelumnya / berikutnya |
| 1 … 6 | EDIT: pilih SW1 sampai SW6; TEST: tekan |
| ← → | TEST: halaman sebelumnya / berikutnya; pada rentang terpilih: nilai sebelumnya / berikutnya |
| F | TEST: tampilkan menu Footer |
| V | Buka pemeriksaan |
| H | Riwayat |
| Enter | Konfirmasi pengelompokan yang sedang berjalan |
| Esc | Tutup, batalkan pilihan, batalkan pengelompokan yang sedang berjalan |
| ? | Daftar pintasan |

Di Mac, Ctrl adalah tombol ⌘.

## Memperbarui, menghapus pemasangan

**Memperbarui aplikasi.** Bila dipasang dari halaman editor, ia memperbarui diri sendiri saat dibuka dengan Internet. Sebelum tiap penulisan (Simpan, Ekspor, Cadangan lengkap), ia juga memeriksa apakah ia versi terbaru, dan menawarkan pembaruan bila perlu, tanpa kehilangan pekerjaan Anda. Untuk memeriksa sekarang juga, pakai **Periksa pembaruan** di pengaturan alat. Versi baru ada di [halaman unduhan](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Bila dipasang dari berkas zip: ganti `index.html` di folder aplikasi dengan versi baru, jalankan peluncurnya sekali, lalu buka aplikasi. Pengaturan dan riwayat Anda dipertahankan.

**Menghapus pemasangan.** Di aplikasi, buka menu ⋮ lalu **Uninstall** (di ponsel: tekan lama ikonnya, lalu **Uninstall** atau **Hapus**). Bila Anda memakai berkas zip, hapus juga foldernya. Berkas model Anda di transmitter tidak disentuh.

## Pertanyaan yang sering diajukan

**Apakah perlu sambungan Internet?** Tidak untuk bekerja: editor berjalan sepenuhnya di perangkat Anda, dan skrip EdgeTX Switcher yang dipasangnya adalah yang dibawanya. Sebelum menulis, ia hanya membaca nomor versi terbarunya di Internet, untuk memperbarui diri bila perlu; tidak ada yang dikirim. Tanpa sambungan, ia tetap menulis dan memberitahukannya. Halaman Pengumuman juga mengunduh mesin suaranya, satu kali dan atas permintaan Anda; pengumuman Anda tidak dikirim.


**Berkas saya tidak muncul di transmitter.** Periksa apakah ia ada di `/SCRIPTS/SWPAGE/` dan bernama persis sama dengan modelnya, lalu nyalakan ulang transmitter.

**“Simpan” berwarna abu-abu.** Tidak ada proyek yang terbuka: buat atau buka satu proyek.

**Model di transmitter bukan yang ada di editor.** Pakai **Proyek > Perbarui dari radio**: set dari transmitter langsung ditulis ke proyek, yang lalu sama dengan transmitter.

**Penyalinan ke transmitter menampilkan perbedaan pada `radio.yml`.** Editor menampilkan setiap pengaturan yang berbeda. Bila transmitter punya pengaturan yang lebih baru (latar belakang, pengumuman awal…), pilih **Keep the settings of the destination**, atau impor dulu dari transmitter. Bila hanya cara penulisan berkasnya yang berbeda, itu diberitahukan dan tidak ada yang ditulis.

**Folder saya tidak dikenali.** Pilih folder akar kartu, yang berisi `MODELS` dan `SCRIPTS`. Pada transmitter yang tersambung lewat USB, itu adalah drive-nya sendiri. Proyek memerlukan struktur transmitter yang dikenali; untuk salinan, folder lain tetap dapat dipakai.

**Di mana versi lama yang diganti di transmitter?** Di `/SCRIPTS/SWPAGE/BACKUP/` pada kartu, sebagai arsip `.zip` (5 terakhir). Untuk mengembalikannya: **Proyek > Riwayat > Salinan otomatis**.

**Editor memberitahukan bahwa penulisan tidak selesai.** Transmitter tercabut atau aplikasi tertutup selama penulisan. Pilih **Kembalikan seperti semula**, lalu simpan lagi.

**Trim saya untuk terbang: dapatkah editor mematikannya?** Tidak, kecuali yang disebut berkas Anda untuk mengganti halaman atau menampilkan menu Footer, dan konfirmasinya memberitahukan hal itu. Sampai versi 0.12.0, berkas tanpa baris `PAGE_PREV` / `PAGE_NEXT` juga mematikan trim aileron saat menyimpan. Untuk mengembalikannya: bagian **Mode terbang** pada model, dalam Tulis, **Ubah** modenya, lalu pilih “own” untuk trim ini.

**Riwayatnya hilang.** Riwayat dimiliki tiap peramban dan tiap cara membuka editor. Buka editor seperti biasa, atau impor riwayat yang diekspor.

**Apakah saya masih dapat mengubah berkas dengan tangan?** Ya. Editor mempertahankan komentar Anda dan hanya menulis ulang baris yang berubah. [Panduan pengguna](MANUAL.md) menjelaskan setiap baris berkas.

## Melaporkan masalah

Masalah, pertanyaan, dan gagasan ditulis di halaman proyek, di GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Diperlukan akun GitHub gratis. Tulislah dalam **bahasa Inggris atau Prancis**.

1. Di editor, buka roda gigi ⚙️ > 🔧, lalu **Laporkan masalah**.
2. Tekan **Salin informasi**: nomor versi, peramban, dan log disalin. Isinya memuat nama berkas dan model Anda, tidak ada yang lain.
3. Tekan **Buka GitHub**, pilih jenis laporannya, jelaskan apa yang Anda lakukan, apa yang Anda harapkan, dan apa yang terjadi, lalu tempelkan informasinya.

Editor sendiri tidak pernah mengirim apa pun: Anda yang memilih apa yang dipublikasikan. Laporan bersifat publik, jadi jangan sertakan hal pribadi. Menambahkan berkas pengaturan Anda (`/SCRIPTS/SWPAGE/<model>.txt`) atau foto layar sering membantu.

## Riwayat versi

Riwayat ditulis dalam bahasa Inggris: [Version history](../EN/EDITOR.md#version-history).
