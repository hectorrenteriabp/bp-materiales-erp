import { prisma } from "@/lib/prisma";

type Entrada = {
  usuario?: string;
  modulo: string;
  accion: string;
  entidadId?: number;
  detalle?: string;
};

// Registra un evento en la bitácora (histórico). Nunca interrumpe el flujo.
export async function registrarBitacora(e: Entrada) {
  try {
    await prisma.bitacora.create({
      data: {
        usuario: e.usuario ?? "Sistema",
        modulo: e.modulo,
        accion: e.accion,
        entidadId: e.entidadId ?? null,
        detalle: e.detalle ?? null,
      },
    });
  } catch {
    // El histórico no debe romper la operación principal.
  }
}
