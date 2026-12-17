import Image from "next/image";
import { Check, Handshake, Leaf, Mail, MapPin, MessageCircle, Smartphone, Sprout } from "lucide-react";
import Brand from "@/components/Brand";
import CropGallery from "@/components/CropGallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { AnimationProvider, ProcessSteps, Reveal } from "@/components/Interactions";
import { contact, navigation, services } from "@/lib/content";

function Kicker({children}:{children:React.ReactNode}) {
  return <div className="kicker"><Sprout size={17} strokeWidth={1.8}/>{children}</div>;
}
function whatsapp(message:string) { return 'https://wa.me/'+contact.phone+'?text='+encodeURIComponent(message); }

export default function Home() {
  return <AnimationProvider>
    <a href="#utama" className="skip-link">Langsung ke konten</a><Header/>
    <main id="utama">
      <Hero/>
      <div className="service-strip"><div className="shell strip-grid">{services.map((service,i) => <a href={'#layanan-'+(i+1)} key={service.name}><service.icon size={22} strokeWidth={1.5}/>{service.short}</a>)}</div></div>
      <section id="tentang" data-nav="tentang" className="section about"><div className="shell about-grid">
        <Reveal className="about-visual"><Image src="/photos/panen.webp" alt="Aktivitas panen di lahan pertanian" width={800} height={650} className="about-photo"/><div className="inset-wrap"><Image src="/photos/cabai.webp" alt="Cabai yang menjadi komoditas perdagangan" width={250} height={220}/></div></Reveal>
        <Reveal className="about-copy"><Kicker>Tentang Kami</Kicker><h2>Mengenal Tani Jaya<br/>Lebih Dekat<span>.</span></h2>
          <p>Tani Jaya merupakan usaha yang bergerak di bidang perdagangan hasil pertanian, khususnya sayuran. Kami mengumpulkan hasil panen dari petani dan pemasok, kemudian mengelola serta menyalurkannya kepada pembeli dan mitra usaha.</p>
          <p>Kami membangun kerja sama dengan petani dan terus mengembangkan pengelolaan usaha agar rantai perdagangan hasil panen memberi manfaat bagi seluruh pihak.</p>
        </Reveal>
      </div></section>
      <section id="layanan" data-nav="layanan" className="section services-section"><div className="shell">
        <Kicker>Layanan</Kicker><h2>Bidang Usaha Kami<span>.</span></h2>
        <div className="service-grid">{services.map((s,i) => <Reveal className="service-card" key={s.name}><article id={'layanan-'+(i+1)}><div className="icon-box"><s.icon size={28} strokeWidth={1.5}/></div><h3>{s.name}</h3><p>{s.text}</p></article></Reveal>)}</div>
      </div></section>
      <section id="proses" data-nav="proses" className="section process"><div className="shell process-grid"><Reveal><Kicker>Proses Bisnis</Kicker><h2>Bagaimana Kami<br/>Bekerja<span>.</span></h2><p>Dari percakapan pertama dengan petani hingga hasil panen sampai ke pembeli.</p></Reveal><ProcessSteps/></div></section>
      <section className="section commodities" data-nav="layanan"><div className="shell"><Kicker>Komoditas</Kicker><div className="section-head"><h2>Komoditas Pertanian<span>.</span></h2><p>Jenis dan ketersediaan sayuran mengikuti kondisi panen dan kebutuhan perdagangan.</p></div>
        <CropGallery/>
      </div></section>
      <section className="section values" data-nav="tentang"><div className="shell values-grid">
        <Reveal><Kicker>Nilai Kami</Kicker><h2>Mengapa Tani Jaya?</h2></Reveal>
        <ul>{["Hubungan langsung dengan petani dan pemasok","Pencatatan transaksi dan penanganan panen yang terorganisasi","Penerimaan hasil panen melalui pengambilan atau pengantaran","Fokus pada perdagangan dan penyaluran hasil pertanian","Teknologi digital untuk mendukung kegiatan operasional"].map(t => <li key={t}><Check size={19}/>{t}</li>)}</ul>
      </div></section>
      <section className="section digital" data-nav="tentang"><div className="shell digital-panel"><div className="digital-copy"><Kicker>Pertanian Bertemu Teknologi</Kicker><h2>Melangkah Bersama Teknologi, Mengelola Pertanian Lebih Terorganisasi<span>.</span></h2><p>Kami percaya pengelolaan usaha pertanian dapat terus berkembang melalui teknologi. Tani Jaya mengembangkan sistem digital untuk mendukung pencatatan pembelian, persediaan, penjualan, dan aktivitas operasional.</p></div><figure className="device-display"><div className="phone"><Image alt="Formulir pembelian baru pada aplikasi Tani Jaya dalam mode contoh" src="/aplikasi.webp" width={460} height={1020}/></div><figcaption><Smartphone size={14}/>Aplikasi Tani Jaya · Mode contoh</figcaption></figure></div></section>
      <section id="kemitraan" data-nav="kontak" className="section partnership"><div className="partnership-bg"/><div className="shell relative"><Kicker>Kemitraan</Kicker><h2>Tumbuh Bersama Petani<br/>dan Mitra Usaha<span>.</span></h2><p>Kami terbuka untuk menjalin kerja sama dengan petani, pemasok, serta mitra usaha yang ingin berkembang bersama dalam perdagangan hasil pertanian.</p>
        <div className="actions"><a className="button primary" href={contact.phone ? whatsapp("Halo Tani Jaya, saya ingin membahas peluang kemitraan.") : "#kontak"}><Handshake size={18}/>Bergabung sebagai Mitra</a><a className="button glass" href="#kontak">Hubungi Tani Jaya</a></div></div></section>
      <section id="kontak" data-nav="kontak" className="section"><div className="shell contact-grid"><div><Kicker>Kontak</Kicker><h2>Hubungi Kami<span>.</span></h2><p>Kontak resmi Tani Jaya untuk pertanyaan seputar hasil panen dan kerja sama usaha.</p></div><dl className="contact-list">
        <div><MessageCircle/><dt>WhatsApp</dt><dd>{contact.phone ? <a href={whatsapp("Halo Tani Jaya, saya ingin bertanya tentang hasil pertanian.")}>Hubungi +{contact.phone}</a> : "Nomor belum tersedia"}</dd></div>
        <div><MapPin/><dt>Alamat usaha</dt><dd>{contact.address || "Alamat belum tersedia"}</dd></div>
        <div><Mail/><dt>Email</dt><dd>{contact.email ? <a href={'mailto:'+contact.email}>{contact.email}</a> : "Email belum tersedia"}</dd></div>
      </dl></div></section>
    </main>
    <footer><div className="shell"><div className="footer-top"><div><Brand/><p>Pengumpulan, perdagangan, dan distribusi hasil pertanian.</p></div><nav aria-label="Navigasi footer">{navigation.map(([name,id])=><a key={id} href={'#'+id}>{name}</a>)}</nav></div><div className="footer-end">© {new Date().getFullYear()} Tani Jaya.<Leaf size={18}/></div></div></footer>
  </AnimationProvider>;
}
