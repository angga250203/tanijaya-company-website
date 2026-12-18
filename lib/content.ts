import { Boxes, Handshake, Scale, Sprout, Truck, Wheat } from "lucide-react";

export const navigation = [
  ["Beranda", "/"],
  ["Tentang Kami", "/tentang/"],
  ["Layanan", "/layanan/"],
  ["Komoditas", "/komoditas/"],
  ["Kemitraan", "/kemitraan/"],
  ["Blog", "/blog/"],
] as const;

export const pickupPath = "/layanan/penjemputan-hasil-panen-candipuro/";
export const services = [
  {
    name: "Pengumpulan Hasil Panen",
    slug: "pengumpulan",
    photo: "panen",
    icon: Wheat,
    text: "Kami menjemput hasil panen petani secara gratis di wilayah Candipuro, Kabupaten Lumajang. Sebelum panen, kami menyepakati jenis sayuran, perkiraan jumlah, lokasi, dan waktu penjemputan bersama petani.",
    note: "Untuk lokasi di luar Candipuro, hubungi kami untuk membahas pilihan serah terima.",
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
    text: "Petani bisa mengantar hasil panen atau menyepakati waktu penjemputan bersama kami. Penjemputan hasil panen di wilayah Candipuro gratis.",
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
    name: "Cabai Merah",
    file: "cabai",
    group: "Cabai",
    detail:
      "Ukuran buah, warna merah, dan kondisi kulit menentukan kelompok cabai yang sesuai dengan kebutuhan pembeli.",
    checks: [
      "Cabai merah besar atau keriting",
      "Panjang dan warna buah yang diterima",
      "Berat bersih setiap kemasan",
    ],
    advice:
      "Pisahkan cabai pecah dan lunak saat menyortir. Gunakan wadah berventilasi dan beri label berbeda untuk setiap kelompok ukuran.",
    post: "bibit-cabai-merah-warrior-sandi-08",
  },
  {
    name: "Cabai Rawit",
    file: "cabai-rawit",
    group: "Cabai",
    detail: "Rawit hijau, jingga, dan merah dapat dipilah sesuai warna yang diminta saat serah terima.",
    checks: [
      "Warna dominan saat diterima",
      "Kondisi tangkai dan toleransi buah campur",
      "Berat bersih dan waktu pengambilan",
    ],
    advice:
      "Sortir buah dalam kelompok kecil agar cabai lunak yang terselip ikut terlihat. Pisahkan kelompok warna sebelum menimbang.",
    post: "rekomendasi-bibit-cabai-rawit",
  },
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
    name: "Timun",
    file: "mentimun",
    group: "Sayuran buah",
    detail: "Panjang, diameter, dan kondisi kulit membantu pembeli memilih timun untuk lalap atau olahan.",
    checks: [
      "Kisaran panjang dan diameter",
      "Batas toleransi bentuk melengkung",
      "Kondisi kulit saat diterima",
    ],
    advice:
      "Pilih wadah dengan permukaan dalam yang halus. Periksa bagian yang bersentuhan dengan dinding dan dasar peti karena gesekan di titik itu mudah meninggalkan bekas.",
    post: "perawatan-timun-dan-timun-baby",
  },
  {
    name: "Timun Baby",
    file: "timun-baby",
    group: "Sayuran buah",
    detail: "Keseragaman panjang dan diameter menjadi acuan untuk menyiapkan timun berukuran kecil.",
    checks: [
      "Contoh ukuran yang disetujui pembeli",
      "Kisaran jumlah buah per kemasan",
      "Kondisi ujung dan permukaan buah",
    ],
    advice:
      "Tentukan ukuran acuan memakai beberapa contoh buah dan penggaris. Pisahkan buah yang sudah melewati rentang ukuran tersebut sebelum masuk ke kemasan.",
    post: "perawatan-timun-dan-timun-baby",
  },
  {
    name: "Buncis",
    file: "buncis",
    group: "Polong",
    detail:
      "Panjang polong, warna, dan tingkat kemudaan buncis dapat disepakati dengan pembeli sebelum dipetik.",
    checks: ["Panjang dan ketebalan polong", "Kondisi ujung serta permukaan kulit", "Berat per kemasan"],
    advice:
      "Tata polong sejajar dalam wadah yang cukup panjang. Pisahkan polong patah dan hindari tekanan berlebih saat menutup wadah.",
    post: "menyiapkan-pesanan-sayuran",
  },
  {
    name: "Kacang Panjang",
    file: "kacang-panjang",
    group: "Polong",
    detail: "Panjang polong dan berat setiap ikat membantu pasar dan pedagang menyiapkan porsi penjualan.",
    checks: ["Kisaran panjang polong", "Berat dan jumlah ikat", "Batas toleransi polong yang patah"],
    advice:
      "Susun searah dan bentuk lengkungan longgar jika diperlukan. Gunakan pengikat lembut agar tidak meninggalkan bekas pada polong.",
    post: "catatan-timbang-hasil-panen",
  },
  {
    name: "Bawang Daun",
    file: "bawang-daun",
    group: "Sayuran daun",
    detail: "Panjang batang putih, kondisi daun, dan kebersihan pangkal dapat dibahas sejak sebelum panen.",
    checks: [
      "Akar dipertahankan atau dirapikan",
      "Panjang batang dan kondisi ujung daun",
      "Ukuran ikat atau berat bersih",
    ],
    advice:
      "Sejajarkan bagian pangkal dan rapikan daun yang rusak sesuai permintaan. Beri ruang untuk ujung daun agar tidak terlipat ketika dikemas.",
    post: "mengatur-jadwal-panen-sayuran",
  },
  {
    name: "Kubis",
    file: "kubis",
    group: "Sayuran daun",
    detail: "Kepadatan krop, ukuran, dan jumlah daun luar memengaruhi berat setiap kubis saat diterima.",
    checks: [
      "Kisaran berat per krop",
      "Jumlah daun pelindung yang disisakan",
      "Berat bersih setelah perapian",
    ],
    advice:
      "Pisahkan kubis yang retak atau memar. Sepakati banyaknya daun luar yang perlu dirapikan sebelum menimbang agar berat kiriman sesuai dengan catatan.",
    post: "catatan-timbang-hasil-panen",
  },
  {
    name: "Terong",
    file: "terong",
    group: "Sayuran buah",
    detail: "Panjang, warna kulit, dan kekencangan daging buah membantu memilih terong sesuai pesanan.",
    checks: ["Bentuk dan warna terong", "Panjang buah serta kondisi kelopak", "Jumlah lapisan dalam wadah"],
    advice:
      "Susun buah dengan arah tangkai berselang-seling agar kelopak tidak menggores kulit terong lain. Gunakan wadah dangkal dan jauhkan dari panas langsung.",
    post: "cara-merawat-terong",
  },
  {
    name: "Jagung",
    file: "jagung",
    group: "Serealia",
    detail: "Jagung segar dapat disiapkan per tongkol atau berdasarkan berat, dengan atau tanpa kelobot.",
    checks: [
      "Jenis jagung dan tingkat kemudaan",
      "Panjang serta kepenuhan tongkol",
      "Penimbangan dengan atau tanpa kelobot",
    ],
    advice:
      "Pisahkan tongkol yang rusak. Letakkan segera di tempat teduh dan atur waktu pengiriman sedekat mungkin dengan saat panen, terutama untuk jagung manis.",
    post: "cara-merawat-jagung",
  },
  {
    name: "Brokoli",
    file: "brokoli",
    group: "Sayuran bunga",
    detail: "Brokoli dipilah menurut diameter kepala, kerapatan kuncup, dan panjang batang yang diminta.",
    checks: ["Ukuran kepala brokoli", "Kondisi kuncup dan warna", "Panjang batang setelah dipotong"],
    advice:
      "Pegang bagian batang agar kuncup tidak tertekan. Pisahkan kepala yang menguning atau memar dan jaga brokoli tetap sejuk selama perjalanan.",
    post: "cara-merawat-brokoli",
  },
];

const digits = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/[^0-9]/g, "").replace(/^0/, "62");
export const businessAddress = {
  streetAddress: "Jl. Raya Dampit-Lumajang No.57, Sumberrejo, Sumberejo",
  addressLocality: "Kec. Candipuro, Kabupaten Lumajang",
  addressRegion: "Jawa Timur",
  postalCode: "67373",
  addressCountry: "ID",
};
const officialAddress = [
  businessAddress.streetAddress,
  businessAddress.addressLocality,
  businessAddress.addressRegion + " " + businessAddress.postalCode,
].join(", ");
const address = process.env.NEXT_PUBLIC_ADDRESS?.trim() || officialAddress;
export const contact = {
  phone: /^\d{8,15}$/.test(digits) ? digits : "",
  address,
  postalAddress:
    address === officialAddress ? businessAddress : { streetAddress: address, addressCountry: "ID" },
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address),
  email: process.env.NEXT_PUBLIC_EMAIL?.trim() || "tanijayasuport@gmail.com",
};
