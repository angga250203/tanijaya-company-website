import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Truck } from "lucide-react";
import { Label, PageHero } from "@/components/Common";
import { contact, pickupPath } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import ContactForm from "./ContactForm";

export const metadata = pageMeta(
  "/kontak/",
  "Alamat dan Kontak di Candipuro, Lumajang",
  "Temukan Tani Jaya di Jl. Raya Dampit-Lumajang No.57, Candipuro. Hubungi kami lewat email untuk pasokan sayuran dan penjemputan hasil panen gratis di Candipuro.",
  "hero",
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Kontak"
        photo="hero"
        title="Hubungi Tani Jaya."
        description="Diskusikan hasil panen, kebutuhan pasokan, atau peluang kerja sama."
      />
      <section className="section shell split contacts">
        <div>
          <Label>Informasi Kontak</Label>
          <h2>Tani Jaya</h2>
          <dl>
            <div>
              <dt>
                <Truck />
                Penjemputan hasil panen
              </dt>
              <dd>
                Gratis di wilayah Candipuro. <Link href={pickupPath}>Ajukan penjemputan</Link>
              </dd>
            </div>
            {contact.phone && (
              <div>
                <dt>
                  <MessageCircle />
                  WhatsApp
                </dt>
                <dd>
                  <a href={"https://wa.me/" + contact.phone}>+{contact.phone}</a>
                </dd>
              </div>
            )}
            <div>
              <dt>
                <MapPin />
                Alamat usaha
              </dt>
              <dd>
                <address>{contact.address}</address>
                <a className="maps-link" href={contact.map} target="_blank" rel="noopener noreferrer">
                  Buka di Google Maps ↗
                </a>
              </dd>
            </div>
            <div>
              <dt>
                <Mail />
                Email
              </dt>
              <dd>
                <a href={"mailto:" + contact.email}>{contact.email}</a>
              </dd>
            </div>
          </dl>
        </div>
        <div id="pesan">
          <Suspense fallback={<p>Menyiapkan formulir pesan…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
