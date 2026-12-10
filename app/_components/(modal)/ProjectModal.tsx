"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

type ProjectModalProps = {
  children: React.ReactNode;
};

export default function ProjectModal({ children }: ProjectModalProps) {
  const router = useRouter();

  const closeModal = useCallback(() => {
    router.replace("/Projects");
  }, [router]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeModal]);

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative max-h-[75dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl"
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close project details"
          className="sticky top-3 z-20 ml-auto mr-3 mt-3 flex size-9 items-center justify-center rounded-lg border border-border bg-background/90 text-muted transition-colors hover:border-primary/40 hover:text-primary"
        >
          <X size={18} />
        </button>

        {children}
      </div>
    </div>
  );
}
