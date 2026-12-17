import Image from "next/image";
import Link from "next/link";

export default function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Tani Jaya, beranda">
      <Image src="/leaf.png" width={34} height={42} alt="" priority />
      Tani Jaya
    </Link>
  );
}
