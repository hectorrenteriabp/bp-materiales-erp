"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword, requireModulo } from "@/lib/auth";
import { registrarBitacora } from "@/lib/bitacora";

function s(fd: FormData, k: string) { return String(fd.get(k) ?? "").trim(); }

export async function crearUsuario(fd: FormData) {
  const admin = await requireModulo("usuarios");
  const email = s(fd, "email").toLowerCase();
  const password = s(fd, "password");
  const rol = s(fd, "rol") || "almacen";
  const permisos = fd.getAll("permisos").map(String).join(",");
  await prisma.usuario.create({
    data: {
      nombre: s(fd, "nombre"),
      email,
      passwordHash: password ? hashPassword(password) : null,
      rol,
      permisos: rol === "admin" ? "" : permisos,
      activo: fd.get("activo") !== "false",
    },
  });
  await registrarBitacora({ usuario: admin.nombre, modulo: "usuarios", accion: "Creó usuario", detalle: email });
  revalidatePath("/usuarios");
  redirect("/usuarios");
}

export async function actualizarUsuario(id: number, fd: FormData) {
  const admin = await requireModulo("usuarios");
  const password = s(fd, "password");
  const rol = s(fd, "rol") || "almacen";
  const permisos = fd.getAll("permisos").map(String).join(",");
  await prisma.usuario.update({
    where: { id },
    data: {
      nombre: s(fd, "nombre"),
      email: s(fd, "email").toLowerCase(),
      rol,
      permisos: rol === "admin" ? "" : permisos,
      activo: fd.get("activo") !== "false",
      ...(password ? { passwordHash: hashPassword(password) } : {}),
    },
  });
  await registrarBitacora({ usuario: admin.nombre, modulo: "usuarios", accion: "Actualizó usuario", entidadId: id });
  revalidatePath("/usuarios");
  redirect("/usuarios");
}

export async function eliminarUsuario(id: number) {
  const admin = await requireModulo("usuarios");
  if (admin.id === id) {
    throw new Error("No puedes eliminar tu propio usuario.");
  }
  await prisma.usuario.delete({ where: { id } });
  await registrarBitacora({ usuario: admin.nombre, modulo: "usuarios", accion: "Eliminó usuario", entidadId: id });
  revalidatePath("/usuarios");
}
