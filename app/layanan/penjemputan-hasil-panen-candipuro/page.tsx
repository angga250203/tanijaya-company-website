import Link from "next/link";
import { Check } from "lucide-react";
import { Label, PageHero, StructuredData } from "@/components/Common";
import Breadcrumbs from "@/components/Breadcrumbs";
import PickupForm from "@/components/PickupForm";
import { contact, pickupPath } from "@/lib/content";
import { absoluteUrl, businessId, pageMeta } from "@/lib/seo";

const title = "Penjemputan Hasil Panen Gratis di Candipuro";
const description =
  "Tani Jaya menjemput hasil panen petani di Candipuro, Kabupaten Lumajang, tanpa biaya. Kirim lokasi kebun, jumlah hasil panen, dan usulan waktu penjemputan.";
export const metadata = pageMeta(pickupPath, title, description, "antar");

export default function PickupPage() {
  return (
    <>
      <StructuredData
        data={{
          "@type": "Service",
          "@id": absoluteUrl(pickupPath + "#layanan"),
          name: title,
          description,
          url: absoluteUrl(pickupPath),
          serviceType: "Penjemputan hasil panen",
          provider: { "@id": businessId },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Kecamatan Candipuro",
            containedInPlace: { "@type": "AdministrativeArea", name: "Kabupaten Lumajang, Jawa Timur" },
          },
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "IDR",
            url: absoluteUrl(pickupPath),
            name: "Penjemputan hasil panen di Candipuro",
          },
        }}
      />
      <PageHero
        label="Layanan untuk petani"
        title="Penjemputan hasil panen gratis di Candipuro."
        description="Kami datang ke lokasi panen Anda di Kecamatan Candipuro, Kabupaten Lumajang. Sepakati titik temu dan waktu penjemputan dengan tim Tani Jaya."
        photo="antar"
      />
      <div className="shell">
        <Breadcrumbs
          section="Layanan"
          sectionPath="/layanan/"
          name="Penjemputan hasil panen"
          path={pickupPath}
        />
      </div>
      <section className="section shell split contacts pickup-details">
        <div>
          <Label>Sebelum panen</Label>
          <h2>Siapkan tiga informasi ini.</h2>
          <ul className="checklist">
            {[
              "Lokasi kebun atau titik temu di Candipuro",
              "Jenis sayuran dan perkiraan berat atau jumlah ikat",
              "Tanggal panen dan waktu yang Anda usulkan",
            ].map((text) => (
              <li key={text}>
                <div>
                  <Check />
                  {text}
                </div>
              </li>
            ))}
          </ul>
          <p>
            Kami akan mencocokkan jadwal bersama Anda. Setelah waktu dan tempat disepakati, kelompokkan
            sayuran per jenis agar mudah diperiksa dan ditimbang saat serah terima.
          </p>
          <Link className="text-link" href="/komoditas/">
            Lihat panduan penanganan per komoditas
          </Link>
          <h3>Bagaimana jika kebun di luar Candipuro?</h3>
          <p>
            Penjemputan gratis berlaku di wilayah Candipuro. Untuk kebun di luar wilayah tersebut, hubungi
            kami untuk membahas pilihan serah terima.
          </p>
          <a href={"mailto:" + contact.email} className="text-link">
            {contact.email}
          </a>
        </div>
        <PickupForm />
      </section>
    </>
  );
}
