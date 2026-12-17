"use client";

import { useSearchParams } from "next/navigation";
import { MessageComposer } from "@/components/Partnership";

export default function ContactForm() {
  const role = useSearchParams().get("mitra") || "";
  return <MessageComposer initialRole={role} key={role} />;
}
