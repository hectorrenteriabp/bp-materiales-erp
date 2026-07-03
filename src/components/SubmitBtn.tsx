"use client";

import { ReactNode } from "react";
import { useFormStatus } from "react-dom";

/**
 * Botón de submit que se deshabilita automáticamente mientras el form
 * está en proceso de envío. Previene doble-submit (registros duplicados).
 *
 * Requiere estar DENTRO de un <form> (usa useFormStatus de React 19).
 */
export default function SubmitBtn({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending && (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
          <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {pending ? "Guardando…" : children}
    </button>
  );
}
