import { requireModulo } from "@/lib/auth";
import { PageHeader } from "@/components/ui";
import UsuarioForm from "../UsuarioForm";
import { crearUsuario } from "../actions";

export const dynamic = "force-dynamic";

export default async function NuevoUsuarioPage() {
  await requireModulo("usuarios");
  return (
    <div className="max-w-3xl">
      <PageHeader title="Nuevo usuario" subtitle="Define el rol y los módulos permitidos" />
      <UsuarioForm action={crearUsuario} />
    </div>
  );
}
