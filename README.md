# Angga Muhammad Galih

Portofolio pribadi dengan React dan Vite. Bahasa utama Indonesia. Pilihan bahasa disimpan secara lokal di browser.

## Menjalankan proyek

Gunakan Node.js 22.12+ atau Node.js 24 dan npm.

```sh
npm ci
npm run dev
```

Untuk menguji versi produksi secara lokal, jalankan `npm run build` lalu `npm run preview`. Hasil build berada di folder `build/`. Konfigurasi Vercel menggunakan Vite dan tetap memakai nama folder build versi sebelumnya.

## Memperbarui isi

- Edit kedua bahasa di `src/content.js`. Urutan bagian mengikuti daftar `sections`.
- Edit komponen dan navigasi di `src/App.jsx` serta gaya responsif di `src/index.css`.
- Empat ilustrasi konseptual di `public/chapters.webp` ditampilkan melalui `src/Artwork.jsx` saat halaman digulir. Proyek internal hanya memuat ringkasan pekerjaan.
- Video beranda `public/typing.mp4` berdurasi 16 detik. Gambar `public/typing.webp` ditampilkan saat pemutar belum dimulai atau pengunjung memilih pengurangan gerakan.
- Latar kontak `public/blue-hour.webp` merupakan ilustrasi anime yang dibuat dengan alat imagegen bawaan. Karakter ini fiktif. Musik orisinal di `src/music.js` memakai Web Audio dan diputar sesuai pilihan pengunjung.
- Pembuka, efek langit dan animasi gulir ada di `src/Motion.jsx`. Pembuka bisa dilewati, diputar ulang dari bawah halaman, dan dinonaktifkan otomatis bila pengunjung memilih pengurangan gerakan di perangkatnya.
- Jika domain berubah, sesuaikan alamat gambar Open Graph di `index.html`.

Font DM Sans dimuat dari paket Fontsource dan disajikan secara lokal. Lisensi ada di `public/credits.txt`.

## Blue Hour Studio

- Mode otomatis memakai waktu lokal perangkat pengunjung. Pagi dimulai pukul 06.00, senja pukul 16.00 dan malam pukul 19.00. Pilihan manual bertahan sampai pengunjung memilih Otomatis. Jam pada bagian lokasi tetap menunjukkan WIB.
- Pilihan suasana dan kontrol audio ada di `src/Studio.jsx`. Pilihan tema, bahasa, lagu dan volume disimpan di browser. Pemutaran audio membutuhkan tindakan pengunjung.
- `src/Window.jsx` memasang ilustrasi pagi dan senja di kaca jendela, menambahkan jejak hujan dan menempatkan tombol di atas monitor. Aset gambar dibuat dengan ImageGen. Koordinat mengikuti video 1664 × 936.
- Empat aransemen di `src/music.js` menggunakan Web Audio. Ikon awan mengaktifkan efek visual beserta suara hujan. Tombol Suara hujan pada pemutar mengontrol audionya secara terpisah.
- Monitor dan tombol Terminal membuka `src/Console.jsx`. Terminal ini hanya menampilkan konten lokal untuk perintah yang dikenali. Gunakan help untuk daftar perintah. Tombol panah atas dan bawah menelusuri riwayat sesi, Tab melengkapi perintah dan Esc menutup terminal.
- Untuk menguji kejutan Chelsea, klik logo Angga lima kali berturut-turut. Efek hilang setelah lima detik.
