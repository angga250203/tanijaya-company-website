import type { Article } from "./articles";
import { crops } from "./content";

// Pasangan artikel per komoditas, berurutan dari perawatan ke penyakit.
export const guidePairs: Record<string, [string, string]> = {
  cabai: ["cara-merawat-tanaman-cabai", "patek-antraknosa-pada-cabai"],
  "cabai-rawit": ["merawat-cabai-rawit", "penyakit-kuning-pada-cabai"],
  tomat: ["merawat-tomat", "bercak-daun-tomat"],
  mentimun: ["merawat-timun", "embun-bulu-timun"],
  "timun-baby": ["perawatan-timun-dan-timun-baby", "embun-tepung-timun-baby"],
  buncis: ["merawat-buncis", "antraknosa-buncis"],
  "kacang-panjang": ["merawat-kacang-panjang", "mosaik-kacang-panjang"],
  "bawang-daun": ["merawat-bawang-daun", "embun-bulu-bawang-daun"],
  kubis: ["merawat-kubis", "akar-gada-kubis"],
  terong: ["cara-merawat-terong", "layu-verticillium-terong"],
  jagung: ["cara-merawat-jagung", "bulai-pada-jagung"],
  brokoli: ["cara-merawat-brokoli", "bercak-alternaria-brokoli"],
};

const umn = "https://extension.umn.edu/";
const garden = umn + "garden-and-home/yard-and-garden/gardening-in-minnesota/";
const disease = umn + "agriculture/specialty-crops/vegetable-farming/disease-management/";
const grow = (name: string, topic: string) => ({
  label: "University of Minnesota Extension — " + name,
  url: garden + "growing-" + topic,
});
const issue = (name: string, topic: string) => ({
  label: "University of Minnesota Extension — " + name,
  url: disease + topic,
});
type Source = { label: string; url: string };
function guide(
  file: string,
  kind: "perawatan" | "penyakit",
  photo: string,
  title: string,
  description: string,
  intro: string,
  parts: [string, string, ...string[]][],
  ...sources: Source[]
): Article {
  const crop = crops.find((c) => c.file === file)!;
  const numeric = kind === "perawatan" ? 0 : 1;
  const slug = guidePairs[file][numeric];
  return {
    slug,
    title,
    description,
    intro,
    photo,
    sources,
    category: numeric ? "Penyakit tanaman" : "Perawatan",
    keywords: [crop.name, numeric ? "penanggulangan penyakit" : "cara merawat"],
    sections: parts.map(([title, ...body]) => ({ title, body })),
    more: ["Kenali komoditas " + crop.name.toLowerCase(), "/komoditas/" + file + "/"],
  };
}

