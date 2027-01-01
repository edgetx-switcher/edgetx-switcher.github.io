# EdgeTX Switcher — Panduan pengguna

Versi 0.7.5

> Panduan ini diterjemahkan dengan bantuan AI dan belum diperiksa oleh penutur asli. Bila ragu, panduan dalam bahasa [Inggris](../EN/MANUAL.md) dan [Prancis](../FR/MANUAL.md) menjadi rujukan. Nama menu EdgeTX tetap dalam bahasa Inggris.

![Enam tombol transmitter dan halamannya di layar](../img/radio.png)

**EdgeTX Switcher memberi banyak peran pada enam tombol menyala SW1 sampai SW6 di transmitter Anda.** Setiap halaman layar memberi mereka kumpulan fungsi baru: mode terbang, pembatas throttle, LED drone, bunyi bip… LED tombol mengikuti warna halaman yang tampil, dan tabel di bagian bawah layar menunjukkan keadaan model secara sekilas.

**Daftar isi**

1. [Sekilas](#sekilas)
2. [Pemasangan di transmitter](#pemasangan-di-transmitter)
3. [Layar](#layar)
4. [Tombol](#tombol)
5. [Mengganti halaman](#mengganti-halaman)
6. [Menu Footer](#menu-footer)
7. [Kunci saat terbang](#kunci-saat-terbang)
8. [Konfirmasi lewat telemetri](#konfirmasi-lewat-telemetri)
9. [Mode sentuh](#mode-sentuh)
10. [Transmitter dengan pemilih 6 posisi](#transmitter-dengan-pemilih-6-posisi)
11. [Pengaturan](#pengaturan)
12. [Referensi berkas pengaturan](#referensi-berkas-pengaturan)
13. [Pesan dan pemecahan masalah](#pesan-dan-pemecahan-masalah)
14. [Keselamatan](#keselamatan)
15. [Transmitter yang kompatibel](#transmitter-yang-kompatibel)
16. [Glosarium](#glosarium)
17. [Melaporkan masalah](#melaporkan-masalah)
18. [Riwayat versi](#riwayat-versi)
19. [Lampiran: pemasangan manual](#lampiran-pemasangan-manual)

## Sekilas

| | |
| --- | --- |
| 📄 **Hingga 15 halaman** | Setiap halaman memberi peran baru pada enam tombol SW1 sampai SW6. |
| 💡 **LED yang bermakna** | Setiap tombol menyala dengan warna fungsinya, halaman demi halaman. |
| 🔊 **Pengumuman suara** | Transmitter mengumumkan pengaturan yang dipilih dan nomor halaman. |
| 📊 **Tabel status** | Bagian bawah layar menunjukkan keadaan kanal penting dengan kata yang jelas: armed, mode terbang, daya video… |
| ⬅️➡️ **Menu Footer** | Satu baris tombol tambahan, selalu sama, yang muncul selama sebuah switch ditahan. Antara lain untuk mengganti halaman. |
| 🔒 **Kunci saat terbang** | Setelah drone armed, tombol dan layar sentuh dapat dikunci. |
| 👆 **Mode sentuh** | Sebagai pilihan, tombol juga dapat disentuh di layar; bilah atas dan trim digambar ulang. |
| 🎛️ **Pemilih 6 posisi** | Pada TX16S MK II, T16 dan T18, keenam posisinya menggantikan SW1 sampai SW6. |
| ✏️ **Editor visual** | Semuanya diatur di komputer atau ponsel sambil melihat layar transmitter. Editor juga dapat memasang skrip dan melengkapi model EdgeTX di kartu SD. |

EdgeTX Switcher gratis dan sumber terbuka. Ia berjalan pada transmitter layar warna dengan EdgeTX 2.12 atau lebih baru yang memiliki tombol fungsi SW1 sampai SW6 atau pemilih 6 posisi. Ia dirancang pada RadioMaster TX15 dan TX15 MAX.

> **Yang tidak dilakukannya.** EdgeTX Switcher tidak menerbangkan drone secara langsung: ia mengendalikan logical switch dan global variable pada model Anda. Model lalu memakainya dalam mix, mode terbang, atau special function.

## Pemasangan di transmitter

Editor mengerjakan sendiri seluruh pemasangan: tidak ada yang perlu diatur di transmitter. Pemasangan dilakukan sekali per model.

> ⚠️ **Sebelum mulai**: cadangkan model Anda, lepas baling-baling pada setiap uji, dan pastikan transmitter menjalankan EdgeTX 2.12 atau lebih baru.

1. Buka **https://edgetx-switcher.github.io/** di Chrome atau Edge, di komputer atau ponsel Android, lalu [pasang editor](EDITOR.md#memasang-editor).
2. Sambungkan transmitter lewat USB (mode **USB Storage (SD)**), sentuh **Proyek baru**, lalu pilih transmitter: editor menyalin berkasnya ke perangkat Anda.
3. Buka proyek Anda di EdgeTX Switcher Config, siapkan tombolnya, lalu pilih **Simpan · Ekspor > Simpan**.
4. Pertama kali, pilih tempat EdgeTX Switcher **di transmitter** (lihat gambar), lalu konfirmasi.
5. Sambungkan transmitter lewat USB (mode **USB Storage (SD)**), lalu **Simpan · Ekspor > Ekspor salinan ke…** dan pilih transmitter. Editor lebih dulu membaca pengaturannya: bila ada yang menghalangi pemasangan, editor menyebutkan yang harus diubah dan tidak menulis apa pun.
6. Di akhir penyalinan, editor menyebutkan di layar mana di transmitter tombol Anda berada. Keluarkan transmitter, cabut, geser ke layar itu, lalu lanjut ke [Periksa](#-memeriksa).

Editor menyalin berkas, mengatur tombol SW1 sampai SW6 dan logical switch, menjalankan mesin, menambahkan layar tombol dan penunjuknya, serta membebaskan trim yang dipakai.

![Bagian “Di radio” di jendela: layar tombol dan bilah atas](img/install_editor.png)

- **Layar tombol**: sentuh nomor yang Anda inginkan. Layar ini ditambahkan sesudah layar Anda, kecuali Anda memilih nomor lain. Isi layar Anda tetap; layar sesudahnya maju satu nomor.
- **Bilah atas**: penunjuk halaman dan penunjuk AUDIO ON / OFF masing-masing memakai satu tempat. Bila tempatnya kurang, jendela menyebutkan berapa yang dibutuhkan dan berapa yang kosong: sentuh satu unsur di bilah untuk menghapusnya, atau hapus centang satu penunjuk.

Tidak ingin memakai editor? Lihat [Lampiran: pemasangan manual](#lampiran-pemasangan-manual).

### ✅ Memeriksa

1. Nyalakan ulang transmitter: tabel muncul dan bilah atas menampilkan “1/5” dengan contoh bawaan.
2. Tahan SF dan tekan SW6: halaman berganti, beserta teks dan LED-nya.
3. Tekan setiap tombol: sel dan LED-nya berubah, dan keluaran mengikuti.
4. Matikan lalu nyalakan transmitter: tombol kembali ke keadaannya.

### Bila muncul pesan alih-alih tombol

Tidak ada yang rusak: pesan itu menyebutkan apa yang masih harus dilakukan. Pesan muncul bila ada langkah yang terlewat pada pemasangan manual, bila sesudahnya ada pengaturan yang diubah di transmitter, atau bila penyalinan terputus. Dengan editor, ekspor lagi ke transmitter: editor melengkapi yang kurang. Tanpa editor, ikuti tabel ini.

![Dua pesan: layar yang perlu diatur dan mesin yang belum berjalan](../EN/img/install_check.png)

| Anda melihat | Sebabnya | Lakukan |
| --- | --- | --- |
| “Layar ini perlu diatur” | Mode terbang, slider, atau trim masih ditampilkan, atau tata letaknya punya beberapa bingkai. | Langkah ⑤, butir **5** dan **6**. |
| “EdgeTX Switcher belum berjalan”, “-/-” atau “AUDIO -” di bilah | Special function tidak ada atau nonaktif. Ini wajar sebelum langkah ④. | Langkah ④. Bila sudah dilakukan, nyalakan ulang transmitter. |
| “EdgeTX Switcher berhenti” dan “File tidak ada” | Model belum punya berkasnya, atau nama berkas tidak sama dengan nama model. | Langkah ①. |
| “EdgeTX Switcher berhenti” dan nomor baris, “ERR” di bilah | Ada baris yang salah di berkas. | Perbaiki baris itu, atau buka berkasnya di editor: editor menunjukkannya. |
| Peringatan yang menyebut SW1 sampai SW6 saat dinyalakan | Transmitter masih memeriksa posisi tombol. | Langkah ②, **Pre-start Checks**. |
| Tidak ada tombol sama sekali | Anda berada di layar lain. | Geser ke layar tombol (atau tombol PAGE). |

## Layar

EdgeTX Switcher memakai satu layar penuh transmitter. Di atas ada tombol halaman, di bawah ada tabel status.

![Layar EdgeTX Switcher dengan elemen bernomor](../img/screen.png)

| | Elemen | Yang ditampilkan |
| --- | --- | --- |
| ① | **Penunjuk halaman** | Halaman yang tampil dan jumlah halaman: “3/5”. Ia tetap terlihat di bilah atas pada setiap layar transmitter. |
| ② | **Penunjuk grup** | Nomor tombol aktif dalam grup, dengan latar sesuai warnanya. |
| ③ | **Tombol aktif** | Selnya diberi bingkai atau diisi dengan warnanya. |
| ④ | **Grup dalam dua baris** | Tepi bertitik menunjukkan bahwa grup berlanjut di baris berikutnya. |
| ⑤ | **Tombol tunggal** | Sel yang membulat di kedua sisi, terpisah dari tetangganya. |
| ⑥ | **Tabel status** | Keadaan kanal penting, sama di setiap halaman. Bingkai atau latar berwarna menandai keadaan yang perlu diperhatikan. Sebagai pilihan, tanda centang atau silang menyatakan apakah drone [mengonfirmasi keadaan ini](#konfirmasi-lewat-telemetri). |

Pada transmitter, keenam tombol bernomor 1 sampai 6: itulah tombol EdgeTX SW1 sampai SW6.

Di layar, tombol berada dalam dua baris: SW1 sampai SW3 di atas, SW4 sampai SW6 di bawahnya. Setiap halaman dapat memilih tata letak lain, hingga enam tombol dalam satu baris.

**Membaca bentuk sel.** Tombol dalam satu grup saling menyambung: grup dimulai dengan tepi bulat, tombolnya dipisahkan garis bertitik, dan diakhiri dengan tepi bulat. Tombol tunggal membulat di kedua sisi.

## Tombol

### Tiga cara bereaksi

Setiap tombol termasuk dalam grup atau berdiri sendiri. Efek tekanan bergantung pada hal itu.

| Jenis | Satu tekanan | Tekanan lagi pada tombol aktif |
| --- | --- | --- |
| 🔘 **Grup RADIO** | Tombol menyala, yang sebelumnya padam. Selalu ada satu tombol yang menyala. | Tidak ada yang berubah, pengumuman diulang. |
| 🔲 **Grup EXCLUSIVE** | Tombol menyala, yang sebelumnya padam. | Tombol padam: tidak ada lagi tombol grup yang menyala. |
| ⏻ **Tombol tunggal** | Tombol menyala. | Tombol padam. |

Grup RADIO cocok untuk pengaturan dengan beberapa posisi, misalnya pembatas throttle 20, 60 atau 100 %. Tombol tunggal cocok untuk fungsi nyala/mati, misalnya bunyi bip drone.

![Tiga cara membagi enam tombol menjadi grup](../EN/img/groups.png)

Satu grup menggabungkan 2 sampai 6 tombol berurutan. Keluaran dan LED langsung bereaksi. Dua tombol yang ditekan bersamaan keduanya diperhitungkan.

### LED

LED selalu menunjukkan halaman yang tampil.

| Tombol… | LED-nya |
| --- | --- |
| menyala | memakai warna “ON” miliknya |
| padam | memakai warna “OFF” miliknya atau warna diam transmitter |
| tidak dipakai di halaman ini | tetap gelap |

### Pengumuman

Setiap kali ditekan, transmitter mengumumkan pengaturan yang dipilih setelah jeda singkat. Jika Anda berpindah cepat antartombol dalam satu grup, hanya yang terakhir diumumkan. Satu switch transmitter dapat membisukan semua pengumuman.

### Mengganti halaman tidak mengubah apa pun

Setiap halaman menyimpan pengaturannya, tampil atau tidak. Jika pembatas throttle 60 % di halaman 1, pindah ke halaman 4 untuk mengatur volume membiarkannya tetap 60 %.

### Saat dinyalakan

Tombol kembali ke keadaan saat transmitter dimatikan. Halaman 1 ditampilkan. Tombol tanpa memori mulai dari keadaan awalnya.

## Mengganti halaman

Cara termudah adalah memakai panah pada menu Footer:

1. **Tahan switch SF**. Menu Footer muncul di bagian bawah layar.
2. **Tekan SW6** ➡️ untuk halaman berikutnya, atau **SW1** ⬅️ untuk halaman sebelumnya.
3. **Lepaskan SF.** Tombol kembali mengendalikan halaman yang tampil.

Halaman berputar: setelah yang terakhir muncul yang pertama. Penunjuk halaman mengikuti, LED langsung memakai warna halaman baru, dan transmitter mengumumkan nomornya.

> 💡 **Kendali lain dapat mengganti halaman**, sebagai pengganti atau tambahan panah: trim, switch sesaat, atau logical switch, hingga enam untuk tiap arah. Pilih dengan parameter `PAGE_PREV` dan `PAGE_NEXT` (lihat referensi). Halaman dapat diganti dari layar transmitter mana pun. Tidak ada trim yang dipakai kecuali dipilih: trim yang dipilih di sini tidak lagi men-trim stiknya. Pada pesawat, glider, atau helikopter, tetaplah memakai panah menu Footer.

## Menu Footer

Menu Footer adalah satu baris tombol tambahan, sama di setiap halaman. Cara kerjanya seperti tombol Shift pada papan ketik: tetap di layar **selama Anda menahan switch-nya** dan hilang begitu dilepas.

![Menu Footer di bagian bawah layar](../EN/img/footer.png)

Selama tampil:

- ia menempati tempat tabel status di bagian bawah layar;
- tombol halaman tetap terlihat di atas, tidak berubah;
- SW1 sampai SW6 mengendalikan tombol menu, dan LED-nya memakai warna menu.

### Menu bawaan

| Tombol | Piktogram | Peran |
| --- | --- | --- |
| SW1 | ⬅️ | Halaman sebelumnya. |
| SW4 | ⚙️ | Bebas untuk pengaturan Anda sendiri. |
| SW5 | 🔒 | Gembok kunci saat terbang. |
| SW6 | ➡️ | Halaman berikutnya. |

Dalam berkas bawaan, menu muncul selama switch **SF** ditahan, atau trim vertikal T2 dan T3 didorong ke arah mana pun. Anda dapat memilih kendali lain, hingga enam: kendali itu harus kembali sendiri saat dilepas (switch sesaat, trim, atau logical switch).

### Dua jenis tombol

- **Tombol MOMENTARY**: setiap tekanan memberi pulsa singkat, lalu tombol lepas sendiri. Saat diam, selnya bertitik. Panah adalah tombol MOMENTARY.
- **Tombol tunggal**: setiap tekanan menyalakan atau memadamkannya, dan keadaannya tetap ketika menu hilang. Gembok adalah tombol tunggal.

### Alarm tetap terlihat

Sel status yang berkedip, seperti “ARMED”, tetap terlihat di atas menu Footer pada tempat biasanya. Peringatan tidak akan terlewat.

## Kunci saat terbang

Saat terbang, tekanan tombol yang tidak disengaja dapat mengubah pengaturan. Kunci mencegahnya.

![Transmitter terkunci saat terbang](../EN/img/lock.png)

### Cara kerja

Transmitter terkunci ketika **drone armed** dan **gembok tertutup** 🔒. Gembok menutup setiap kali transmitter dinyalakan.

Selama terkunci:

- SW1 sampai SW6 tidak berpengaruh, baik di halaman maupun di menu Footer;
- layar sentuh dinonaktifkan; dalam mode sentuh, widget tetap layar penuh tetapi tidak lagi bereaksi terhadap sentuhan maupun tombol;
- kata **TERKUNCI** muncul berwarna merah di tengah layar;
- trim yang dipilih di `PAGE_PREV`, `PAGE_NEXT` dan untuk menu Footer tidak lagi berpengaruh; trim lain, yang dipakai untuk terbang, tetap ditangani EdgeTX;
- kendali lain pada `PAGE_PREV` dan `PAGE_NEXT` (switch sesaat, logical switch) tetap mengganti halaman, dan switch menu Footer tetap menampilkannya.

**Disarm selalu membuka semua kunci.** Gembok tetap tertutup: ia akan mengunci lagi saat arming berikutnya.

### Terbang tanpa kunci

Sebelum arming, tahan SF lalu tekan **SW5**: gembok terbuka 🔓. Ia tidak dapat dibuka saat terbang karena tombol terkunci.

> ℹ️ EdgeTX Switcher tidak dapat mengunci tombol SYS, MDL, TELE, PAGE dan RTN maupun roda gulir. EdgeTX punya kunci sendiri: di **Radio Setup**, aktifkan **Key lock (SYS+MDL hold)**, lalu tahan SYS dan MDL bersamaan untuk mengunci atau membuka.

## Konfirmasi lewat telemetri

Tabel status menunjukkan apa yang **diminta** transmitter. Dengan telemetri, tabel juga dapat menunjukkan apakah drone **melakukannya**: flight controller misalnya dapat menolak arming walaupun switch transmitter sudah pada posisinya.

![Dua tabel status: arming terkonfirmasi, arming tidak terkonfirmasi](../EN/img/telemetry.png)

| Tanda | Arti | Suara |
| --- | --- | --- |
| Centang hijau | Drone mengonfirmasi keadaan yang diminta. | Tidak ada. |
| Silang merah | Drone belum mengonfirmasinya setelah batas waktu (3 detik secara bawaan). | Satu pengumuman, sekali saja: “Telemetry failure” dalam bahasa Inggris, atau milik Anda. |
| Tanpa tanda | Tidak ada yang diperiksa: menunggu jawaban, drone mati, atau keadaan yang tidak dilaporkan drone. | Tidak ada. |

Kanal tanpa sel di tabel status juga dapat diperiksa: pengumuman menjadi satu-satunya tanda.

### Yang dapat dikonfirmasi drone

Jawaban datang dari **sensor telemetri** model. Sensor `FM` (mode terbang), yang dikirim Betaflight dan INAV melalui penerima ELRS atau Crossfire, cukup untuk hal utama:

| Keadaan | Dikonfirmasi oleh `FM` |
| --- | --- |
| Arming | Ya. |
| Mode terbang Angle, Horizon dan Acro | Ya. |
| Airmode | Hanya di Acro: di Angle dan Horizon drone tidak melaporkannya. |
| Mode kura-kura, buzzer, daya, mode PIT | Tidak dengan Betaflight. |

### Yang diperlukan

1. **Di drone**: telemetri aktif. Di Betaflight, itu fungsi **Telemetry** pada tab Configuration.
2. **Di transmitter**: sensor `FM` di **Model > Telemetry**. Editor menambahkannya ke model; tanpa editor, mulai pencarian sensor dengan drone menyala.
3. **Dengan ELRS**: pengaturan **Telem Ratio** yang cukup, misalnya 1:8 atau 1:16. Makin rendah, makin lambat jawabannya: perpanjang batas waktu sesuai itu. Pengaturan **Race** menghentikan telemetri setelah armed: arming tidak akan pernah terkonfirmasi.
4. **Di berkas**: bagian [`[TELEMETRY]`](#telemetry-konfirmasi-lewat-telemetri), ditulis oleh editor atau dengan tangan.

Sensor punya setidaknya 10 detik untuk memberi nilai pertamanya setelah sambungan terbentuk: menyalakan drone tidak memicu pengumuman. Sambungan yang putus menghapus tanda tanpa pengumuman: EdgeTX sudah melaporkannya. Pengumuman kegagalan mengikuti switch `MUTE`.

> ⚠️ Centang hijau berarti flight controller melaporkan keadaan ini. Itu tidak menggantikan pemeriksaan sebelum terbang.

## Mode sentuh

Sebagai pilihan, tombol halaman juga dapat disentuh di layar. Mode sentuh diatur per model dengan `TOUCH = ON`. Diperlukan transmitter dengan layar sentuh: TX15, TX16S, T18…

![Mode sentuh: layar biasa, lalu sentuhan aktif](../EN/img/touch_normal.png)

### Cara kerja

EdgeTX hanya meneruskan sentuhan ke widget bila widget memenuhi layar dalam mode layar penuh. Karena itu EdgeTX Switcher memakai tata letak **App mode** dari EdgeTX: widget sendirian di tampilan dan menggambar sendiri bilah atas serta, bila Anda mau, trim.

- **Tanpa gerakan apa pun**, layar tampak seperti biasa dan tombol SW1 sampai SW6 bekerja normal. Pada tampilan pertama, sebuah pesan mengingatkan bahwa tekanan lama mengaktifkan sentuhan.
- **Tekanan lama pada layar (sekitar 1 detik)** mengaktifkan sentuhan. Sudut terlipat kuning muncul di sel nomor halaman.
- **Menahan RTN** mematikan sentuhan. SYS, MDL dan TELE juga mematikannya: transmitter merespons mulai tekanan berikutnya.

![Sentuhan aktif: sudut terlipat kuning, sel yang disentuh diberi bingkai](../EN/img/touch_active.png)

| Gerakan atau tombol | Efek |
| --- | --- |
| Menyentuh sel | Menekan tombol itu. Sel diberi bingkai saat disentuh; tindakan terjadi saat dilepas, dengan getaran singkat. |
| Menggeser jari ke kiri / ke kanan | Halaman berikutnya / halaman sebelumnya. |
| PAGE >, PAGE <, roda gulir | Halaman berikutnya atau sebelumnya. |
| SYS, MDL, TELE, menahan RTN | Keluar dari mode sentuh. |

Gerakan ini harus diulang setelah setiap pergantian tampilan dan setiap penyalaan: EdgeTX tidak mengingat mode layar penuh.

**Selama kunci saat terbang**, widget tetap layar penuh tetapi tidak bereaksi terhadap apa pun: tidak pada sentuhan, tidak pada tombol. Sudut kuning menghilang.

### Bilah atas

EdgeTX Switcher menggambar bilah atas di tempat dan ukuran yang sama dengan EdgeTX. Tombol kecil EdgeTX di kiri atas tetap terlihat. Zona dipilih di bagian `[TOPBAR]`, atau di editor, yang dapat mengambil alih bilah atas asli model.

| Zona | Yang ditampilkan |
| --- | --- |
| `PAGE` | Nomor halaman, dan sudut terlipat saat sentuhan aktif. |
| `TIME` | Jam dan tanggal transmitter. |
| `RADIO` | Bar penerimaan dan baterai transmitter. |
| `VALUE` | Nilai EdgeTX: tegangan, telemetri (RSSI, LQ, RxBt…), kanal. |
| `TIMER` | Timer model, 1 sampai 3. |
| `TEXT` | Teks tetap dengan warna yang dipilih. |
| `SWITCH` | Keadaan switch: teks dan warna untuk ON, teks dan warna untuk OFF. |

Lebar zona dihitung dalam unit bilah atas EdgeTX: bilah punya 6 pada layar selebar 480 px, 5 pada 320 px dan 7 pada 800 px.

### Trim

Dengan `TRIMS = ON`, keempat trim digambar di tempat biasanya, sesuai nilai model. Isinya lalu menjadi sedikit lebih kecil.

### Memasang mode sentuh

Sebagai pengganti langkah ⑤ pemasangan:

1. Sentuh logo EdgeTX, lalu **UI Setup**, tab **+**, dan **Add Screen**.
2. **Layout**: pilih **App mode**.
3. Pasang widget **SwPage** di satu-satunya zona. Widget SwPgNum dan SwAudio tidak diperlukan: zona `PAGE` dan `SWITCH` menggantikannya.
4. Di berkas, atur `TOUCH = ON`, dan `TRIMS = ON` untuk melihat trim, lalu nyalakan ulang transmitter.

## Transmitter dengan pemilih 6 posisi

> ⚠️ **Eksperimental**: mode ini belum dicoba di transmitter sungguhan. Lakukan uji lengkap di darat, tanpa baling-baling, sebelum terbang, dan laporkan apa yang tidak beres.

RadioMaster TX16S MK II dan MK I, Jumper T16 dan T18 tidak punya tombol SW1 sampai SW6, melainkan pemilih 6 posisi: enam tombol menyala, hanya satu yang tertekan pada satu waktu. Dengan `SIXPOS = 6POS`, keenam posisinya menjadi tombol.

- **Pindah ke posisi baru berarti menekan tombol itu.** Posisi saat dinyalakan bukan tekanan: setiap halaman mempertahankan keadaan yang diingat.
- **Hanya satu grup RADIO per halaman**, yang menghimpun semua tombolnya: hanya satu posisi yang menyala pada satu waktu. Tidak ada tombol tunggal, grup EXCLUSIVE, menu Footer, atau gembok.
- **LED dikendalikan transmitter**: mereka menunjukkan posisi pemilih, bukan warna halaman.
- **Halaman diganti** dengan kendali yang dipilih di `PAGE_PREV` dan `PAGE_NEXT`: switch sesaat (SH pada TX16S) atau trim.

**Setelah berganti halaman**, pemilih sudah berada di suatu posisi. Untuk memilih tombol posisi itu, lewati posisi lain dulu, atau pakai salah satu bantuan ini:

- **tanda kuning** di sudut sel menunjukkan posisi pemilih bila bukan tombol aktif;
- switch **`SIXPOS_APPLY`**, misalnya `SH_` (sesaat pada TX16S), menerapkan posisi saat ini ke halaman;
- dalam **mode sentuh**, menyentuh sel langsung memilih tombolnya.

> ⚠️ Sebelum terbang, cobalah setiap posisi, halaman demi halaman, dengan baling-baling dilepas.

## Pengaturan

Semua pengaturan model termuat dalam satu berkas teks, `/SCRIPTS/SWPAGE/<model name>.txt`. Ada dua cara menyuntingnya:

| | |
| --- | --- |
| ✏️ **Editor EdgeTX Switcher Config** | Cara yang disarankan. Anda melihat layar transmitter sambil mengatur, dan berkas diperiksa persis seperti di transmitter. Ia berjalan di komputer dan ponsel. Ia juga dapat memasang skrip, melengkapi model EdgeTX, dan menyalin semuanya ke transmitter. Ia punya panduan sendiri: [EdgeTX Switcher Config — Panduan editor](EDITOR.md). |
| 📝 **Penyunting teks** | Berkas berupa teks biasa. Bagian berikut menjelaskan setiap baris. |

Setelah setiap perubahan, salin berkas ke kartu SD (editor dapat melakukannya) dan **nyalakan ulang transmitter**: berkas dibaca saat transmitter dinyalakan.

Selalu simpan salinan berkas Anda di luar transmitter.

## Referensi berkas pengaturan

Bagian ini menjelaskan setiap baris berkas. Dengan editor, Anda tidak perlu membacanya: ini hanya sebagai rujukan.

### Aturan penulisan

- Satu perintah per baris: `PARAMETER = value`.
- Semua yang ada setelah `#` adalah komentar.
- Berkas dibagi menjadi bagian, masing-masing dengan judul dalam kurung siku.
- Kata kunci ditulis dalam bahasa Inggris, huruf besar atau kecil. Angka desimal memakai titik: `0.3`.
- Teks biasa, disimpan sebagai UTF-8 atau ANSI.

| Bagian | Jumlah | Isi |
| --- | --- | --- |
| `[GENERAL]` | 1 | Pengaturan bersama untuk semua halaman. |
| `[PAGE]` | 1 sampai 15 | Satu bagian per halaman, menurut urutan tampil. |
| `[STATUS]` | 0 atau 1 | Tabel status. |
| `[FOOTER_MENU]` | 0 atau 1 | Menu Footer. |
| `[TELEMETRY]` | 0 atau 1 | Yang harus dikonfirmasi telemetri. |
| `[TOPBAR]` | 0 atau 1 | Bilah atas mode sentuh. |

Berkas sah terkecil membuat satu halaman dengan grup tiga tombol:

```
[GENERAL]
LANGUAGE = EN

[PAGE]
NAME  = MODES
GROUP = SW1 SW2 SW3 : RADIO
SW1 = angle,   ANGLE,   L10, GREEN, -
SW2 = horizon, HORIZON, L11, AMBER, -
SW3 = acro,    ACRO,    L12, RED,   -
```

### [GENERAL]

| Parameter | Nilai | Bawaan | Peran |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Bahasa pesan dan teks. |
| `PAGE_PREV` | 1 sampai 6 switch, atau `AUTO` | kosong | Kendali yang menampilkan halaman sebelumnya. `AUTO`: trim mendatar stik kanan, ke kiri. Kosong: tanpa kendali (panah menu Footer yang mengganti halaman). |
| `PAGE_NEXT` | 1 sampai 6 switch, atau `AUTO` | kosong | Kendali yang menampilkan halaman berikutnya. `AUTO`: trim yang sama, ke kanan. Kosong: tanpa kendali. |
| `SOUND_DIR` | folder | folder bahasa | Folder berkas suara, misalnya `/SOUNDS/en/`. |
| `MUTE` | switch | kosong | Posisi switch yang membisukan pengumuman. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Mengumumkan nomor halaman. |
| `ANNOUNCE_DELAY` | 0 sampai 5 detik | 0.6 | Jeda sebelum tombol diumumkan. |
| `ANNOUNCE_PAGE_DELAY` | 0 sampai 5 detik | 0.3 | Jeda sebelum halaman diumumkan. |
| `POPUP_TIME` | 0.5 sampai 10 detik | 3 | Lama jendela informasi tetap di layar (opsi `POPUP=`). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | Keadaan tombol saat dinyalakan: diingat atau bawaan. |
| `LED_OFF` | warna | `RM_BLUE` | LED tombol tidak aktif tanpa warna OFF. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Tombol aktif: sel terisi, sel berbingkai, atau tanpa penonjolan. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Tampilan penunjuk grup. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Penunjuk grup pada halaman yang diatur ke `MAIN`. |
| `SHADOW` | `YES`, `NO` | `YES` | Bayangan di bawah teks agar terbaca di atas gambar latar. |
| `EMPTY_TEXT` | 8 karakter | `EMPTY` dalam bahasa Inggris | Teks tombol yang tidak dipakai. Kosong: sel kosong. |
| `LOCK_ARMED` | kanal, `>` atau `<`, ambang dalam % | tidak ada | Syarat “drone armed”, misalnya `CH5 > 50`. |
| `LOCK_TOUCH` | `L1` sampai `L64` | tidak ada | Logical switch yang mematikan layar sentuh saat terkunci. |
| `LOCK_TEXT` | 16 karakter, tanpa aksen | `LOCKED` dalam bahasa Inggris | Teks yang tampil saat terkunci. |
| `BUTTONS` | `SW1` sampai `SW6`, `-` | keenamnya berurutan | Urutan tombol, `-` untuk tombol yang tidak ada (transmitter dengan empat tombol). |
| `PAGE_COUNTER_GV` | 1 sampai 15 | tidak ada | Firmware menghitung pergantian halaman di global variable ini (dengan dua special function “Adjust”). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Mode sentuh: tampilan dalam tata letak App mode, bilah atas digambar widget. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Mode sentuh: menggambar keempat trim. |
| `SIXPOS` | sumber, misalnya `6POS` | tidak ada | Transmitter dengan pemilih 6 posisi: keenam posisi adalah tombolnya. |
| `SIXPOS_APPLY` | switch | tidak ada | Bersama `SIXPOS`: switch yang menerapkan posisi saat ini ke halaman. |

**Nama switch.** Tulis seperti ditampilkan transmitter.

| Switch | Penulisan | Contoh |
| --- | --- | --- |
| Switch fisik: atas, tengah, bawah | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| Semua posisi kecuali satu | `!` di depan | `!SA_` |
| Trim menurut tempatnya: T1 mendatar kanan, T2 tegak kanan, T3 tegak kiri, T4 mendatar kiri | T, nomor, `-` atau `+` | `T3-`, `T2+` |
| Trim menurut stiknya | stik, `-` atau `+` | `Ail-`, `Ail+` |
| Logical switch | `L` dan nomornya | `L25` |

### [PAGE]

| Baris | Bawaan | Peran |
| --- | --- | --- |
| `NAME = text` | kosong | Nama halaman, paling banyak 50 karakter. |
| `TITLE = YES` | `NO` | Menampilkan nama di antara tombol dan tabel status. |
| `MAX_COLUMNS = n` | 3 | Tombol per baris, 1 sampai 6, paling banyak dua baris. |
| `GROUP_INDICATOR = ON`, `OFF` atau `MAIN` | `MAIN` | Penunjuk grup halaman ini. |
| `SOUND = file` | tidak ada | Suara saat halaman tampil, sebagai ganti nomornya. |
| `GROUP = SW1 SW2 SW3 : RADIO` | tidak ada | Membuat grup `RADIO` atau `EXCLUSIVE` dari tombol berurutan. |
| `SWn = ...` | — | Menjelaskan tombol n. Tanpa baris ini, atau dengan `SWn = NONE`, tombol tidak dipakai. |

Bila penunjuk ditampilkan, hanya satu grup yang boleh dimulai pada tiap baris tombol. Jika tidak, huruf **E** merah muncul di penunjuk: ubah pembagian grup atau jumlah kolom, atau atur `GROUP_INDICATOR = OFF`.

### Baris tombol

```
SWn = announcement, text, outputs, ON colour, OFF colour, options
```

| Kolom | Isi | Bila kosong |
| --- | --- | --- |
| pengumuman | Nama berkas suara, tanpa `.wav`. | Wajib. |
| teks | Teks sel, paling banyak 8 karakter, atau piktogram. | Nama pengumuman. |
| keluaran | Yang dikendalikan tombol, dipisahkan spasi (paling banyak 16). | Tanpa keluaran. |
| warna ON | Warna tombol aktif. | `GREEN` |
| warna OFF | Warna tombol tidak aktif. | LED sesuai `LED_OFF`, sel tanpa warna. |
| opsi | Kata kunci dipisahkan koma. | Tidak ada. |

Tanda hubung `-` berarti “tidak ada”.

| Keluaran | Efek | Untuk |
| --- | --- | --- |
| `L22` | Logical switch 22 mengikuti tombol. | Semua tombol. |
| `GV3=100` | Global variable 3 bernilai 100 saat tombol menyala. | Grup RADIO. |
| `GV3=100/0` | 100 saat tombol menyala, selain itu 0. | Tombol tunggal, grup EXCLUSIVE. |
| `PAGE_PREV`, `PAGE_NEXT` | Mengganti halaman pada setiap tekanan. | Tombol MOMENTARY menu Footer. |

Satu keluaran hanya milik satu tombol. Global variable dapat dipakai bersama oleh tombol dalam satu grup.

**Tombol tertaut.** Beberapa tombol di luar grup (di halaman berbeda, atau di halaman dan di menu Footer) dapat memiliki keluaran yang persis sama, misalnya `L30`. Mereka lalu berbagi satu keadaan: menekan salah satunya berlaku untuk semua, dan sel serta LED-nya menunjukkan keadaan yang sama. Tombol tertaut semuanya MOMENTARY atau tidak satu pun; tombol dalam grup tidak dapat berbagi keluarannya.

| Opsi | Efek |
| --- | --- |
| `DEFAULT` | Tombol menyala bila tidak ada yang diingat. |
| `MUTE` | Tanpa pengumuman untuk tombol ini. |
| `SOUND_OFF=file` | Suara saat tombol padam. |
| `TEXT_OFF=text` | Teks tombol yang tidak aktif. Hanya tombol tunggal. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | Sel berkedip saat tombol menyala, atau padam. Ritme dapat diatur: `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Menjadikan tombol sebagai gembok kunci saat terbang. Satu per berkas, tombol tunggal, tanpa keluaran. |
| `POPUP=text` | Pada setiap tekanan, jendela informasi menampilkan teks ini di atas segalanya selama `POPUP_TIME` detik, dengan nomor versi EdgeTX Switcher. Tombol bekerja pada saat yang sama. Paling banyak 60 karakter, tanpa koma. Untuk semua tombol, di halaman dan di menu Footer. |

Dalam berkas bawaan, roda gigi menu Footer (SW4) punya jendela informasi: satu tekanan juga menampilkan versi EdgeTX Switcher yang terpasang.

### [FOOTER_MENU]

```
[FOOTER_MENU]
SWITCH         = SF_, T3-, T3+, T2-, T2+
MAX_COLUMNS    = 6
MOMENTARY_TIME = 0.3
GROUP = SW1 : MOMENTARY
GROUP = SW6 : MOMENTARY
SW1 = prev, £P£ARROW_L_ON£P£, PAGE_PREV, YELLOW, GREEN, TEXT_OFF=£P£ARROW_L_OFF£P£, MUTE
SW6 = next, £P£ARROW_R_ON£P£, PAGE_NEXT, YELLOW, GREEN, TEXT_OFF=£P£ARROW_R_OFF£P£, MUTE
```

| Parameter | Bawaan | Peran |
| --- | --- | --- |
| `SWITCH` | `SF_` | 1 sampai 6 kendali yang menampilkan menu selama ditahan: switch sesaat, trim, atau logical switch. Bukan tombol SW1 sampai SW6, dan bukan kendali yang sudah mengganti halaman. |
| `MAX_COLUMNS` | 3 | Tombol per baris. Menu tidak boleh menutupi tombol halaman. |
| `MOMENTARY_TIME` | 0.3 | Lama pulsa tombol MOMENTARY, 0.1 sampai 5 detik. |
| `GROUP = SWn : MOMENTARY` | — | Menjadikan tombol MOMENTARY. Tanpa baris ini, ia tombol tunggal. |

Menu Footer tidak punya grup berisi beberapa tombol.

### Piktogram

Teks tombol dapat berupa piktogram, ditulis sendirian di kolomnya: `£P£NAME£P£` untuk bentuk terisi, `£P£NAME_OFF£P£` untuk garis tepi.

![Piktogram yang tersedia](../img/pictograms.png)

### [STATUS]: tabel status

Setiap sel mengawasi satu kanal dan menampilkan teks sesuai nilainya. Ia memilih baris yang nilainya paling dekat dengan nilai kanal.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Baris | Peran |
| --- | --- |
| `CELLS` | Jumlah sel, 1 sampai 12 (bawaan 6). |
| `MAX_COLUMNS` | Sel per baris (bawaan 3). |
| `Sn = CHn` | Sel n mengawasi kanal n (CH1 sampai CH32). |
| `Sn = value, name, text, display, colour, BLINK=` | Satu baris per nilai: nilai dalam % (-150 sampai 150), nama, teks paling banyak 8 karakter, `NONE`, `FRAME` atau `FILL`, warna, kedipan `BLINK=YES` atau `BLINK=0.7/0.3`. |

Tanpa baris `Sn` tidak ada tabel: tombol memakai seluruh tinggi layar.

### [TELEMETRY]: konfirmasi lewat telemetri

Bagian ini opsional dan memerlukan EdgeTX Switcher 0.7.3 atau lebih baru: skrip yang lebih lama menolak berkas yang memuatnya. Ia menjelaskan hingga 12 kanal; untuk masing-masing, sebuah sensor dan apa yang harus dikatakannya untuk tiap nilai kanal.

```
[TELEMETRY]
FAIL_DELAY = 3
CH5 = FM
CH5 = 0,    DISARMED
CH5 = 100,  ARMED
CH6 = FM, mode_fail, 5
CH6 = -100, IS ANGL STAB
CH6 = 0,    IS HOR
CH6 = 100,  IS ACRO AIR
```

| Baris | Peran |
| --- | --- |
| `FAIL_DELAY` | Batas waktu bersama sebelum tanda silang dan pengumuman, 0.5 sampai 20 detik (bawaan 3). |
| `FAIL_SOUND` | Pengumuman kegagalan bersama, di `SOUND_DIR`. Tanpa baris ini: “Telemetry failure” dalam bahasa Inggris, disertakan di `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = sensor, announcement, delay` | Kanal yang diperiksa dan nama sensor seperti ditampilkan transmitter. Pengumuman dan batas waktu kanal ini opsional; `-` memakai pengaturan bersama. |
| `CHn = value, check` | Satu baris per nilai kanal, seperti pada tabel status: nilai dalam %, lalu apa yang harus dikatakan sensor. |

| Pemeriksaan | Terkonfirmasi bila |
| --- | --- |
| `ARMED`, `DISARMED` | Drone armed, disarmed (sensor `FM`). |
| `IS ANGL STAB` | Teks sensor adalah salah satu kata ini. |
| `NOT RTH` | Teks sensor bukan salah satu kata ini. |
| `> 50`, `< 50` | Angka dari sensor lebih besar, lebih kecil. |
| `-` | Tidak pernah diperiksa: tanpa tanda, tanpa pengumuman. |

Tulis **setiap** nilai kanal, dengan `-` untuk yang tidak diperiksa: nilai yang hilang akan dibaca sebagai yang terdekat. Tanda muncul di setiap sel tabel status yang mengawasi kanal itu. Jika berkas suara tidak ditemukan, transmitter berbunyi bip dua kali.

### Warna

| Nama | Kode | Nama | Kode |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (LED mati) |
| `RM_BLUE` | 105C98 | | |

Warna lain ditulis dengan enam digit heksadesimal, tanpa `#`: `FF8800`.

> 🎨 **Kiat keterbacaan.** Simpan merah dan kedipan untuk keadaan berbahaya. Pakai satu warna untuk satu makna di setiap halaman. Jika semuanya berkedip, tidak ada yang menonjol.

### [TOPBAR]: bilah atas mode sentuh

Satu baris `ZONE = …` per zona, dari kiri ke kanan, paling banyak 8 zona. Lebarnya 1 sampai 7 unit; jumlahnya tidak melebihi lebar bilah (6 unit pada 480 px). Tanpa bagian `[TOPBAR]`, bilah menampilkan keadaan transmitter, halaman, dan jam.

| Zona | Baris | Contoh |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, width` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, width` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, width` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, width, source, label` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, width, number` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, width, text, colour` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, width, switch, text ON, colour ON, text OFF, colour OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

Label `VALUE`, nomor `TIMER` dan warna `TEXT` bersifat opsional. Teks paling banyak 12 karakter. Warna berupa nama atau nilai `RRGGBB`; `-` mempertahankan warna bawaan.

### Bahasa

`LANGUAGE` memilih bahasa pesan: Inggris, Prancis, Spanyol, Jerman, Italia, Portugis, Belanda, Polandia, Rusia, Jepang, Korea, Tionghoa, Arab, Indonesia. Bahasa Rusia, Jepang, Korea, dan Tionghoa memerlukan firmware EdgeTX dalam bahasa yang sama. Karena EdgeTX tidak punya huruf Arab, pesan tetap dalam bahasa Inggris dengan `AR`. Kata kunci dan teks tombol tidak pernah diterjemahkan.

## Pesan dan pemecahan masalah

EdgeTX Switcher tidak pernah diam: setiap masalah menghasilkan pesan.

### Tempat membaca pesan

| Tempat | Yang dibaca di sana |
| --- | --- |
| Layar tombol | Pesan lengkap: judul, lalu apa yang harus dilakukan. Kesalahan dalam berkas menyebutkan nomor baris terkait. |
| Bilah atas | “-/-”: mesin tidak berjalan. “ERR”: berkas mengandung kesalahan. “AUDIO -”: salah satunya. |
| Kartu SD | `/SCRIPTS/SWPAGE/error.log` berisi pesan kesalahan terakhir. |

### Pesan paling umum

| Pesan | Yang harus dilakukan |
| --- | --- |
| “EdgeTX Switcher belum berjalan” | Buat atau aktifkan lagi special function **Lua Script > swpage** (langkah ④), lalu nyalakan ulang transmitter. |
| “File tidak ada” | Beri berkas nama yang persis sama dengan model, di `/SCRIPTS/SWPAGE/`. |
| “library missing or unreadable” (pustaka hilang atau tidak terbaca) | Salin lagi `swlib.lua` ke kartu SD. |
| “EdgeTX 2.12 or newer is required” (perlu EdgeTX 2.12 atau lebih baru) | Perbarui transmitter. |
| “Layar ini perlu diatur” | Di UI Setup, tab layar itu: Layout = Full screen, Top bar aktif, Flight mode, Sliders, dan Trims mati (langkah ⑤). Dalam mode sentuh: tata letak App mode. |
| “Tombol sudah berubah” | Nyalakan ulang transmitter. |
| “file bukan teks biasa” | Simpan berkas sebagai UTF-8 atau ANSI. |
| “[TOPBAR]: paling banyak n unit di layar ini” | Kurangi lebar atau jumlah zona `[TOPBAR]`. |
| “SIXPOS: … unknown on this transmitter” (tidak dikenal di transmitter ini) | Tulis nama sumber pemilih seperti ditampilkan transmitter, atau hapus `SIXPOS` pada transmitter dengan tombol SW1 sampai SW6. |
| Pesan dengan nomor baris | Perbaiki baris yang ditunjukkan. Editor menampilkan pesan yang sama dan menunjuk barisnya. |

### Gejala tanpa pesan

| Gejala | Kemungkinan penyebab dan solusi |
| --- | --- |
| Halaman tidak berganti. | Switch `PAGE_PREV` atau `PAGE_NEXT` salah tulis: tulislah seperti ditampilkan transmitter. |
| Mengganti halaman menggeser stik. | Trim yang dipakai masih bekerja: nonaktifkan di mode terbang. |
| Warna LED salah setiap kali kedua. | Kotak “Allow Lua override” tidak dicentang. |
| Satu tekanan mengenai beberapa tombol. | Tombol berada dalam grup EdgeTX: atur “Group” ke “---”. |
| Tanda “!” merah pada sel. | Logical switch bukan Sticky, atau V1 dan V2 tidak di “----”. |
| Huruf “E” merah mengisi penunjuk. | Dua grup dimulai di baris yang sama: tinjau tata letak halaman. |
| Keadaan tidak kembali saat dinyalakan. | Tombol tidak punya keluaran, atau logical switch tidak “Persistent”. |
| Sebuah tombol tidak diumumkan. | Berkas suara hilang, atau switch `MUTE` sedang pada posisinya. |
| Penunjuk halaman atau AUDIO tidak muncul. | Pasang widget SwPgNum atau SwAudio di bilah atas (langkah ⑤, butir **9** sampai **12**). |
| Perubahan tidak berpengaruh. | Nyalakan ulang transmitter. |
| Silang merah padahal drone armed. | Telemetri mati atau terlalu lambat (pengaturan ELRS Telem Ratio, jangan pernah **Race**), atau batas waktu terlalu pendek. |
| Tidak ada centang maupun silang. | Sensor `FM` tidak ada di model, telemetri mati di drone, atau keadaan ini tidak punya pemeriksaan di `[TELEMETRY]`. |
| Teks atau garis hilang di layar, atau tertinggal padahal seharusnya tidak. | Buat berkas kosong `/WIDGETS/SwPage/classic.txt` di kartu SD dan nyalakan ulang transmitter: seluruh layar digambar ulang setiap kali, seperti sebelum versi 0.7.4. Laporkan juga, disertai foto. |
| Sentuhan tidak berfungsi. | Tekan lama layar. Periksa `TOUCH = ON` dan tata letak App mode. Selama kunci saat terbang, sentuhan mati. |
| Pemilih 6 posisi: sebuah posisi tidak berfungsi. | Posisi itu sudah terpasang: lewati posisi lain dulu, atau pakai switch `SIXPOS_APPLY`. |

> 🧭 **Cara.** Lihat bilah atas, baca pesannya, perbaiki baris yang ditunjukkan, lalu nyalakan ulang transmitter. Bila ragu, kembali ke salinan berkas terakhir yang berfungsi: editor menyimpan riwayat versi Anda.

## Keselamatan

EdgeTX Switcher dirancang agar tidak pernah meninggalkan keluaran dalam keadaan yang tidak diketahui.

- **Berkas diperiksa sebelum tindakan apa pun.** Pada kesalahan sekecil apa pun, tidak ada keluaran yang berubah.
- **Hanya tombol SW1 sampai SW6 yang memicu fungsi** (atau posisi pemilih 6 posisi), serta sentuhan sel dalam mode sentuh bila Anda mengaktifkannya. Tidak pernah sebuah switch.
- **Selama kunci saat terbang**, tombol, sentuhan, dan tombol widget tidak bekerja.
- **Grup RADIO selalu punya keluaran aktif.** Keluaran baru menyala sebelum yang lama padam.
- **Layar menunjukkan keadaan sebenarnya.** Keluaran yang diubah di tempat lain dalam model langsung dikembalikan.
- **Transmitter tidak pernah mulai dalam keadaan terkunci**, dan disarm selalu membuka kunci, bahkan jika skrip mengalami kesalahan. Jika kanal arming sesaat tidak terbaca saat terbang, transmitter tetap terkunci.
- **Jika transmitter menyala ulang sendiri saat terbang** (daya terputus atau macet), EdgeTX mulai lagi tanpa menjalankan skrip Lua. Logical switch Sticky mempertahankan keadaannya: fungsi Anda tetap seperti sebelumnya, tetapi tombol SW1 sampai SW6 dan tampilannya tidak lagi bekerja. Mendaratlah, lalu matikan dan nyalakan transmitter.

> ⚠️ **Tindakan pencegahan**
>
> - Lepas baling-baling sebelum mencoba pengaturan yang memengaruhi throttle.
> - Biarkan arming pada switch fisik transmitter.
> - Setelah setiap perubahan, periksa setiap tombol, halaman demi halaman.
> - Simpan salinan berkas Anda di luar transmitter.

### Beban pada transmitter

EdgeTX Switcher dibuat agar tetap ringan, bahkan di transmitter yang paling lemah:

- EdgeTX menghitung dan mengirim kanal dalam tugas berprioritas; skrip Lua selalu berjalan setelahnya. Karena itu EdgeTX Switcher tidak dapat menunda kendali terbang.
- Layar hanya digambar ulang di bagian yang berubah. Dua puluh kali per detik, skrip memakai sekitar 580 instruksi Lua dan tampilan sekitar 300, dengan batas 20.000 dari EdgeTX. Menekan tombol memerlukan sekitar 5.000, dan mengganti halaman paling banyak 14.000. Dengan dua belas kanal yang diperiksa lewat telemetri, jumlah maksimum, skrip mencapai 3.000. Angka ini diukur di bangku uji, dengan kode skrip yang sebenarnya.
- Dengan firmware EdgeTX 2.12.5 yang dikompilasi untuk komputer, tampilan transmitter memerlukan sekitar setengah kerja versi 0.7.3 untuk gambar yang sama.
- Berkas pengaturan dibaca sedikit demi sedikit saat mulai, lalu bagian yang hanya dipakai untuk membacanya dihapus dari memori.

Untuk melihat beban sebenarnya di transmitter Anda, buka layar **Statistics** pada menu utama, halaman **DEBUG**: **Tmix max** adalah penghitungan kanal terlama, dan **Lua scripts** menunjukkan lama skrip yang terpanjang. Atur ulang nilai di halaman ini, pakai transmitter di darat selama beberapa menit sambil mengganti halaman, lalu baca lagi.

## Transmitter yang kompatibel

EdgeTX Switcher menyesuaikan diri dengan ukuran layar, huruf, dan LED transmitter. Berkas yang sama menghasilkan layar yang sama di setiap transmitter.

![Pengaturan yang sama pada empat ukuran layar](../img/radios.png)

| Transmitter | Layar | Yang harus dilakukan | Status |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Tidak ada | ✅ Dicoba di transmitter |
| RadioMaster TX15, GX15 | 480 × 320 | Tidak ada | Direncanakan, belum dicoba |
| RadioMaster TX16S MK3 | 800 × 480 | Tidak ada | Direncanakan, belum dicoba |
| RadioMaster GX10 | 320 × 240 | Tidak ada (EdgeTX lebih baru dari 2.12.5) | Direncanakan, belum dicoba |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Tidak ada | Direncanakan, belum dicoba |
| Jumper T18H7 | 480 × 272 | Tidak ada | Direncanakan, belum dicoba |
| HelloRadioSky V15 | 480 × 272 | Tidak ada | Direncanakan, belum dicoba |
| HelloRadioSky V12 | 320 × 240 | Tidak ada | Direncanakan, belum dicoba |
| FlySky ST16 | 480 × 320 | Tidak ada | Direncanakan, belum dicoba |
| Jumper T15 | 480 × 320 | Tombol diatur ke **Toggle**: LED-nya tidak dapat dikendalikan. | Direncanakan, belum dicoba |
| FlySky PA01 | 320 × 240 | Empat tombol: `BUTTONS = SW1 SW2 SW3 SW4 - -` | Direncanakan, belum dicoba |
| RadioMaster TX16S MK II dan MK I, Jumper T16 dan T18 | 480 × 272 | Pemilih 6 posisi: `SIXPOS = 6POS` | ⚠️ Eksperimental: belum pernah dicoba di transmitter sungguhan |

“Direncanakan, belum dicoba”: transmitter sudah diperhitungkan (ukuran layar, huruf, LED, tombol) dan diperiksa di bangku uji, tetapi belum ada yang benar-benar mencobanya. Lakukan uji lengkap di darat, tanpa baling-baling, sebelum terbang.

| Tidak didukung | Alasan |
| --- | --- |
| Transmitter dengan layar monokrom (Boxer, Zorro, TX12, Pocket, MT12…) | Widget memerlukan layar warna. |
| Transmitter warna tanpa tombol fungsi maupun pemilih 6 posisi (FlySky NV14, EL18…) | Tidak ada tombol yang dapat dijadikan halaman tombol. |

Mode sentuh memerlukan transmitter dengan layar sentuh (TX15, TX16S, T18…). Pada layar selebar 320 px, sebaiknya paling banyak tiga kolom dan teks pendek.

## Glosarium

| Istilah | Definisi |
| --- | --- |
| 2POS | Jenis tombol yang berganti posisi pada setiap tekanan. |
| Pemilih 6 posisi | Enam tombol menyala, hanya satu yang tertekan pada satu waktu (TX16S MK II, T16, T18). |
| App mode | Tata letak tampilan EdgeTX: satu widget di seluruh layar, tanpa bilah atas EdgeTX dan trim. |
| Layar penuh | Keadaan widget yang menerima sentuhan dan tombol transmitter. Dicapai dengan tekanan lama. |
| Bilah atas | Pita di bagian atas layar: keadaan transmitter, jam, widget bilah atas. |
| Mode sentuh | Pilihan EdgeTX Switcher untuk menyentuh sel di layar. |
| Global variable | Angka model, GV1 sampai GV15, yang dibaca oleh mix. |
| Grup | Tombol berurutan yang membentuk satu pengaturan: hanya satu yang menyala pada satu waktu. |
| Penunjuk grup | Sel persegi di kiri baris: nomor tombol aktif dalam grup. |
| Logical switch | Switch virtual model, L01 sampai L64. |
| Kanal | Sinyal yang dikirim ke drone, CH1 sampai CH32. |
| Mesin | Skrip `swpage.lua`. Ia membaca tombol dan mengendalikan keluaran, LED, dan pengumuman. |
| Menu Footer | Baris tombol yang sama untuk semua halaman, tampil selama switch-nya ditahan. |
| Tombol MOMENTARY | Tombol menu Footer yang memberi pulsa singkat pada setiap tekanan. |
| Keluaran | Yang dikendalikan tombol: logical switch atau global variable. |
| Halaman | Kumpulan fungsi untuk enam tombol. |
| Sensor | Nilai yang diterima dari drone lewat telemetri, tercantum di **Model > Telemetry**. `FM` adalah mode terbang. |
| Tombol tunggal | Tombol di luar grup: setiap tekanan menyalakan atau memadamkannya. |
| Special function | Baris model yang memicu tindakan. Salah satunya menjalankan mesin. |
| Tabel status | Sel di bagian bawah layar yang menunjukkan keadaan kanal. |
| Sticky | Jenis logical switch yang mempertahankan keadaannya. Hanya jenis ini yang dapat dikendalikan skrip. |
| SwPage, SwPgNum, SwAudio | Nama teknis widget: tabel tombol, penunjuk halaman, dan penunjuk AUDIO ON / OFF. |
| Telemetri | Informasi yang dikirim drone ke transmitter. |
| Toggle | Jenis tombol yang hanya menyala selama ditekan. |
| Widget | Program tampilan kecil yang dipasang di zona layar. |

## Melaporkan masalah

Masalah, pertanyaan, dan gagasan ditulis di halaman proyek di GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Diperlukan akun GitHub gratis. Harap menulis dalam **bahasa Inggris atau Prancis**.

Sebutkan transmitter, versi EdgeTX-nya, versi EdgeTX Switcher (ditunjukkan roda gigi menu Footer pada berkas bawaan), apa yang Anda lakukan, apa yang Anda harapkan, dan apa yang terjadi. Pesan yang ditampilkan transmitter, berkas pengaturan Anda (`/SCRIPTS/SWPAGE/<model>.txt`), dan foto layar sangat membantu. Di editor, ⚙️ > **Laporkan masalah** menyalinkan informasi yang berguna untuk Anda.

Laporan bersifat publik: jangan sertakan hal pribadi.

## Riwayat versi

Riwayat ditulis dalam bahasa Inggris: [Version history](../EN/MANUAL.md#version-history).

## Lampiran: pemasangan manual

Lampiran ini hanya untuk yang tidak ingin memakai editor: editor mengerjakan sendiri semua yang ada di bawah ini.

Gambar berasal dari transmitter 480 x 320 dalam bahasa Inggris. Di transmitter tanpa layar sentuh, roda gulir dan tombol ENTER menggantikan sentuhan.

### ① Menyalin berkas ke kartu SD

Unduh `EdgeTX-Switcher_v<version>.zip` dari [halaman unduhan](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Ekstrak paket dan salin isinya ke direktori utama kartu SD: folder `SCRIPTS` dan `WIDGETS` akan menempati tempatnya sendiri. Di kartu, berkas mempertahankan nama teknisnya.

| Berkas | Folder kartu SD |
| --- | --- |
| `swpage.lua` (mesin) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` dan folder `LANG` | `/SCRIPTS/SWPAGE/` |
| berkas pengaturan Anda | `/SCRIPTS/SWPAGE/` |
| widget **SwPage** (tombol dan tabel) | `/WIDGETS/SwPage/` |
| widget **SwPgNum** (penunjuk halaman) | `/WIDGETS/SwPgNum/` |
| widget **SwAudio** (penunjuk AUDIO ON / OFF) | `/WIDGETS/SwAudio/` |

**Berkas pengaturan bernama persis sama dengan model.** Untuk model “TinyWhoop”, namanya `TinyWhoop.txt`. Contoh berkomentar tersedia dalam setiap bahasa: `LANG/EN/MODEL_EXAMPLE.txt`, `LANG/FR/MODEL_EXAMPLE.txt`…

Berkas suara pengumuman (`.wav`) ditaruh di folder suara bahasa Anda, misalnya `/SOUNDS/en/`.

### ② Menyiapkan tombol SW1 sampai SW6

Sentuh logo EdgeTX, lalu **Model Settings**, dan gulir ke bawah sampai **Customizable Switches**. Atur keenam tombol seperti ini:

| Pengaturan | Nilai |
| --- | --- |
| Type | **2POS** |
| Group | **---** (tidak ada) |
| Allow Lua override, di bawah warna OFF | **aktif** |
| Allow Lua override, di bawah warna ON | **aktif** |

Di **Pre-start Checks**, bagian **Switches**, sentuh SW1 sampai SW6 hingga berwarna putih. Jika tidak, transmitter berhenti pada peringatan setiap kali dinyalakan: EdgeTX Switcher yang memulihkan keadaan tombol.

Di transmitter dengan pemilih 6 posisi, langkah ini tidak diperlukan.

### ③ Menyiapkan logical switch

Setiap logical switch yang dikendalikan tombol diatur seperti ini: fungsi **Sticky**, V1 dan V2 di **---**, **Persistent aktif**. Variabel global tidak memerlukan pengaturan.

Untuk kunci saat terbang, tambahkan:

- logical switch **L60**: Sticky, V1 dan V2 di **---**, **Persistent mati**;
- sebuah special function: switch **L60**, aksi **No Touch**, aktif.

### ④ Menjalankan mesin

Di **Model Settings**, tab **Special Functions**, sentuh **+**, pilih baris kosong, lalu isi:

| Trigger | Function | Value | Repeat | Enable |
| --- | --- | --- | --- | --- |
| **ON** | **Lua Script** | **swpage** | **On** | **aktif** |

![Di kiri, special function; di kanan, keenam tombol dari langkah ②](../EN/img/install_model.png)

### ⑤ Memasang widget

Sediakan satu layar untuk tombol: layar Anda yang lain tidak berubah.

![Menu UI Setup, lalu tab + dan tombol Add Screen](../EN/img/install_screen1.png)

- **1** dan **2**: sentuh logo EdgeTX di kiri atas, lalu **UI Setup**.
- **3** dan **4**: sentuh tab **+**, lalu **Add Screen**. Pengaturan layar baru terbuka.

![Tata letak Full screen, lalu tiga pengaturan yang harus dimatikan](../EN/img/install_screen2.png)

- **5**: sentuh gambar di samping **Layout** dan pilih **Full screen**.
- **6**: matikan **Flight mode**, **Sliders**, dan **Trims**. Biarkan **Top bar** aktif.
- **7**: sentuh **Setup widgets**, lalu bingkainya.

![Widget SwPage, lalu tab bilah atas](../EN/img/install_screen3.png)

- **8**: pilih **SwPage**. Sentuh logo EdgeTX untuk kembali ke pengaturan.
- **9** dan **10**: sentuh tab pertama, **Top Bar**, lalu **Setup widgets**.

![Kotak kosong di bilah, lalu widget SwPgNum](../EN/img/install_bar.png)

- **11**: sentuh kotak kosong. Bila transmitter menawarkan “Remove widget”, kotak itu terisi meskipun tampak kosong: coba yang berikutnya.
- **12**: pilih **SwPgNum**, penunjuk halaman. Lakukan hal yang sama dengan **SwAudio** di kotak lain bila berkas Anda punya baris `MUTE`: widget ini menunjukkan saat pengumuman dibisukan.

Kembali ke layar utama, lalu geser ke layar baru (atau tombol PAGE).

![Tombol, dengan dua penunjuk di bilah atas](../EN/img/install_done.png)

### ⑥ Membebaskan trim yang dipakai

Trim yang mengganti halaman atau menampilkan menu Footer tidak boleh lagi menggeser stiknya. Di **mode terbang** model, nonaktifkan setiap trim itu. EdgeTX Switcher tetap dapat memakainya.

> ⚠️ Trim yang dinonaktifkan tidak lagi men-trim stiknya. Pada drone FPV (Betaflight, iNav), trim tidak dipakai saat terbang: tidak ada bedanya. Pada pesawat, glider, atau helikopter, jangan pakai trim stik untuk EdgeTX Switcher.
