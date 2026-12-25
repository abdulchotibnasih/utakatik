# UtakAtik Studio Desain

Aplikasi desain di browser: carousel, poster, foto, grafik, tabel, dan video pendek. Tanpa server dan tanpa akun.

## Memasang di GitHub Pages

1. Buat repositori baru, misalnya `utakatik`.
2. Unggah `index.html` ke halaman paling depan repositori.
3. Buka **Settings → Pages**. Di **Source** pilih **Deploy from a branch**, lalu pilih `main` dan `/ (root)`, dan simpan.
4. Tunggu beberapa menit. Alamatnya `https://NAMA-AKUN.github.io/utakatik/`.

## Memindahkan desain lama

Desain disimpan di browser, terpisah untuk tiap alamat, jadi tidak ikut pindah sendiri.

1. Di alamat lama: **Proyek → Ekspor backup**.
2. Di alamat baru: **Proyek → Impor backup**, lalu pilih file tadi.

Membersihkan data browser juga menghapus desain. Simpan backup secara rutin.

## Font sendiri di semua perangkat

1. Di aplikasi: tab **Teks**, bagian **Font sendiri**, pilih **Pakai di semua perangkat**, lalu unduh `font-pribadi.txt`.
2. Unggah file itu ke repositori ini, di sebelah `index.html`.
3. Buka tautan khususnya sekali di tiap perangkat.

Isi file terenkripsi. Hanya pemegang tautan yang bisa memakai fontnya, jadi jangan sebarkan tautannya.

## Kerja bareng

Buka desain, pilih **Bagikan**, lalu **Buat tautan**. Ada tautan untuk mengedit dan tautan untuk melihat saja. Tautannya bisa dibuka kapan saja, juga saat pemiliknya sedang tidak membuka desainnya.

Desain yang dibagikan disimpan di Firebase Realtime Database (Singapura, paket gratis) dalam keadaan terenkripsi. Kuncinya ada di dalam tautan, jadi yang tersimpan di Firebase tidak bisa dibaca tanpa tautan itu. **Berhenti berbagi** atau menghapus desain secara permanen juga menghapus salinannya di Firebase.

Aturan keamanan database ada di `firebase-rules.json`. Kode `apiKey` di `index.html` memang bersifat publik: yang melindungi data adalah aturan itu dan enkripsinya.

Batas: file di atas 25 MB tidak ikut terkirim, pakai **Kirim lewat file**. Paket gratis Firebase membatasi jumlah orang yang tersambung bersamaan, ruang simpan, dan unduhan per bulan. Pemakaiannya terlihat di Firebase Console, bagian Usage.

## Sinkron antarperangkat

Klik **Sinkron** di Beranda, pilih desain yang ikut, lalu **Nyalakan sinkron**. Buka tautan atau kode QR-nya sekali di perangkat lain. Desain, folder, Brand Kit, unggahan (sampai 10 MB), font, dan kalender akan sama di semua perangkat. Isinya dikunci di browser, dan kuncinya hanya ada di tautan itu, jadi simpan tautannya untuk dirimu sendiri.

Hanya perangkat berizin yang bisa membuat tautan atau menyalakan sinkron di alamat ini. Tautan izin untuk teman ada di **Sinkron → Pengaturan lain**.

## Kalender konten

Menu **Kalender** menampilkan jadwal posting, target per hari, dan hari yang masih kurang. Status **Disetujui** atau **Perlu revisi** dari tautan lihat muncul di kartu desain dan di kalender.

## Foto gratis

**Unggahan → Cari foto gratis** mencari di Openverse dan Wikimedia Commons. Foto yang lisensinya meminta nama pembuat ditandai, dan kreditnya bisa ditambahkan ke caption. Pexels bisa dipakai dengan kunci gratis milikmu sendiri.

## Backup

**Proyek → Backup otomatis**: pilih satu folder di laptop (Chrome atau Edge), lalu salinan semua desain ditulis sendiri ke sana.

## Memperbarui

Ganti `index.html` dengan versi baru. Desain yang tersimpan di alamat yang sama tidak terpengaruh.

## Privasi

Desain, foto, dan dokumen diproses di browser dan tidak dikirim ke server mana pun. Kalau kamu membagikan desain, salinan terenkripsinya disimpan di Firebase supaya orang yang punya tautanmu bisa membukanya. Kalau sinkron dinyalakan, salinan terkunci dari desain yang kamu pilih juga disimpan di sana. Kata yang kamu ketik di pencarian foto dikirim ke Openverse, Wikimedia, atau Pexels. Font dan pustaka di bawah diambil dari internet, jadi aplikasi butuh koneksi. Repositori publik memperlihatkan kode aplikasi, bukan desainmu.

## Isi

| File | Fungsi |
| --- | --- |
| `index.html` | Seluruh aplikasi |
| `font-pribadi.txt` | Font sendiri, terenkripsi |
| `firebase-rules.json` | Aturan keamanan database untuk kerja bareng |
| `sw.js`, `manifest.webmanifest`, `ikon-*.png` | Agar bisa dipasang seperti aplikasi dan dibuka tanpa internet |

Model penghapus latar foto (sekitar 16 MB) diambil dari jsDelivr saat pertama dipakai, diperiksa keasliannya, lalu disimpan di browser. Kalau ingin menyimpannya sendiri, tambahkan `hapus-latar/u2netp.txt` dan `hapus-latar/ort.wasm` ke repositori.

## Komponen pihak ketiga

Fabric.js (MIT), Tailwind CSS (MIT), Lucide (ISC), jsPDF (MIT), PptxGenJS (MIT), qrcode-generator (MIT), PDF.js (Apache-2.0), heic2any (MIT), ONNX Runtime Web (MIT), Firebase JS SDK (Apache-2.0), U²-Net (Apache-2.0), Google Fonts (sebagian besar SIL OFL).
