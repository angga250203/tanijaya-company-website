import Link from "next/link";
import { PageHero } from "@/components/Common";

export default function NotFound() {
  return (
    <>
      <PageHero
        label="404"
        title="Halaman tidak ditemukan."
        description="Periksa kembali alamat halaman atau jelajahi Tani Jaya dari beranda."
        photo="hero"
      />
      <div className="shell section">
        <Link className="button dark" href="/">
          Kembali ke Beranda
        </Link>
      </div>
    </>
  );
}
