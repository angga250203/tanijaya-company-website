import type { Article } from "./articles";

const pepperGuide = {
  label: "University of Minnesota Extension — Perawatan tanaman cabai",
  url: "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-peppers",
};
const spottingGuide = {
  label: "University of Minnesota Extension — Bercak bakteri pada tomat dan cabai",
  url: "https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/disease-and-insect-management/bacterial-spot-of-tomato-and-pepper",
};

export const growingGuides: Article[] = [
  {
    slug: "cara-merawat-tanaman-cabai",
    title: "Cara merawat cabai merah setelah pindah tanam",
    category: "Perawatan",
    photo: "bibit",
    description:
      "Panduan dan video singkat untuk mengecek kelembapan tanah, menyiram, memasang mulsa, dan memantau tanaman cabai.",
    intro:
      "Dua bedengan yang bersebelahan bisa membutuhkan air pada waktu berbeda. Bedengan di tepi jalan mungkin cepat kering, sementara bagian yang terlindung pohon masih lembap. Sebelum membuka selang, luangkan waktu untuk memeriksa beberapa titik.",
    video: { file: "perawatan-cabai", title: "Empat langkah merawat tanaman cabai", seconds: 24 },
    sections: [
      {
        title: "Cek tanah di sekitar akar",
        body: [
          "Setelah bibit dipindahkan, rapatkan tanah di sekeliling akar dengan lembut lalu siram. Pada kunjungan berikutnya, singkap sedikit permukaan tanah di samping tanaman. Raba bagian bawahnya tanpa mengganggu akar.",
          "Jika masih lembap, periksa lagi nanti. Bila permukaan cepat mengering tetapi tanah di bawahnya terasa basah, periksa aliran air di sekitar bedengan. Lakukan pengecekan yang sama pada tanaman di tengah dan di tepi barisan.",
        ],
      },
      {
        title: "Siram perlahan di pangkal tanaman",
        body: [
          "Arahkan air ke tanah di sekitar pangkal dan beri waktu untuk meresap. Jika air mulai menggenang, hentikan alirannya. Periksa saluran pembuangan dan apakah tanah di bawah permukaan cukup basah.",
          "Tanah berpasir biasanya lebih cepat kehilangan air. Setelah hujan, cek kembali kondisi tanah sebelum mengikuti jadwal penyiraman biasa. Menjaga daun tetap kering saat menyiram juga membantu mengurangi percikan dari tanah.",
        ],
      },
      {
        title: "Jaga kelembapan dengan mulsa",
        body: [
          "Bersihkan gulma kecil dengan hati-hati. Hamparkan jerami bersih di permukaan tanah dan sisakan sedikit ruang di pangkal batang. Mulsa membantu memperlambat penguapan dan mengurangi pertumbuhan gulma.",
          "Saat memeriksa kelembapan, angkat mulsa di satu titik lalu kembalikan setelah selesai. Rapikan kembali bagian yang tersingkap setelah hujan atau angin kencang.",
        ],
      },
      {
        title: "Perhatikan perubahan pada daun dan buah",
        body: [
          "Amati pucuk, bagian bawah daun, dan buah pertama yang muncul. Jika melihat daun mengeriting atau bercak baru, tandai tanaman dan potret bagian yang berubah. Sertakan satu foto seluruh tanaman sebagai pembanding.",
          "Catat kapan perubahan terlihat dan apakah tanaman di sebelahnya mengalami hal serupa. Informasi ini memudahkan penyuluh membantu menilai penyebabnya.",
        ],
      },
    ],
    sources: [pepperGuide, spottingGuide],
    more: ["Kenali tanda penyakit kuning pada cabai", "/blog/penyakit-kuning-pada-cabai/"],
  },
  {
    slug: "bibit-cabai-merah-warrior-sandi-08",
    title: "Memilih bibit cabai merah antara Warrior dan Sandi 08",
    category: "Bibit",
    photo: "cabai-di-pohon",
    keywords: ["warior", "cabai besar", "benih cabai merah", "sandi08"],
    description:
      "Dua pilihan bibit cabai merah dan cara mencocokkannya dengan lahan, musim tanam, serta ukuran buah yang dicari pembeli.",
    intro:
      "Untuk cabai merah besar, dua pilihan yang kami sarankan masuk daftar pertimbangan adalah Warrior dan Sandi 08. Sebelum membeli benih atau memesan bibit siap tanam, bawa satu acuan sederhana ke kios, yaitu contoh buah yang biasa diterima pembeli.",
    sections: [
      {
        title: "Warrior untuk kebutuhan cabai merah besar",
        body: [
          "BISI mencantumkan Warrior dalam kelompok cabai merah besar. Periksa ejaan Warrior pada kemasan saat berbelanja. Jika membeli bibit dalam baki, minta penjual memperlihatkan label benih asalnya.",
          "Tunjukkan foto contoh buah kepada penjual atau petani yang pernah menanam Warrior di sekitar kebun Anda. Tanyakan panjang dan bentuk yang biasa mereka panen, lalu bandingkan dengan permintaan pasar tujuan.",
        ],
      },
      {
        title: "Sandi 08 sebagai pembanding di kebun",
        body: [
          "Masukkan Sandi 08 ke dalam perbandingan jika Anda punya akses ke benih berlabel atau bibit dengan asal yang jelas. Tanyakan pengalaman petani setempat pada musim yang sama dengan rencana Anda.",
          "Pertanyaan yang berguna antara lain kapan buah mulai bisa dipetik, seberapa sering panen dilakukan, dan bagian hasil yang harus dipisahkan karena ukuran atau bentuk. Catat lokasi dan musim dari setiap jawaban.",
        ],
      },
      {
        title: "Bandingkan hasil yang diterima pembeli",
        body: [
          "Bila keduanya tersedia, uji di dua petak kecil dengan jumlah tanaman dan perawatan yang sebanding. Pasang penanda nama sejak awal dan simpan catatan setiap pemetikan secara terpisah.",
          "Misalnya, dari 10 kg panen sebuah petak, pembeli menerima 8 kg sesuai ukuran yang diminta. Catat 8 kg itu sebagai hasil yang sesuai pesanan. Lakukan perhitungan serupa untuk petak kedua, lalu pertimbangkan biaya bibit dan waktu sortasi.",
        ],
      },
    ],
    sources: [
      {
        label: "BISI International — Daftar produk hortikultura, halaman 29",
        url: "https://bisi.co.id/wp-content/uploads/2025/04/Sustainability-Report-BISI-2024.pdf#page=29",
      },
    ],
    more: ["Lihat kriteria pesanan cabai merah", "/komoditas/cabai/"],
  },
  {
    slug: "patek-antraknosa-pada-cabai",
    title: "Patek pada cabai merah, dari bercak pertama hingga penanganan",
    category: "Penyakit tanaman",
    photo: "kebun-cabai",
    keywords: ["penanggulangan penyakit cabai", "antraknosa", "busuk buah"],
    description:
      "Kenali gejala yang mengarah ke antraknosa, pisahkan buah yang terserang, dan periksa saluran air di kebun.",
    intro:
      "Saat memetik cabai, Anda mungkin menemukan satu buah dengan bercak gelap di antara buah yang tampak sehat. Sisihkan buah itu sebelum melanjutkan sortasi. Langkah berikutnya adalah melihat pola bercak dan memeriksa tanaman di sekitarnya.",
    sections: [
      {
        title: "Periksa permukaan buah",
        body: [
          "Antraknosa atau patek dapat diawali bercak cokelat kehitaman yang membesar. Bagian yang terkena bisa melunak, memperlihatkan titik-titik gelap di tengah, lalu mengeriput. Gejala serupa dapat muncul akibat gangguan lain.",
          "Ambil foto buah dari dekat dan foto tanaman tempat buah dipetik. Tandai barisan serta tanggal pemeriksaan. Minta petugas pengendali organisme pengganggu tumbuhan atau penyuluh memastikan penyebabnya jika ragu.",
        ],
      },
      {
        title: "Pisahkan buah rusak dan bersihkan kebun",
        body: [
          "Gunakan wadah terpisah untuk buah yang menunjukkan gejala dan kumpulkan buah sakit yang jatuh di sekitar tanaman. Jauhkan dari hasil sehat dan ikuti arahan petugas setempat untuk pembuangan sisa tanaman yang terinfeksi.",
          "Bersihkan alat dan wadah yang dipakai sebelum berpindah ke barisan lain. Saat panen berikutnya, periksa kembali titik yang sudah ditandai dan catat bila bercak muncul di tempat baru.",
        ],
      },
      {
        title: "Perbaiki drainase setelah hujan",
        body: [
          "Periksa bagian bedengan yang paling lama tergenang. Angkat sisa tanaman yang menyumbat saluran, lalu pastikan air dapat mengalir keluar. Arahkan penyiraman ke tanah untuk mengurangi percikan pada buah.",
          "Untuk musim berikutnya, gunakan bibit sehat dan bahas pergiliran tanaman dengan penyuluh sesuai riwayat lahan. Bawa catatan lokasi serangan agar rencana pencegahan lebih tepat.",
        ],
      },
    ],
    sources: [
      {
        label: "Kementerian Pertanian — Pengendalian penyakit antraknosa pada tanaman cabai",
        url: "https://bdsp2.pertanian.go.id/siperditan/artpdf/Pengendalian_Penyakit_Antraknosa_pada_Tanaman_Cabai.pdf",
      },
    ],
    more: ["Pelajari cara menyortir cabai setelah panen", "/blog/sortasi-cabai-setelah-panen/"],
  },
  {
    slug: "rekomendasi-bibit-cabai-rawit",
    title: "Empat rekomendasi bibit cabai rawit",
    category: "Bibit",
    photo: "rawit-panen",
    description:
      "Cara membandingkan Kaliber, Ori, Sangkuriang, dan Orca sebelum memilih bibit rawit untuk kebun Anda.",
    intro:
      "Kaliber, Ori, Sangkuriang, dan Orca adalah empat pilihan cabai rawit yang dapat Anda pertimbangkan. Mulailah dari warna buah yang diminta pembeli, lalu periksa identitas benih dan pengalaman petani di daerah Anda.",
    sections: [
      {
        title: "Kaliber dan Ori",
        body: [
          "Kaliber dan Ori termasuk dalam pembahasan BBPP Ketindan mengenai mutu benih cabai rawit. Salah satu pelajaran dari pengujian tersebut adalah pentingnya memperhatikan keserempakan tumbuh di samping jumlah benih yang berkecambah.",
          "Jika Anda ingin memindahkan bibit dalam satu jadwal, amati berapa banyak tanaman yang siap pindah pada hari yang sama. Saat membeli bibit, bandingkan beberapa baki dan perhatikan keseragaman ukuran, kondisi pucuk, dan kekokohan batang.",
        ],
      },
      {
        title: "Sangkuriang dan Orca",
        body: [
          "Untuk kedua pilihan ini, minta foto kemasan atau label asal bibit dari penjual. Cocokkan nama lengkap, produsen, dan jenis cabai yang tercantum dengan pesanan. Simpan fotonya bersama catatan pembelian.",
          "Tanyakan kepada petani sekitar apakah mereka pernah memasok rawit dari benih yang sama. Minta contoh warna pada saat petik dan bentuk buah yang diterima pembeli. Jika pengalaman setempat masih terbatas, mulai dari petak kecil.",
        ],
      },
      {
        title: "Buat catatan untuk setiap pilihan",
        body: [
          "Gunakan satu baris catatan untuk setiap nama dan nomor lot. Tulis tanggal semai atau tanggal pembelian bibit, jumlah tanaman, tanggal petik pertama, dan berat buah yang lolos sortasi.",
          "Setelah beberapa kali petik, bandingkan hasil per tanaman serta waktu yang diperlukan untuk menyortir. Cocokkan hasil itu dengan jadwal pembeli sebelum memperluas tanaman yang paling sesuai.",
        ],
      },
    ],
    sources: [
      {
        label: "BBPP Ketindan — Pengujian mutu benih cabai rawit",
        url: "https://bbppketindan.bppsdmp.pertanian.go.id/blog/post/mitos-daya-berkecambah-menguak-rahasia-kualitas-mutlak-benih-cabai-rawit",
      },
    ],
    more: ["Lihat kriteria pesanan cabai rawit", "/komoditas/cabai-rawit/"],
  },
  {
    slug: "penyakit-kuning-pada-cabai",
    title: "Daun cabai rawit menguning dan keriting, apa yang perlu diperiksa?",
    category: "Penyakit tanaman",
    photo: "daun-cabai",
    keywords: ["begomovirus", "virus kuning", "pengendalian penyakit"],
    description:
      "Bedakan tanda awal gangguan pada pucuk, amati kutu kebul, dan tentukan kapan perlu meminta bantuan penyuluh.",
    intro:
      "Warna kuning pada daun cabai bisa muncul karena beberapa penyebab. Periksa daun mana yang berubah lebih dulu, bagaimana bentuk pucuknya, dan apakah tanaman lain di dekatnya juga terdampak.",
    sections: [
      {
        title: "Bandingkan pucuk dan daun tua",
        body: [
          "Penyakit kuning pada cabai dapat disertai daun muda yang mengecil, menggulung, dan pertumbuhan tanaman yang terhambat. Bandingkan pucuk dengan tanaman sehat dari varietas dan umur yang sama.",
          "Catat apakah perubahan hanya tampak pada satu tanaman, mengelompok di tepi bedengan, atau merata di kebun. Periksa juga kelembapan tanah serta riwayat pemupukan agar penyuluh dapat menilai kemungkinan penyebab lain.",
        ],
      },
      {
        title: "Amati bagian bawah daun",
        body: [
          "Kutu kebul dapat menularkan virus penyebab penyakit kuning. Balik beberapa daun perlahan untuk melihat apakah ada serangga putih kecil di permukaan bawah. Catat di bagian kebun mana serangga paling sering terlihat.",
          "Temuan serangga membantu menentukan langkah pemantauan. Untuk memastikan penyebab perubahan warna, tunjukkan foto pucuk, seluruh tanaman, dan bagian bawah daun kepada petugas setempat.",
        ],
      },
      {
        title: "Lindungi tanaman yang masih sehat",
        body: [
          "Bersihkan gulma di sekitar kebun dan periksa kondisi bibit sebelum pindah tanam. Pisahkan bibit bergejala di persemaian. Jika serangan sudah dikonfirmasi, ikuti arahan penyuluh untuk mencabut dan membuang tanaman sakit serta mengendalikan kutu kebul.",
          "Periksa kembali tanaman di sekitar titik temuan pada kunjungan berikutnya. Bila jumlah tanaman bergejala bertambah, sampaikan catatan perkembangannya kepada petugas.",
        ],
      },
    ],
    sources: [
      {
        label: "Direktorat Jenderal Hortikultura — Teknik pengendalian penyakit kuning pada tanaman cabai",
        url: "https://hortikultura.pertanian.go.id/wp-content/uploads/2024/11/Teknik-Pengendalian-Penyakit-Kuning-Pada-Tanaman-Cabai_watermark.pdf",
      },
    ],
    more: ["Tonton panduan perawatan cabai", "/blog/cara-merawat-tanaman-cabai/#video"],
  },
  {
    slug: "perawatan-timun-dan-timun-baby",
    title: "Merawat timun baby dan menentukan waktu petik",
    category: "Perawatan",
    photo: "tanaman-timun",
    description:
      "Cara menata rambatan, menjaga kelembapan, dan memeriksa ukuran buah menjelang panen timun.",
    intro:
      "Ukuran timun baby yang diminta satu pembeli bisa berbeda dari pembeli lain. Sepakati kisaran panjang dan diameter sejak awal, lalu gunakan contoh itu saat memeriksa buah di kebun.",
    sections: [
      {
        title: "Siapkan penopang untuk tipe merambat",
        body: [
          "Pasang rambatan yang kokoh dan arahkan sulur muda perlahan ke penopang. Saat sulur mulai memanjang, periksa apakah ada yang terlipat atau tertahan di sela penyangga.",
          "Buah yang menggantung bebas lebih mudah diamati dari kedua sisi. Periksa bagian di balik daun agar buah muda yang tersembunyi ikut terhitung.",
        ],
      },
      {
        title: "Jaga kelembapan di sekitar akar",
        body: [
          "Raba tanah di bawah permukaan untuk menentukan kebutuhan air. Siram ke arah pangkal tanaman dan usahakan daun tetap kering. Periksa kembali sesudah hujan sebelum menambah air.",
          "Jika menggunakan mulsa, singkap sedikit untuk memeriksa kelembapan sebenarnya. Bandingkan bagian awal dan ujung barisan untuk menilai apakah penyiraman merata.",
        ],
      },
      {
        title: "Gunakan contoh ukuran saat panen",
        body: [
          "Bawa penggaris atau contoh panjang yang sudah disetujui pembeli. Ketika tanaman mulai berbuah, periksa setiap hari dan pisahkan timun sesuai kelompok ukurannya sejak dipetik.",
          "Potong tangkai dengan alat bersih agar sulur tidak tertarik. Tempatkan timun baby dan timun ukuran biasa dalam wadah terpisah, lalu timbang setiap kelompok sebelum dikirim.",
        ],
      },
    ],
    sources: [
      {
        label: "University of Minnesota Extension — Budidaya dan pemanenan timun",
        url: "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-cucumbers",
      },
    ],
    more: ["Lihat panduan pesanan timun baby", "/komoditas/timun-baby/"],
  },
  {
    slug: "bercak-daun-tomat",
    title: "Bercak pada daun tomat dan cara mengurangi penyebarannya",
    category: "Penyakit tanaman",
    photo: "tomat",
    keywords: ["hawar awal", "bercak bakteri", "penanggulangan penyakit"],
    description: "Periksa posisi daun yang terdampak dan kurangi percikan air pada tanaman tomat.",
    intro:
      "Bercak pada tomat dapat muncul karena berbagai penyakit. Dua petunjuk yang bisa langsung dicatat di kebun adalah lokasi bercak pertama dan bentuknya ketika dilihat dari dekat.",
    sections: [
      {
        title: "Lihat bagian tanaman yang berubah",
        body: [
          "Hawar awal sering terlihat lebih dahulu pada daun yang lebih tua di bagian bawah. Bercaknya dapat membentuk lingkaran berlapis. Bercak bakteri juga dapat muncul pada daun dan buah, sehingga satu foto daun saja sering kurang untuk memastikan penyebabnya.",
          "Ambil foto dari dekat dan dari jarak yang menunjukkan posisi daun pada tanaman. Jika ada bercak di batang atau buah, dokumentasikan bagian itu pula.",
        ],
      },
      {
        title: "Kurangi percikan dan kontak saat basah",
        body: [
          "Arahkan penyiraman ke tanah di sekitar akar. Mulsa bersih membantu mengurangi percikan tanah ke daun bawah. Periksa agar cabang tomat tertopang dan daun tidak menempel pada tanah.",
          "Tunggu sampai daun kering sebelum bekerja di antara tanaman. Dahulukan bagian kebun yang tampak sehat dan bersihkan alat setelah menangani bagian yang bergejala.",
        ],
      },
      {
        title: "Pastikan penyebab sebelum mengambil tindakan lanjut",
        body: [
          "Tandai tanggal temuan dan catat bila bercak muncul di daun baru. Konsultasikan perkembangannya dengan penyuluh agar penanganan sesuai dengan penyebab penyakit.",
          "Setelah panen, bersihkan sisa tanaman yang sakit. Rencanakan pergiliran tanaman berdasarkan diagnosis dan riwayat petak bersama petugas pertanian setempat.",
        ],
      },
    ],
    sources: [
      spottingGuide,
      {
        label: "University of Minnesota Extension — Hawar awal pada tomat dan kentang",
        url: "https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/disease-management/early-blight-in-tomato-and-potato",
      },
    ],
    more: ["Memilih tomat sesuai waktu pengiriman", "/blog/memilih-tomat-untuk-pengiriman/"],
  },
];
