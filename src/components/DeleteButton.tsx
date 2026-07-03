"use client";

import { useTransition } from "react";

type Resultado = { ok: boolean; error?: string };

export default function DeleteButton({
  action,
  label = "Eliminar",
  confirmMsg = "¿Eliminar este registro? Esta acción no se puede deshacer.",
}: {
  action: () => Promise<void | Resultado>;
  label?: string;
  confirmMsg?: string;
}) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!confirm(confirmMsg)) return;
        start(async () => {
          try {
            const r = await action();
            if (r && typeof r === "object" && r.ok === false) {
              alert(r.error ?? "No se pudo eliminar.");
            }
          } catch (e) {
            const msg = e instanceof Error ? e.message : "Ocurrió un error al eliminar.";
            alert(msg);
          }
        });
      }}
      className="text-xs font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
    >
      {pending ? "..." : label}
    </button>
  );
}
