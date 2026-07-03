"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireModulo } from "@/lib/auth";
import { registrarBitacora } from "@/lib/bitacora";

// Edición de capacidad directa desde el dashboard (reemplaza
// Capacidad_Almacenes_BP.xlsx / tabla "capacidades" del flujo viejo).
export async function actualizarCapacidad(id: number, fd: FormData) {
  const usuario = await requireModulo("capacidad");
  const capacidad = Number(fd.get("capacidadPallets"));
  if (!Number.isFinite(capacidad) || capacidad < 0) {
    throw new Error("Capacidad inválida.");
  }
  const anterior = await prisma.almacen.findUnique({ where: { id } });
  if (!anterior) throw new Error("Almacén no encontrado.");

  await prisma.almacen.update({
    where: { id },
    data: {
      capacidadPallets: Math.round(capacidad),
      updatedBy: usuario.nombre,
    },
  });
  await registrarBitacora({
    usuario: usuario.nombre,
    modulo: "capacidad",
    accion: "Editó capacidad",
    entidadId: id,
    detalle: `${anterior.codigo}: ${anterior.capacidadPallets} → ${Math.round(capacidad)} pallets`,
  });
  revalidatePath("/capacidad");
}