export const cropGuides: Article[] = [
  guide(
    "terong",
    "perawatan",
    "terong",
    "Merawat terong agar cabang kuat saat berbuah",
    "Pasang ajir sejak tanaman muda, periksa kelembapan tanah, dan kenali saat yang tepat untuk memotong tangkai terong.",
    "Satu cabang yang semula tegak bisa melengkung setelah beberapa terong membesar bersamaan. Sebelum menambah ikatan, periksa arah rebah cabang dan posisi buah yang paling dekat dengan tanah.",
    [
      [
        "Pasang ajir sebelum cabang terbebani",
        "Tancapkan penyangga saat tanaman masih muda agar pemasangannya tidak banyak mengusik akar. Sisakan sedikit jarak dari batang utama. Ikat batang dengan pita lunak membentuk angka delapan, satu lingkar mengitari ajir dan satu lagi mengitari batang.",
        "Cek ikatan ketika batang menebal. Bila ada bekas tekanan pada kulit batang, longgarkan dan geser ikatan ke bagian yang kokoh.",
      ],
      [
        "Jaga air selama pembentukan buah",
        "Singkap mulsa di dekat tepi tajuk dan periksa tanah di bawahnya. Jika mulai kering, alirkan air perlahan ke pangkal. Hentikan sejenak jika air mengalir ke lorong sebelum meresap.",
        "Petak dekat saluran keluar sering lebih lama basah. Periksa terpisah agar bagian itu tidak ikut disiram berlebihan.",
      ],
      [
        "Potong tangkai saat kulit masih mengilap",
        "Bandingkan dengan ukuran panen varietas yang ditanam. Pilih buah yang padat, warnanya merata dan kulitnya masih mengilap. Pegang buah dari bawah dan potong tangkai menggunakan gunting bersih. Waspadai duri kecil pada kelopak beberapa varietas.",
      ],
    ],
    grow("Budidaya terong", "eggplant"),
  ),
  guide(
    "jagung",
    "penyakit",
    "jagung",
    "Mengenali bulai pada jagung muda dan membatasi penyebarannya",
    "Perhatikan garis pucat yang mengikuti tulang daun, tandai tanaman yang tertinggal, dan rencanakan pencegahan untuk musim berikutnya.",
    "Ketika sebagian jagung muda tampak jauh lebih pendek, periksa daun yang baru membuka. Perbedaan tinggi saja belum cukup untuk membedakan bulai dari gangguan akar atau pasokan hara.",
    [
      [
        "Baca pola garis pada daun",
        "Pada dugaan bulai, bagian hijau muda hingga putih kekuningan dapat memanjang sejajar tulang daun. Daun baru juga dapat memperlihatkan pola serupa. Pada pagi yang lembap, lapisan putih halus kadang tampak di permukaan daun.",
        "Foto tanaman utuh dan satu helai daun. Bandingkan dengan tanaman seumur dari barisan yang sama. Catat kapan gejala pertama muncul.",
      ],
      [
        "Periksa petak bersama petugas lapangan",
        "Tandai titik yang menunjukkan gejala dan batasi lalu lintas di sekitar tanaman tersebut. Segera konsultasikan ke penyuluh atau petugas pengendali organisme pengganggu tumbuhan. Jika bulai terkonfirmasi, ikuti anjuran setempat untuk mencabut dan menangani tanaman sakit sedini mungkin.",
      ],
      [
        "Putus keberlanjutan tanaman inang",
        "Bersihkan jagung yang tumbuh sendiri dari sisa panen. Diskusikan waktu tanam yang serempak dengan petani di sekitar lahan dan pertimbangkan rotasi dengan tanaman bukan serealia. Pilih varietas tahan yang direkomendasikan untuk wilayah setempat dan benih yang asalnya jelas.",
      ],
    ],
    {
      label: "Kementerian Pertanian — Epidemiologi dan strategi pengendalian penyakit bulai pada jagung",
      url: "https://repository.pertanian.go.id/items/7db10950-4b32-4151-93cf-15f6d15baa0d",
    },
    {
      label: "Kementerian Pertanian — Pengelolaan tanaman jagung terstandar",
      url: "https://tanamanpangan.brmp.pertanian.go.id/informasi-publik/download/teknologi-budi-daya/budi-daya-jagung-terstandar#page=79",
    },
  ),
  guide(
    "brokoli",
    "perawatan",
    "brokoli",
    "Merawat brokoli hingga kuncup siap dipanen",
    "Jaga pertumbuhan sejak pindah tanam dan pelajari tanda kepala brokoli mulai siap dipotong sebelum bunganya mekar.",
    "Kepala brokoli terdiri dari banyak kuncup bunga. Jendela panennya bisa singkat. Ketika bagian tengah tanaman mulai padat, luangkan waktu untuk memeriksa bentuk dan warna kuncup setiap pagi.",
    [
      [
        "Jaga bibit tetap tumbuh",
        "Pilih varietas dan musim yang cocok dengan suhu kebun. Bibit yang terlalu lama tertahan di persemaian atau mengalami stres setelah dipindah dapat membentuk kepala kecil terlalu dini. Pindahkan bersama media di sekitar akar dan siram perlahan.",
      ],
      [
        "Pastikan air mencapai akar",
        "Daun brokoli yang melebar bisa membelokkan air ke lorong. Periksa tanah di bawah naungan daun sesudah menyiram. Bila masih kering, pindahkan titik siram lebih dekat ke perakaran.",
        "Gunakan mulsa bersih untuk menekan gulma. Sisakan ruang di sekeliling pangkal agar batang mudah diperiksa dan tidak terus basah.",
      ],
      [
        "Perhatikan kerapatan kuncup",
        "Potong kepala utama saat kuncup masih rapat dan berwarna seragam. Kuncup yang mulai berjauhan atau menampakkan warna kuning menandakan waktu panen makin sempit. Gunakan alat tajam dan bersih.",
        "Beberapa varietas membentuk kepala kecil pada tunas samping setelah kepala utama dipanen. Sisakan daun serta tunas yang sehat dan lanjutkan pemeriksaan.",
      ],
    ],
    grow("Budidaya brokoli", "broccoli"),
  ),
  guide(
    "cabai-rawit",
    "perawatan",
    "cabai-rawit",
    "Merawat cabai rawit saat berbunga hingga petik bertahap",
    "Pelajari cara menopang percabangan rawit, menjaga pasokan air saat berbunga, dan memetik buah tanpa mematahkan ranting.",
    "Pada satu pohon rawit, bunga baru dan buah yang siap dipetik sering muncul bersamaan. Saat memanen, sisihkan waktu untuk memeriksa cabang yang menahan banyak buah serta pucuk yang masih tumbuh.",
    [
      [
        "Topang cabang sebelum rebah",
        "Pasang ajir di samping tanaman sejak muda. Gunakan tali lunak dengan celah untuk pertumbuhan batang. Periksa lagi setelah hujan atau angin kencang, terutama di bagian kebun yang terbuka.",
        "Jika beberapa cabang saling bergesekan, arahkan perlahan ke ruang kosong. Hindari menarik ujung cabang yang sedang berbunga.",
      ],
      [
        "Cek air ketika bunga mulai muncul",
        "Periksa tanah di balik mulsa pada pagi hari. Jika lapisan di sekitar akar mulai kering, siram di pangkal dan biarkan air meresap. Saat tanah masih basah, pastikan alur pembuangan air terbuka.",
        "Bila banyak bunga rontok, catat cuaca dan kondisi tanah beberapa hari terakhir. Bawa catatan itu ke penyuluh sebelum mengubah pemupukan.",
      ],
      [
        "Petik menurut kelompok warna",
        "Tentukan warna petik dengan pembeli. Tahan ranting dengan satu tangan dan lepaskan buah dengan hati-hati. Masukkan rawit hijau, jingga, dan merah ke wadah berbeda bila dijual terpisah. Biarkan buah yang belum sesuai target melanjutkan pematangan di pohon.",
      ],
    ],
    grow("Perawatan tanaman cabai", "peppers"),
  ),
  guide(
    "tomat",
    "perawatan",
    "tomat",
    "Cara menyangga tomat dan menjaga buah saat mulai membesar",
    "Kenali penyangga yang sesuai untuk tomat, atur penyiraman, dan periksa perubahan di ujung buah.",
    "Saat tandan tomat pertama bertambah berat, periksa jarak buah ke tanah. Buah yang menyentuh tanah lebih mudah kotor atau rusak. Penyangga yang dipasang sejak awal memudahkan pemeriksaan sampai panen.",
    [
      [
        "Pilih ajir atau kurungan",
        "Tanyakan apakah varietas tumbuh memanjang atau memiliki tinggi yang lebih terbatas. Tanaman yang terus meninggi perlu penyangga yang cukup tinggi dan ikatan yang bisa ditambah. Kurungan dapat menopang beberapa cabang pada tanaman yang lebih rimbun.",
        "Pasang sebelum akar melebar. Ikat batang utama secara longgar di bawah percabangan yang kokoh. Hindari melilit tangkai tandan buah.",
      ],
      [
        "Hindari perubahan kelembapan mendadak",
        "Cek tanah di bawah permukaan sebelum menyiram. Alirkan air ke akar dan gunakan mulsa agar tanah tidak cepat kering. Periksa beberapa titik di sepanjang jalur penyiraman, terutama bagian ujung yang mungkin menerima air lebih sedikit.",
      ],
      [
        "Perhatikan ujung yang berlawanan dengan tangkai",
        "Area cekung kehitaman di ujung bekas bunga dapat menandakan busuk ujung buah. Gangguan ini dapat berkaitan dengan penyerapan kalsium yang terganggu ketika pasokan air berubah tajam.",
        "Pisahkan buah rusak dan stabilkan penyiraman. Jika masalah berulang, periksa kondisi akar dan mintalah rekomendasi uji tanah sebelum menambah kalsium.",
      ],
    ],
    grow("Budidaya tomat", "tomatoes"),
    {
      label: "University of Minnesota Extension — Gangguan fisiologis pada tomat",
      url: garden + "yard-and-garden-problems/tomato-disorders",
    },
  ),
  guide(
    "mentimun",
    "perawatan",
    "mentimun",
    "Merawat timun rambat sejak sulur muncul hingga berbuah",
    "Tata sulur di jaring, periksa bunga betina, dan jaga agar timun memperoleh air secara merata.",
    "Sulur yang dibiarkan menjalar di lorong mudah terinjak saat kebun diperiksa. Gunakan kemunculan sulur pertama sebagai pengingat untuk mengecek kekuatan rambatan dan menentukan jalur berjalan.",
    [
      [
        "Tuntun sulur yang masih lentur",
        "Pastikan tiang tidak bergoyang dan jaring cukup tegang. Arahkan ujung sulur ke mata jaring yang masih kosong. Jika perlu, bantu dengan ikatan lunak dan longgar. Biarkan daun mendapat cahaya tanpa menumpuk di satu titik.",
      ],
      [
        "Kenali bakal buah di pangkal bunga",
        "Bunga betina memiliki bakal buah kecil tepat di belakang mahkota. Pada banyak varietas, bunga jantan bisa muncul lebih dulu. Catat kemunculan bunga betina sebelum menyimpulkan tanaman gagal berbuah.",
        "Periksa informasi varietas pada label benih. Sebagian timun memerlukan bantuan serangga untuk penyerbukan, sedangkan varietas partenokarpi dapat membentuk buah tanpa penyerbukan.",
      ],
      [
        "Jaga pasokan air selama pembesaran",
        "Periksa tanah di sepanjang barisan. Siram perlahan ketika bagian di sekitar akar mulai kering. Petik timun sesuai ukuran pesanan dan cek balik daun yang lebar agar buah yang tersembunyi tidak terlewat.",
      ],
    ],
    grow("Budidaya timun", "cucumbers"),
  ),
  guide(
    "mentimun",
    "penyakit",
    "tanaman-timun",
    "Bercak kuning bersudut pada timun, kenali embun bulu",
    "Cek bentuk bercak di antara tulang daun dan kondisi permukaan bawah daun untuk menilai dugaan embun bulu.",
    "Saat warna kuning pada daun timun seperti berhenti di batas tulang daun, balik daun tersebut. Perbedaan antara permukaan atas dan bawah memberi petunjuk untuk pemeriksaan lanjutan.",
    [
      [
        "Periksa kedua sisi pada pagi hari",
        "Embun bulu dapat menimbulkan bercak kuning bersudut di permukaan atas. Saat lembap, bagian bawahnya kadang memperlihatkan lapisan halus kelabu sampai keunguan. Ambil foto kedua sisi daun yang sama.",
        "Bandingkan dengan embun tepung yang lebih sering tampak sebagai tepung putih di permukaan. Bercak bersudut juga dapat muncul akibat gangguan lain, jadi minta bantuan penyuluh untuk memastikannya.",
      ],
      [
        "Kurangi waktu daun dalam keadaan basah",
        "Periksa apakah ada jaring yang ambruk dan membuat daun menumpuk. Rapikan rambatan ketika daun sudah kering. Arahkan air ke pangkal dan hindari percikan ke daun menjelang malam.",
      ],
      [
        "Batasi pekerjaan di bagian terdampak",
        "Dahulukan barisan yang sehat dan bersihkan peralatan setelah bekerja di area bergejala. Singkirkan bagian sakit sesuai arahan petugas. Bila bercak bertambah cepat pada beberapa barisan, segera tunjukkan foto dan catatan lokasi kepada penyuluh.",
      ],
    ],
    issue("Embun bulu pada timun, melon, dan labu", "downy-mildew-of-cucurbits"),
  ),
  guide(
    "timun-baby",
    "penyakit",
    "timun-baby",
    "Menangani embun tepung saat panen timun baby",
    "Cari bercak putih pada daun yang ternaungi dan tata urutan pemetikan agar bagian yang sakit tidak bercampur dengan hasil panen.",
    "Timun baby dipetik ketika buah masih kecil, sehingga pemetik sering melewati barisan yang sama. Gunakan rutinitas itu untuk memeriksa daun tua di balik tajuk yang rapat.",
    [
      [
        "Bedakan tepung putih dari noda biasa",
        "Cari bercak putih seperti taburan tepung pada permukaan atas maupun bawah daun, terutama pada daun tua. Bercak dapat melebar hingga menutupi sebagian besar daun dan daun kemudian menguning.",
        "Catat letak bercak sebelum mengubah perawatan. Bekas endapan air atau bahan semprot dapat tampak mirip. Konfirmasikan gejala yang meragukan kepada penyuluh.",
      ],
      [
        "Buka ruang di antara sulur",
        "Tuntun sulur baru ke bagian penopang yang masih kosong. Singkirkan gulma yang menaungi pangkal. Bila hanya beberapa daun rusak berat, potong dengan alat bersih tanpa membuka seluruh tajuk dan membuat buah terpapar matahari mendadak.",
      ],
      [
        "Atur jalur pemetikan",
        "Mulai dari barisan sehat dan tangani petak bergejala terakhir. Letakkan potongan daun di wadah terpisah dari timun yang dipanen. Bila gangguan berulang setiap musim, bandingkan ketahanan varietas saat memilih benih berikutnya.",
      ],
    ],
    issue("Embun tepung pada keluarga timun", "powdery-mildew-of-cucurbits"),
  ),
  guide(
    "buncis",
    "perawatan",
    "buncis-rambat",
    "Merawat buncis untuk panen polong muda yang renyah",
    "Sesuaikan rambatan dengan tipe buncis, rawat akar dangkal, dan tentukan saat panen dari bentuk polong.",
    "Sebelum membeli tali dan ajir, periksa tipe tumbuh pada kemasan benih. Buncis tegak membentuk semak pendek, sedangkan buncis merambat memerlukan penopang untuk tumbuh ke atas.",
    [
      [
        "Siapkan ruang sesuai tipe tumbuh",
        "Untuk tipe merambat, pasang ajir dan jaring sejak awal agar pemasangan tidak merusak akar yang sudah menyebar. Tuntun batang muda jika rebah ke lorong. Pada buncis tegak, jaga jarak antarrumpun supaya polong tetap terlihat saat dipetik.",
      ],
      [
        "Jaga akar saat menyiangi",
        "Cabut gulma selagi kecil. Hindari mencangkul dalam di dekat pangkal karena sebagian akar berada dekat permukaan. Tutup tanah dengan mulsa tipis setelah gulma dibersihkan.",
        "Kebutuhan air perlu diperhatikan ketika bunga menjadi polong. Periksa tanah di bawah mulsa dan siram ke pangkal bila mulai kering. Tunda bekerja di antara tanaman saat daun masih basah.",
      ],
      [
        "Coba satu polong sebelum memetik satu baris",
        "Ambil contoh yang sudah mencapai panjang pesanan. Buncis muda biasanya mudah dipatahkan dengan bunyi renyah dan bijinya belum menonjol jelas. Tahan tangkai saat memetik agar bunga lain tidak ikut terlepas.",
      ],
    ],
    grow("Buncis tegak dan merambat", "beans"),
  ),
  guide(
    "buncis",
    "penyakit",
    "buncis",
    "Bercak cekung pada polong buncis dan penanganan antraknosa",
    "Periksa permukaan polong, urat daun, dan batang untuk mengenali dugaan antraknosa sebelum buncis masuk wadah panen.",
    "Satu bercak gelap pada polong mungkin berasal dari gesekan. Bila beberapa polong memiliki luka serupa dengan bagian tengah cekung, telusuri kembali tanaman asalnya sebelum melanjutkan pemetikan.",
    [
      [
        "Cari tanda lain pada tanaman",
        "Periksa apakah tepi bercak tampak lebih gelap daripada bagian tengah. Lihat juga perubahan warna di sepanjang urat daun bagian bawah dan luka memanjang pada batang. Foto ketiganya agar penyuluh dapat membandingkan dengan dugaan bercak bakteri.",
      ],
      [
        "Pisahkan hasil dan tunggu daun kering",
        "Sediakan wadah untuk polong bergejala dan catat asal barisannya. Tunda pemetikan jika daun masih basah oleh hujan. Saat kembali bekerja, dahulukan bagian kebun yang belum menunjukkan gejala.",
        "Bersihkan gunting, wadah dan tangan sebelum berpindah. Kurangi percikan saat menyiram dengan mengarahkan air ke permukaan tanah.",
      ],
      [
        "Periksa sumber benih",
        "Hindari memakai polong dari tanaman sakit sebagai sumber benih. Gunakan benih sehat dengan asal jelas dan catat nomor lot benih. Bila penyakit berulang, bahas pergiliran tanaman di luar kelompok buncis dengan penyuluh.",
      ],
    ],
    {
      label: "University of Minnesota — Panduan mengenali bercak pada polong buncis",
      url: "https://apps.extension.umn.edu/garden/diagnose/plant/vegetable/snapbean/podspots.html",
    },
    {
      label: "University of Minnesota Extension — Pengelolaan penyakit di kebun",
      url:
        umn +
        "garden-and-home/yard-and-garden/yard-and-garden-problems/managing-plant-diseases-in-the-home-garden",
    },
  ),
  guide(
    "kacang-panjang",
    "perawatan",
    "para-kacang",
    "Menata rambatan dan merawat polong kacang panjang",
    "Cegah sulur kusut, awasi kelembapan saat berbunga, dan jaga agar polong tetap lurus dari kebun sampai keranjang.",
    "Polong kacang panjang perlu ruang untuk menggantung. Saat ujung sulur dua baris bersebelahan mulai bertemu, periksa apakah ruang untuk berjalan dan memetik masih cukup.",
    [
      [
        "Uji kekuatan rambatan",
        "Goyangkan perlahan tiang di ujung baris. Kuatkan sambungan dan ikat bagian atas sebelum tajuk bertambah berat. Arahkan sulur muda ke penopang terdekat supaya bunga dan polong tidak terjepit di antara tali.",
      ],
      [
        "Pantau air pada fase bunga",
        "Periksa tanah di pangkal tanaman pada bagian awal, tengah, dan akhir barisan. Jika air sering berkumpul di salah satu ujung, buka jalur keluarnya. Saat tanah mulai kering, siram perlahan di bawah tajuk.",
        "Setelah hujan lebat, angkat sulur yang terlepas dari penopang. Hindari meluruskan polong dengan paksa karena kulitnya mudah terluka.",
      ],
      [
        "Petik sebelum serat mengeras",
        "Gunakan contoh panjang sesuai pesanan dan periksa tonjolan biji. Ambil polong yang masih lentur dan muda. Tahan bagian dekat tangkai agar tandan bunga tetap utuh.",
        "Letakkan searah dalam wadah yang cukup panjang. Jika perlu membuat lengkungan, buat lebar dan longgar agar polong tidak patah.",
      ],
    ],
    {
      label: "University of Florida IFAS — Pertumbuhan dan budidaya kacang panjang",
      url: "https://edis.ifas.ufl.edu/publication/HS1268/pdf#page=3",
    },
  ),
  guide(
    "kacang-panjang",
    "penyakit",
    "kacang-panjang",
    "Daun kacang panjang belang, apakah itu mosaik kuning?",
    "Bandingkan bentuk daun, catat pola sebaran, dan tentukan langkah saat mencurigai gangguan virus pada kacang panjang.",
    "Daun yang menguning merata berbeda dari daun dengan pulau-pulau warna hijau tua dan kuning. Pola belang ini sering disebut mosaik. Untuk menilai penyebabnya, periksa tanaman lain dari barisan dan umur yang sama.",
    [
      [
        "Amati daun baru dan bentuk polong",
        "Cari daun yang permukaannya tidak rata, mengerut atau berubah bentuk. Bandingkan panjang ruas batang dan bentuk polong dengan tanaman di sampingnya. Ambil foto satu barisan penuh dan satu foto dekat.",
        "Perubahan hara, kerusakan akar, dan beberapa jenis virus dapat memberikan tanda yang tumpang tindih. Identitas virus tidak dapat ditentukan dari warna daun saja.",
      ],
      [
        "Periksa serangga di sekitar pucuk",
        "Lihat bagian bawah daun muda dan catat jika ada kumpulan kutudaun. Beberapa virus penyebab mosaik pada kacang panjang dapat terbawa benih atau ditularkan oleh kutudaun. Tunjukkan temuan dan label benih kepada penyuluh.",
      ],
      [
        "Lindungi tanaman yang masih sehat",
        "Tandai rumpun bergejala. Bila penyuluh memastikan infeksi virus, ikuti arahan untuk menyingkirkan sumber penyakit dan menangani tanaman inang di sekitar petak. Mengendalikan serangga pembawa tidak memulihkan tanaman yang sudah terinfeksi.",
        "Gunakan benih sehat dan hindari menyimpan benih dari tanaman bergejala untuk musim berikutnya.",
      ],
    ],
    {
      label: "IPB Digitani — Mengapa daun kacang panjang berubah kuning?",
      url: "https://digitani.ipb.ac.id/kenapa-daun-kacang-panjang-berubah-warna-kuning/",
    },
    {
      label: "Jurnal Fitopatologi Indonesia — Mosaik kuning pada kacang panjang",
      url: "https://journal.ipb.ac.id/jfiti/article/download/8647/6767/24390#page=1",
    },
  ),
  guide(
    "bawang-daun",
    "perawatan",
    "kebun-bawang",
    "Cara merawat bawang daun agar rumpun tumbuh merata",
    "Atur ruang antarrumpun, periksa kelembapan di sekitar akar, dan pertahankan kondisi pangkal hingga panen.",
    "Bawang daun membentuk rumpun yang makin rapat seiring pertumbuhan anakan. Dua bagian yang paling mudah terlewat saat merawatnya adalah tanah tepat di bawah daun dan sela sempit di antara batang.",
    [
      [
        "Jaga ruang antarrumpun",
        "Singkirkan gulma ketika masih kecil agar tidak bersaing dengan akar bawang daun. Bila bibit tumbuh terlalu rapat, lakukan penjarangan sesuai jarak pada panduan varietas. Periksa lagi setelah anakan memenuhi barisan.",
      ],
      [
        "Siram sesuai keadaan tanah",
        "Akar bawang daun relatif dangkal. Periksa lapisan atas tanah di beberapa titik, terutama bagian tepi yang terpapar matahari. Beri air secukupnya saat mulai mengering dan pastikan tidak ada genangan di pangkal.",
        "Periksa kembali sesudah hujan. Jika ada daun yang terus menempel pada tanah basah, lihat apakah rumpun terlipat atau saluran di samping bedengan tersumbat.",
      ],
      [
        "Angkat rumpun tanpa merusak batang putih",
        "Saat ukuran sesuai permintaan pembeli, gemburkan perlahan tanah di sisi rumpun. Pegang bagian bawah dan angkat tanpa menarik ujung daun. Singkirkan helaian rusak, lalu tata pangkal sejajar sebelum diikat longgar.",
      ],
    ],
    {
      label: "UC Master Gardeners — Perawatan bawang daun",
      url: "https://ucanr.edu/site/uc-master-gardeners-santa-clara-county/green-bunching-onions",
    },
    {
      label: "Oregon State University — Bawang daun untuk panen segar",
      url: "https://horticulture.oregonstate.edu/oregon-vegetables/article/onions-green-bunching",
    },
  ),
  guide(
    "bawang-daun",
    "penyakit",
    "bawang-daun",
    "Embun bulu pada bawang daun, apa yang perlu dilakukan?",
    "Kenali perubahan pada daun tua di pagi hari dan kurangi kelembapan yang bertahan lama di antara rumpun.",
    "Bercak pucat pada bawang daun bisa terlihat lebih jelas saat embun pagi belum mengering. Ambil foto sebelum menyiram agar lapisan halus di permukaan daun tetap terlihat.",
    [
      [
        "Amati warna dan arah rebah daun",
        "Cari bagian daun tua yang memucat dengan lapisan kelabu hingga keunguan. Daun yang terdampak dapat menguning lalu rebah. Periksa apakah gejala terkumpul pada bagian kebun yang paling lama lembap.",
        "Ujung kering saja belum cukup untuk menyimpulkan embun bulu. Ajak penyuluh menilai foto, pola rumpun terdampak, dan kondisi cuaca.",
      ],
      [
        "Pendekkan waktu daun basah",
        "Arahkan penyiraman ke tanah. Jika penyiraman membasahi daun, pilih pagi agar ada waktu untuk mengering. Bersihkan gulma yang menutup celah antarrumpun dan pastikan saluran air tidak tersumbat.",
      ],
      [
        "Periksa bahan tanam berikutnya",
        "Pisahkan bagian sakit dari hasil panen. Bersihkan sisa tanaman yang terdampak sesuai petunjuk setempat. Jangan mengambil anakan dari rumpun bergejala untuk ditanam ulang.",
        "Simpan catatan lokasi. Bila penyakit terkonfirmasi, rencanakan pergiliran dengan komoditas di luar keluarga bawang bersama petugas lapangan.",
      ],
    ],
    {
      label: "University of California IPM — Gejala dan pengelolaan embun bulu pada bawang",
      url: "https://ipm.ucanr.edu/agriculture/onion-and-garlic/downy-mildew/",
    },
  ),
  guide(
    "kubis",
    "perawatan",
    "kubis",
    "Merawat kubis saat krop mulai terbentuk",
    "Atur ruang untuk daun luar, jaga pasokan air, dan tentukan saat krop sudah cukup padat untuk dipanen.",
    "Daun tengah kubis mulai melengkung ke dalam dan saling menutup saat krop terbentuk. Pada tahap ini, periksa perkembangan dari sisi tanaman agar daun pembungkus tetap utuh.",
    [
      [
        "Pertahankan daun luar yang sehat",
        "Beri ruang sesuai ukuran akhir varietas. Singkirkan gulma yang menutup pangkal tanpa merusak akar. Daun luar yang sehat membantu tanaman membentuk krop dan melindungi bagian yang akan dijual.",
        "Bila ada daun luar yang robek, periksa apakah hanya bagian tepi yang rusak atau ada gejala lain seperti perubahan warna pada urat daun.",
      ],
      [
        "Jaga air tetap merata",
        "Periksa tanah di bawah daun lebar karena air dari atas bisa mengalir ke luar area akar. Siram saat tanah mulai kering. Setelah periode kering, hujan lebat dapat memicu krop matang pecah, sehingga krop siap petik perlu segera diperiksa.",
      ],
      [
        "Nilai kepadatan dengan lembut",
        "Gunakan telapak tangan untuk memeriksa beberapa contoh krop. Bila sudah padat dan ukurannya sesuai, potong di bawah kepala dengan alat bersih. Sisakan daun pelindung sesuai kebutuhan perjalanan.",
        "Pisahkan krop retak dan catat di bagian mana keretakan terjadi. Gunakan informasi itu untuk mengevaluasi jadwal panen dan pemerataan air.",
      ],
    ],
    grow("Budidaya dan panen kubis", "cabbage"),
  ),
  guide(
    "kubis",
    "penyakit",
    "petik",
    "Akar gada pada kubis, dari gejala layu hingga penanganan lahan",
    "Periksa perubahan bentuk akar dan cegah tanah dari petak bermasalah berpindah bersama alat, bibit, atau alas kaki.",
    "Kubis yang layu pada siang hari lalu kembali tegak saat sore belum tentu kekurangan air. Jika tanah masih lembap tetapi pertumbuhannya tertinggal, periksa juga bagian di bawah permukaan.",
    [
      [
        "Periksa bentuk akar",
        "Pilih satu tanaman yang paling tertinggal bersama penyuluh. Angkat perlahan di lokasi agar akar kecil tetap terlihat. Pembengkakan tidak beraturan menyerupai gada pada akar utama maupun samping merupakan petunjuk penting.",
        "Jangan membawa tanah dari petak tersebut ke tempat persemaian. Ambil foto dan tandai batas area bergejala untuk pemeriksaan lebih lanjut.",
      ],
      [
        "Batasi tanah yang berpindah",
        "Kerjakan petak sehat lebih dahulu. Bersihkan tanah dari alat, roda dan alas kaki sebelum meninggalkan area terdampak. Hindari mengalirkan limpasan dari petak bermasalah ke petak yang masih sehat.",
      ],
      [
        "Pilih rotasi berdasarkan keluarga tanaman",
        "Jika akar gada terkonfirmasi, mengganti kubis dengan brokoli masih menyediakan tanaman inang. Rencanakan rotasi jangka panjang dengan tanaman di luar keluarga kubis dan gunakan bibit sehat.",
        "Periksa drainase dan hasil uji tanah bersama petugas lapangan sebelum menentukan kebutuhan pengapuran. Riwayat lahan penting karena penyebab akar gada dapat bertahan lama di tanah.",
      ],
    ],
    {
      label: "University of Minnesota Extension — Akar gada pada keluarga kubis",
      url: garden + "yard-and-garden-problems/clubroot",
    },
  ),
  guide(
    "terong",
    "penyakit",
    "terong",
    "Terong layu sebelah, kapan perlu mencurigai Verticillium?",
    "Pelajari gejala pada daun terbawah, perbedaan kondisi tanah, dan langkah untuk membatasi perpindahan tanah dari petak terong yang layu.",
    "Dua tanaman terong mendapat air dari saluran yang sama, tetapi hanya satu yang terus layu. Sebelum menambah air, cari tahu apakah gejalanya berawal dari cabang tertentu atau langsung mengenai seluruh tanaman.",
    [
      [
        "Bandingkan sisi kiri dan kanan tanaman",
        "Pada layu Verticillium, daun tua di bagian bawah dapat menguning, layu dan kemudian mengering. Kadang satu sisi tanaman tampak lebih parah. Catat urutan perubahan dan perhatikan apakah gejala terus muncul pada pagi hari.",
      ],
      [
        "Periksa air dan akar bersama penyuluh",
        "Bandingkan kelembapan tanah di petak sehat dan petak bergejala. Periksa kemungkinan saluran tersumbat, genangan atau kerusakan akar. Layu bakteri dan busuk akar juga dapat menimbulkan perubahan yang mirip.",
        "Sampaikan riwayat tanaman di petak itu, kapan gejala mulai muncul dan foto perkembangan daun. Diagnosis pasti dapat memerlukan pemeriksaan laboratorium.",
      ],
      [
        "Batasi perpindahan tanah",
        "Utamakan pekerjaan di petak sehat. Bersihkan tanah dari sepatu, alat dan roda sebelum kembali ke area lain. Hindari memindahkan bibit beserta media dari petak terdampak.",
        "Jika penyebabnya sudah dipastikan, pilih bahan tanam sehat dan bahas pilihan rotasi dengan penyuluh. Tomat dan beberapa tanaman sekerabat juga dapat menjadi inang.",
      ],
    ],
    {
      label: "University of California IPM — Layu Verticillium pada terong",
      url: "https://ipm.ucanr.edu/agriculture/eggplant/verticillium-wilt/",
    },
  ),
  guide(
    "jagung",
    "perawatan",
    "jagung",
    "Merawat jagung manis sejak tanam sampai tongkol terisi",
    "Atur barisan untuk membantu penyerbukan, periksa air saat rambut jagung muncul, dan kenali tahap panen jagung segar.",
    "Bagian tongkol yang tidak terisi sering baru terlihat ketika kelobot dibuka. Sebagian pencegahannya justru dimulai saat menentukan bentuk petak dan memeriksa ketersediaan air sebelum berbunga.",
    [
      [
        "Bentuk beberapa baris yang berdekatan",
        "Serbuk sari jagung berpindah melalui angin dari bunga jantan di pucuk ke rambut pada bakal tongkol. Untuk kebun kecil, tanam dalam beberapa baris pendek membentuk blok agar peluang penyerbukan lebih baik daripada satu baris panjang.",
        "Ikuti jarak tanam varietas dan periksa titik kosong setelah tanaman muncul. Catat bagian yang tumbuh jauh lebih lambat.",
      ],
      [
        "Jaga kelembapan saat rambut muncul",
        "Periksa tanah di awal dan akhir jalur air saat bunga jantan dan rambut jagung mulai terlihat. Kekeringan pada fase ini dapat mengganggu pembentukan biji. Siram jika diperlukan dan pastikan kelebihan air mengalir keluar.",
      ],
      [
        "Ambil contoh tongkol untuk pasar segar",
        "Pada jagung manis, mulai periksa ketika rambut berubah cokelat dan kelobot masih hijau. Buka sedikit kelobot satu tongkol contoh. Biji yang berisi dan mengeluarkan cairan seperti susu saat ditekan ringan menandakan tahap panen segar.",
        "Segera tempatkan hasil petikan di tempat teduh. Untuk jagung yang ditujukan sebagai biji kering, gunakan kriteria panen yang berbeda.",
      ],
    ],
    grow("Penyerbukan dan panen jagung manis", "sweet-corn"),
  ),
  guide(
    "brokoli",
    "penyakit",
    "brokoli",
    "Mengatasi bercak Alternaria pada daun dan kepala brokoli",
    "Kenali bercak bercincin pada daun tua dan periksa kuncup brokoli sebelum memasukkannya ke wadah panen.",
    "Bercak pada daun paling bawah dapat menjadi peringatan sebelum ada perubahan di kepala brokoli. Saat memeriksa barisan, lihat juga daun luar yang saling bertumpuk di antara dua tanaman.",
    [
      [
        "Cari pola cincin pada daun",
        "Bercak Alternaria dapat berwarna cokelat hingga kehitaman dengan lingkaran berlapis menyerupai papan sasaran. Kadang tepinya menguning. Periksa apakah ada bintik gelap di antara kuncup pada kepala utama.",
        "Ambil foto daun dan kuncup secara terpisah. Busuk pada kepala juga bisa berkaitan dengan gangguan lain, sehingga temuan awal perlu dikonfirmasi.",
      ],
      [
        "Pisahkan kepala yang berubah warna",
        "Periksa brokoli saat permukaan kering. Sisihkan kepala yang berbintik gelap atau mulai membusuk dari hasil sehat. Catat asal barisan dan bersihkan pisau sebelum beralih ke tanaman lain.",
      ],
      [
        "Kurangi kelembapan yang bertahan di tajuk",
        "Siram langsung ke tanah dan atur ruang antarbarisan agar daun cepat kering. Singkirkan sisa tanaman sakit sesuai petunjuk penyuluh. Pertimbangkan pergiliran ke komoditas di luar keluarga brokoli dan kubis bila gangguan terus muncul.",
      ],
    ],
    issue("Bercak daun dan busuk kepala akibat Alternaria", "alternaria-leaf-blight"),
  ),
];
