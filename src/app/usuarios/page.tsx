import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { fecha } from "@/lib/format";
import { requireModulo } from "@/lib/auth";
import { PageHeader, LinkButton, TableShell, Badge, EmptyState } from "@/components/ui";
import DeleteButton from "@/components/DeleteButton";
import { eliminarUsuario } from "./actions";

export const dynamic = "force-dynamic";

const ROL_LABEL: Record<string, string> = {
  admin: "Administrador",
  compras: "Compras",
  planeacion: "Planeación",
  almacen: "Almacén",
};

export default async function UsuariosPage() {
  await requireModulo("usuarios");
  const usuarios = await prisma.usuario.findMany({ orderBy: { nombre: "asc" } });
  return (
    <div>
      <PageHeader
        title="Usuarios"
        subtitle="Administración de accesos y permisos por módulo"
        action={<LinkButton href="/usuarios/nuevo">+ Nuevo usuario</LinkButton>}
      />
      {usuarios.length === 0 ? (
        <EmptyState message="No hay usuarios." />
      ) : (
        <TableShell
          head={
            <tr>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Correo</th>
              <th className="px-4 py-3">Rol</th>
              <th className="px-4 py-3">Permisos</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Alta</th>
              <th className="px-4 py-3"></th>
            </tr>
          }
        >
          {usuarios.map((u) => (
            <tr key={u.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-800">{u.nombre}</td>
              <td className="px-4 py-3 text-slate-600">{u.email}</td>
              <td className="px-4 py-3">
                {u.rol === "admin" ? (
                  <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-medium text-brand-700">Administrador</span>
                ) : (
                  <span className="text-slate-500">{ROL_LABEL[u.rol] ?? u.rol}</span>
                )}
              </td>
              <td className="px-4 py-3 text-xs text-slate-500">
                {u.rol === "admin" ? "Acceso total" : (u.permisos.split(",").filter(Boolean).length + " módulo(s)")}
              </td>
              <td className="px-4 py-3"><Badge value={u.activo ? "Activo" : "Inactivo"} /></td>
              <td className="px-4 py-3 text-slate-400">{fecha(u.createdAt)}</td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-3">
                  <Link href={`/usuarios/${u.id}`} className="text-xs font-medium text-brand-600 hover:underline">Editar</Link>
                  <DeleteButton action={eliminarUsuario.bind(null, u.id)} />
                </div>
              </td>
            </tr>
          ))}
        </TableShell>
      )}
    </div>
  );
}
