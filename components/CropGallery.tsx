"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Expand, X } from "lucide-react";
import { motion } from "framer-motion";
import { crops } from "@/lib/content";
import { Reveal } from "./Interactions";

export default function CropGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const crop = crops[selected];
  return <>
    <div className="crop-grid">{crops.map((item, i) => <Reveal key={item.file}><article className="crop">
      <button className="crop-image" aria-label={'Lihat foto '+item.name} aria-haspopup="dialog" onClick={() => {setSelected(i);dialog.current?.showModal();}}>
        <Image src={'/photos/'+item.file+'.webp'} alt={item.name} width={560} height={520}/><span className="zoom-icon"><Expand size={15}/></span>
      </button><h3>{item.name}</h3><p>{item.detail}</p></article></Reveal>)}</div>
    <dialog ref={dialog} className="crop-dialog" aria-labelledby="crop-title" onClick={event => {if (event.target === event.currentTarget) dialog.current?.close();}}>
      <motion.div layout="position" className="crop-dialog-body">
        <button type="button" autoFocus className="close-photo" aria-label="Tutup foto" onClick={() => dialog.current?.close()}><X size={19}/></button>
        <Image src={'/photos/'+crop.file+'.webp'} width={900} height={650} alt={crop.name}/>
        <div className="crop-details"><h3 id="crop-title">{crop.name}</h3><p>{crop.detail}</p></div>
      </motion.div>
    </dialog>
  </>;
}
