import { Boxes, Handshake, Scale, Sprout, Truck, Wheat } from "lucide-react";

export const navigation = [
  ["Beranda", "beranda"], ["Tentang Kami", "tentang"], ["Layanan", "layanan"],
  ["Proses Bisnis", "proses"], ["Kontak", "kontak"],
] as const;

export const services = [
  { name: "Pengumpulan Hasil Panen", short: "Pengumpulan panen", icon: Wheat, text: "Kami menerima hasil panen dari petani dan pemasok. Sayuran dikumpulkan sesuai jenis dan kebutuhan pembeli." },
  { name: "Perdagangan Hasil Pertanian", short: "Perdagangan sayuran", icon: Handshake, text: "Kami membeli dan menjual komoditas sayuran dengan mempertimbangkan kebutuhan pembeli dan kondisi pasar." },
  { name: "Pengelolaan Hasil Pertanian", short: "Pengelolaan hasil", icon: Boxes, text: "Setiap hasil panen ditimbang dan dicatat. Persediaan dikelola sebelum sayuran disiapkan untuk pembeli." },
  { name: "Distribusi dan Penyaluran", short: "Distribusi hasil", icon: Truck, text: "Kami menyalurkan sayuran kepada pembeli dan mitra usaha melalui pengiriman atau pengambilan sesuai kesepakatan." },
];

export const steps = [
  { title: "Kemitraan dengan Petani", icon: Sprout, text: "Kami memulai dengan percakapan bersama petani atau pemasok untuk mengenal jenis komoditas, waktu panen, dan kebutuhan perdagangan." },
  { title: "Penerimaan Hasil Panen", icon: Truck, text: "Petani dan pemasok dapat mengantarkan hasil panen atau menyepakati pengambilan di lokasi. Cara penerimaan disesuaikan dengan kondisi panen." },
  { title: "Penimbangan dan Pengelolaan", icon: Scale, text: "Hasil panen ditimbang, dicatat, dan dikelompokkan. Catatan ini menjadi dasar pengelolaan persediaan dan transaksi." },
  { title: "Perdagangan dan Distribusi", icon: Handshake, text: "Sayuran disiapkan sesuai kebutuhan pembeli, kemudian disalurkan melalui pengiriman atau pengambilan yang telah disepakati." },
];

export const crops = [
  { name: "Cabai", file: "cabai", detail: "Jenis dan tingkat kematangan cabai disesuaikan dengan kebutuhan pembeli." },
  { name: "Mentimun", file: "mentimun", detail: "Sayuran buah yang ditangani dengan hati-hati untuk menjaga kondisi kulitnya." },
  { name: "Tomat", file: "tomat", detail: "Tingkat kematangan menjadi pertimbangan saat menyiapkan tomat untuk penyaluran." },
  { name: "Sayuran lainnya", file: "sayuran", detail: "Pilihan sayuran lain mengikuti musim panen serta pasokan dari petani dan pemasok." },
];

const digits = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/[^0-9]/g, "").replace(/^0/, "62");
export const contact = {
  phone: /^\d{8,15}$/.test(digits) ? digits : "",
  address: process.env.NEXT_PUBLIC_ADDRESS?.trim() || "",
  email: process.env.NEXT_PUBLIC_EMAIL?.trim() || "",
};
