"use client";

import { useState } from "react";
import { contact } from "@/lib/content";
import { CopyButton } from "./Blog";
import { Mail } from "lucide-react";

export default function PickupForm() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [produce, setProduce] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const subject = "Permintaan penjemputan hasil panen di Candipuro";
  const message = [
    "Halo Tani Jaya,",
    name.trim() ? "Nama saya " + name.trim() + "." : "",
    "Saya ingin mengajukan penjemputan hasil panen gratis di wilayah Candipuro.",
    location.trim() ? "Lokasi kebun: " + location.trim() : "",
    produce.trim() ? "Hasil panen: " + produce.trim() : "",
    time.trim() ? "Rencana panen: " + time.trim() : "",
    note.trim(),
    "Mohon konfirmasi waktu penjemputannya. Terima kasih.",
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <div id="pesan" className="message-box pickup-form">
      <h2>Ajukan penjemputan</h2>
      <p>
        Lengkapi detail panen, lalu buka dan kirim pesan dari aplikasi email Anda. Jadwal berlaku setelah
        dikonfirmasi bersama.
      </p>
      <label>
        Nama
        <input
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama Anda"
          maxLength={80}
        />
      </label>
      <label>
        Lokasi kebun di Candipuro
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Desa, dusun, dan patokan lokasi"
          maxLength={180}
        />
      </label>
      <label>
        Komoditas dan perkiraan jumlah
        <input
          type="text"
          value={produce}
          onChange={(e) => setProduce(e.target.value)}
          placeholder="Contoh, 50 kg cabai merah"
          maxLength={160}
        />
      </label>
      <label>
        Rencana waktu panen
        <input
          type="text"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          placeholder="Tanggal dan perkiraan jam"
          maxLength={100}
        />
      </label>
      <label>
        Catatan tambahan (opsional)
        <textarea
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Akses kendaraan atau titik temu"
          maxLength={360}
        />
      </label>
      <div className="actions">
        <a
          className="button dark"
          href={
            "mailto:" +
            contact.email +
            "?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(message)
          }
        >
          <Mail size={17} />
          Buka Email
        </a>
        <CopyButton text={message} key={message} label="Salin Pesan" />
      </div>
    </div>
  );
}
