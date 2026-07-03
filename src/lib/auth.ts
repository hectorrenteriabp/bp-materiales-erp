import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { tienePermiso, type ModuloKey } from "@/lib/modulos";

const COOKIE = "bpmat_session";
const DURACION_DIAS = 7;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string | null): boolean {
  if (!stored || !stored.includes(":")) return false;
  const [salt, hash] = stored.split(":");
  const calc = scryptSync(password, salt, 64);
  const orig = Buffer.from(hash, "hex");
  return calc.length === orig.length && timingSafeEqual(calc, orig);
}

export async function crearSesion(usuarioId: number) {
  const id = randomBytes(32).toString("hex");
  const expira = new Date(Date.now() + DURACION_DIAS * 86400000);
  await prisma.sesion.create({ data: { id, usuarioId, expira } });
  const jar = await cookies();
  jar.set(COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires: expira,
  });
}

export async function cerrarSesion() {
  const jar = await cookies();
  const id = jar.get(COOKIE)?.value;
  if (id) {
    await prisma.sesion.deleteMany({ where: { id } });
    jar.delete(COOKIE);
  }
}

export type UsuarioSesion = {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  permisos: string;
};

export async function getUsuario(): Promise<UsuarioSesion | null> {
  const jar = await cookies();
  const id = jar.get(COOKIE)?.value;
  if (!id) return null;
  const sesion = await prisma.sesion.findUnique({ where: { id }, include: { usuario: true } });
  if (!sesion || sesion.expira < new Date() || !sesion.usuario.activo) return null;
  const u = sesion.usuario;
  return { id: u.id, nombre: u.nombre, email: u.email, rol: u.rol, permisos: u.permisos };
}

export async function requireUsuario(): Promise<UsuarioSesion> {
  const u = await getUsuario();
  if (!u) redirect("/login");
  return u;
}

export async function requireModulo(modulo: ModuloKey): Promise<UsuarioSesion> {
  const u = await requireUsuario();
  if (!tienePermiso(u.rol, u.permisos, modulo)) redirect("/sin-acceso");
  return u;
}
