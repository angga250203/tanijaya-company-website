import { ArrowUpRight, Truck } from "lucide-react";
import Link from "next/link";
import { pickupPath } from "@/lib/content";

export function PickupLink({ children = "Ajukan penjemputan" }: { children?: React.ReactNode }) {
  return (
    <Link className="text-link pickup-link" href={pickupPath}>
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}

export function PickupBanner() {
  return (
    <aside className="pickup-banner">
      <div className="pickup-icon">
        <Truck size={27} aria-hidden="true" />
      </div>
      <div>
        <h3>Penjemputan hasil panen gratis di Candipuro</h3>
        <p>Beri tahu kami lokasi kebun dan rencana panen Anda untuk menyepakati waktu penjemputan.</p>
      </div>
      <Link className="button dark" href={pickupPath}>
        Ajukan Penjemputan <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </aside>
  );
}
