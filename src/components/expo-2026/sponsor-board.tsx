"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

const sponsorImage = "/birat-expo-2026/images/partners/sponsor-directory-2026.jpeg";
const sponsorAlt = "Birat Expo 2026 sponsors and ecosystem partners — Together, Creating Opportunities";
const controlStyle = "inline-flex cursor-pointer items-center justify-center rounded-lg border p-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40";

function SponsorImageDialog({ close }: { close: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="sponsor-dialog-title"
      className="m-auto w-[95vw] max-w-[1600px] overflow-hidden rounded-xl bg-white p-0 shadow-2xl backdrop:bg-black/60"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
        <h2 id="sponsor-dialog-title" className="font-semibold text-gray-900">Sponsor Directory</h2>
        <button type="button" className={controlStyle} aria-label="Close sponsor image" onClick={close}><X className="h-5 w-5" /></button>
      </div>
      <div className="bg-white p-2 sm:p-4">
        <Image src={sponsorImage} alt={sponsorAlt} width={3154} height={1140} sizes="95vw" className="block max-h-[75dvh] h-auto w-full object-contain" unoptimized />
      </div>
    </dialog>
  );
}

export default function SponsorBoard2026() {
  const [open, setOpen] = useState(false);

  return (
    <section className="mt-16 sm:mt-24" aria-label="Birat Expo 2026 Sponsor Directory">
      <button
        type="button"
        aria-label="Open sponsor directory image"
        aria-haspopup="dialog"
        className="block w-full cursor-pointer overflow-hidden rounded-sm bg-white p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        onClick={() => setOpen(true)}
      >
        <Image
          src={sponsorImage}
          alt={sponsorAlt}
          width={3154}
          height={1140}
          sizes="100vw"
          className="h-[280px] w-full object-contain sm:h-[420px] lg:h-[560px]"
          unoptimized
        />
      </button>
      {open && <SponsorImageDialog close={() => setOpen(false)} />}
    </section>
  );
}
