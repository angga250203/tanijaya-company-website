"use client";

import Image from "next/image";
import { useRef } from "react";
import { Expand, X } from "lucide-react";

export function CropPhoto({ file, name }: { file: string; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="button outline" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Expand size={16} />
        Perbesar Foto
      </button>
      <dialog
        className="tour crop-dialog"
        ref={dialog}
        aria-label={"Foto " + name}
        onClick={(event) => {
          if (event.currentTarget === event.target) dialog.current?.close();
        }}
      >
        <button
          className="glass round close-photo"
          aria-label="Tutup foto"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <Image src={"/photos/" + file + ".webp"} width={900} height={650} alt={name} />
      </dialog>
    </>
  );
}
