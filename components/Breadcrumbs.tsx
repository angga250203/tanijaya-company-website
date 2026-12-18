import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/lib/seo";
import { StructuredData } from "./Common";

export default function Breadcrumbs({
  section,
  sectionPath,
  name,
  path,
}: {
  section: string;
  sectionPath: string;
  name: string;
  path: string;
}) {
  const trail = [
    ["Beranda", "/"],
    [section, sectionPath],
    [name, path],
  ];
  return (
    <>
      <StructuredData
        data={{
          "@type": "BreadcrumbList",
          itemListElement: trail.map(([label, url], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: label,
            item: absoluteUrl(url),
          })),
        }}
      />
      <nav className="breadcrumb" aria-label="Jejak halaman">
        <Link href="/">Beranda</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link href={sectionPath}>{section}</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{name}</span>
      </nav>
    </>
  );
}
