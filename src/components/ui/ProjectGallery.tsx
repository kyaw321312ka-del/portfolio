"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";

type ProjectGalleryProps = {
  images: NonNullable<Project["gallery"]>;
};

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  const [activeImage, setActiveImage] = useState<
    ProjectGalleryProps["images"][number] | null
  >(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (activeImage) {
      dialogRef.current?.showModal();
    }
  }, [activeImage]);

  return (
    <>
      <section
        className="my-12 rounded-xl border border-white/10 bg-[#111c30] p-5 sm:p-8"
        aria-label="Project screenshots"
      >
        <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-2">Inside the application</p>
            <h2 className="m-0 text-2xl font-semibold tracking-tight text-slate-50">
              Product screens
            </h2>
          </div>
          <p className="m-0 max-w-[330px] text-sm leading-6 text-slate-400">
            A look at the tools used to manage shops and delivery workflows.
          </p>
        </header>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {images.map((image, index) => (
            <figure
              className="min-w-0 rounded-lg border border-white/10 bg-[#080e1b]/70 p-3 transition hover:-translate-y-0.5 hover:border-blue-300/40"
              key={image.src}
            >
              <button
                aria-label={`View ${image.title} enlarged`}
                className="grid h-[min(105vw,390px)] w-full cursor-zoom-in place-items-center overflow-hidden rounded-md border border-slate-800 bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 sm:h-[350px]"
                onClick={() => setActiveImage(image)}
                type="button"
              >
                <Image
                  alt={image.alt}
                  className="block h-auto w-auto max-h-full max-w-full object-contain"
                  height={image.height}
                  loading="eager"
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  src={image.src}
                  width={image.width}
                />
              </button>
              <figcaption className="flex items-center gap-2.5 px-1 pb-1 pt-3">
                <span className="font-mono text-[10px] text-blue-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong className="text-[13px] font-medium text-slate-200">
                  {image.title}
                </strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <dialog
        aria-labelledby="project-image-preview-title"
        className="fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,760px)] max-w-[760px] overflow-hidden rounded-xl border border-white/15 bg-[#0b1322] p-0 text-white shadow-2xl backdrop:bg-[#020617]/85 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        onClose={() => setActiveImage(null)}
        ref={dialogRef}
      >
        {activeImage ? (
          <div className="flex max-h-[92dvh] flex-col">
            <header className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-300">
                  Image preview
                </p>
                <h3
                  className="m-0 truncate text-base font-semibold text-slate-50"
                  id="project-image-preview-title"
                >
                  {activeImage.title}
                </h3>
              </div>
              <button
                aria-label="Close image preview"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-xl text-slate-200 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-blue-300"
                onClick={() => dialogRef.current?.close()}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="20"
                  viewBox="0 0 24 24"
                  width="20"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </button>
            </header>
            <div className="flex min-h-0 flex-1 items-center justify-center bg-[#070d17] p-3 sm:p-5">
              <Image
                alt={activeImage.alt}
                className="h-auto max-h-[76dvh] w-auto max-w-full object-contain"
                height={activeImage.height}
                loading="eager"
                sizes="94vw"
                src={activeImage.src}
                width={activeImage.width}
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
