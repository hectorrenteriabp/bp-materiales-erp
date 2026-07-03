"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyPassword, crearSesion } from "@/lib/auth";
import { registrarBitacora } from "@/lib/bitacora";

export type LoginState = { error?: string };

export async function iniciarSesion(_prev: LoginState, fd: FormData): Promise<LoginState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const destino = String(fd.get("redirect") ?? "") || "/";

  const usuario = await prisma.usuario.findUnique({ where: { email } });
  if (!usuario || !usuario.activo || !verifyPassword(password, usuario.passwordHash)) {
    return { error: "Correo o contraseña incorrectos." };
  }
  await crearSesion(usuario.id);
  await registrarBitacora({ usuario: usuario.nombre, modulo: "auth", accion: "Inició sesión" });
  redirect(destino.startsWith("/") ? destino : "/");
}
