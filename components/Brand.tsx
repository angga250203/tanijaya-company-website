import Image from "next/image";

export default function Brand() {
  return <a href="#beranda" className="brand" aria-label="Tani Jaya, beranda">
    <Image src="/leaf.png" width={31} height={36} alt="" />
    <span>Tani Jaya<span className="brand-period">.</span></span>
  </a>;
}
