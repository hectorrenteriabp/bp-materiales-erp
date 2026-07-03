import { notFound } from "next/navigation";
import { requireModulo } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/ui";
import UsuarioForm from "../UsuarioForm";
import { actualizarUsuario } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditarUsuarioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireModulo("usuarios");
  const { id } = await params;
  const usuario = await prisma.usuario.findUnique({ where: { id: Number(id) } });
  if (!usuario) notFound();

  return (
    <div className="max-w-3xl">
      <PageHeader title="Editar usuario" subtitle={usuario.email} />
      <UsuarioForm
        action={actualizarUsuario.bind(null, usuario.id)}
        usuario={{
          nombre: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol,
          permisos: usuario.permisos,
          activo: usuario.activo,
        }}
      />
    </div>
  );
}
