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

## Memperbarui

Ganti `index.html` dengan versi baru. Desain yang tersimpan di alamat yang sama tidak terpengaruh.

## Privasi

Desain, foto, dan dokumen diproses di browser dan tidak dikirim ke mana pun. Font dan pustaka di bawah diambil dari internet, jadi aplikasi butuh koneksi. Repositori publik memperlihatkan kode aplikasi, bukan desainmu.

## Isi

| File | Fungsi |
| --- | --- |
| `index.html` | Seluruh aplikasi |

Model penghapus latar foto (sekitar 16 MB) diambil dari jsDelivr saat pertama dipakai, diperiksa keasliannya, lalu disimpan di browser. Kalau ingin menyimpannya sendiri, tambahkan `hapus-latar/u2netp.txt` dan `hapus-latar/ort.wasm` ke repositori.

## Komponen pihak ketiga

Fabric.js (MIT), Tailwind CSS (MIT), Lucide (ISC), jsPDF (MIT), PptxGenJS (MIT), qrcode-generator (MIT), PDF.js (Apache-2.0), heic2any (MIT), ONNX Runtime Web (MIT), U²-Net (Apache-2.0), Google Fonts (sebagian besar SIL OFL).
