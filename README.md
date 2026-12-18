# Tani Jaya

Profil usaha dengan katalog 12 komoditas, 32 artikel dan 33 animasi lokal. Situs menggunakan Next.js, Tailwind CSS, Framer Motion, dan Poppins.

## Pratinjau

Gunakan Node.js 22 LTS atau lebih baru dan npm. Jalankan dari folder utama proyek.

```sh
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal.

## Konten

- Data produk, layanan, dan pengaturan kontak berada di `lib/content.ts`.
- Pasangan panduan perawatan dan penyakit untuk setiap komoditas terdaftar di `guidePairs` dalam `lib/crop-guides.ts`. Isi artikel ada di berkas yang sama, `lib/growing-guides.ts`, dan `lib/articles.ts`. Gunakan slug unik. Artikel baru masuk ke daftar blog dan sitemap saat build.
- Untuk mengubah perjalanan interaktif di beranda, lihat `components/Journey.tsx`. Foto dan catatan sumber gambar ada di `public/photos/`.
- Ubah `.env.example` menjadi salinan bernama `.env.local` untuk mengisi kontak resmi. Isi `NEXT_PUBLIC_SITE_URL` sebelum build bila domain berubah. Nilai dengan awalan `NEXT_PUBLIC_` dapat dilihat pengunjung.

## Animasi

Video siap pakai, poster, dan teks pendamping berbahasa Indonesia tersimpan di `public/video/`. Menjalankan atau membangun situs tidak memerlukan aplikasi video tambahan.

Jika ingin mengubah animasi, gunakan FFmpeg dengan encoder libx264 dan paket Node.js `@napi-rs/canvas`. Buka `tools/film/stories.txt` untuk mengubah urutan adegan dan teks. Baris pertama berisi slug, nama berkas komoditas dan judul singkat. Setiap baris adegan berikutnya berisi jenis animasi, judul, dan penjelasan enam detik. Pisahkan kolom dengan tanda `|` dan sisakan satu baris kosong di antara video.

```sh
npm install --no-save --package-lock=false @napi-rs/canvas@1.2.1
node tools/film/render.cjs
```

Perintah ini membuat ulang 32 animasi dan memperbarui `lib/film-index.json`. Jalankan `node tools/film/cabai.cjs` hanya untuk membuat ulang video awal perawatan cabai merah yang menggunakan ilustrasi terpisah. Untuk mengatur lokasi FFmpeg gunakan variabel lingkungan `FFMPEG`.

## Build statis

```sh
npm run typecheck
npm run build
```

Gunakan folder `out/` sebagai direktori utama server HTTP untuk membuka hasil build. Browser memerlukan jalur situs yang benar agar font, gambar, video, dan navigasi termuat.

## Penjemputan dan SEO lokal

Informasi penjemputan hasil panen gratis berlaku di wilayah Candipuro, Kabupaten Lumajang. Alamat dan email bawaan terdapat di `lib/content.ts`. Saat alamat resmi berubah, perbarui juga komponen alamat terstruktur pada `businessAddress`. Formulir penjemputan menyusun draf di aplikasi email pengunjung. Situs tidak menyimpan data formulir dan tidak mengonfirmasi jadwal secara otomatis.

Tanpa domain, hasil build memakai alamat pratinjau lokal. Saat domain tersedia, ganti URL contoh di bawah dengan domain utama situs. Perintah ini membuat ulang berkas statis dan menguji metadata secara lokal, tanpa memublikasikan situs.

```sh
npm run build:public -- https://contoh.id
```

Alternatifnya, tetapkan `NEXT_PUBLIC_SITE_URL` di `.env.local`, jalankan `npm run build`, lalu `npm run check:seo`. Gunakan satu alamat utama yang konsisten. Jika memakai metode verifikasi tag HTML Google Search Console, isi `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` dengan nilai atribut `content` sebelum membuat build.

Untuk peluncuran, gunakan isi folder `out/` dari build domain final. Pastikan halaman publik bisa diakses tanpa login. Di hosting, arahkan versi alamat lain ke alamat utama secara permanen. Setelah tayang, verifikasi kepemilikan situs di [Google Search Console](https://search.google.com/search-console/about), kirim `/sitemap.xml` milik domain utama dan periksa URL beranda, layanan penjemputan, serta kontak. Gunakan [Rich Results Test](https://search.google.com/test/rich-results) untuk memeriksa data terstruktur pada halaman publik. Jika bisnis memenuhi syarat, lengkapi [Profil Bisnis Google](https://support.google.com/business/answer/7091?hl=id) dengan alamat dan informasi layanan yang sama.

Pemeriksaan `npm run check:seo` menguji konsistensi metadata, tautan internal, sitemap, berkas gambar dan video, informasi usaha, serta data terstruktur utama. Hasil pemeriksaan lokal tidak menjamin pengindeksan atau posisi tertentu di Google.
