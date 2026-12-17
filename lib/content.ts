import { Boxes, Handshake, Scale, Sprout, Truck, Wheat } from "lucide-react";

export const navigation = [
  ["Beranda", "/"],
  ["Tentang Kami", "/tentang/"],
  ["Layanan", "/layanan/"],
  ["Komoditas", "/komoditas/"],
  ["Kemitraan", "/kemitraan/"],
  ["Blog", "/blog/"],
] as const;

export const services = [
  {
    name: "Pengumpulan Hasil Panen",
    slug: "pengumpulan",
    photo: "panen",
    icon: Wheat,
    text: "Kami menerima sayuran dari petani dan pemasok. Sebelum panen, kedua pihak menyepakati jenis sayuran, perkiraan jumlah, dan waktu penerimaan.",
    note: "Siapkan perkiraan tanggal panen dan lokasi kebun untuk membahas cara pengambilan.",
  },
  {
    name: "Perdagangan Sayuran",
    slug: "perdagangan",
    photo: "pasar",
    icon: Handshake,
    text: "Kami mempertemukan hasil panen dengan kebutuhan pembeli. Jenis, jumlah, kondisi sayuran, dan harga dibahas sesuai pasokan yang tersedia.",
    note: "Pembeli dapat menyebutkan ukuran, tingkat kematangan, atau contoh kondisi sayuran yang diinginkan.",
  },
  {
    name: "Pengelolaan Persediaan",
    slug: "pengelolaan",
    photo: "peti",
    icon: Boxes,
    text: "Sayuran yang diterima ditimbang dan dicatat per jenis. Hasil pencatatan membantu kami menyiapkan jumlah yang sesuai untuk setiap pembeli.",
    note: "Tentukan satuan sejak awal, misalnya kilogram bersih atau jumlah ikat.",
  },
  {
    name: "Distribusi dan Penyaluran",
    slug: "distribusi",
    photo: "distribusi",
    icon: Truck,
    text: "Kami menyiapkan sayuran untuk dikirim atau diambil oleh pembeli. Waktu dan cara serah terima disepakati bersama agar penerima dapat memeriksa barang saat tiba.",
    note: "Sampaikan lokasi, waktu penerimaan, dan kontak penerima ketika membahas pengiriman.",
  },
];

export const steps = [
  {
    title: "Kemitraan dengan Petani",
    icon: Sprout,
    photo: "petani",
    text: "Kami memulai dengan percakapan bersama petani atau pemasok untuk mengenal jenis komoditas, waktu panen, dan kebutuhan perdagangan.",
  },
  {
    title: "Penerimaan Hasil Panen",
    icon: Truck,
    photo: "panen",
    text: "Petani dan pemasok dapat mengantarkan hasil panen atau menyepakati pengambilan di lokasi. Cara penerimaan disesuaikan dengan kondisi panen.",
  },
  {
    title: "Penimbangan dan Pengelolaan",
    icon: Scale,
    photo: "peti",
    text: "Hasil panen ditimbang, dicatat, dan dikelompokkan. Catatan ini menjadi dasar pengelolaan persediaan dan transaksi.",
  },
  {
    title: "Perdagangan dan Distribusi",
    icon: Handshake,
    photo: "pasar",
    text: "Sayuran disiapkan sesuai kebutuhan pembeli, kemudian disalurkan melalui pengiriman atau pengambilan yang telah disepakati.",
  },
];

export const crops = [
  {
    name: "Tomat",
    file: "tomat",
    group: "Sayuran buah",
    detail: "Warna dan tingkat kematangan tomat mengikuti kebutuhan pembeli dan waktu pengiriman.",
    checks: ["Warna yang diinginkan saat diterima", "Ukuran dan kekencangan buah", "Jumlah per kemasan"],
    advice:
      "Pisahkan tomat yang sudah lunak dari buah yang masih padat. Gunakan wadah yang menjaga buah di lapisan bawah agar tidak tertekan selama perjalanan.",
    post: "memilih-tomat-untuk-pengiriman",
  },
  {
    name: "Cabai",
    file: "cabai",
    group: "Sayuran buah",
    detail: "Varietas, tingkat kematangan, dan kondisi cabai menjadi pertimbangan saat menyiapkan pesanan.",
    checks: [
      "Jenis cabai, misalnya keriting atau rawit",
      "Warna dan proporsi buah matang",
      "Berat bersih dan jenis kemasan",
    ],
    advice:
      "Pisahkan cabai yang pecah, memar, atau terlalu lunak. Sampaikan kondisi cabai yang baru dipanen agar pemasok dan penerima dapat menyepakati penanganan selama pengiriman.",
    post: "sortasi-cabai-setelah-panen",
  },
  {
    name: "Mentimun",
    file: "mentimun",
    group: "Sayuran buah",
    detail: "Ukuran, bentuk, dan kondisi kulit membantu pembeli memilih mentimun sesuai penggunaannya.",
    checks: [
      "Kisaran panjang dan diameter",
      "Batas toleransi bentuk melengkung",
      "Kondisi kulit saat diterima",
    ],
    advice:
      "Pilih wadah dengan permukaan dalam yang halus. Periksa bagian yang bersentuhan dengan dinding dan dasar peti karena gesekan di titik itu mudah meninggalkan bekas.",
    post: "menyiapkan-pesanan-sayuran",
  },
  {
    name: "Sayuran daun",
    file: "sayuran",
    group: "Sayuran daun",
    detail:
      "Pilihan sayuran daun mengikuti musim panen dan pasokan dari petani. Pakcoy merupakan salah satu contoh.",
    checks: [
      "Jenis sayuran dan ukuran daun",
      "Satuan ikat atau kilogram",
      "Jam panen dan waktu serah terima",
    ],
    advice:
      "Bahas waktu penerimaan sebelum panen agar sayuran tidak menunggu terlalu lama. Beri ruang pada daun saat menata sayuran ke dalam wadah.",
    post: "mengatur-jadwal-panen-sayuran",
  },
];

const digits = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/[^0-9]/g, "").replace(/^0/, "62");
export const contact = {
  phone: /^\d{8,15}$/.test(digits) ? digits : "",
  address: process.env.NEXT_PUBLIC_ADDRESS?.trim() || "",
  email: process.env.NEXT_PUBLIC_EMAIL?.trim() || "",
};
