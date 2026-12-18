import filmIndex from "./film-index.json";
import { cropGuides, guidePairs } from "./crop-guides";
import { crops } from "./content";
import { growingGuides } from "./growing-guides";

export type Article = {
  slug: string;
  title: string;
  category: string;
  description: string;
  photo: string;
  intro: string;
  sections: { title: string; body: string[] }[];
  more: [string, string];
  keywords?: string[];
  crop?: string;
  sources?: { label: string; url: string }[];
  video?: { file: string; title: string; seconds: number };
};

const library: Article[] = [
  ...cropGuides.slice(0, 3),
  ...growingGuides,
  ...cropGuides.slice(3),
  {
    slug: "alur-distribusi-sayuran",
    title: "Bagaimana sayuran sampai dari petani ke pasar?",
    category: "Perdagangan",
    photo: "pasar",
    description:
      "Ikuti perjalanan satu pesanan sayuran, dari kabar panen pertama hingga pemeriksaan oleh pembeli.",
    intro:
      "Pedagang yang perlu membuka lapak pagi hari biasanya sudah memikirkan pasokannya sejak sehari sebelumnya. Di sisi lain, petani baru bisa memastikan jumlah sayuran setelah panen. Apa yang perlu terjadi di antara dua waktu itu?",
    sections: [
      {
        title: "Mencocokkan perkiraan dengan kebutuhan",
        body: [
          "Misalnya, seorang pembeli mencari mentimun untuk dijual kembali besok pagi. Ia menyampaikan kisaran ukuran, berat yang dibutuhkan, lokasi, dan jam penerimaan. Petani kemudian memberi gambaran hasil kebun yang siap dipetik.",
          "Pada tahap ini, bedakan jumlah yang diperkirakan dari jumlah yang sudah pasti. Sepakati juga kapan petani akan memberikan kabar berikutnya. Pembeli punya waktu untuk menyesuaikan rencana jika hasil panen berubah.",
        ],
      },
      {
        title: "Menerima dan menimbang hasil panen",
        body: [
          "Setelah sayuran terkumpul, petugas penerima memeriksa jenis dan kondisinya bersama pemasok. Mentimun yang sesuai kebutuhan dipisahkan dari yang terlalu besar atau mengalami kerusakan.",
          "Berat wadah ikut terbaca di timbangan. Karena itu, kedua pihak perlu menyepakati apakah transaksi memakai berat bersih dan bagaimana berat wadah dihitung. Catatan yang sama membantu saat memeriksa pesanan.",
        ],
      },
      {
        title: "Menutup pesanan saat serah terima",
        body: [
          "Sebelum berangkat, cocokkan label tiap wadah dengan tujuan dan jumlah pesanan. Beri kabar kepada penerima jika waktu tiba berubah. Saat pesanan datang, periksa jumlah wadah, kondisi sayuran, dan berat sesuai kesepakatan.",
          "Jika ada perbedaan, catat bagian yang terdampak dan hubungi pihak pengirim sebelum barang dari beberapa pemasok tercampur. Informasi ini memudahkan penelusuran kembali ke kiriman yang tepat.",
        ],
      },
    ],
    more: ["Pelajari proses Tani Jaya", "/layanan/#proses"],
  },
  {
    slug: "sortasi-cabai-setelah-panen",
    title: "Cara menyortir cabai setelah panen",
    category: "Pascapanen",
    photo: "cabai",
    description:
      "Pisahkan cabai menurut kondisi dan kebutuhan pembeli dengan langkah yang mudah diikuti di tempat pengumpulan.",
    intro:
      "Dalam satu keranjang cabai, warna dan kondisi buah sering kali beragam. Menyepakati contoh yang dicari pembeli sejak awal membantu petani menghindari pekerjaan memilah ulang saat pengiriman sudah dekat.",
    sections: [
      {
        title: "Gunakan contoh yang bisa dilihat bersama",
        body: [
          "Ambil beberapa cabai yang mewakili panen hari itu. Foto dalam cahaya alami dan letakkan di samping benda pembanding ukuran. Tanyakan warna dominan, ukuran, dan varietas yang dibutuhkan.",
          "Istilah seperti merah tua atau ukuran sedang dapat dipahami secara berbeda. Simpan foto yang disepakati sebagai acuan bagi orang yang menyortir dan yang menerima barang.",
        ],
      },
      {
        title: "Pisahkan kondisi buah lebih dulu",
        body: [
          "Siapkan wadah terpisah untuk cabai utuh serta buah yang pecah, memar, atau terlalu lunak. Periksa dalam kelompok kecil agar cabai di bagian bawah mudah terlihat.",
          "Setelah kondisi fisik diperiksa, kelompokkan cabai yang utuh sesuai permintaan. Cabai berwarna hijau, misalnya, bisa masuk pesanan tersendiri jika ada pembeli yang memerlukannya.",
        ],
      },
      {
        title: "Timbang setiap kelompok",
        body: [
          "Beri label pada masing-masing wadah sebelum dipindahkan. Cantumkan jenis, kelompok warna, tanggal, dan berat bersih. Jika memakai beberapa ukuran keranjang, catat berat wadah masing-masing.",
          "Kirim rekap kepada pembeli. Jika jumlah cabai yang sesuai pesanan berubah, tunggu persetujuan sebelum mengganti sebagian dengan kelompok lain.",
        ],
      },
    ],
    more: ["Kenali komoditas cabai", "/komoditas/cabai/"],
  },
  {
    slug: "mengatur-jadwal-panen-sayuran",
    title: "Menyusun jadwal panen bersama pembeli",
    category: "Kemitraan",
    photo: "panen",
    description:
      "Cara menyepakati waktu petik, pengambilan, dan penerimaan saat jumlah panen masih bisa berubah.",
    intro:
      "Jam panen yang tepat untuk kebun belum tentu cocok dengan jam bongkar di lokasi pembeli. Menyusun jadwal dari waktu penerimaan membantu kedua pihak melihat kapan pekerjaan perlu dimulai.",
    sections: [
      {
        title: "Mulai dari jam penerimaan",
        body: [
          "Tanyakan rentang waktu saat pembeli siap menerima sayuran. Siapa yang akan membuka tempat penyimpanan? Apakah kendaraan bisa langsung masuk? Hal kecil seperti waktu antre bongkar dapat mengubah jadwal keberangkatan.",
          "Hitung mundur dari jam penerimaan dan sisihkan waktu untuk perjalanan, memuat, menimbang, serta memilah hasil kebun. Gunakan pengalaman dari lokasi yang sama untuk memperkirakan durasinya.",
        ],
      },
      {
        title: "Sepakati dua kali konfirmasi",
        body: [
          "Konfirmasi pertama dilakukan sebelum petik dengan perkiraan jumlah, kondisi kebun, dan rencana pengambilan. Konfirmasi kedua dilakukan setelah penimbangan, saat jumlah yang tersedia sudah diketahui.",
          "Untuk sayuran daun, pastikan juga siapa yang menyiapkan tempat menunggu dan wadah. Dengan begitu, hasil petik dapat segera dipindahkan ketika kendaraan tiba.",
        ],
      },
      {
        title: "Buat rencana saat jadwal bergeser",
        body: [
          "Pilih satu orang dari setiap pihak untuk menyampaikan perubahan. Jika hujan menghambat petik, kabarkan perkiraan waktu baru dan jumlah yang sudah siap.",
          "Sepakati apakah pengiriman menunggu seluruh barang atau dibagi. Catat keputusan terakhir dalam satu pesan agar semua pihak merujuk pada jam dan jumlah yang sama.",
        ],
      },
    ],
    more: ["Bahas peluang kemitraan", "/kemitraan/"],
  },
  {
    slug: "memilih-tomat-untuk-pengiriman",
    title: "Memilih tomat sesuai waktu pengiriman",
    category: "Pascapanen",
    photo: "tomat",
    description:
      "Pertanyaan praktis untuk menyepakati kematangan, kondisi, dan kemasan tomat sebelum dikirim.",
    intro:
      "Tomat untuk langsung diolah dan tomat untuk dijual lagi bisa memiliki kriteria penerimaan yang berbeda. Gunakan rencana pemakaian sebagai awal percakapan dengan pemasok.",
    sections: [
      {
        title: "Tanyakan kapan tomat digunakan",
        body: [
          "Pembeli yang ingin segera mengolah tomat mungkin mengutamakan warna matang merata. Pedagang yang menata tomat selama beberapa hari bisa menginginkan campuran tingkat kematangan.",
          "Tunjukkan contoh warna dan kekencangan yang diharapkan saat tomat tiba. Pertimbangkan waktu tunggu sebelum muat dan setelah bongkar, selain durasi perjalanan.",
        ],
      },
      {
        title: "Periksa isi wadah secara merata",
        body: [
          "Lihat beberapa buah dari lapisan yang berbeda. Perhatikan bekas tekanan, retak di pangkal, dan bagian yang melunak. Pisahkan buah dengan kerusakan terlihat agar kondisinya bisa dinilai terpisah.",
          "Gunakan wadah yang sesuai dengan berat isinya. Sebelum menumpuk, periksa apakah dasar peti di atas bersentuhan dengan tomat di bawah.",
        ],
      },
      {
        title: "Catat kondisi saat tiba",
        body: [
          "Minta penerima mencatat perbedaan antara contoh yang disepakati dan kiriman yang tiba. Jika beberapa buah memar, sebutkan posisi buah tersebut dalam wadah.",
          "Catatan posisi membantu memeriksa kemungkinan tekanan dari tutup, dinding, atau peti di atasnya. Gunakan temuan ini ketika menyiapkan pengiriman berikutnya.",
        ],
      },
    ],
    more: ["Lihat informasi tomat", "/komoditas/tomat/"],
  },
  {
    slug: "menyiapkan-pesanan-sayuran",
    title: "Apa yang perlu ditulis saat memesan sayuran?",
    category: "Perdagangan",
    photo: "peti",
    description:
      "Contoh pesan pembelian yang memuat jenis sayuran, jumlah, kriteria, dan waktu serah terima.",
    intro:
      "Pesan singkat seperti “ada mentimun untuk besok?” cukup untuk membuka percakapan. Untuk mendapatkan jawaban yang bisa dipakai merencanakan pembelian, tambahkan beberapa rincian.",
    sections: [
      {
        title: "Tulis produk, ukuran, dan satuan",
        body: [
          "Cantumkan jenis sayuran serta tujuan penggunaannya. Jika ukuran penting, tuliskan rentang yang diterima atau sertakan foto. Sebutkan satuan dengan jelas, terutama jika biasanya membeli dalam ikat, peti, atau karung.",
          "Satu peti dari dua pemasok bisa berbeda berat. Jika pertimbangannya adalah biaya per kilogram, minta informasi berat bersih dan biaya wadah secara terpisah.",
        ],
      },
      {
        title: "Jelaskan pilihan pengambilan",
        body: [
          "Sampaikan apakah Anda bisa mengambil sendiri atau memerlukan pengiriman. Tuliskan area tujuan dan jam penerimaan. Tanyakan apakah harga yang diberikan sudah mencakup biaya pengiriman.",
          "Jika jumlah pesanan fleksibel, beri tahu batas minimum yang masih bisa diterima. Pemasok dapat langsung menawarkan alternatif ketika panen lebih sedikit dari perkiraan.",
        ],
      },
      {
        title: "Contoh pesan untuk pemasok",
        body: [
          "“Selamat pagi, saya mencari mentimun untuk dijual kembali. Kebutuhan saya 20 kg bersih, ukuran sedang dengan kulit utuh. Apakah tersedia untuk diambil besok pagi? Mohon kabari kisaran ukuran, harga per kilogram, lokasi pengambilan, dan apakah saya perlu membawa wadah.”",
          "Setelah menerima balasan, ulangi ringkasan yang disepakati. Ganti kata “besok” dengan tanggal ketika mengonfirmasi pesanan agar waktunya tetap jelas saat percakapan dibaca kembali.",
        ],
      },
    ],
    more: ["Lihat komoditas Tani Jaya", "/komoditas/"],
  },
  {
    slug: "catatan-timbang-hasil-panen",
    title: "Membaca catatan timbang hasil panen",
    category: "Kemitraan",
    photo: "mitra",
    description:
      "Pahami berat kotor, berat wadah, dan berat bersih lewat contoh penimbangan dua peti sayuran.",
    intro:
      "Timbangan menunjukkan berat sayuran bersama wadahnya. Sebelum menghitung nilai transaksi, periksa angka mana yang disepakati sebagai dasar pembayaran.",
    sections: [
      {
        title: "Kenali tiga istilah pada catatan",
        body: [
          "Bruto adalah berat kotor, yaitu berat sayuran bersama wadah. Tara adalah berat wadah kosong. Neto adalah berat bersih sayuran setelah berat wadah dikurangkan dari berat kotor.",
          "Sebagian timbangan memungkinkan operator mengatur angka menjadi nol saat wadah kosong diletakkan di atasnya. Jika tampilan sudah menunjukkan berat bersih, berat wadah cukup dicatat sebagai keterangan.",
        ],
      },
      {
        title: "Contoh menghitung dua peti",
        body: [
          "Misalkan peti pertama berisi sayuran menunjukkan 14 kg dan peti kosongnya 2 kg. Berat bersihnya 12 kg. Peti kedua menunjukkan 11 kg dengan berat wadah 1 kg, sehingga isinya 10 kg.",
          "Dalam contoh ini, total berat kotor adalah 25 kg, total tara 3 kg, dan berat bersih 22 kg. Perbedaan ukuran wadah membuat pencatatan per peti penting.",
        ],
      },
      {
        title: "Cocokkan sebelum barang berpindah",
        body: [
          "Baca ulang tanggal, jenis sayuran, jumlah wadah, dan total berat bersama pihak penerima. Jika ada pemisahan kualitas, tuliskan berat tiap kelompok pada baris tersendiri.",
          "Simpan salinan catatan yang sama. Apabila ada selisih, periksa satuan, cara menghitung wadah, dan kemungkinan ada peti yang tercatat dua kali.",
        ],
      },
    ],
    more: ["Lihat cara kami mengelola hasil panen", "/layanan/#pengelolaan"],
  },
];

const specificPosts: Record<string, string> = {
  "bibit-cabai-merah-warrior-sandi-08": "cabai",
  "rekomendasi-bibit-cabai-rawit": "cabai-rawit",
  "sortasi-cabai-setelah-panen": "cabai",
  "memilih-tomat-untuk-pengiriman": "tomat",
};
export const articles: Article[] = library.map((post) => {
  const crop = crops.find(
    (c) => guidePairs[c.file]?.includes(post.slug) || specificPosts[post.slug] === c.file,
  );
  return {
    ...post,
    crop: crop?.file,
    keywords: [...(post.keywords || []), ...(crop ? [crop.name, post.category + " " + crop.name] : [])],
    video: post.video ?? filmIndex[post.slug as keyof typeof filmIndex],
  };
});

export const postSummaries = articles.map(
  ({ slug, title, description, photo, category, intro, sections, keywords, video, crop }) => ({
    slug,
    title,
    description,
    photo,
    category,
    keywords,
    crop,
    video,
    minutes: Math.ceil([intro, ...sections.flatMap((s) => s.body)].join(" ").split(/\s+/).length / 180),
  }),
);

export type PostSummary = (typeof postSummaries)[number];
