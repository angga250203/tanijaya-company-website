import { Suspense } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Label, PageHero } from "@/components/Common";
import { contact } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import ContactForm from "./ContactForm";

export const metadata = pageMeta(
  "/kontak/",
  "Hubungi Kami",
  "Kontak Tani Jaya untuk penawaran hasil panen, pertanyaan ketersediaan sayuran, serta peluang kerja sama.",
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
                <MessageCircle />
                WhatsApp
              </dt>
              <dd>
                {contact.phone ? (
                  <a href={"https://wa.me/" + contact.phone}>+{contact.phone}</a>
                ) : (
                  "Nomor belum tersedia"
                )}
              </dd>
            </div>
            <div>
              <dt>
                <MapPin />
                Alamat usaha
              </dt>
              <dd>{contact.address || "Alamat belum tersedia"}</dd>
            </div>
            <div>
              <dt>
                <Mail />
                Email
              </dt>
              <dd>
                {contact.email ? (
                  <a href={"mailto:" + contact.email}>{contact.email}</a>
                ) : (
                  "Email belum tersedia"
                )}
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
