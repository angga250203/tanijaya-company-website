"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { PickupLink } from "./Pickup";
import { contact } from "@/lib/content";
import { CopyButton } from "./Blog";

const roles = [
  {
    name: "Petani",
    photo: "panen",
    title: "Menawarkan hasil panen",
    text: "Ceritakan jenis tanaman dan perkiraan waktu petik. Tani Jaya menyediakan penjemputan hasil panen gratis untuk wilayah Candipuro.",
    list: [
      "Jenis dan perkiraan jumlah hasil panen",
      "Lokasi kebun dan rencana waktu petik",
      "Pilihan pengantaran atau pengambilan",
    ],
    message: "Saya petani dan ingin menawarkan hasil panen.",
  },
  {
    name: "Pemasok",
    photo: "pasar",
    title: "Menyalurkan pasokan sayuran",
    text: "Bahas komoditas yang bisa dikumpulkan dari petani serta pola pasokan yang sesuai dengan kebutuhan perdagangan.",
    list: [
      "Jenis dan asal pasokan",
      "Perkiraan volume dan frekuensi pengiriman",
      "Cara pengemasan dan penyerahan",
    ],
    message: "Saya pemasok dan ingin membahas penyaluran sayuran.",
  },
  {
    name: "Pembeli",
    photo: "mitra",
    title: "Mencari pasokan untuk usaha",
    text: "Sampaikan jenis sayuran dan waktu penerimaan yang dibutuhkan. Kami akan membahasnya sesuai kondisi panen.",
    list: [
      "Jenis sayuran, ukuran, dan kondisi yang diperlukan",
      "Jumlah serta satuan pesanan",
      "Lokasi dan jadwal penerimaan",
    ],
    message: "Saya pembeli dan ingin menanyakan pasokan sayuran.",
  },
];

export function PartnerRoles() {
  const [active, setActive] = useState(0);
  const role = roles[active];
  return (
    <>
      <div className="filter-bar" role="group" aria-label="Jenis mitra">
        {roles.map((r, i) => (
          <button aria-pressed={i === active} key={r.name} onClick={() => setActive(i)}>
            {r.name}
          </button>
        ))}
      </div>
      <motion.div
        className="split partner-role"
        key={role.name}
        initial={{ opacity: 0.5, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="role-photo">
          <Image fill src={"/photos/" + role.photo + ".webp"} alt="" />
        </div>
        <div aria-live="polite">
          <h2>{role.title}</h2>
          <p>{role.text}</p>
          <ul className="checklist">
            {role.list.map((t) => (
              <li key={t}>
                <div>
                  <Check />
                  {t}
                </div>
              </li>
            ))}
          </ul>
          <Link className="button dark" href={"/kontak/?mitra=" + role.name + "#pesan"}>
            Hubungi sebagai {role.name}
          </Link>
          {role.name === "Petani" && (
            <div>
              <PickupLink />
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}

export function MessageComposer({ initialRole }: { initialRole: string }) {
  const [role, setRole] = useState(roles.find((r) => r.name === initialRole)?.name || "Umum");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const intro = roles.find((r) => r.name === role)?.message || "Saya ingin bertanya seputar Tani Jaya.";
  const message =
    "Halo Tani Jaya, " +
    (name.trim() ? "nama saya " + name.trim() + ". " : "") +
    intro +
    (details.trim() ? "\n\n" + details.trim() : "");
  return (
    <div className="message-box">
      <h2>Siapkan pesan.</h2>
      <p>
        Tulis pertanyaan Anda, lalu pilih Buka Email untuk memeriksa dan mengirim pesan melalui aplikasi
        email.
      </p>
      <div className="form-row">
        <label>
          Nama
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Anda"
            autoComplete="name"
            maxLength={90}
          />
        </label>
        <label>
          Keperluan
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Umum</option>
            {roles.map((r) => (
              <option key={r.name} value={r.name}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Detail pesan
        <textarea
          value={details}
          rows={4}
          maxLength={1000}
          placeholder="Jenis sayuran, jumlah, lokasi, dan waktu yang diinginkan…"
          onChange={(e) => setDetails(e.target.value)}
        />
      </label>
      <div className="message-preview">{message}</div>
      <div className="actions">
        {contact.phone && (
          <a
            href={"https://wa.me/" + contact.phone + "?text=" + encodeURIComponent(message)}
            className="button dark"
          >
            Lanjut ke WhatsApp
          </a>
        )}
        {contact.email && (
          <a
            className="button dark"
            href={
              "mailto:" +
              contact.email +
              "?subject=" +
              encodeURIComponent("Pertanyaan untuk Tani Jaya – " + role) +
              "&body=" +
              encodeURIComponent(message)
            }
          >
            Buka Email
          </a>
        )}
        <CopyButton key={message} text={message} label="Salin Pesan" />
      </div>
    </div>
  );
}
